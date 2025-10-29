export interface DNSRecord {
  name: string;
  type: 'A' | 'CNAME' | 'MX' | 'TXT' | 'NS';
  value: string;
}

export interface hostedZoneConfig {
  name: string;
  domain: string;
  records: DNSRecord[];
  props: {
    provider: 'aws' | 'azure' | 'gcp';
    credentials: Record<string, any>;
  };
}
