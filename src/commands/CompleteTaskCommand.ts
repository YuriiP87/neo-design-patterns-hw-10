import { AbstractCommand } from './AbstractCommand';
import { TaskList } from '../models/TaskList';

export class CompleteTaskCommand extends AbstractCommand {
  private previousCompleted?: boolean;

  constructor(
    private taskList: TaskList,
    private taskId: string,
    private completed: boolean = true
  ) {
    super();
  }

  execute(): void {
    const currentTask = this.taskList.getAllTasks().find(task => task.id === this.taskId);

    if (currentTask) {
      this.previousCompleted = currentTask.completed;
      this.taskList.completeTask(this.taskId, this.completed);
    }
  }

  undo(): void {
    if (this.previousCompleted !== undefined) {
      this.taskList.completeTask(this.taskId, this.previousCompleted);
    }
  }
}