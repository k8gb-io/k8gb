"""
Tests for hack/docs_build.py. Run with: make docs-test
"""
import json
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

import docs_build


def make_docs_tree(root, readme='# k8gb\n'):
    """A minimal copy of the k8gb layout: docs/ pages that are symlinks to real files."""
    (root / 'docs' / 'examples' / 'crossplane' / 'globalapp').mkdir(parents=True)
    (root / 'README.md').write_text(readme, encoding='utf-8')
    (root / 'CONTRIBUTING.md').write_text('See [local](docs/local.md).\n', encoding='utf-8')
    (root / 'docs' / 'examples' / 'crossplane' / 'globalapp' / 'README.md').write_text(
        '![diagram](assets/flow.png)\n', encoding='utf-8')
    (root / 'docs' / 'index.md').symlink_to('../README.md')
    (root / 'docs' / 'CONTRIBUTING.md').symlink_to('../CONTRIBUTING.md')
    (root / 'docs' / 'crossplane_globalapp.md').symlink_to('examples/crossplane/globalapp/README.md')


class FixRootDocsLinksTest(unittest.TestCase):

    def test_drops_docs_prefix_and_keeps_fragment(self):
        markdown = '[intro](docs/intro.md) and [traces](docs/traces.md#otel-setup)'
        self.assertEqual(docs_build.fix_root_docs_links(markdown),
                         '[intro](intro.md) and [traces](traces.md#otel-setup)')

    def test_leaves_other_links_alone(self):
        markdown = ('[site](https://www.k8gb.io/docs/intro.md) [adr](adr/0001.md) '
                    '[nested](docs/examples/a.md) [image](docs/images/logo.svg)')
        self.assertEqual(docs_build.fix_root_docs_links(markdown), markdown)

    def test_is_idempotent(self):
        once = docs_build.fix_root_docs_links('[intro](docs/intro.md)')
        self.assertEqual(docs_build.fix_root_docs_links(once), once)


class FixCrossplaneAssetsTest(unittest.TestCase):

    def test_points_sibling_assets_at_the_example_folder(self):
        self.assertEqual(docs_build.fix_crossplane_assets('![flow](assets/flow.png)'),
                         '![flow](examples/crossplane/globalapp/assets/flow.png)')

    def test_is_idempotent(self):
        once = docs_build.fix_crossplane_assets('![flow](assets/flow.png)')
        self.assertEqual(docs_build.fix_crossplane_assets(once), once)


