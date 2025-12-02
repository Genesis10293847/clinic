import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, deleteDoc, doc, updateDoc } from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { user } from '@angular/fire/auth';

@Component({
  selector: 'app-water-analysis',
  imports: [ CommonModule, FormsModule ],
  templateUrl: './water-analysis.html',
  styleUrl: './water-analysis.css',
})
export class WaterAnalysis {
  title = signal('Water Analysis');

  date = signal('');
  sourceAddress = signal('');
  waterStatus = signal('');
  remarks = signal('');

  analysis: any[] = [];

  constructor(private firestore: Firestore) {
    const analysisCollection = collection(this.firestore, 'water_analysis_results');
    collectionData(analysisCollection, { idField: 'id' }).subscribe(data => {
      this.analysis = data;
    });
  }

  addanalysis() {
    const date = this.date();
    const sourceAddress = this.sourceAddress();
    const waterStatus = this.waterStatus();
    const remarks = this.remarks();

    if (date && sourceAddress && waterStatus && remarks) {
      const analysisCollection = collection(this.firestore, 'water_analysis_results');
      addDoc(analysisCollection, { 
        date: date, 
        sourceAddress: sourceAddress, 
        waterStatus: waterStatus,
        remarks: remarks,
      });
      this.date();
      this.sourceAddress();
      this.waterStatus();
      this.remarks();
    } else {
      alert('Please fill in all fields');
    }
  }


  deleteanalysis(id: string) {
    const analysisDoc = doc(this.firestore, `water_analysis_results/${id}`);
    deleteDoc(analysisDoc);
  }


  updateanalysis(id: string, newdate: string, newsourceAddress: string, newwaterStatus: number, newremarks: string) {
    const analysisDoc = doc(this.firestore, `water_analysis_results/${id}`);
    updateDoc(analysisDoc, { 
      date: newdate, 
      sourceAddress: newsourceAddress, 
      waterStatus: newwaterStatus,
      remarks: newremarks
    });
  }
}
