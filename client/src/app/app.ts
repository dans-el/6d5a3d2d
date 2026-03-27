import { Component, signal } from '@angular/core';
import { DoctorView } from './doctor-view/doctor-view';
import { PatientView } from './patient-view/patient-view';

@Component({
  selector: 'app-root',
  imports: [DoctorView, PatientView],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  activeTab = signal<'doctor' | 'patient'>('doctor');

  setTab(tab: 'doctor' | 'patient') {
    this.activeTab.set(tab);
  }
}