class PrepareAndRestoreTest(unittest.TestCase):

    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.root = Path(self.tmp.name)

    def tearDown(self):
        self.tmp.cleanup()

    def test_prepare_rewrites_the_real_files_and_keeps_the_symlinks(self):
        make_docs_tree(self.root, readme='Read [intro](docs/intro.md).\n')

        docs_build.prepare(self.root)

        self.assertTrue((self.root / 'docs' / 'index.md').is_symlink())
        self.assertEqual((self.root / 'README.md').read_text(encoding='utf-8'),
                         'Read [intro](intro.md).\n')
        self.assertEqual((self.root / 'CONTRIBUTING.md').read_text(encoding='utf-8'),
                         'See [local](local.md).\n')
        crossplane = self.root / 'docs' / 'examples' / 'crossplane' / 'globalapp' / 'README.md'
        self.assertEqual(crossplane.read_text(encoding='utf-8'),
                         '![diagram](examples/crossplane/globalapp/assets/flow.png)\n')

    def test_restore_puts_back_uncommitted_edits_byte_for_byte(self):
        original = b'# k8gb\r\nWork in progress [intro](docs/intro.md)\r\nno newline at end'
        make_docs_tree(self.root)
        (self.root / 'README.md').write_bytes(original)

        docs_build.prepare(self.root)
        self.assertNotEqual((self.root / 'README.md').read_bytes(), original)
        docs_build.restore(self.root)

        self.assertEqual((self.root / 'README.md').read_bytes(), original)
        self.assertFalse((self.root / docs_build.BACKUP_DIR).exists())

    def test_prepare_keeps_line_endings(self):
        make_docs_tree(self.root)
        (self.root / 'README.md').write_bytes(b'[intro](docs/intro.md)\r\n')

        docs_build.prepare(self.root)

        self.assertEqual((self.root / 'README.md').read_bytes(), b'[intro](intro.md)\r\n')

    def test_prepare_rolls_back_earlier_writes_if_a_later_one_fails(self):
        original = 'Uncommitted [intro](docs/intro.md)\n'
        make_docs_tree(self.root, readme=original)
        readme = self.root / 'README.md'
        readme.chmod(0o640)
        replace = Path.replace

        def fail_second_replace(staged, target):
            if target.name == 'CONTRIBUTING.md':
                raise OSError('cannot replace file')
            return replace(staged, target)

        with patch.object(Path, 'replace', fail_second_replace):
            with self.assertRaisesRegex(OSError, 'cannot replace file'):
                docs_build.prepare(self.root)

        self.assertEqual(readme.read_text(encoding='utf-8'), original)
        self.assertEqual(readme.stat().st_mode & 0o777, 0o640)
        self.assertFalse((self.root / docs_build.BACKUP_DIR).exists())

    def test_restore_can_retry_after_a_partial_write(self):
        original = 'Uncommitted [intro](docs/intro.md)\n'
        make_docs_tree(self.root, readme=original)
        docs_build.prepare(self.root)
        readme = self.root / 'README.md'
        prepared = readme.read_bytes()
        write = Path.write_bytes

        def short_write(path, data):
            write(path, data[:3])
            raise OSError('disk full')

        with patch.object(Path, 'write_bytes', short_write):
            with self.assertRaisesRegex(OSError, 'disk full'):
                docs_build.restore(self.root)

        self.assertEqual(readme.read_bytes(), prepared)
        self.assertTrue((self.root / docs_build.BACKUP_DIR).exists())
        self.assertEqual(docs_build.restore(self.root), [])
        self.assertEqual(readme.read_text(encoding='utf-8'), original)
        self.assertFalse((self.root / docs_build.BACKUP_DIR).exists())

    def test_prepare_refuses_to_run_twice_without_restore(self):
        make_docs_tree(self.root, readme='[intro](docs/intro.md)\n')
        docs_build.prepare(self.root)

        with self.assertRaisesRegex(docs_build.DocsBuildError, 'restore'):
            docs_build.prepare(self.root)

        docs_build.restore(self.root)
        self.assertEqual((self.root / 'README.md').read_text(encoding='utf-8'),
                         '[intro](docs/intro.md)\n')

    def test_prepare_fails_on_a_missing_page_and_changes_nothing(self):
        make_docs_tree(self.root, readme='[intro](docs/intro.md)\n')
        (self.root / 'docs' / 'crossplane_globalapp.md').unlink()

        with self.assertRaisesRegex(docs_build.DocsBuildError, 'crossplane_globalapp.md'):
            docs_build.prepare(self.root)

        self.assertEqual((self.root / 'README.md').read_text(encoding='utf-8'),
                         '[intro](docs/intro.md)\n')
        self.assertFalse((self.root / docs_build.BACKUP_DIR).exists())

    def test_prepare_fails_on_a_page_it_cannot_read_and_changes_nothing(self):
        make_docs_tree(self.root, readme='[intro](docs/intro.md)\n')
        (self.root / 'CONTRIBUTING.md').write_bytes(b'caf\xe9 [local](docs/local.md)\n')

        with self.assertRaisesRegex(docs_build.DocsBuildError, 'CONTRIBUTING.md'):
            docs_build.prepare(self.root)

        self.assertEqual((self.root / 'README.md').read_text(encoding='utf-8'),
                         '[intro](docs/intro.md)\n')
        self.assertFalse((self.root / docs_build.BACKUP_DIR).exists())

    def test_restore_after_a_failed_prepare_keeps_newer_edits(self):
        make_docs_tree(self.root)
        (self.root / 'README.md').write_bytes(b'caf\xe9\n')
        with self.assertRaises(docs_build.DocsBuildError):
            docs_build.prepare(self.root)
        (self.root / 'README.md').write_text('Fixed, and a new paragraph.\n', encoding='utf-8')

        docs_build.restore(self.root)

        self.assertEqual((self.root / 'README.md').read_text(encoding='utf-8'),
                         'Fixed, and a new paragraph.\n')

    def test_restore_leaves_a_file_alone_when_prepare_stopped_before_rewriting_it(self):
        make_docs_tree(self.root, readme='[intro](docs/intro.md)\n')
        docs_build.prepare(self.root)
        (self.root / 'README.md').write_text('[intro](docs/intro.md)\n', encoding='utf-8')

        warnings = docs_build.restore(self.root)

        self.assertEqual((self.root / 'README.md').read_text(encoding='utf-8'),
                         '[intro](docs/intro.md)\n')
        self.assertEqual(warnings, [])

    def test_restore_keeps_edits_made_after_prepare_and_puts_the_links_back(self):
        make_docs_tree(self.root, readme='# k8gb\n[intro](docs/intro.md)\nOld paragraph.\n')
        docs_build.prepare(self.root)
        # For example, README.md edited while `make docs-serve` was running.
        (self.root / 'README.md').write_text(
            'New first line.\n# k8gb\n[intro](intro.md)\nNew paragraph.\n', encoding='utf-8')

        warnings = docs_build.restore(self.root)

        self.assertEqual((self.root / 'README.md').read_text(encoding='utf-8'),
                         'New first line.\n# k8gb\n[intro](docs/intro.md)\nNew paragraph.\n')
        self.assertEqual(warnings, [])
        self.assertFalse((self.root / docs_build.BACKUP_DIR).exists())

    def test_restore_names_edited_lines_that_had_rewritten_links(self):
        make_docs_tree(self.root, readme='[intro](docs/intro.md)\n[local](docs/local.md)\n')
        docs_build.prepare(self.root)
        (self.root / 'README.md').write_text(
            'Read [intro](intro.md) first.\n[local](local.md)\n', encoding='utf-8')

        warnings = docs_build.restore(self.root)

        self.assertEqual((self.root / 'README.md').read_text(encoding='utf-8'),
                         'Read [intro](intro.md) first.\n[local](docs/local.md)\n')
        self.assertEqual(len(warnings), 1)
        self.assertIn('README.md line 1', warnings[0])
        self.assertFalse((self.root / docs_build.BACKUP_DIR).exists())

    def test_restore_keeps_line_endings_when_merging_edits(self):
        make_docs_tree(self.root, readme='[intro](docs/intro.md)\r\nOld.\r\n')
        docs_build.prepare(self.root)
        (self.root / 'README.md').write_bytes(b'[intro](intro.md)\r\nNew.\r\n')

        docs_build.restore(self.root)

        self.assertEqual((self.root / 'README.md').read_bytes(), b'[intro](docs/intro.md)\r\nNew.\r\n')

    def test_restore_without_a_backup_does_nothing(self):
        make_docs_tree(self.root, readme='[intro](docs/intro.md)\n')

        docs_build.restore(self.root)

        self.assertEqual((self.root / 'README.md').read_text(encoding='utf-8'),
                         '[intro](docs/intro.md)\n')


