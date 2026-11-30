/**
 * Deliver a skills pack as a bundle.
 *
 * A bundle cannot know its own install path from YAML, so the last step is code:
 * mount the filesystem skill provider a second time, isolated to this package's
 * `skills/` directory. `includeDefaultRoots: false` keeps the second provider
 * from re-discovering the project and user roots under another provider name.
 *
 * The provider itself is not bundled with this package: it resolves from the
 * profile that installs it, so there is one implementation and no version skew.
 */
import { existsSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

export const name = 'ai-tpl-skills'
export const inject = ['skills']

/** Resolve the provider from the installing profile, falling back to the shared DSH modules. */
async function loadProvider() {
  try {
    return await import('@deepseek-ai/dsh-skill-filesystem')
  } catch (error) {
    const dshHome = process.env.DSH_HOME ?? join(homedir(), '.dsh')
    const shared = join(dshHome, 'profiles', 'node_modules', '@deepseek-ai', 'dsh-skill-filesystem', 'lib', 'index.js')
    if (!existsSync(shared)) throw error
    return import(pathToFileURL(shared).href)
  }
}

export async function apply(ctx) {
  const provider = await loadProvider()
  ctx.plugin(
    { name: provider.name, inject: provider.inject, apply: provider.apply },
    {
      providerName: 'ai-tpl',
      includeDefaultRoots: false,
      customSkillDirs: [join(import.meta.dirname, 'skills')],
      watch: false,
    },
  )
}
