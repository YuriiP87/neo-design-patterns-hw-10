import { Task } from './Task';

export class TaskList {
  private tasks: Map<string, Task> = new Map();

  addTask(task: Task): void {
    this.tasks.set(task.id, task);
  }

  removeTask(id: string): Task | undefined {
    const task = this.tasks.get(id);

    if (task) {
      this.tasks.delete(id);
    }

    return task;
  }

  updateTask(id: string, updates: Partial<Task>): Task | undefined {
    const task = this.tasks.get(id);

    if (task) {
      const updated = { ...task, ...updates };
      this.tasks.set(id, updated);
      return updated;
    }

    return undefined;
  }

  completeTask(id: string, completed: boolean = true): Task | undefined {
    const task = this.tasks.get(id);

    if (task) {
      const updated = { ...task, completed };
      this.tasks.set(id, updated);
      return updated;
    }

    return undefined;
  }

  getTaskById(id: string): Task | undefined {
    return this.tasks.get(id);
  }

  getAllTasks(): Task[] {
    return Array.from(this.tasks.values());
  }
}