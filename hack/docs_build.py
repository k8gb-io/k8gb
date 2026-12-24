"""
Helpers for building the k8gb.io docs with Zensical.

    python3 hack/docs_build.py prepare           # before a build
    python3 hack/docs_build.py restore           # after it, even if it failed
    python3 hack/docs_build.py sync-search BUILD RELEASE
    python3 hack/docs_build.py fix-llmstxt DIR.. # after a build
    python3 hack/docs_build.py check DIR         # smoke checks on a built site

`prepare` rewrites the links in the files behind the docs/ symlinks
(README.md, CONTRIBUTING.md and the crossplane example README) so they resolve
from docs/. MkDocs did this with a hook (docs/link_fixer.py), but Zensical
doesn't run MkDocs hooks. The originals are backed up first and `restore`
puts them back byte for byte, uncommitted edits included. If a file was edited
after prepare (say during `make docs-serve`), restore keeps those edits and
puts the original links back on the lines that weren't edited. The symlinks
stay in place, so per-page dates still come from the real files' git history.

The docs-deploy targets in the Makefile look for this file at a release tag to
tell releases built with Zensical from older ones built with Material for
MkDocs. Moving or renaming it means updating them too.
"""
import argparse
import difflib
import json
import re
import shutil
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BACKUP_DIR = '.docs-build-backup'
# The backup is written here first and then renamed, so BACKUP_DIR is always complete.
PARTIAL_BACKUP_DIR = BACKUP_DIR + '.partial'

ROOT_DOCS_LINK = re.compile(r'\(docs/([a-zA-Z0-9_.-]+\.md(?:#[^)]*)?)\)')
# Zensical writes llms.txt links as [name](<url>). Some llms.txt readers (afdocs)
# only understand [name](url), so unwrap URLs that don't need the brackets.
ANGLE_BRACKET_LINK = re.compile(r'\]\(<([^<>\s]+)>\)')


class DocsBuildError(Exception):
    """An expected failure with a message meant for the person running the build."""


def fix_root_docs_links(markdown):
    """README and CONTRIBUTING link to docs/<page>.md for GitHub; drop the prefix, keep any #fragment."""
    return ROOT_DOCS_LINK.sub(r'(\1)', markdown)


def fix_crossplane_assets(markdown):
    """The crossplane README links sibling assets/; make them resolve from docs/crossplane_globalapp.md."""
    return markdown.replace('](assets/', '](examples/crossplane/globalapp/assets/')


REWRITES = {
    'docs/index.md': fix_root_docs_links,
    'docs/CONTRIBUTING.md': fix_root_docs_links,
    'docs/crossplane_globalapp.md': fix_crossplane_assets,
}


def write_atomic(target, content):
    """Keep the live file intact if a write fails or is interrupted."""
    with tempfile.TemporaryDirectory(dir=target.parent) as directory:
        staged = Path(directory) / target.name
        staged.write_bytes(content)
        if target.exists():
            shutil.copymode(target, staged)
        staged.replace(target)


def prepare(root=ROOT):
    backup_dir = root / BACKUP_DIR
    if backup_dir.exists():
        raise DocsBuildError(
            f'{BACKUP_DIR}/ already exists, so an earlier build was not restored. '
            'Run `python3 hack/docs_build.py restore` first.')

    missing = [page for page in REWRITES if not (root / page).exists()]
    if missing:
        raise DocsBuildError(f'docs page not found: {", ".join(missing)}')

    originals = {page: (root / page).read_bytes() for page in REWRITES}
    prepared = {}
    for page, rewrite in REWRITES.items():
        try:
            prepared[page] = rewrite(originals[page].decode('utf-8')).encode('utf-8')
        except UnicodeDecodeError as error:
            raise DocsBuildError(f'{page} is not valid UTF-8: {error}') from error

    # No real file changes until the whole backup is in place. The prepared copies
    # let restore tell whether someone edited a file in the meantime.
    partial_dir = root / PARTIAL_BACKUP_DIR
    shutil.rmtree(partial_dir, ignore_errors=True)
    for kind, pages in (('original', originals), ('prepared', prepared)):
        for page, content in pages.items():
            copy = partial_dir / kind / page
            copy.parent.mkdir(parents=True, exist_ok=True)
            copy.write_bytes(content)
    partial_dir.rename(backup_dir)

    try:
        for page, content in prepared.items():
            if content != originals[page]:
                # Replace the real file so the docs/ symlink stays in place.
                write_atomic((root / page).resolve(), content)
    except (OSError, KeyboardInterrupt):
        # The build's cleanup trap is installed only after prepare succeeds.
        restore(root)
        raise


def merge_edits(original, prepared, edited):
    """
    Undo prepare's rewrite on a file that was edited after prepare. Lines the
    edit didn't touch go back to the original; edited lines are kept as they are.
    Returns the merged text and the line numbers (1-based) of edited lines that
    prepare had rewritten, whose links may still need docs/ put back.
    """
    original_lines = original.splitlines(keepends=True)
    prepared_lines = prepared.splitlines(keepends=True)
    edited_lines = edited.splitlines(keepends=True)
    # The rewrites only change text inside a line, so line i of one is line i of the other.
    if len(original_lines) != len(prepared_lines):
        raise DocsBuildError('prepare changed the number of lines in a file; restore cannot map them back')

    merged, to_check = [], []
    matcher = difflib.SequenceMatcher(None, prepared_lines, edited_lines, autojunk=False)
    for tag, p_start, p_end, e_start, e_end in matcher.get_opcodes():
        if tag == 'equal':
            merged.extend(original_lines[p_start:p_end])
            continue
        first = len(merged) + 1
        merged.extend(edited_lines[e_start:e_end])
        if original_lines[p_start:p_end] != prepared_lines[p_start:p_end]:
            to_check.extend(range(first, len(merged) + 1))
    return ''.join(merged), to_check


