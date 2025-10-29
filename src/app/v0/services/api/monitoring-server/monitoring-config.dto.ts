export interface MonitoringConfig {
  region: string;
  monitoringType: 'cloudwatch' | 'prometheus' | 'grafana';
  instanceId?: string; // optional, monitor a specific instance
  props: {
    provider: 'aws' | 'azure' | 'gcp';
    credentials: Record<string, any>; // provider-specific credentials
  };
}

export interface MonitoringMetric {
  instanceId: string;
  metricName: string;
  value: number | string;
  timestamp: string;
}
