export interface ServerConfig {
  provider: 'aws' | 'azure' | 'gcp';
  region: string;
  
serverName: string;
  os: string;
  ramType: string;
  storageGiB: number;
  subnetId: string;
  instanceCount: number;
  credentials: Record<string, any>; // provider-specific credentials
}
export interface CreatedServer {
  serverName: string;
  provider: 'aws' | 'azure' | 'gcp';
  ipAddress: string;
  instanceId?: string;
}
