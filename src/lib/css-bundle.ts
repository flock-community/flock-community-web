// Bundles the CSS partials in src/styles into a single stylesheet.
//
// Partials are organized per component: base rules first, then @media blocks for the
// breakpoints. The bundle is emitted in tiers — all base rules (in partial order), then
// all max-width: 991px blocks, then 767px, then 479px — so responsive overrides always
// come after every base rule, regardless of which partial they live in.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import postcss from 'postcss';

const DIR = 'src/styles';
const PARTIALS = [
  'fonts', 'tokens', 'reset', 'base', 'layout',
  'nav', 'footer', 'buttons', 'tags', 'hero', 'cards', 'carousel',
  'events', 'network', 'video', 'community-days', 'richtext', 'misc',
  'motion', 'utilities',
];

// desktop-first breakpoints, in cascade order; any other @media stays in the base tier
const TIERS = ['(max-width: 991px)', '(max-width: 767px)', '(max-width: 479px)'];
const tierOf = (params: string) => TIERS.findIndex((t) => params.replace(/^screen and /, '') === t) + 1;

export function bundleCss(): string {
  const tiers: string[][] = [[], ...TIERS.map(() => [])];
  for (const name of PARTIALS) {
    const root = postcss.parse(readFileSync(join(DIR, `${name}.css`), 'utf8'), { from: `${name}.css` });
    const base: string[] = [];
    root.each((node) => {
      const tier = node.type === 'atrule' && node.name === 'media' ? tierOf(node.params) : 0;
      if (tier && node.type === 'atrule') tiers[tier].push((node.nodes ?? []).map(String).join('\n'));
      else base.push(String(node));
    });
    tiers[0].push(`/* ${name} */\n${base.join('\n')}`);
  }
  const css = [
    tiers[0].join('\n\n'),
    ...TIERS.map((t, i) => `@media screen and ${t} {\n${tiers[i + 1].join('\n')}\n}`),
  ].join('\n\n') + '\n';
  // relative to /assets/css/, so the bundle works under any path prefix
  return css.replace(/url\((["']?)\/assets\//g, 'url($1../');
}
