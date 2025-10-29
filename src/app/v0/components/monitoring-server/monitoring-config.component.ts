import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { MonitoringConfigService } from '../../services/api/monitoring-server/monitoring-config.service';
import { MonitoringConfig, MonitoringMetric } from '../../services/api/monitoring-server/monitoring-config.dto';

@Component({
  selector: 'app-monitoring-config',
  standalone: true,
  imports: [ReactiveFormsModule, FormsModule, CommonModule],
  templateUrl: './monitoring-config.component.html',
  styleUrls: ['./monitoring-config.component.css']
})
export class MonitoringConfigComponent implements OnInit {
  monitoringForm!: FormGroup;
  metrics: MonitoringMetric[] = [];
  loading = false;

  constructor(private fb: FormBuilder, private monitoringApi: MonitoringConfigService) {}

  ngOnInit() {
    this.monitoringForm = this.fb.group({
      provider: ['', Validators.required],
      region: ['', Validators.required],
      monitoringType: ['cloudwatch', Validators.required],
      instanceId: [''], // optional single instance ID
      credentials: this.fb.group({} as any)
    });
  }

  onProviderChange(provider: string) {
    let group: FormGroup;
    if (provider === 'aws') {
      group = this.fb.group({
        accessKeyId: ['', Validators.required],
        secretAccessKey: ['', Validators.required]
      });
    } else if (provider === 'azure') {
      group = this.fb.group({
        clientId: ['', Validators.required],
        clientSecret: ['', Validators.required],
        tenantId: ['', Validators.required],
        subscriptionId: ['', Validators.required]
      });
    } else if (provider === 'gcp') {
      group = this.fb.group({
        projectId: ['', Validators.required],
        credentials: ['', Validators.required]
      });
    } else {
      group = this.fb.group({});
    }
    this.monitoringForm.setControl('credentials', group);
  }

  get credentialControls() {
    return (this.monitoringForm.get('credentials') as FormGroup).controls;
  }

  fetchMetrics() {
    if (this.monitoringForm.invalid) {
      alert('Please fill all required fields.');
      return;
    }

    const { provider, region, monitoringType, instanceId, credentials } = this.monitoringForm.value;
    let parsedCredentials = credentials;

    if (provider === 'gcp') {
      try {
        parsedCredentials = { ...credentials, credentials: JSON.parse(credentials.credentials) };
      } catch {
        alert('Invalid GCP JSON credentials.');
        return;
      }
    }

    const payload: MonitoringConfig = {
      region,
      monitoringType,
      instanceId: instanceId || undefined,
      props: {
        provider,
        credentials: parsedCredentials
      }
    };

    this.loading = true;
    this.monitoringApi.fetchMetrics(payload).subscribe({
      next: (res: MonitoringMetric[]) => {
        this.metrics = res;
        this.loading = false;
      },
      error: (err: any) => {
        alert('Error fetching metrics: ' + err.message);
        this.loading = false;
      }
    });
  }

  get jsonPreview(): string {
    const { provider, credentials, instanceId, ...rest } = this.monitoringForm.value;
    const payload: MonitoringConfig = { ...rest, instanceId: instanceId || undefined, props: { provider, credentials } };
    return JSON.stringify(payload, null, 2);
  }
}
