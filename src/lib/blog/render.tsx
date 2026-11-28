import { evaluate } from '@mdx-js/mdx';
import * as runtime from 'react/jsx-runtime';
import remarkGfm from 'remark-gfm';
import { remarkPolishTypography } from './remark-polish-typography';

/** Compiles an MDX body into a React element (server only). */
export async function renderMdx(source: string) {
  const { default: Content } = await evaluate(source, {
    ...runtime,
    remarkPlugins: [remarkGfm, remarkPolishTypography],
  });
  return <Content />;
}
