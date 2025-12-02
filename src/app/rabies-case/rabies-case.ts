import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, deleteDoc, doc, updateDoc } from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { user } from '@angular/fire/auth';

@Component({
  selector: 'app-rabies-case',
  imports: [ CommonModule, FormsModule ],
  templateUrl: './rabies-case.html',
  styleUrl: './rabies-case.css',
})
export class RabiesCase {
  title = signal('Rabies Case');

  date = signal('');
  patientName = signal('');
  age = signal(0);
  gender = signal('');
  animalType = signal('');
  rabiesStatus = signal('');
  treatmentGiven = signal('');

  rabies: any[] = [];

  constructor(private firestore: Firestore) {
    const rabiesCollection = collection(this.firestore, 'rabies_cases');
    collectionData(rabiesCollection, { idField: 'id' }).subscribe(data => {
      this.rabies = data;
    });
  }

  addrabies() {
    const date = this.date();
    const patientName = this.patientName();
    const age = this.age();
    const gender = this.gender();
    const animalType = this.animalType();
    const rabiesStatus = this.rabiesStatus();
    const treatmentGiven = this.treatmentGiven();

    if (date && patientName && age && gender && animalType && rabiesStatus && treatmentGiven) {
      const rabiesCollection = collection(this.firestore, 'rabies_cases');
      addDoc(rabiesCollection, { 
        date: date, 
        patientName: patientName, 
        age: age,
        gender: gender,
        animalType: animalType,
        rabiesStatus: rabiesStatus,
        treatmentGiven: treatmentGiven
      });
      this.date();
      this.patientName();
      this.age();
      this.gender();
      this.animalType();
      this.rabiesStatus();
      this.treatmentGiven();
    } else {
      alert('Please fill in all fields');
    }
  }


  deleterabies(id: string) {
    const rabiesDoc = doc(this.firestore, `rabies_cases/${id}`);
    deleteDoc(rabiesDoc);
  }


  updaterabies(id: string, newdate: string, newpatientName: string, newage: number, newgender: string, newanimalType: string, newrabiesStatus: string, newtreatmentGiven: string) {
    const rabiesDoc = doc(this.firestore, `rabies_cases/${id}`);
    updateDoc(rabiesDoc, { 
      date: newdate, 
      patientName: newpatientName, 
      age: newage,
      gender: newgender,
      animalType: newanimalType,
      rabiesStatus: newrabiesStatus,
      treatmentGiven: newtreatmentGiven
    });
  }
}
