import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonLabel,
  IonButton,
  IonCheckbox,
  IonFab,
  IonFabButton
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonList,
    IonItem,
    IonLabel,
    IonButton,
    IonCheckbox,
    IonFab,
    IonFabButton
  ]
})
export class HomePage implements OnInit {

  tasks: any[] = [];

  ngOnInit() {
    const data = localStorage.getItem('tasks');
    if (data) {
      this.tasks = JSON.parse(data);
    }
  }

  saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
  }

  // ✅ AGREGAR (FUNCIONA EN CELULAR)
  addTask() {
    const title = prompt("Escribe la tarea");

    if (title && title.trim() !== '') {
      this.tasks.push({
        id: Date.now(),
        title: title,
        completed: false
      });
      this.saveTasks();
    }
  }

  // ❌ ELIMINAR
  deleteTask(id: number) {
    this.tasks = this.tasks.filter(t => t.id !== id);
    this.saveTasks();
  }

  // ✏️ EDITAR (FUNCIONA EN CELULAR)
  editTask(task: any) {
    const nuevo = prompt("Editar tarea", task.title);

    if (nuevo && nuevo.trim() !== '') {
      task.title = nuevo;
      this.saveTasks();
    }
  }

  // ✅ COMPLETAR
  toggleTask(task: any) {
    task.completed = !task.completed;
    this.saveTasks();
  }
}