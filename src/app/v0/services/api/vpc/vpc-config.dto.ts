export interface Subnet {
  name: string;
  cidr: string;
}

export interface Network {
  name: string;
  cidr: string;
  subnets: Subnet[];
}

export interface vpcConfig {
  name: string;
  region: string;
  description?: string;
  networkConfig: Network[];
  props: {
    provider: 'aws' | 'azure' | 'gcp';
    credentials: Record<string, any>;
  };
}
