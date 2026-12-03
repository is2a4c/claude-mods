import type { EngineInterface, PromptComposeSection, Register } from 'claude-code'

function withoutFrontmatter(markdown: string): string {
  if (!markdown.startsWith('---\n')) return markdown.trim()
  const end = markdown.indexOf('\n---\n', 4)
  return end === -1 ? markdown.trim() : markdown.slice(end + 5).trim()
}

async function nativeRules($: EngineInterface): Promise<string | undefined> {
  const home = await $.env.get('HOME')
  if (home === undefined) return undefined
  try {
    return await $.fs.read(`${home}/.claude/CLAUDE.md`)
  } catch {
    return undefined
  }
}

export const register: Register = on => {
  on('prompt.compose', async ($, e, next) => {
    const { sections } = await next(e)
    const [rules, style, native] = await Promise.all([
      $.fs.read(`${$.plugin.root}/rules/rules.md`),
      $.fs.read(`${$.plugin.root}/styles/strict.md`),
      nativeRules($),
    ])
    const added: PromptComposeSection[] = []
    if (native?.trim() !== rules.trim()) {
      added.push({ id: 'prompts:rules', text: withoutFrontmatter(rules), scope: 'session' })
    }
    const styleActive = e.outputStyle?.name.toLowerCase().endsWith('strict') ?? false
    if (!styleActive) {
      added.push({ id: 'prompts:style', text: withoutFrontmatter(style), scope: 'session' })
    }
    return { sections: [...sections, ...added] }
  })
}
