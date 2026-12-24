"""
Tests for hack/llmstxt_preprocess.py. Run with:
python3 -m unittest discover -s hack -p 'test_docs_llmstxt.py'
"""
import unittest

import llmstxt_preprocess as hook

try:
    from bs4 import BeautifulSoup
except ImportError:  # Zensical builds don't install BeautifulSoup
    BeautifulSoup = None


class ZensicalHtmlStringTest(unittest.TestCase):
    """Zensical passes each page as an HTML string and uses the string it gets back."""

    def test_puts_hint_right_after_leading_h1(self):
        heading = '<h1 id="intro">Intro<a class="headerlink" href="#intro">¶</a></h1>'
        result = hook.preprocess(f'{heading}\n<p>Body</p>', 'intro/index.md')
        self.assertTrue(result.startswith(f'{heading}<blockquote>For AI agents'))
        self.assertTrue(result.endswith('</blockquote>\n<p>Body</p>'))

    def test_puts_hint_first_without_leading_h1(self):
        result = hook.preprocess('<p>Body</p><h1>Later</h1>', 'blog/index.md')
        self.assertTrue(result.startswith('<blockquote>For AI agents'))
        self.assertTrue(result.endswith('</blockquote><p>Body</p><h1>Later</h1>'))

    def test_links_to_llms_txt(self):
        result = hook.preprocess('<p>Body</p>', 'index.md')
        self.assertIn(f'<a href="{hook.LLMS_TXT_URL}">{hook.LLMS_TXT_URL}</a>', result)


@unittest.skipIf(BeautifulSoup is None, 'BeautifulSoup comes with mkdocs-llmstxt only')
class MkDocsSoupTest(unittest.TestCase):
    """mkdocs-llmstxt passes a BeautifulSoup tree and reads the same tree back."""

    def top_level_tags(self, soup):
        return [element.name for element in soup.contents if element.name]

    def test_puts_hint_right_after_leading_h1(self):
        soup = BeautifulSoup('<h1>Intro</h1><p>Body</p>', 'html.parser')
        hook.preprocess(soup, 'intro/index.md')
        self.assertEqual(self.top_level_tags(soup), ['h1', 'blockquote', 'p'])

    def test_puts_hint_first_without_leading_h1(self):
        soup = BeautifulSoup('<p>Body</p><h1>Later</h1>', 'html.parser')
        hook.preprocess(soup, 'blog/index.md')
        self.assertEqual(self.top_level_tags(soup), ['blockquote', 'p', 'h1'])

    def test_both_builders_get_the_same_hint(self):
        soup = BeautifulSoup('<p>Body</p>', 'html.parser')
        hook.preprocess(soup, 'index.md')
        self.assertEqual(str(soup.blockquote), hook.preprocess('', 'index.md'))


if __name__ == '__main__':
    unittest.main()
