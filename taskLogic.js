export function addTask(tasks, title) {
  const cleanTitle = String(title ?? "").trim();
  if (!cleanTitle) throw new Error("Task title cannot be empty.");
  if (tasks.some((task) => task.title.toLowerCase() === cleanTitle.toLowerCase())) {
    throw new Error("This task already exists.");
  }
  return [...tasks, { id: createId(tasks), title: cleanTitle, completed: false }];
}

export function toggleTask(tasks, id) {
  return tasks.map((task) =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
}

export function deleteTask(tasks, id) {
  return tasks.filter((task) => task.id !== id);
}

export function countActiveTasks(tasks) {
  return tasks.filter((task) => !task.completed).length;
}

export function clearCompletedTasks(tasks) {
  return tasks.filter((task) => !task.completed);
}

function createId(tasks) {
  return tasks.reduce((max, task) => Math.max(max, Number(task.id) || 0), 0) + 1;
}
