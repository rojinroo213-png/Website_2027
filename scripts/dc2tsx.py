"""Convert Claude Design .dc.html artboards into React client components.

Usage: python3 scripts/dc2tsx.py design design/image-map.json

Each <Name>.dc.html becomes components/pages/<Name>.tsx. The template holes
({{ path }}), <sc-for> and <sc-if> become JSX; the DCLogic class is kept and
driven by React state.
"""
import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path

ROUTES = {
    'Main': '/', 'Portfolio': '/portfolio', 'Starcks': '/work/starcks', 'Mellow': '/work/mellow',
    'Lumen': '/work/lumen', 'Miya': '/work/miya', 'Alibrandi': '/work/alibrandi',
    'Giorgelle': '/work/giorgelle', 'Aura': '/work/aura', 'Deriv': '/work/deriv',
    'Safarestan': '/work/safarestan',
    'About': '/about', 'Contact': '/contact', 'Beyond': '/beyond-design', 'Privacy': '/privacy',
}
TRANS_ATTRS = {'alt', 'title', 'aria-label', 'placeholder'}
STRINGS = set()  # every English string the pages can show, for the translation dictionary
VOID = {'img', 'br', 'hr', 'input', 'meta', 'link', 'source', 'col', 'wbr'}
HOLE = re.compile(r'\{\{\s*([^}]+?)\s*\}\}')
ATTR = re.compile(r'([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|\'([^\']*)\'|([^\s>]+)))?')
RENAME = {'class': 'className', 'for': 'htmlFor', 'tabindex': 'tabIndex', 'xlink:href': 'xlinkHref',
          'readonly': 'readOnly', 'maxlength': 'maxLength', 'autocomplete': 'autoComplete',
          'srcset': 'srcSet', 'crossorigin': 'crossOrigin', 'colspan': 'colSpan', 'rowspan': 'rowSpan',
          'autoplay': 'autoPlay', 'playsinline': 'playsInline'}


class Node:
    def __init__(self, tag, attrs):
        self.tag, self.attrs, self.children = tag, attrs, []


class Parser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = Node('#root', [])
        self.stack = [self.root]

    def _attrs(self):
        raw = self.get_starttag_text()
        body = re.sub(r'^<\s*[^\s>/]+', '', raw).rstrip('>').rstrip('/')
        out = []
        for m in ATTR.finditer(body):
            name = m.group(1)
            val = next((g for g in m.groups()[1:] if g is not None), None)
            if val is not None:
                val = (val.replace('&quot;', '"').replace('&#39;', "'").replace('&lt;', '<')
                       .replace('&gt;', '>').replace('&amp;', '&'))
            out.append((name, val))
        return out

    def handle_starttag(self, tag, _):
        n = Node(tag, self._attrs())
        self.stack[-1].children.append(n)
        if tag not in VOID:
            self.stack.append(n)

    def handle_startendtag(self, tag, _):
        self.stack[-1].children.append(Node(tag, self._attrs()))

    def handle_endtag(self, tag):
        for i in range(len(self.stack) - 1, 0, -1):
            if self.stack[i].tag == tag:
                del self.stack[i:]
                return

    def handle_data(self, data):
        self.stack[-1].children.append(data)


def camel(name):
    if name.startswith(('aria-', 'data-')) or '-' not in name:
        return name
    head, *rest = name.split('-')
    return head + ''.join(p[:1].upper() + p[1:] for p in rest)


