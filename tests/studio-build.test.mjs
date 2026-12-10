import assert from 'node:assert/strict'
import {execFileSync, spawnSync} from 'node:child_process'
import {mkdtempSync, mkdirSync, writeFileSync, rmSync, readFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import test from 'node:test'

test('Studio builds only for Studio changes since the last successful deployment, with safe fallback', () => {
  const root = mkdtempSync(join(tmpdir(), 'loon-studio-build-'))
  const studio = join(root, 'studio')
  const {ignoreCommand} = JSON.parse(readFileSync(new URL('../studio/vercel.json', import.meta.url)))
  const env = {...process.env, GIT_AUTHOR_NAME: 'Build test', GIT_AUTHOR_EMAIL: 'test@example.invalid', GIT_COMMITTER_NAME: 'Build test', GIT_COMMITTER_EMAIL: 'test@example.invalid'}
  const git = (...args) => execFileSync('git', args, {cwd: root, env, encoding: 'utf8'}).trim()
  const commit = () => {git('add', '.'); git('commit', '-qm', 'fixture'); return git('rev-parse', 'HEAD')}
  const check = previous => spawnSync('sh', ['-c', ignoreCommand], {cwd: studio, env: {...env, VERCEL_GIT_PREVIOUS_SHA: previous}}).status
  try {
    mkdirSync(studio)
    git('init', '-q')
    writeFileSync(join(studio, 'schema.ts'), 'original schema')
    const deployed = commit()
    writeFileSync(join(root, 'website.css'), 'website only')
    commit()
    assert.equal(check(deployed), 0, 'website-only changes skip CMS')
    writeFileSync(join(studio, 'schema.ts'), 'updated schema')
    commit()
    assert.equal(check(deployed), 1, 'schema change builds CMS')
    writeFileSync(join(root, 'website.css'), 'later website change')
    const updated = commit()
    assert.equal(check(deployed), 1, 'unbuilt CMS changes survive later website commits')
    assert.equal(check(updated), 0, 'unchanged CMS skips after successful deployment')
    rmSync(join(studio, 'schema.ts'))
    commit()
    assert.equal(check(updated), 1, 'deleted Studio files also trigger a build')
    assert.notEqual(check(''), 0, 'first deployment builds')
    assert.notEqual(check('0000000000000000000000000000000000000000'), 0, 'unavailable previous commit builds safely')
  } finally {
    rmSync(root, {recursive: true, force: true})
  }
})