class SyncSearchTest(unittest.TestCase):

    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.build = Path(tmp.name)
        self.release = self.build / 'v1.0.0'
        self.release.mkdir()
        self.target = self.release / 'search.json'
        self.blog = {'location': 'blog/new/', 'title': 'New post', 'level': 1}
        fresh = {'config': {'lang': ['en']}, 'items': [{'location': 'master-only/'}, self.blog]}
        (self.build / 'search.json').write_text(json.dumps(fresh), encoding='utf-8')

    def test_material_uses_release_docs_and_leaves_the_original_index_intact(self):
        material = self.release / 'search' / 'search_index.json'
        material.parent.mkdir()
        original = json.dumps({'docs': [
            {'location': '', 'title': 'Home', 'text': 'Old release'},
            {'location': '#intro', 'title': 'Intro', 'text': 'Welcome', 'tags': ['guide']},
            {'location': 'blog/old/', 'title': 'Old post', 'text': ''},
        ]}).encode()
        material.write_bytes(original)
        docs_build.sync_search(self.build, self.release)
        first = self.target.read_bytes()
        docs_build.sync_search(self.build, self.release)

        self.assertEqual(self.target.read_bytes(), first)
        self.assertEqual(material.read_bytes(), original)
        index = json.loads(first)
        self.assertEqual(index['config'], {'lang': ['en']})
        self.assertEqual(index['items'], [
            {'location': '', 'title': 'Home', 'text': 'Old release', 'level': 1,
             'path': ['Home'], 'tags': []},
            {'location': '#intro', 'title': 'Intro', 'text': 'Welcome', 'level': 2,
             'path': ['Home'], 'tags': ['guide']},
            self.blog,
        ])

    def test_zensical_keeps_release_entries_and_replaces_stale_blog_results(self):
        doc = {'location': 'release-only/', 'title': 'Release guide', 'path': ['Guide']}
        index = {'config': {'lang': ['fr']}, 'items': [doc, {'location': 'blog/old/#section'}]}
        self.target.write_text(json.dumps(index), encoding='utf-8')

        docs_build.sync_search(self.build, self.release)
        docs_build.sync_search(self.build, self.release)

        self.assertEqual(json.loads(self.target.read_bytes()),
                         {'config': index['config'], 'items': [doc, self.blog]})


