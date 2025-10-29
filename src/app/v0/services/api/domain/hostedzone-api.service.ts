import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { hostedZoneConfig } from './hostedzone-config.dto';

@Injectable({ providedIn: 'root' })
export class hostedZoneApiService {
  private apiUrl = 'http://localhost:3000/hostedzone';

  constructor(private http: HttpClient) {}

  createHostedZone(payload: hostedZoneConfig): Observable<any> {
    return this.http.post(`${this.apiUrl}/create`, payload);
  }
}
