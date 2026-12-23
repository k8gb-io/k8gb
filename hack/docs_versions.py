"""Render released documentation with the current site templates and blog."""
import argparse
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

from docs_build import (
    ROOT, REWRITES, DocsBuildError, check_site, fix_llmstxt, write_atomic,
)

RELEASE = re.compile(r'v[0-9]+\.[0-9]+\.[0-9]+')
HEADING = re.compile(r'<h[1-6]\b[^>]*\bid="([^"]+)"')


def read_yaml(path, expression):
    # Use the same yq as the Mike deploy targets. Inherit the rest of mkdocs.yml
    # directly so its custom Markdown extension tags survive unchanged.
    return json.loads(subprocess.check_output(['yq', '-o=json', expression, path]))


def nav_pages(entries):
    for entry in entries:
        page = next(iter(entry.values())) if isinstance(entry, dict) else entry
        if isinstance(page, list):
            yield from nav_pages(page)
        elif page.endswith('.md'):
            yield page


def llms_sections(entries):
    """Keep the index in sync with the pages and groups in the tag's nav."""
    sections = {'Documentation': []}
    for entry in entries:
        if isinstance(entry, dict):
            title, page = next(iter(entry.items()))
            if isinstance(page, list):
                sections[title] = list(nav_pages(page))
                continue
        sections['Documentation'].extend(nav_pages([entry]))
    return sections


def version_config(tag, plugins, docs, base, version, latest):
    nav = tag['nav']
    if 'Documentation' not in nav[0]:
        # v0.16.0 predates the two top-level sections and the blog.
        nav = [{'Documentation': nav}, {'Blog': ['blog/index.md']}]

    for plugin in plugins:
        if isinstance(plugin, dict) and 'llmstxt' in plugin:
            plugin['llmstxt']['sections'] = llms_sections(nav[0]['Documentation'])
            if not latest:
                plugin['llmstxt']['base_url'] = f'{base}/{version}/'
        if isinstance(plugin, dict) and 'git-revision-date-localized' in plugin:
            # Posts from master have no Git history at older tags.
            plugin['git-revision-date-localized'].setdefault('exclude', []).append('blog/**')

    links = {page: f'{base}/latest/{page}/' for page in ('GOVERNANCE', 'CODE_OF_CONDUCT', 'SECURITY')
             if not (docs / f'{page}.md').is_file()}
    if not re.search(r'(id|name)="community-meetings"', (docs / 'index.md').read_text(encoding='utf-8')):
        links['meetings'] = f'{base}/latest/#community-meetings'

    return {
        'INHERIT': str(ROOT / 'mkdocs.yml'),
        'site_url': f'{base}/{version}/',
        'nav': nav,
        'plugins': plugins,
        'extra': {'footer_links': links},
        # Keep the older Crossplane README URL on tags that published it.
        'exclude_docs': tag.get('exclude_docs') or '/blog/README.md',
    }


def rewrite_sources(tree):
    # Replace symlinks with rewritten regular files instead of writing through
    # them: docs/crossplane_globalapp.md shares its target with a page that older
    # tags also build directly from docs/examples/crossplane/globalapp/README.md.
    for name, rewrite in REWRITES.items():
        path = tree / name
        if path.is_file():
            content = rewrite(path.read_text(encoding='utf-8')).encode('utf-8')
            write_atomic(path, content)


