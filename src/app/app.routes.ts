import { Routes } from '@angular/router';
import { StorageConfigComponent } from './v0/components/storage/storage-config.component';
import { FolderNodeComponent } from './v0/components/storage/folder-node/folder-node.component';
import { vpcConfigComponent } from './v0/components/vcp/vpc-config.component';
import { ServerConfigComponent } from './v0/components/server/server-config.component';
import { LoadbalancerConfigComponent   } from './v0/components/loadbalancer/loadbalancer-config.component';
import { MonitoringConfigComponent } from './v0/components/monitoring-server/monitoring-config.component'
import { EcrConfigComponent } from './v0/components/artifact/artifact-config.component';
import { hostedzoneConfigComponent } from './v0/components/domain/hostedzone-config.component';
import { WebhooksConfig } from './webhooks-config/webhooks-config';
import { homeComponent } from './home/home.component';
import { ProvisionComponent } from './provision/provision.component';






export const routes: Routes = [
 
  { path: 'storage-config', component: StorageConfigComponent },
  { path: 'vpc-config', component: vpcConfigComponent },
  { path: 'folder-node', component: FolderNodeComponent },
  { path: 'server-config', component: ServerConfigComponent },
  { path: 'loadbalancer-config', component: LoadbalancerConfigComponent},
  { path: 'monitoring-config', component: MonitoringConfigComponent},
  { path: 'ecr-config', component: EcrConfigComponent }, 
  { path: 'hostedzone-config', component: hostedzoneConfigComponent },
  { path: 'webhooks-config', component: WebhooksConfig }, 
  { path: '', component: homeComponent },
  { path: 'provision', component: ProvisionComponent },
  
];