class Emitter:
    def __init__(self, images):
        self.images = images
        self.scope = []  # list of (name, idxvar)
        self.uses_link = False
        self.sections = []

    def img(self, s):
        def blob(m):
            return self.images['blob'][m.group(1)]

        def new(m):
            return self.images['new'][m.group(1)]
        s = re.sub(r'/_blob/([0-9a-f]{32})', blob, s)
        return re.sub(r'/_new/([\w.-]+)', new, s)

    def expr(self, path):
        path = path.strip()
        if path in ('true', 'false'):
            return path
        head, _, rest = path.partition('.')
        for name, idx in reversed(self.scope):
            if head == name:
                return path
            if head == '$index':
                return idx
        return 'v.' + path

    def value(self, raw):
        """Attribute or style value with holes -> JS expression string."""
        raw = self.img(raw)
        holes = list(HOLE.finditer(raw))
        if not holes:
            return json.dumps(raw)
        if len(holes) == 1 and holes[0].span() == (0, len(raw)):
            return self.expr(holes[0].group(1))
        out, last = '`', 0
        for h in holes:
            out += raw[last:h.start()].replace('\\', '\\\\').replace('`', '\\`').replace('${', '\\${')
            out += '${' + self.expr(h.group(1)) + '}'
            last = h.end()
        return out + raw[last:].replace('\\', '\\\\').replace('`', '\\`') + '`'

    def style(self, raw):
        parts, depth, cur = [], 0, ''
        for ch in raw:
            if ch == '(':
                depth += 1
            elif ch == ')':
                depth -= 1
            if ch == ';' and depth == 0:
                parts.append(cur)
                cur = ''
            else:
                cur += ch
        parts.append(cur)
        props = []
        for p in parts:
            if ':' not in p:
                continue
            k, _, val = p.partition(':')
            k, val = k.strip(), val.strip()
            if not k:
                continue
            key = json.dumps(k) if k.startswith('--') else camel(k)
            props.append(f'{key}: {self.value(val)}')
        obj = '{ ' + ', '.join(props) + ' }'
        if any(p.startswith('"--') for p in props):
            return '{' + obj + ' as CSSProperties}'
        return '{' + obj + '}'

    def attrs(self, node):
        out = []
        for name, val in node.attrs:
            if name.startswith('hint-') or name.startswith('data-dc'):
                continue
            jname = RENAME.get(name.lower(), camel(name) if not name.startswith(('on',)) else name)
            if val is None:
                out.append(jname)
                continue
            if jname == 'style':
                out.append('style=' + self.style(val))
                continue
            if jname == 'href' and val.endswith('.dc.html'):
                out.append(f'href={json.dumps(ROUTES[val[:-8]])}')
                continue
            if jname == 'href' and HOLE.fullmatch(val.strip()):
                out.append(f'href={{route({self.expr(HOLE.fullmatch(val.strip()).group(1))})}}')
                continue
            if jname == 'tabIndex' and val.strip().lstrip('-').isdigit():
                out.append(f'tabIndex={{{int(val)}}}')
                continue
            if name.lower() in TRANS_ATTRS:
                if not HOLE.search(val):
                    STRINGS.add(val.strip())
                out.append(f'{jname}={{tr({self.value(val)})}}')
                continue
            out.append(f'{jname}={{{self.value(val)}}}')
        return out

    def text(self, s):
        s = re.sub(r'\s+', ' ', s)
        if not s:
            return ''
        out, last = '', 0
        for h in HOLE.finditer(s):
            out += self.lit(s[last:h.start()]) + '{tr(' + self.expr(h.group(1)) + ')}'
            last = h.end()
        return out + self.lit(s[last:])

    @staticmethod
    def lit(s):
        if not s:
            return ''
        if s.strip() == '':
            return '{' + json.dumps(s) + '}'
        STRINGS.add(s.strip())
        return '{tr(' + json.dumps(s, ensure_ascii=False) + ')}'

    def node(self, n, ind):
        pad = '  ' * ind
        if isinstance(n, str):
            t = self.text(n)
            return pad + t if t else ''
        if n.tag == 'x-section':
            name = dict(n.attrs)['name']
            if name not in self.sections:
                self.sections.append(name)
            return f'{pad}<{name} />'
        if n.tag == 'sc-for':
            a = dict(n.attrs)
            lst = self.expr(HOLE.fullmatch(a['list'].strip()).group(1))
            name = a.get('as', 'item')
            idx = f'i{len(self.scope)}'
            self.scope.append((name, idx))
            inner = self.children(n, ind + 2)
            self.scope.pop()
            return (f'{pad}{{({lst} ?? []).map(({name}: any, {idx}: number) => (\n'
                    f'{pad}  <Fragment key={{{idx}}}>\n{inner}\n{pad}  </Fragment>\n{pad}))}}')
        if n.tag == 'sc-if':
            a = dict(n.attrs)
            cond = self.expr(HOLE.fullmatch(a['value'].strip()).group(1))
            inner = self.children(n, ind + 1)
            return f'{pad}{{on({cond}) && (\n{pad}  <>\n{inner}\n{pad}  </>\n{pad})}}'
        tag = n.tag
        if tag == 'a' and any(k == 'href' and v and (v.endswith('.dc.html') or v.startswith('{{')) for k, v in n.attrs):
            tag = 'Link'
            self.uses_link = True
        at = self.attrs(n)
        open_ = f'<{tag}' + (' ' + ' '.join(at) if at else '')
        if n.tag in VOID or not n.children:
            return f'{pad}{open_} />'
        inner = self.children(n, ind + 1)
        return f'{pad}{open_}>\n{inner}\n{pad}</{tag}>'

    def children(self, n, ind):
        parts = [self.node(c, ind) for c in n.children]
        return '\n'.join(p for p in parts if p.strip())


