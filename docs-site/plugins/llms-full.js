// Writes build/llms-full.txt: every docs page as plain markdown, in sidebar
// order, each headed by its URL. AI assistants and answer engines read one
// file instead of crawling fifty pages, and the text is the docs' own, so it
// can never drift from them. llms.txt (in static/) is the short index.

const fs = require('fs');
const path = require('path');

const docsDir = path.join(__dirname, '..', 'docs');

function sidebarIds(items) {
  return items.flatMap((item) => {
    if (typeof item === 'string') return [item];
    if (item.type === 'doc') return [item.id];
    if (item.items) return sidebarIds(item.items);
    return [];
  });
}

function readDoc(id) {
  for (const ext of ['.md', '.mdx']) {
    const file = path.join(docsDir, id + ext);
    if (fs.existsSync(file)) return fs.readFileSync(file, 'utf8');
  }
  throw new Error(`llms-full: no file for doc ${id}`);
}

// Front matter, MDX imports and exports, and <Head> blocks are page
// machinery, not text a reader needs.
function clean(source) {
  let frontMatter = {};
  let text = source.replace(/^---\n([\s\S]*?)\n---\n/, (_, block) => {
    for (const line of block.split('\n')) {
      const m = line.match(/^(\w+):\s*"?(.*?)"?$/);
      if (m) frontMatter[m[1]] = m[2];
    }
    return '';
  });
  text = text
    .replace(/^import .*$/gm, '')
    .replace(/^export const [\s\S]*?^\];$/gm, '')
    .replace(/<Head>[\s\S]*?<\/Head>/g, '')
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  return {frontMatter, text};
}

module.exports = function llmsFull(context) {
  return {
    name: 'llms-full',
    async postBuild({outDir}) {
      const sidebars = require(path.join(__dirname, '..', 'sidebars.js'));
      const site = context.siteConfig.url + context.siteConfig.baseUrl;
      const parts = [
        '# glyf documentation',
        '',
        '> glyf is an open-source build tool that turns SQL chart files (.ggsql) and dashboard YAML in a dbt project into static, reviewable charts and dashboards. This file is the full documentation as markdown; the index is ' +
          site + 'llms.txt.',
      ];
      for (const id of sidebarIds(sidebars.docsSidebar)) {
        const {frontMatter, text} = clean(readDoc(id));
        const slug = frontMatter.slug ? frontMatter.slug.replace(/^\//, '') : id;
        parts.push('', '---', '', `Source: ${site}docs/${slug}/`, '', text);
      }
      fs.writeFileSync(path.join(outDir, 'llms-full.txt'), parts.join('\n') + '\n');
    },
  };
};
