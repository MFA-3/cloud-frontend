import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ServerConfig, CreatedServer } from './server-config.dto';
import { environment } from '../../../../../environment/environment';

@Injectable({ providedIn: 'root' })
export class ServerApiService {
  private apiUrl = `${environment.apiUrl}/server`; // Your backend URL

  constructor(private http: HttpClient) {}

  // Create server
  createServer(payload: ServerConfig): Observable<CreatedServer> {
    return this.http.post<CreatedServer>(`${this.apiUrl}/create`, payload);
  }

  // Optional: Connect to server (if backend provides SSH/RDP info)
  connectServer(instanceId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/connect/${instanceId}`);
  }
}
