import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { LoadBalancerApiService } from '../../services/api/loadbalancer/loadbalancer-api.service';
import { LoadBalancerConfig, CreatedLoadBalancer } from '../../services/api/loadbalancer/loadbalancer-config.dto';

@Component({
  selector: 'app-loadbalancer-config',
  standalone: true,
  imports: [ReactiveFormsModule, FormsModule, CommonModule],
  templateUrl: './loadbalancer-config.component.html',
  styleUrls: ['./loadbalancer-config.component.css']
})
export class LoadbalancerConfigComponent implements OnInit {
  lbForm!: FormGroup;
  createdLoadBalancers: CreatedLoadBalancer[] = [];
  instances: { instanceId: string; serverName: string; ipAddress?: string }[] = [];
  showInstanceDropdown = false;
  showIpField = false;

  constructor(private fb: FormBuilder, private lbApi: LoadBalancerApiService) {}

  ngOnInit() {
    this.lbForm = this.fb.group({
      provider: ['', Validators.required],
      region: ['', Validators.required],
      loadBalancerName: ['', Validators.required],
      type: ['application', Validators.required],
      port: [80, Validators.required],
      targetType: ['instance', Validators.required],
      subnetIds: ['', Validators.required],
      credentials: this.fb.group({})
    });
  }

  get credentialsGroup(): FormGroup {
    return this.lbForm.get('credentials') as FormGroup;
  }

  onProviderChange(provider: string) {
    if (provider === 'aws') {
      this.lbForm.setControl('credentials', this.fb.group({
        accessKeyId: ['', Validators.required],
        secretAccessKey: ['', Validators.required]
      }));
    } else if (provider === 'azure') {
      this.lbForm.setControl('credentials', this.fb.group({
        clientId: ['', Validators.required],
        clientSecret: ['', Validators.required],
        tenantId: ['', Validators.required],
        subscriptionId: ['', Validators.required]
      }));
    } else if (provider === 'gcp') {
      this.lbForm.setControl('credentials', this.fb.group({
        projectId: ['', Validators.required],
        credentials: ['', Validators.required]
      }));
    } else {
      this.lbForm.setControl('credentials', this.fb.group({}));
    }
  }

  onTargetTypeChange() {
    const targetType = this.lbForm.get('targetType')?.value;
    this.showInstanceDropdown = targetType === 'instance';
    this.showIpField = targetType === 'ip';
  }

  /** Fetch available instances for selected provider */
  fetchInstances() {
    if (!this.lbForm.value.provider || !this.lbForm.value.region || !this.lbForm.value.credentials) {
      alert('Please fill in provider, region, and credentials first.');
      return;
    }

    const payload: LoadBalancerConfig = {
      loadBalancerName: '', // Not needed for fetch
      type: 'application',
      port: 0,
      subnetIds: '',
      region: this.lbForm.value.region,
      props: {
        provider: this.lbForm.value.provider,
        credentials: this.lbForm.value.credentials
      }
    };

    this.lbApi.fetchInstances(payload).subscribe({
      next: (res) => {
        this.instances = res.instances || [];
        alert('Fetched instances successfully!');
      },
      error: (err) => alert('Error fetching instances: ' + err.message)
    });
  }

  /** Create a new load balancer */
  onSubmit() {
    if (this.lbForm.invalid) {
      alert('Please fill all required fields.');
      return;
    }

    const { provider, credentials, ...rest } = this.lbForm.value;
    let parsedCredentials = credentials;

    if (provider === 'gcp') {
      try {
        parsedCredentials = { ...credentials, credentials: JSON.parse(credentials.credentials) };
      } catch {
        alert('Invalid GCP JSON credentials.');
        return;
      }
    }

    const payload: LoadBalancerConfig = {
      ...rest,
      props: {
        provider,
        credentials: parsedCredentials
      }
    };

    this.lbApi.createLoadBalancer(payload).subscribe({
      next: (res) => {
        alert('Load Balancer created successfully!');
        this.createdLoadBalancers.push(res);
      },
      error: (err) => alert('Error creating Load Balancer: ' + err.message)
    });
  }

  /** JSON preview for debugging */
  get jsonPreview(): string {
    const { provider, credentials, ...rest } = this.lbForm.value;
    const payload: LoadBalancerConfig = {
      ...rest,
      props: { provider, credentials }
    };
    return JSON.stringify(payload, null, 2);
  }
}
