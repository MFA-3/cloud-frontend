export interface ecrConfig {
  name: string;
  region: string;
  repositoryName: string;
  visibility: 'private' | 'public';
  props: {
    provider: 'aws' | 'azure' | 'gcp';
    credentials: Record<string, any>;
  };
}
