import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { vpcConfig } from './vpc-config.dto';
import { environment } from '../../../../../environment/environment';

@Injectable({ providedIn: 'root' })
export class vpcApiService {
  private apiUrl = `${environment.apiUrl}/vpc`;

  constructor(private http: HttpClient) {}

  createvpc(payload: vpcConfig): Observable<any> {
    return this.http.post(`${this.apiUrl}/create`, payload);
  }
}