def prepare_version(tree, version, latest):
    docs = tree / 'docs'
    config = version_config(
        read_yaml(tree / 'mkdocs.yml', '{ "nav": .nav, "exclude_docs": .exclude_docs }'),
        read_yaml(ROOT / 'mkdocs.yml', '.plugins'), docs,
        os.environ.get('SITE_URL_BASE', 'https://www.k8gb.io').rstrip('/'), version, latest)
    (tree / 'mkdocs.yml').write_text(json.dumps(config), encoding='utf-8')

    # Replace the tag's blog completely so deleted posts do not reappear.
    for name in ('overrides', 'docs/blog', 'docs/stylesheets'):
        target = tree / name
        if target.exists():
            shutil.rmtree(target)
        shutil.copytree(ROOT / name, target)
    if (ROOT / 'docs/assets').is_dir():
        shutil.copytree(ROOT / 'docs/assets', docs / 'assets', dirs_exist_ok=True)
    shutil.copyfile(ROOT / 'hack/llmstxt_preprocess.py', tree / 'hack/llmstxt_preprocess.py')
    (docs / 'link_fixer.py').unlink(missing_ok=True)

    # Page dates still come from the tag commit's Git history.
    rewrite_sources(tree)
    if version == 'v0.17.0':
        # This release removed ingress_annotations.md but kept a link in Liqo.
        liqo = docs / 'liqo.md'
        text = liqo.read_text(encoding='utf-8')
        text = re.sub(r'\[([^\]]+)\]\(ingress_annotations\.md\)', r'\1', text)
        liqo.write_text(text, encoding='utf-8')


def build_version(version, latest, destination):
    with tempfile.TemporaryDirectory() as tmp:
        tree = Path(tmp) / 'source'
        subprocess.run(['git', 'worktree', 'add', '--quiet', '--detach', tree, f'refs/tags/{version}'],
                       cwd=ROOT, check=True)
        try:
            prepare_version(tree, version, latest)
            subprocess.run(['zensical', 'build', '--strict', '--clean'], cwd=tree, check=True)
            site = tree / 'site'
            fix_llmstxt([site])
            shutil.move(site, destination)
        finally:
            subprocess.run(['git', 'worktree', 'remove', '--force', tree], cwd=ROOT, check=True)


def validate_site(previous, site):
    problems = check_site(site)
    for name in ('index.html', 'blog/index.html', 'search.json'):
        path = site / name
        if not path.is_file():
            problems.append(f'missing {name}')
        elif name.endswith('.html') and 'data-md-component="search"' not in path.read_text(encoding='utf-8'):
            problems.append(f'missing search control in {name}')
    for page in previous.rglob('*.html'):
        name = page.relative_to(previous)
        if name.parts[0] == 'blog':
            continue  # The blog follows master and its archive can change.
        replacement = site / name
        if not replacement.is_file():
            problems.append(f'missing {name}')
            continue
        headings = set(HEADING.findall(page.read_text(encoding='utf-8')))
        anchors = set(HEADING.findall(replacement.read_text(encoding='utf-8')))
        for anchor in sorted(headings - anchors):
            problems.append(f'missing {name}#{anchor}')
    if problems:
        raise DocsBuildError(f'{site.name}: ' + ', '.join(problems))


def rebuild(directory, releases):
    # Only replace Mike's real release directories. In particular, never
    # follow the latest symlink or change the chart repository at the root.
    with tempfile.TemporaryDirectory(dir=directory) as tmp:
        stage = Path(tmp)
        for version, latest in releases.items():
            previous = directory / version
            if not RELEASE.fullmatch(version) or previous.is_symlink():
                raise DocsBuildError(f'invalid release directory: {version}')
            print(f'Building {version}', flush=True)
            build_version(version, latest, stage / version)
            validate_site(previous, stage / version)

        for version in releases:
            previous = directory / version
            if previous.exists():
                previous.rename(stage / f'old-{version}')
            (stage / version).rename(previous)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    source = parser.add_mutually_exclusive_group(required=True)
    source.add_argument('--version', help='build a single release under site/')
    source.add_argument('--gh-pages', type=Path, help='rebuild releases in a gh-pages worktree')
    args = parser.parse_args()
    if args.version is not None:
        site = ROOT / 'site'
        site.mkdir(exist_ok=True)
        rebuild(site, {args.version: False})
    else:
        versions = json.loads((args.gh_pages / 'versions.json').read_bytes())
        releases = {v['version']: 'latest' in v['aliases'] for v in versions if v['version'] != 'master'}
        rebuild(args.gh_pages, releases)


if __name__ == '__main__':
    try:
        main()
    except (DocsBuildError, OSError, subprocess.CalledProcessError) as error:
        sys.exit(f'docs_versions: {error}')
