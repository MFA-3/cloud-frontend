import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { hostedZoneConfig } from './hostedzone-config.dto';
import { environment } from '../../../../../environment/environment';

@Injectable({ providedIn: 'root' })
export class hostedZoneApiService {
  private apiUrl = `${environment.apiUrl}/hostedzone`;

  constructor(private http: HttpClient) {}

  createHostedZone(payload: hostedZoneConfig): Observable<any> {
    return this.http.post(`${this.apiUrl}/create`, payload);
  }
}
