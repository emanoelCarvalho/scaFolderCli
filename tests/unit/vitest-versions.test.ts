import { describe, expect, it } from 'vitest';
import { VERSIONS as express } from '../../src/generator/frameworks/express/dependencies.js';
import { VERSIONS as nestjs } from '../../src/generator/frameworks/nestjs/dependencies.js';
import { VERSIONS as nextjs } from '../../src/generator/frameworks/nextjs/dependencies.js';
import { VERSIONS as svelte } from '../../src/generator/frameworks/svelte/dependencies.js';

/**
 * Vitest pulls `@vitejs/devtools-vitest` in as a peer, whose own `vitest: "*"`
 * peer resolves to the latest major. When a generated project sits on an older
 * major, npm 10 (bundled with Node 22) crashes resolving that peer set
 * (vitest-dev/vitest#11245), and the project does not install. Every framework
 * therefore has to move to a new Vitest major together, and the golden job on
 * Node 22 is what proves the major is still installable.
 */
describe('generated Vitest versions', () => {
  const tables = { express, nestjs, nextjs, svelte } as const;

  it('pins the same Vitest range in every framework', () => {
    const ranges = new Set(Object.values(tables).map((table) => table.vitest));
    expect([...ranges]).toEqual([express.vitest]);
  });

  it('keeps the coverage provider on the same range as Vitest', () => {
    for (const table of [express, nestjs, nextjs]) {
      expect(table['@vitest/coverage-v8']).toBe(table.vitest);
    }
  });

  it('declares vite, a peer of Vitest that Yarn does not install on its own', () => {
    for (const table of [express, nestjs, nextjs]) {
      expect(table.vite).toMatch(/^\^\d/);
    }
  });
});