class FixLlmsTxtTest(unittest.TestCase):

    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.site = Path(self.tmp.name)

    def tearDown(self):
        self.tmp.cleanup()

    def test_unwraps_angle_bracket_links(self):
        self.assertEqual(
            docs_build.fix_llmstxt_links('- [Home](<https://www.k8gb.io/latest/index.md>)\n'),
            '- [Home](https://www.k8gb.io/latest/index.md)\n')

    def test_leaves_plain_links_and_urls_with_spaces_alone(self):
        text = ('- [Home](https://www.k8gb.io/latest/index.md)\n'
                '- [Odd](<https://example.com/a page.md>)\n')
        self.assertEqual(docs_build.fix_llmstxt_links(text), text)

    def test_fix_llmstxt_rewrites_each_site_and_skips_sites_without_the_file(self):
        with_file = self.site / 'master'
        without_file = self.site / 'v0.16.0'
        with_file.mkdir()
        without_file.mkdir()
        (with_file / 'llms.txt').write_text('- [Home](<https://www.k8gb.io/latest/index.md>)\n',
                                            encoding='utf-8')

        docs_build.fix_llmstxt([with_file, without_file])

        self.assertEqual((with_file / 'llms.txt').read_text(encoding='utf-8'),
                         '- [Home](https://www.k8gb.io/latest/index.md)\n')
        self.assertFalse((without_file / 'llms.txt').exists())


class CheckSiteTest(unittest.TestCase):

    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.site = Path(self.tmp.name)
        (self.site / 'llms.txt').write_text('- [Home](https://www.k8gb.io/latest/index.md)\n')
        (self.site / 'llms-full.txt').write_text('# k8gb\n')
        (self.site / 'index.html').write_text('<a href="intro/">Getting started</a>')

    def tearDown(self):
        self.tmp.cleanup()

    def test_a_good_site_has_no_problems(self):
        self.assertEqual(docs_build.check_site(self.site), [])

    def test_reports_missing_llms_files(self):
        (self.site / 'llms.txt').unlink()
        (self.site / 'llms-full.txt').unlink()

        problems = docs_build.check_site(self.site)

        self.assertEqual(len(problems), 2)
        self.assertIn('llms.txt', problems[0])
        self.assertIn('llms-full.txt', problems[1])

    def test_reports_unrewritten_homepage_links(self):
        (self.site / 'index.html').write_text('<a href="docs/intro.md">Getting started</a>')

        self.assertIn('href="docs/', docs_build.check_site(self.site)[0])

    def test_reports_angle_bracket_links_left_in_llms_txt(self):
        (self.site / 'llms.txt').write_text('- [Home](<https://www.k8gb.io/latest/index.md>)\n')

        self.assertIn('llms.txt', docs_build.check_site(self.site)[0])


if __name__ == '__main__':
    unittest.main()
