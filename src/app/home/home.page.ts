import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AlertController } from '@ionic/angular';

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

  constructor(private alertController: AlertController) {}

  ngOnInit() {
    const data = localStorage.getItem('tasks');
    if (data) {
      this.tasks = JSON.parse(data);
    }
  }

  saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
  }

  async addTask() {
    const alert = await this.alertController.create({
      header: 'Nueva tarea',
      inputs: [
        {
          type: 'text',
          name: 'title',
          placeholder: 'Escribe la tarea'
        }
      ],
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Guardar',
          handler: (data) => {
            if (data.title && data.title.trim() !== '') {
              this.tasks.push({
                id: Date.now(),
                title: data.title,
                completed: false
              });
              this.saveTasks();
            }
          }
        }
      ]
    });

    await alert.present();
  }

  deleteTask(id: number) {
    this.tasks = this.tasks.filter(t => t.id !== id);
    this.saveTasks();
  }


  async editTask(task: any) {
    const alert = await this.alertController.create({
      header: 'Editar tarea',
      inputs: [
        {
          type: 'text',
          name: 'title',
          value: task.title
        }
      ],
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Actualizar',
          handler: (data) => {
            if (data.title && data.title.trim() !== '') {
              task.title = data.title;
              this.saveTasks();
            }
          }
        }
      ]
    });

    await alert.present();
  }

  toggleTask(task: any) {
    task.completed = !task.completed;
    this.saveTasks();
  }
}