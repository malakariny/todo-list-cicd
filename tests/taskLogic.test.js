import test from "node:test";
import assert from "node:assert/strict";
import { addTask, toggleTask, deleteTask, countActiveTasks, clearCompletedTasks } from "../src/taskLogic.js";

test("adds a task with a trimmed title", () => {
  const result = addTask([], "  Study GitHub Actions  ");
  assert.equal(result.length, 1);
  assert.equal(result[0].title, "Study GitHub Actions");
  assert.equal(result[0].completed, false);
});

test("does not add an empty task", () => {
  assert.throws(() => addTask([], "   "), /cannot be empty/i);
});

test("does not add a duplicate task", () => {
  const tasks = addTask([], "Read");
  assert.throws(() => addTask(tasks, "read"), /already exists/i);
});

test("toggles a task between active and completed", () => {
  const tasks = addTask([], "Practice");
  const completed = toggleTask(tasks, tasks[0].id);
  assert.equal(completed[0].completed, true);
  const active = toggleTask(completed, tasks[0].id);
  assert.equal(active[0].completed, false);
});

test("deletes only the selected task", () => {
  const first = addTask([], "First");
  const tasks = addTask(first, "Second");
  const result = deleteTask(tasks, first[0].id);
  assert.equal(result.length, 1);
  assert.equal(result[0].title, "Second");
});

test("counts active tasks correctly", () => {
  const first = addTask([], "One");
  const tasks = addTask(first, "Two");
  const updated = toggleTask(tasks, tasks[0].id);
  assert.equal(countActiveTasks(updated), 1);
});

test("clears completed tasks and keeps active tasks", () => {
  const first = addTask([], "Keep me");
  const tasks = addTask(first, "Remove me");
  const updated = toggleTask(tasks, tasks[1].id);
  const result = clearCompletedTasks(updated);
  assert.equal(result.length, 1);
  assert.equal(result[0].title, "Keep me");
});