def convert(path, images):
    src = path.read_text()
    p = Parser()
    p.feed(src)

    def find(n, tag):
        if isinstance(n, Node):
            if n.tag == tag:
                return n
            for c in n.children:
                r = find(c, tag)
                if r:
                    return r
    xdc = find(p.root, 'x-dc')
    helmet = find(xdc, 'helmet')
    css = ''
    if helmet:
        for c in helmet.children:
            if isinstance(c, Node) and c.tag == 'style':
                css += ''.join(x for x in c.children if isinstance(x, str))
        xdc.children.remove(helmet)
    em = Emitter(images)
    css = em.img(css).strip()
    body = em.children(xdc, 3)
    m = re.search(r'<script type="text/x-dc"[^>]*>([\s\S]*?)</script>', src)
    logic = m.group(1).strip() if m else 'class Component extends DCLogic { renderVals() { return {}; } }'
    logic = re.sub(r"B\('([0-9a-f]{32})'\)", lambda mm: json.dumps(images['blob'][mm.group(1)]), logic)
    logic = re.sub(r"const B = \(h\) => '/_blob/' \+ h;\n\s*", '', logic)
    logic = em.img(logic)
    logic = logic.replace('class Component extends DCLogic', 'class Logic extends DCLogic')
    logic = re.sub(r'renderVals\(\)', 'renderVals(): any', logic, count=1)
    name = path.name.split('.')[0]
    react = 'Fragment, type CSSProperties' if 'as CSSProperties' in body else 'Fragment'
    imports = ["'use client';", '', "import { " + react + " } from 'react';"]
    if em.uses_link:
        imports.append("import Link from '@/lib/SmartLink';")
    for sec in em.sections:
        imports.append(f"import {sec} from '@/components/sections/{sec}';")
    helpers = ['DCLogic'] + [h for h in ('on', 'route') if h + '(' in body] + ['useLogic']
    imports.append('import { ' + ', '.join(helpers) + " } from '@/lib/dc';")
    use = '  const v = useLogic(Logic);' if 'v.' in body else '  useLogic(Logic);'
    use += '\n  const tr = useT();'
    imports.append("import { useT } from '@/lib/i18n';")
    for m in re.finditer(r"'((?:[^'\\\n]|\\.)*)'|\"((?:[^\"\\\n]|\\.)*)\"", logic):
        v = (m.group(1) if m.group(1) is not None else m.group(2)).replace("\\'", "'").replace('\\"', '"')
        if re.search(r'[A-Za-z]{2}', v) and not re.match(r'^(/|#|https?:|mailto:|rgba?\(|[a-z-]+\.dc\.html$)', v) and not re.fullmatch(r'[a-z0-9_.-]+', v) and 'px' not in v:
            STRINGS.add(v.strip())
    return '\n'.join(imports) + f'''

/* Page logic, ported from the design mockup. */
{logic}

const css = {json.dumps(css)};

export default function {name}Page() {{
{use}
  return (
    <>
      <style dangerouslySetInnerHTML={{{{ __html: css }}}} />
{body}
    </>
  );
}}
'''


if __name__ == '__main__':
    src_dir = Path(sys.argv[1])
    images = json.loads(Path(sys.argv[2]).read_text())
    out = Path('components/pages')
    out.mkdir(parents=True, exist_ok=True)
    for f in sorted(src_dir.glob('*.dc.html')):
        (out / (f.name.split('.')[0] + '.tsx')).write_text(convert(f, images))
        print('wrote', f.name)
    Path('design/strings.json').write_text(json.dumps(sorted(STRINGS), ensure_ascii=False, indent=1))
    print(len(STRINGS), 'strings')
