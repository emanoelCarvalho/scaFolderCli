import type { JsonObject } from '../../../fs/project-files.js';
import type { ProjectConfig } from '../../../config/schema.js';

/**
 * The single place package versions live for generated SvelteKit projects.
 *
 * `sv create` already supplies Svelte, SvelteKit, Vite, TypeScript, ESLint,
 * Prettier, Tailwind, Vitest and the Node adapter through its add-ons; this
 * table covers only what scafoldercli adds on top.
 */
export const VERSIONS = {
  zod: '^4.5.4',

  // Overrides the range the vitest add-on writes (^4.x). Vitest 4 pulls
  // `@vitejs/devtools-vitest` in as a peer, and its `vitest: "*"` peer
  // resolves to the latest major. npm 10, bundled with Node 22, crashes on that
  // peer set (vitest-dev/vitest#11245). Staying on the latest major avoids it.
  vitest: '^5.1.2',
} as const satisfies Record<string, string>;

type PackageName = keyof typeof VERSIONS;

function pick(...names: PackageName[]): JsonObject {
  return Object.fromEntries(names.map((name) => [name, VERSIONS[name]]));
}

export interface DependencySet {
  dependencies: JsonObject;
  devDependencies: JsonObject;
}

export function resolveDependencies(config: ProjectConfig): DependencySet {
  return {
    dependencies: pick('zod'),
    devDependencies: config.testing === 'vitest' ? pick('vitest') : {},
  };
}

/**
 * Add-ons passed to `sv create`. Every option is set explicitly, because `sv`
 * prompts for anything left unspecified and a prompt would hang generation.
 *
 * `vitest=usages:unit` deliberately excludes component testing: that mode runs
 * through Playwright, which would download a browser during generation and in
 * CI. Component tests are a follow-up, not a default.
 */
export const SV_ADDONS = [
  'prettier',
  'eslint',
  'vitest=usages:unit',
  'tailwindcss=plugins:none',
  'sveltekit-adapter=adapter:node',
] as const;
