import { Component, signal } from '@angular/core';
import { App } from '../app';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-task-list',
  imports: [
    FormsModule
  ],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})

export class TaskList {

  protected tasks: ({ name: string; isFinished: boolean })[] = [
    {
      name : "task1",
      isFinished: false
    },
    {
      name : "task2",
      isFinished: false
    },
    {
      name : "task3",
      isFinished: false
    }
  ]
  ;
    newTask = signal("");
    protected addTask() {
     const tasktoadd=  this.newTask()
      this.tasks.push({name : tasktoadd, isFinished: false});
    }
  protected isTaskFinish(index: number) {
     this.tasks[index].isFinished = true;
  }
  protected deleteTask(index : number) {
     this.tasks.splice(index, 1);

  }
}
