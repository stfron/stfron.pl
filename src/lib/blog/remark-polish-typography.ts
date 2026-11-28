import type { Root } from 'mdast';
import { visit } from 'unist-util-visit';
import { typo } from '../typography';

/** Remark plugin: Polish non-breaking spaces in all MDX text (code is skipped). */
export function remarkPolishTypography() {
  return (tree: Root) => {
    visit(tree, 'text', (node) => {
      node.value = typo(node.value);
    });
  };
}
