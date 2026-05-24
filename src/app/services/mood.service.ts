import { Injectable, inject } from '@angular/core';
import { Firestore, collection, addDoc, collectionData, orderBy, query, where } from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { MoodEntry } from '../models/mood-entry.model';

@Injectable({ providedIn: 'root' })
export class MoodService {
  private firestore = inject(Firestore);
  private col = collection(this.firestore, 'entries');

  private getDeviceId(): string {
    let id = localStorage.getItem('device_id');
    if (!id) {
      id = 'device_' + Math.random().toString(36).substring(2) + Date.now();
      localStorage.setItem('device_id', id);
    }
    return id;
  }

  getEntries(): Observable<MoodEntry[]> {
    const q = query(
      this.col,
      where('deviceId', '==', this.getDeviceId()),
      orderBy('date', 'desc')
    );
    return collectionData(q, { idField: 'id' }) as Observable<MoodEntry[]>;
  }

  async addEntry(entry: Omit<MoodEntry, 'id'>): Promise<void> {
    await addDoc(this.col, { ...entry, deviceId: this.getDeviceId() });
  }
}