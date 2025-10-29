export interface StorageNode {
  name: string;
  children?: StorageNode[];
}

export interface StorageConfig {
  name: string;
  folderStructure: StorageNode[];
  country: string;
  countryLocation: string;
  countryTimeZone: string;
  multiZone: boolean;
  backup: boolean;
  backupCron?: string;
  props: {
    provider: 'aws' | 'azure' | 'gcp';
    credentials: Record<string, any>;
  };
}