def restore(root=ROOT):
    """
    Put back the files prepare rewrote. Returns warnings about edited lines whose
    links may still be rewritten; they are worth a look before committing.
    """
    backup_dir = root / BACKUP_DIR
    if not backup_dir.exists():
        return []
    restored, warnings = {}, []
    for page in REWRITES:
        original = (backup_dir / 'original' / page).read_bytes()
        prepared = (backup_dir / 'prepared' / page).read_bytes()
        target = (root / page).resolve()
        current = target.read_bytes()
        if current == original:
            continue
        if current == prepared:
            restored[target] = original
            continue
        # Edited after prepare, for example while `make docs-serve` was running.
        merged, to_check = merge_edits(original.decode('utf-8'), prepared.decode('utf-8'),
                                       current.decode('utf-8'))
        restored[target] = merged.encode('utf-8')
        if to_check:
            name = target.relative_to(root.resolve()).as_posix()
            lines = ', '.join(str(n) for n in to_check)
            warnings.append(f'{name} line {lines}: edited after prepare on a line it had rewritten; '
                            'check its links still use docs/<page>.md')
    for target, content in restored.items():
        write_atomic(target, content)
    shutil.rmtree(backup_dir)
    return warnings


def material_search_items(docs):
    """Adapt Material's flat page and section entries for Zensical's search worker."""
    titles = {doc['location']: doc['title'] for doc in docs if '#' not in doc['location']}
    for doc in docs:
        page, fragment, _ = doc['location'].partition('#')
        yield {
            **doc,
            'level': 2 if fragment else 1,
            'path': [titles.get(page, doc['title'])],
            'tags': doc.get('tags', []),
        }


def sync_search(build, release):
    """Replace only the blog results in the index used by the synced pages."""
    fresh = json.loads((build / 'search.json').read_bytes())
    blog = [item for item in fresh['items'] if item['location'].startswith('blog/')]
    target = release / 'search.json'
    material = release / 'search' / 'search_index.json'
    if material.is_file():
        # Material's own pages still use their original index. Always take the
        # release docs from there, even when a previous sync wrote search.json.
        index = {'config': fresh['config']}
        items = material_search_items(json.loads(material.read_bytes())['docs'])
    else:
        index = json.loads(target.read_bytes())
        items = index['items']
    index['items'] = [item for item in items if not item['location'].startswith('blog/')] + blog
    write_atomic(target, json.dumps(index, ensure_ascii=False, separators=(',', ':')).encode('utf-8'))


def fix_llmstxt_links(text):
    return ANGLE_BRACKET_LINK.sub(r'](\1)', text)


def fix_llmstxt(site_dirs):
    for site_dir in site_dirs:
        llms_txt = Path(site_dir) / 'llms.txt'
        if llms_txt.is_file():
            llms_txt.write_text(fix_llmstxt_links(llms_txt.read_text(encoding='utf-8')), encoding='utf-8')


def check_site(site_dir):
    """Return a list of problems with a built site; empty means it looks right."""
    site_dir = Path(site_dir)
    problems = []
    for name in ('llms.txt', 'llms-full.txt'):
        if not (site_dir / name).is_file():
            problems.append(f'{name} was not generated')
    llms_txt = site_dir / 'llms.txt'
    if llms_txt.is_file() and ANGLE_BRACKET_LINK.search(llms_txt.read_text(encoding='utf-8')):
        problems.append('llms.txt still has [name](<url>) links; run fix-llmstxt after the build')
    index = site_dir / 'index.html'
    if index.is_file() and 'href="docs/' in index.read_text(encoding='utf-8'):
        problems.append('index.html has href="docs/ links; run prepare before the build')
    return problems


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    commands = parser.add_subparsers(dest='command', required=True)
    commands.add_parser('prepare', help='rewrite links in the files behind the docs/ symlinks')
    commands.add_parser('restore', help='put the files changed by prepare back')
    search = commands.add_parser('sync-search', help='refresh blog results in a release search index')
    search.add_argument('build', type=Path)
    search.add_argument('release', type=Path)
    fix = commands.add_parser('fix-llmstxt', help='unwrap [name](<url>) links in each DIR/llms.txt')
    fix.add_argument('dirs', nargs='+', metavar='DIR')
    check = commands.add_parser('check', help='smoke checks on a built site')
    check.add_argument('dir', metavar='DIR')
    args = parser.parse_args(argv)

    try:
        if args.command == 'prepare':
            prepare()
        elif args.command == 'restore':
            for warning in restore():
                print(f'docs_build: WARN: {warning}', file=sys.stderr)
        elif args.command == 'sync-search':
            sync_search(args.build, args.release)
        elif args.command == 'fix-llmstxt':
            fix_llmstxt(args.dirs)
        elif args.command == 'check':
            problems = check_site(args.dir)
            if problems:
                raise DocsBuildError('; '.join(problems))
    except DocsBuildError as error:
        sys.exit(f'docs_build: {error}')


if __name__ == '__main__':
    main()
