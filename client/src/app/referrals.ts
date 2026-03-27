import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ReferralsService {
  constructor(private http: HttpClient) {}

  // TODO: implement API methods
  // POST /referrals       { patientName, notes }   → { id, accessCode }
  // GET  /referrals                                → referral[]
  // GET  /referrals/:accessCode                    → { patientName, notes, createdAt }
}
