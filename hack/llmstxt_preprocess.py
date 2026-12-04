"""
mkdocs-llmstxt preprocess hook: add an llms.txt pointer for AI agents to the
Markdown copy of every docs page. The HTML pages get the same pointer from
overrides/main.html. This file lives outside docs/ so it isn't published.
"""

LLMS_TXT_URL = 'https://www.k8gb.io/latest/llms.txt'


def preprocess(soup, output):
    """
    Put the pointer right after a leading H1, otherwise at the top of the page.
    """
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
