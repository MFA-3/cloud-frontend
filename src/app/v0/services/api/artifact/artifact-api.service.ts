import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ecrConfig } from './artifact-config.dto';
import { environment } from '../../../../../environment/environment';

@Injectable({ providedIn: 'root' })
export class ecrApiService {
  private apiUrl = `${environment.apiUrl}/ecr`;
  

  constructor(private http: HttpClient) {}

  createEcr(payload: ecrConfig): Observable<any> {
    return this.http.post(`${this.apiUrl}/create`, payload);
  }
}
