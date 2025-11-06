// src/app/services/tunnel.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class TunnelService {
  private baseUrl = 'https://api.devops.geeth.io/tunnel'; // adjust if backend on another host

  constructor(private http: HttpClient) {}

  startTunnel(): Observable<any> {
    return this.http.post(`${this.baseUrl}/start`, {});
  }

  stopTunnel(): Observable<any> {
    return this.http.post(`${this.baseUrl}/stop`, {});
  }

  getStatus(): Observable<any> {
    return this.http.get(`${this.baseUrl}/status`);
  }
}
