import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, deleteDoc, doc, updateDoc } from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { user } from '@angular/fire/auth';

@Component({
  selector: 'app-daily-service-record',
  imports: [ CommonModule, FormsModule ],
  templateUrl: './daily-service-record.html',
  styleUrl: './daily-service-record.css',
})
export class DailyServiceRecord {
  title = signal('Daily Service Records');

  date = signal('');
  patientName = signal('');
  age = signal(0);
  gender = signal('');
  sicknessDiagnosed = signal('');
  treatmentProvided = signal('');
  attendingPhysician = signal('');

  service: any[] = [];

  constructor(private firestore: Firestore) {
    const serviceCollection = collection(this.firestore, 'daily_service_records');
    collectionData(serviceCollection, { idField: 'id' }).subscribe(data => {
      this.service = data;
    });
  }

  addservice() {
    const date = this.date();
    const patientName = this.patientName();
    const age = this.age();
    const gender = this.gender();
    const sicknessDiagnosed = this.sicknessDiagnosed();
    const treatmentProvided = this.treatmentProvided();
    const attendingPhysician = this.attendingPhysician();

    if (date && patientName && age && gender && sicknessDiagnosed && treatmentProvided && attendingPhysician) {
      const serviceCollection = collection(this.firestore, 'daily_service_records');
      addDoc(serviceCollection, { 
        date: date, 
        patientName: patientName, 
        age: age,
        gender: gender,
        sicknessDiagnosed: sicknessDiagnosed,
        treatmentProvided: treatmentProvided,
        attendingPhysician: attendingPhysician
      });
      this.date();
      this.patientName();
      this.age();
      this.gender();
      this.sicknessDiagnosed();
      this.treatmentProvided();
      this.attendingPhysician();
    } else {
      alert('Please fill in all fields');
    }
  }


  deleteservice(id: string) {
    const serviceDoc = doc(this.firestore, `daily_service_records/${id}`);
    deleteDoc(serviceDoc);
  }


  updateservice(id: string, newdate: string, newpatientName: string, newage: number, newgender: string, newattendingPhysician: string, newsicknessDiagnosed: string, newtreatmentProvided: string) {
    const serviceDoc = doc(this.firestore, `daily_service_records/${id}`);
    updateDoc(serviceDoc, { 
      date: newdate, 
      patientName: newpatientName, 
      age: newage,
      gender: newgender,
      sicknessDiagnosed: newsicknessDiagnosed,
      treatmentProvided: newtreatmentProvided,
      attendingPhysician: newattendingPhysician
    });
  }
}
