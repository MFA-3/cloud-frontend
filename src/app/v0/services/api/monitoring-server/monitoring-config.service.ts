import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MonitoringConfig, MonitoringMetric } from './monitoring-config.dto';

@Injectable({ providedIn: 'root' })
export class MonitoringConfigService {
  private apiUrl = 'http://localhost:3000/monitoring-server';

  constructor(private http: HttpClient) {}

  // Fetch metrics for one or all instances
  fetchMetrics(payload: MonitoringConfig): Observable<MonitoringMetric[]> {
    return this.http.post<MonitoringMetric[]>(`${this.apiUrl}/metrics`, payload);
  }
}
