import { Injectable } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { Observable } from 'rxjs';
import { Certificate } from '../models/certificate';

@Injectable({
  providedIn: 'root'
})
export class CertificateService {
  constructor(private firestore: AngularFirestore) { }

  getPerformerByEmail(email: string): Observable<Certificate[]> {
    return this.firestore.collection<Certificate>('certi', ref =>
      ref.where('email', '==', email)
    ).valueChanges();
  }
}
