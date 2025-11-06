import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MonitoringConfig, MonitoringMetric } from './monitoring-config.dto';
import { environment } from '../../../../../environment/environment';

@Injectable({ providedIn: 'root' })
export class MonitoringConfigService {
  private apiUrl = `${environment.apiUrl}/monitoring-server`;

  constructor(private http: HttpClient) {}

  // Fetch metrics for one or all instances
  fetchMetrics(payload: MonitoringConfig): Observable<MonitoringMetric[]> {
    return this.http.post<MonitoringMetric[]>(`${this.apiUrl}/metrics`, payload);
  }
}
