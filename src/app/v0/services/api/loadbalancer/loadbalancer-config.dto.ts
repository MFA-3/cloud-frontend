export interface LoadBalancerConfig {
  loadBalancerName: string;
  type: 'application' | 'network';
  port: number;
  targetType?: string;
  subnetIds: string;
  region: string;

  // Add this field to match backend expectation
  props: {
    provider: 'aws' | 'azure' | 'gcp';
    credentials: any;
  };
}

export interface CreatedLoadBalancer {
  loadBalancerName: string;
  provider: string;
  dnsName: string;
  arnOrId: string;
}
