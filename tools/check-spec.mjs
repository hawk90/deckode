// Checks spec/*.yaml and the Markdown files. Rules: spec/README.md
// Usage: node tools/check-spec.mjs [root]
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parse } from 'yaml'

const root = resolve(process.argv[2] ?? join(dirname(fileURLToPath(import.meta.url)), '..'))
const errors = []
const fail = (where, message) => errors.push(`${where}: ${message}`)
const read = (path) => readFileSync(join(root, path), 'utf8')
const load = (path) => parse(read(path))

function checkItems(file, items, { key = 'id', required, enums, optional = [] }) {
  const seen = new Set()
  for (const item of items) {
    const where = `${file} ${item[key] ?? '(no id)'}`
    if (seen.has(item[key])) fail(where, 'duplicate')
    seen.add(item[key])
    for (const field of required) if (item[field] == null || item[field] === '') fail(where, `missing ${field}`)
    for (const field of Object.keys(item)) {
      if (![...required, ...optional].includes(field)) fail(where, `unknown field ${field}`)
    }
    for (const [field, values] of Object.entries(enums)) {
      if (item[field] != null && !values.includes(item[field])) fail(where, `${field} "${item[field]}" is not one of ${values.join(', ')}`)
    }
  }
  return seen
}

const decisions = load('spec/decisions.yaml').items
const decisionIds = checkItems('decisions.yaml', decisions, {
  required: ['id', 'title', 'status', 'decision', 'reason', 'reconsider_if'],
  optional: ['superseded_by'],
  enums: { status: ['proposed', 'accepted', 'superseded'] },
})
for (const d of decisions) {
  if (!/^D-\d{3}$/.test(d.id)) fail(`decisions.yaml ${d.id}`, 'id must be D-NNN')
  if (d.status === 'superseded' && !decisionIds.has(d.superseded_by)) fail(`decisions.yaml ${d.id}`, 'superseded_by must name a decision')
}

const { areas, items: features } = load('spec/features.yaml')
const featureIds = checkItems('features.yaml', features, {
  required: ['id', 'title', 'area', 'milestone', 'status', 'acceptance', 'evidence'],
  optional: ['decisions', 'notes'],
  enums: { area: Object.keys(areas), milestone: ['v0.1', 'later'], status: ['todo', 'partial', 'done', 'dropped'] },
})
for (const f of features) {
  const where = `features.yaml ${f.id}`
  const evidence = f.evidence ?? []
  if (!new RegExp(`^${areas[f.area]}-\\d{3}$`).test(f.id)) fail(where, `id must be ${areas[f.area]}-NNN`)
  if (f.milestone !== 'later' && !f.acceptance?.length) fail(where, 'acceptance is empty')
  if (f.status === 'dropped' && !f.notes) fail(where, 'dropped needs notes')
  if (['partial', 'done'].includes(f.status) && !evidence.length) fail(where, `${f.status} needs evidence`)
  if (f.status === 'done' && !evidence.some((e) => e.startsWith('tests/'))) fail(where, 'done needs a test in evidence')
  for (const entry of evidence) {
    const [path, symbol] = entry.split('::')
    if (!existsSync(join(root, path))) fail(where, `evidence not found: ${path}`)
    else if (symbol && (!statSync(join(root, path)).isFile() || !read(path).includes(symbol))) fail(where, `"${symbol}" not in ${path}`)
  }
  for (const id of f.decisions ?? []) if (!decisionIds.has(id)) fail(where, `unknown decision ${id}`)
}

const stack = load('spec/stack.yaml').items
checkItems('stack.yaml', stack, {
  key: 'name',
  required: ['name', 'role', 'scope', 'status'],
  optional: ['notes'],
  enums: { scope: ['build', 'check', 'runtime'], status: ['candidate', 'adopted', 'rejected'] },
})
const pkg = JSON.parse(read('package.json'))
const installed = { ...pkg.dependencies, ...pkg.devDependencies, ...pkg.optionalDependencies, ...pkg.peerDependencies }
for (const s of stack) {
  if (s.status === 'rejected' && !s.notes) fail(`stack.yaml ${s.name}`, 'rejected needs notes')
  if ((s.status === 'adopted') !== s.name in installed) fail(`stack.yaml ${s.name}`, `${s.status}, but ${s.name in installed ? 'in' : 'not in'} package.json`)
}
for (const name of Object.keys(installed)) {
  if (!stack.some((s) => s.name === name)) fail('package.json', `${name} is not in stack.yaml`)
}

function markdownFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    if (entry.name.startsWith('.') || ['node_modules', 'dist'].includes(entry.name)) return []
    const path = join(dir, entry.name)
    return entry.isDirectory() ? markdownFiles(path) : entry.name.endsWith('.md') ? [path] : []
  })
}
const prefixes = Object.values(areas).join('|')
for (const path of markdownFiles(root)) {
  const name = relative(root, path)
  // Fenced code keeps its line count so reported lines stay right.
  const text = readFileSync(path, 'utf8').replace(/^```[\s\S]*?^```/gm, (block) => block.replace(/[^\n]/g, ''))
  text.split('\n').forEach((line, i) => {
    const where = `${name}:${i + 1}`
    if (/^\s*[-*] \[[ xX]\]|[✅❌]/u.test(line)) fail(where, 'status belongs in spec/features.yaml')
    for (const [, target] of line.matchAll(/\]\(([^)\s]+)\)/g)) {
      if (/^(https?:|mailto:|#)/.test(target)) continue
      if (!existsSync(resolve(dirname(path), target.split('#')[0]))) fail(where, `broken link ${target}`)
    }
    for (const [id] of line.matchAll(new RegExp(`\\b(?:D|${prefixes})-\\d{3}\\b`, 'g'))) {
      if (!decisionIds.has(id) && !featureIds.has(id)) fail(where, `unknown id ${id}`)
    }
  })
}
const agentLines = read('AGENTS.md').trimEnd().split('\n').length
if (agentLines >= 100) fail('AGENTS.md', `${agentLines} lines, keep it under 100`)

if (errors.length) {
  console.error(errors.join('\n'))
  console.error(`\n${errors.length} problem(s)`)
  process.exit(1)
}
console.log(`spec ok: ${features.length} features, ${decisions.length} decisions, ${stack.length} stack items`)
