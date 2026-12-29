const test = require('node:test');
const assert = require('node:assert/strict');

const BASE_URL = 'http://localhost:3000';

test('Task Manager API integration tests', async () => {
  // 1. Health check
  const health = await fetch(`${BASE_URL}/health`);
  assert.equal(health.status, 200);

  const healthData = await health.json();
  assert.equal(healthData.status, 'healthy');

  // 2. Database readiness
  const ready = await fetch(`${BASE_URL}/ready`);
  assert.equal(ready.status, 200);

  const readyData = await ready.json();
  assert.equal(readyData.database, 'connected');

  // 3. Create task
  const create = await fetch(`${BASE_URL}/api/tasks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      title: 'Automated test task',
      description: 'Created by Node.js test runner'
    })
  });

  assert.equal(create.status, 201);
  const task = await create.json();
  assert.ok(task.id);
  assert.equal(task.title, 'Automated test task');

  // 4. Read task
  const read = await fetch(`${BASE_URL}/api/tasks`);
  assert.equal(read.status, 200);

  const tasks = await read.json();
  assert.ok(tasks.some(item => item.id === task.id));

  // 5. Update task
  const update = await fetch(`${BASE_URL}/api/tasks/${task.id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ completed: true })
  });

  assert.equal(update.status, 200);
  const updatedTask = await update.json();
  assert.equal(updatedTask.completed, true);

  // 6. Delete task
  const remove = await fetch(`${BASE_URL}/api/tasks/${task.id}`, {
    method: 'DELETE'
  });

  assert.equal(remove.status, 200);

  // 7. Confirm deletion
  const verify = await fetch(`${BASE_URL}/api/tasks`);
  const remainingTasks = await verify.json();

  assert.ok(!remainingTasks.some(item => item.id === task.id));
});
