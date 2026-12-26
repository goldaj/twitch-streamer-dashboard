import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import test from 'node:test';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';

const revision = '523e0e49f1f8b31658f267d4bbf9733318e4a02c';
const toolkit = process.env.AGENT_TOOLKIT_DIR;

function blob(file) {
  return execFileSync('git', ['--no-replace-objects', '-C', toolkit, 'cat-file', 'blob', revision + ':' + file], {
    encoding: 'utf8',
    env: {...process.env, GIT_ALLOW_PROTOCOL: '', GIT_NO_LAZY_FETCH: '1'},
  });
}

function pinnedFile(id, file) {
  if (!toolkit) throw new Error('Set AGENT_TOOLKIT_DIR to a trusted local clone');
  const catalog = JSON.parse(blob('catalog/capabilities.json'));
  const entry = catalog.capabilities.find(item => item.id === id);
  if (entry?.status !== 'available' || !entry.entrypoints.includes(file)) {
    throw new Error('Unavailable capability: ' + id);
  }
  const local = path.resolve(toolkit, file);
  if (fs.readFileSync(local, 'utf8').replace(/\r\n/g, '\n') !== blob(file)) {
    throw new Error('Local module differs from pinned revision: ' + id);
  }
  return local;
}

const root = fileURLToPath(new URL('../', import.meta.url));
const file = pinnedFile('web-static-page-contract', 'tools/web-qa/static-page-contract/check.mjs');
const {check} = await import(pathToFileURL(file));

const desk = 'modules/stream-desk/';
const scripts = ['core', 'archive', 'analytics', 'app'].map(name => 'src/' + name + '.js');
const controls = [
  'archive-recovery', 'archive-recovery-controls', 'archive-recovery-export',
  'archive-recovery-reset', 'session-recovery', 'session-recovery-export',
];
const profile = {
  required_files: scripts.map(script => desk + script),
  files: [
    {path: 'index.html', required_regex: ['voyant de santé.*seul MVP'],
      required: ['http://127.0.0.1:8767/', 'href="modules/stream-desk/"']},
    {path: desk + 'index.html', required: [
      ...scripts.map(script => 'src="' + script + '"'),
      ...controls.map(id => 'id="' + id + '"'),
    ]},
    {path: desk + 'src/app.js', required: ['if(archiveBlocked)throw new Error', 'sessionRecovery=saved']},
  ],
};

test('module layout matches the historical contract', () => {
  assert.deepEqual(check(root, profile), {passed: true, failures: []});
});
test('each missing marker and script fails independently', () => {
  for (const page of profile.files) {
    for (const key of ['required', 'required_regex']) {
      for (const marker of page[key] ?? []) {
        const rule = {path: page.path, [key]: [marker + '__missing__']};
        assert.equal(check(root, {files: [rule]}).passed, false);
      }
    }
  }
  for (const script of profile.required_files) {
    assert.equal(check(root, {required_files: [script + '.missing']}).passed, false);
  }
});
