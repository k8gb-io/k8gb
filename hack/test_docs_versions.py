"""Tests for rebuilding versioned documentation. Run with make docs-test."""
import json
import os
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

import docs_versions as versions


class VersionConfigTest(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.docs = Path(tmp.name)
        (self.docs / 'index.md').write_text('# Project\n', encoding='utf-8')
        self.plugins = [
            'search',
            {'llmstxt': {'base_url': 'https://www.k8gb.io/latest/', 'sections': {'New': ['new.md']}}},
            {'git-revision-date-localized': {'enable_creation_date': True}},
        ]

    def test_oldest_release_gets_blog_and_its_own_index(self):
        nav = [{'Home': 'index.md'}, {'Providers': [{'Cloud': ['dns.md']}]}]
        cfg = versions.version_config({'nav': nav}, self.plugins, self.docs,
                                      'https://example.org/docs', 'v0.16.0', False)
        self.assertEqual(cfg['nav'], [{'Documentation': nav}, {'Blog': ['blog/index.md']}])
        self.assertEqual(cfg['site_url'], 'https://example.org/docs/v0.16.0/')
        index = cfg['plugins'][1]['llmstxt']
        self.assertEqual(index['sections'], {'Documentation': ['index.md'], 'Providers': ['dns.md']})
        self.assertEqual(index['base_url'], cfg['site_url'])
        self.assertNotIn('crossplane', cfg['exclude_docs'])
        links = cfg['extra']['footer_links']
        self.assertEqual(links['SECURITY'], 'https://example.org/docs/latest/SECURITY/')
        self.assertEqual(links['meetings'], 'https://example.org/docs/latest/#community-meetings')

    def test_latest_preserves_local_links_and_alias(self):
        (self.docs / 'index.md').write_text('<a name="community-meetings"></a>', encoding='utf-8')
        for page in ('SECURITY', 'GOVERNANCE', 'CODE_OF_CONDUCT'):
            (self.docs / f'{page}.md').touch()
        tag = {'nav': [{'Documentation': ['index.md']}, {'Blog': ['blog/index.md']}],
               'exclude_docs': '/blog/README.md\n/examples/crossplane/globalapp/README.md'}
        cfg = versions.version_config(tag, self.plugins, self.docs, 'https://k8gb.io', 'v1.1.0', True)
        self.assertEqual(cfg['nav'], tag['nav'])
        self.assertEqual(cfg['exclude_docs'], tag['exclude_docs'])
        self.assertEqual(cfg['extra']['footer_links'], {})
        self.assertEqual(cfg['plugins'][1]['llmstxt']['base_url'], 'https://www.k8gb.io/latest/')


class PrepareVersionTest(unittest.TestCase):
    def test_symlink_rewrites_leave_shared_target_untouched_and_www_base(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        base = Path(tmp.name)
        tree = base / 'source'
        docs = tree / 'docs'
        target = docs / 'examples/crossplane/globalapp'
        target.mkdir(parents=True)
        (tree / 'hack').mkdir()
        (tree / 'README.md').write_text('[intro](docs/intro.md)\n', encoding='utf-8')
        (docs / 'index.md').symlink_to('../README.md')
        original = '![health](assets/crossplane-function-health-monitoring.png)\n'
        (target / 'README.md').write_text(original, encoding='utf-8')
        (docs / 'crossplane_globalapp.md').symlink_to('examples/crossplane/globalapp/README.md')

        root = base / 'root'
        for sub in ('overrides', 'docs/blog', 'docs/stylesheets', 'hack'):
            (root / sub).mkdir(parents=True)
        (root / 'hack/llmstxt_preprocess.py').touch()

        plugins = [{'llmstxt': {'base_url': 'https://www.k8gb.io/latest/'}}]
        tag = {'nav': [{'Home': 'index.md'}]}
        env = {k: v for k, v in os.environ.items() if k != 'SITE_URL_BASE'}
        with patch.object(versions, 'ROOT', root), \
                patch.object(versions, 'read_yaml', side_effect=[tag, plugins]), \
                patch.dict(os.environ, env, clear=True):
            versions.prepare_version(tree, 'v0.20.0', False)

        self.assertFalse((docs / 'index.md').is_symlink())
        self.assertEqual((docs / 'index.md').read_text(encoding='utf-8'), '[intro](intro.md)\n')
        crossplane = docs / 'crossplane_globalapp.md'
        self.assertFalse(crossplane.is_symlink())
        self.assertIn('](examples/crossplane/globalapp/assets/',
                      crossplane.read_text(encoding='utf-8'))
        self.assertEqual((target / 'README.md').read_text(encoding='utf-8'), original)

        cfg = json.loads((tree / 'mkdocs.yml').read_text(encoding='utf-8'))
        self.assertEqual(cfg['site_url'], 'https://www.k8gb.io/v0.20.0/')
        self.assertEqual(cfg['plugins'][0]['llmstxt']['base_url'], 'https://www.k8gb.io/v0.20.0/')


class RebuildTest(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.pages = Path(tmp.name)
        self.releases = {'v1.1.0': True, 'v1.0.0': False}
        for release in self.releases:
            self.render(release, False, self.pages / release)
        (self.pages / 'latest').symlink_to('v1.1.0')
        (self.pages / 'index.yaml').write_text('charts', encoding='utf-8')
        builder = patch.object(versions, 'build_version', side_effect=self.render)
        self.addCleanup(builder.stop)
        self.build = builder.start()

    @staticmethod
    def render(version, latest, output):
        (output / 'blog').mkdir(parents=True)
        for name in ('index.html', 'blog/index.html'):
            (output / name).write_text('<div data-md-component="search"></div>', encoding='utf-8')
        (output / 'guide.html').write_text('<h2 id="start">Guide</h2>', encoding='utf-8')
        (output / 'search.json').write_text(json.dumps({'version': version}), encoding='utf-8')
        for name in ('llms.txt', 'llms-full.txt'):
            (output / name).touch()

    def test_only_release_directories_are_replaced(self):
        (self.pages / 'latest/stale.css').touch()
        versions.rebuild(self.pages, self.releases)
        self.assertEqual([call.args[:2] for call in self.build.call_args_list], list(self.releases.items()))
        self.assertFalse((self.pages / 'v1.1.0/stale.css').exists())
        self.assertEqual((self.pages / 'latest').readlink(), Path('v1.1.0'))
        self.assertEqual((self.pages / 'index.yaml').read_text(encoding='utf-8'), 'charts')

    def test_lost_page_or_heading_leaves_all_releases_intact(self):
        marker = self.pages / 'v1.1.0/existing.css'
        marker.touch()
        old = self.pages / 'v1.0.0'
        (old / 'guide.html').write_text('<h2 id="prior">Guide</h2>', encoding='utf-8')
        (old / 'other.html').touch()
        with self.assertRaisesRegex(versions.DocsBuildError, 'guide.html#prior') as error:
            versions.rebuild(self.pages, self.releases)
        self.assertIn('other.html', str(error.exception))
        self.assertTrue(marker.exists())
        self.assertTrue((old / 'other.html').exists())

    def test_rejects_non_release_paths_and_symlinks(self):
        (self.pages / 'v2.0.0').symlink_to('v1.1.0')
        for name in ('master', 'latest', 'v1.0.0/..', '../outside', 'v2.0.0'):
            with self.subTest(name=name), self.assertRaises(versions.DocsBuildError):
                versions.rebuild(self.pages, {name: False})
        self.build.assert_not_called()

    def test_strict_build_without_search_is_rejected(self):
        release = self.pages / 'v1.1.0'
        (release / 'blog/index.html').write_text('<header></header>', encoding='utf-8')
        with self.assertRaisesRegex(versions.DocsBuildError, 'missing search control in blog/index.html'):
            versions.validate_site(self.pages / 'v1.0.0', release)
