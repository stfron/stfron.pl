import { describe, expect, it, vi } from 'vitest';
import { projects } from '@content/projects';
import { buildStack, techRegistry } from './tech';

describe('buildStack', () => {
  it('sorts technologies by number of projects, ties by first appearance', () => {
    const stack = buildStack([{ stack: ['b', 'a'] }, { stack: ['c', 'a'] }, { stack: ['c'] }], {
      a: { label: 'A' },
      b: { label: 'B' },
      c: { label: 'C' },
    });
    expect(stack.map((s) => [s.key, s.count])).toEqual([
      ['a', 2],
      ['c', 2],
      ['b', 1],
    ]);
  });

  it('counts a technology once per project', () => {
    const stack = buildStack([{ stack: ['a', 'a'] }], { a: { label: 'A' } });
    expect(stack[0]?.count).toBe(1);
  });

  it('keeps unknown technologies as a plain chip and warns', () => {
    const warn = vi.fn();
    const stack = buildStack([{ stack: ['rust'] }], {}, warn);
    expect(stack).toEqual([{ key: 'rust', count: 1, tech: { label: 'rust' }, known: false }]);
    expect(warn).toHaveBeenCalledOnce();
  });

  it('knows every technology used by the real projects', () => {
    const warn = vi.fn();
    const stack = buildStack(projects, techRegistry, warn);
    expect(warn).not.toHaveBeenCalled();
    expect(stack.map((s) => s.key)).toEqual(['nextjs', 'laravel', 'php', 'filament', 'csharp']);
  });
});
