import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import {
  IonApp,
  IonSplitPane,
  IonMenu,
  IonContent,
  IonList,
  IonListHeader,
  IonItem,
  IonIcon,
  IonLabel,
  IonRouterOutlet,
  IonMenuToggle,
  IonNote,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  peopleOutline,
  people,
  megaphoneOutline,
  megaphone,
  medkitOutline,
  medkit,
  shieldCheckmark,
  shieldCheckmarkOutline,
  checkmarkCircle,
  alertCircle,
  time,
  calendar,
  calendarOutline,
  addCircle,
  add,
  arrowBack,
  createOutline,
  trashOutline,
  closeCircle,
  informationCircleOutline,
  locationOutline,
  pulseOutline,
  ellipseOutline,
  chevronForward,
  heartOutline,
  warningOutline,
  flaskOutline,
} from 'ionicons/icons';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  imports: [
    RouterLink,
    RouterLinkActive,
    IonApp,
    IonSplitPane,
    IonMenu,
    IonContent,
    IonList,
    IonListHeader,
    IonItem,
    IonIcon,
    IonLabel,
    IonRouterOutlet,
    IonMenuToggle,
    IonNote,
  ],
})
export class AppComponent {
  /** Itens de navegação principal exibidos no menu lateral / tabs. */
  readonly pages = [
    { title: 'Minhas crianças', url: '/criancas', icon: 'people-outline', active: 'people' },
    { title: 'Campanhas', url: '/campanhas', icon: 'megaphone-outline', active: 'megaphone' },
    { title: 'Vacinas', url: '/vacinas', icon: 'medkit-outline', active: 'medkit' },
  ];

  constructor() {
    addIcons({
      peopleOutline, people, megaphoneOutline, megaphone, medkitOutline, medkit,
      shieldCheckmark, shieldCheckmarkOutline, checkmarkCircle, alertCircle,
      time, calendar, calendarOutline, addCircle, add, arrowBack, createOutline,
      trashOutline, closeCircle, informationCircleOutline, locationOutline,
      pulseOutline, ellipseOutline, chevronForward, heartOutline,
      warningOutline, flaskOutline,
    });
  }
}
