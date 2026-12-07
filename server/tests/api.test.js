// API integration tests — node:test + fetch against the running server
const { test } = require('node:test');
const assert = require('node:assert');

const BASE = 'http://localhost:4000/api/todos';

async function createTodo(title) {
  const res = await fetch(BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title }),
  });
  return { res, body: await res.json().catch(() => ({})) };
}

test('GET /api/todos returns an array', async () => {
  const res = await fetch(BASE);
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.ok(Array.isArray(body));
});

test('POST creates a todo and returns 201', async () => {
  const { res, body } = await createTodo(`test-${Date.now()}`);
  assert.equal(res.status, 201);
  assert.equal(typeof body.id, 'number');
  assert.equal(body.completed, false);
  // cleanup
  await fetch(`${BASE}/${body.id}`, { method: 'DELETE' });
});

test('POST rejects empty title with 400', async () => {
  const res = await fetch(BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: '   ' }),
  });
  assert.equal(res.status, 400);
});

test('PUT toggles completed', async () => {
  const { body } = await createTodo(`toggle-${Date.now()}`);
  const put = await fetch(`${BASE}/${body.id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ completed: true }),
  });
  const updated = await put.json();
  assert.equal(put.status, 200);
  assert.equal(updated.completed, true);
  await fetch(`${BASE}/${body.id}`, { method: 'DELETE' });
});

test('DELETE returns 404 for missing id', async () => {
  const res = await fetch(`${BASE}/999999`);
  assert.equal(res.status, 404);
});
