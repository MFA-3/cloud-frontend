import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { StorageConfig } from './storage-config.dto';
import { environment } from '../../../../../environment/environment';

@Injectable({ providedIn: 'root' })
export class StorageApiService {
  private apiUrl = `${environment.apiUrl}/storage`; // Adjust as needed

  constructor(private http: HttpClient) {}

  createStorage(payload: StorageConfig): Observable<any> {
    return this.http.post(`${this.apiUrl}/create`, payload);
  }
}
