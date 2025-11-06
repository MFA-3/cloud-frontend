import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LoadBalancerConfig, CreatedLoadBalancer } from './loadbalancer-config.dto';
import { environment } from '../../../../../environment/environment';

@Injectable({ providedIn: 'root' })
export class LoadBalancerApiService {
  private apiUrl = `${environment.apiUrl}/loadbalancer`;

  constructor(private http: HttpClient) {}

  // Create a load balancer
  createLoadBalancer(payload: LoadBalancerConfig): Observable<CreatedLoadBalancer> {
    if (!payload.props) {
      throw new Error('Missing props in LoadBalancerConfig for creation');
    }
    return this.http.post<CreatedLoadBalancer>(`${this.apiUrl}/create`, payload);
  }

  // Fetch instances of a load balancer
  fetchInstances(payload: LoadBalancerConfig): Observable<{
    instances: { instanceId: string; serverName: string; ipAddress?: string }[];
  }> {
    if (!payload.props) {
      throw new Error('Missing props in LoadBalancerConfig for fetching instances');
    }
    return this.http.post<{
      instances: { instanceId: string; serverName: string; ipAddress?: string }[];
    }>(`${this.apiUrl}/fetchInstances`, payload);
  }
}
