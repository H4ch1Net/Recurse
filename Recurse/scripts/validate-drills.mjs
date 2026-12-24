// Runs every pattern drill in Python and checks its answer. Usage: npm run validate:drills
import { spawnSync } from 'node:child_process'
import { readFileSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const path = (p) => fileURLToPath(new URL(p, import.meta.url))
const file = path('../src/data/ladders.json')
const result = spawnSync('python3', ['-I', path('./drills.py'), file], { encoding: 'utf8' })
if (result.error || result.status !== 0) {
  console.error('Could not run the drills. Python 3 is needed.', result.stderr || result.error?.message || '')
  process.exit(1)
}
const { drills, errors } = JSON.parse(result.stdout)

const challengeDir = path('../src/data/challenges/')
const challenges = new Set(readdirSync(challengeDir).flatMap((f) => JSON.parse(readFileSync(challengeDir + f, 'utf8')).challenges.map((c) => c.id)))
const packs = new Set(readdirSync(path('../src/data/packs/')).map((f) => f.replace('.json', '')))
const ladders = JSON.parse(readFileSync(file, 'utf8'))
for (const ladder of ladders) {
  if (!packs.has(ladder.pack)) errors.push(`${ladder.id}: unknown lesson ${ladder.pack}`)
  for (const id of ladder.write) if (!challenges.has(id)) errors.push(`${ladder.id}: unknown challenge ${id}`)
}
errors.forEach((e) => console.error(`  ${e}`))
console.log(`${ladders.length} ladders, ${drills} drills checked. ${errors.length} errors.`)
process.exit(errors.length ? 1 : 0)
