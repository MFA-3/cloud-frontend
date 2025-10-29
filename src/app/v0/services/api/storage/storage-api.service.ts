import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { StorageConfig } from './storage-config.dto';

@Injectable({ providedIn: 'root' })
export class StorageApiService {
  private apiUrl = 'http://localhost:3000/storage'; // Adjust as needed

  constructor(private http: HttpClient) {}

  createStorage(payload: StorageConfig): Observable<any> {
    return this.http.post(`${this.apiUrl}/create`, payload);
  }
}
