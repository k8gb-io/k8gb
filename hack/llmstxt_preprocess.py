"""
llms.txt preprocess hook: add an llms.txt pointer for AI agents to the
Markdown copy of every docs page. The HTML pages get the same pointer from
overrides/main.html. This file lives outside docs/ so it isn't published.

It works with both docs builders, so it keeps working after the Zensical move:
- mkdocs-llmstxt passes a BeautifulSoup tree and reads the same tree back.
- Zensical passes the page as an HTML string and uses the string returned.
  BeautifulSoup isn't installed there, so that path is plain string handling.
"""
import re

LLMS_TXT_URL = 'https://www.k8gb.io/latest/llms.txt'
HINT = ('<blockquote>For AI agents: the complete k8gb documentation index is at '
        f'<a href="{LLMS_TXT_URL}">{LLMS_TXT_URL}</a>.</blockquote>')
LEADING_H1 = re.compile(r'\A\s*<h1\b[^>]*>.*?</h1>', re.DOTALL | re.IGNORECASE)


def preprocess(page, output):
    """
    Put the pointer right after a leading H1, otherwise at the top of the page.
    """
    if isinstance(page, str):
        return add_hint_to_html(page)
    add_hint_to_soup(page)
    return None


def add_hint_to_html(html):
    leading_h1 = LEADING_H1.match(html)
    if leading_h1:
        return html[:leading_h1.end()] + HINT + html[leading_h1.end():]
    return HINT + html


def add_hint_to_soup(soup):
    hint = soup.new_tag('blockquote')
    hint.append('For AI agents: the complete k8gb documentation index is at ')
    link = soup.new_tag('a', href=LLMS_TXT_URL)
    link.string = LLMS_TXT_URL
    hint.append(link)
    hint.append('.')

    first_tag = next((element for element in soup.contents if element.name), None)
    if first_tag is not None and first_tag.name == 'h1':
        first_tag.insert_after(hint)
    else:
        soup.insert(0, hint)
