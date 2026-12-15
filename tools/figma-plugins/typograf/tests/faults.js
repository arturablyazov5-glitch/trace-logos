const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const test = require('node:test');

const source = fs.readFileSync(path.join(__dirname, '../code.js'), 'utf8');
const options = { underline: false, lists: false, lineWraps: false };
const run = { type: 'run', opts: options };
const original = 'оф. 202б';
const corrected = 'оф.\u00a0202\u00a0Б';

function layer(id, characters = original) {
  return {
    id,
    name: id,
    type: 'TEXT',
    characters,
    writes: 0,
    getStyledTextSegments: () => [{ fontName: { family: 'Inter', style: 'Regular' } }],
    deleteCharacters(start, end) {
      assert.ok(start >= 0 && start <= end && end <= this.characters.length);
      this.characters = this.characters.slice(0, start) + this.characters.slice(end);
      this.writes++;
    },
    insertCharacters(start, text) {
      assert.ok(start >= 0 && start <= this.characters.length);
      this.characters = this.characters.slice(0, start) + text + this.characters.slice(start);
      this.writes++;
    },
  };
}

function harness(...nodes) {
  const messages = [];
  const figma = {
    showUI() {},
    on() {},
    notify() {},
    loadFontAsync: async () => {},
    currentPage: { selection: nodes },
    clientStorage: { setAsync: async () => {} },
    getNodeByIdAsync: async (id) => nodes.find((node) => node.id === id),
    ui: { postMessage: (message) => messages.push(message) },
  };
  new Function('figma', '__html__', source)(figma, '');
  return {
    figma,
    messages,
    send: (msg) => figma.ui.onmessage(msg),
    result: () => messages.findLast((message) => message.type === 'result'),
  };
}

test('collaborator edited layer during font load', async () => {
  const address = layer('address');
  const app = harness(address);
  app.figma.loadFontAsync = async () => {
    address.characters = 'Срочно: новый адрес';
  };
  await app.send(run);
  assert.equal(address.characters, 'Срочно: новый адрес');
  assert.equal(address.writes, 0);
  assert.equal(app.result().skipped, 1);
});

test('collaborator edited layer during font load for underline', async () => {
  const address = layer('address', corrected);
  const app = harness(address);
  app.figma.loadFontAsync = async () => {
    address.characters = 'Согласие на обработку персональных данных';
  };
  address.setRangeTextDecoration = () => assert.fail('Unexpected decoration');
  await app.send({ ...run, opts: { ...options, underline: true } });
  assert.equal(address.characters, 'Согласие на обработку персональных данных');
  assert.equal(address.writes, 0);
  assert.equal(app.result().skipped, 1);
  assert.match(app.result().skippedDetails[0].reason, /изменился/);
});

test('insert rejected during a later replacement', async () => {
  const address = layer('address');
  const app = harness(address);
  const insert = address.insertCharacters;
  address.insertCharacters = function (index, text) {
    if (text === '\u00a0') throw new Error('insert rejected');
    insert.call(this, index, text);
  };
  await app.send(run);
  assert.equal(address.characters, 'оф. 202\u00a0Б');
  assert.equal(app.result().skipped, 1);
});

test('delete rejected after inserting uppercase suffix', async () => {
  const address = layer('address');
  const app = harness(address);
  const remove = address.deleteCharacters;
  let rejected = false;
  address.deleteCharacters = function (start, end) {
    if (!rejected) {
      rejected = true;
      throw new Error('delete rejected');
    }
    remove.call(this, start, end);
  };
  await app.send(run);
  assert.equal(address.characters, original);
  assert.equal(app.result().skipped, 1);
});

test('delete and rollback both rejected', async () => {
  const address = layer('address');
  const app = harness(address);
  address.deleteCharacters = () => { throw new Error('delete rejected'); };
  await app.send(run);
  assert.equal(address.characters, 'оф. 202б\u00a0Б');
  assert.equal(app.result().skipped, 1);
  assert.match(app.result().skippedDetails[0].reason, /не смогла убрать вставку/);
});

test('stop while the last layer is waiting for its font', async () => {
  const address = layer('address');
  const app = harness(address);
  app.figma.loadFontAsync = async () => {
    await app.send({ type: 'stop' });
  };
  await app.send(run);
  assert.equal(app.result().stopped, true);
  assert.equal(address.writes, 0);
});

test('run and retry overlap on same layer', async () => {
  const address = layer('address');
  const app = harness(address);
  const retry = { type: 'retry-node', id: address.id, opts: options };
  await Promise.all([app.send(run), app.send(retry)]);
  assert.equal(address.characters, corrected);
  assert.equal(app.result().changed, 1);
  assert.equal(app.messages.find((message) => message.type === 'retry-result').ok, false);
});

test('batch receives a busy result when a retry starts first', async () => {
  const address = layer('address');
  const app = harness(address);
  const retry = { type: 'retry-node', id: address.id, opts: options };
  await Promise.all([app.send(retry), app.send(run)]);
  assert.equal(address.characters, corrected);
  assert.equal(app.result().ok, false);
  assert.equal(app.messages.find((message) => message.type === 'retry-result').ok, true);
});

test('selection changes while settings are saving', async () => {
  const selected = layer('selected');
  const outside = layer('outside');
  const app = harness(selected);
  app.figma.clientStorage.setAsync = async () => {
    app.figma.currentPage.selection = [outside];
  };
  await app.send(run);
  assert.equal(selected.characters, corrected);
  assert.equal(outside.writes, 0);
});

test('font failure in one layer leaves subsequent and unselected layers independent', async () => {
  const broken = layer('broken');
  const good = layer('good');
  const outside = layer('outside');
  broken.getStyledTextSegments = () => [{ fontName: { family: 'Missing', style: 'Regular' } }];
  const app = harness(broken, good);
  app.figma.loadFontAsync = async ({ family }) => {
    if (family === 'Missing') throw new Error('font unavailable');
  };
  await app.send(run);
  assert.equal(broken.writes, 0);
  assert.equal(good.characters, corrected);
  assert.equal(outside.writes, 0);
  assert.deepEqual(app.result().skippedDetails.map(({ id }) => id), ['broken']);
});

test('retry of deleted layer reports failure', async () => {
  const app = harness();
  await app.send({ type: 'retry-node', id: 'deleted', opts: options });
  assert.equal(app.messages.at(-1).ok, false);
});

test('UTF-16 emoji and foreign characters before and after the edit', async () => {
  const address = layer('address', `👩🏽‍💻 ${original}, 𠮷野家 🧑‍🎨`);
  const app = harness(address);
  await app.send(run);
  assert.equal(address.characters, `👩🏽‍💻 ${corrected}, 𠮷野家 🧑‍🎨`);
});

test('stopped run can be started again', async () => {
  const address = layer('address');
  const app = harness(address);
  const record = app.figma.ui.postMessage;
  app.figma.ui.postMessage = (message) => {
    record(message);
    if (message.type === 'progress') app.send({ type: 'stop' });
  };
  await app.send(run);
  assert.equal(address.writes, 0);
  app.figma.ui.postMessage = record;
  await app.send(run);
  assert.equal(address.characters, corrected);
});
