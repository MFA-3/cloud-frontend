import { Component, OnInit } from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
  FormsModule,
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { vpcApiService } from '../../services/api/vpc/vcp-api.service';

@Component({
  selector: 'app-vpc-config',
  standalone: true,
  imports: [ReactiveFormsModule, FormsModule, CommonModule],
  templateUrl: './vpc-config.component.html',
  styleUrls: ['./vpc-config.component.css'],
})
export class vpcConfigComponent implements OnInit {
  vpcForm!: FormGroup;

  constructor(private fb: FormBuilder, private vpcApi: vpcApiService) {}

  ngOnInit() {
    this.vpcForm = this.fb.group({
      name: ['', Validators.required],
      region: ['', Validators.required],
      description: [''],
      provider: ['', Validators.required],
      networkConfig: this.fb.array([]),
      credentials: this.fb.group({}),
    });
  }

  // Getters
  get networkConfig(): FormArray {
    return this.vpcForm.get('networkConfig') as FormArray;
  }

  get credentialsGroup(): FormGroup {
    return this.vpcForm.get('credentials') as FormGroup;
  }


  
  // Provider-specific credentials
  onProviderChange(provider: string) {
    if (provider === 'aws') {
      this.vpcForm.setControl(
        'credentials',
        this.fb.group({
          accessKeyId: ['', Validators.required],
          secretAccessKey: ['', Validators.required],
          region: ['', Validators.required],
        })
      );
    } else if (provider === 'azure') {
      this.vpcForm.setControl(
        'credentials',
        this.fb.group({
          clientId: ['', Validators.required],
          clientSecret: ['', Validators.required],
          tenantId: ['', Validators.required],
          subscriptionId: ['', Validators.required],
        })
      );
    } else if (provider === 'gcp') {
      this.vpcForm.setControl(
        'credentials',
        this.fb.group({
          projectId: ['', Validators.required],
          credentials: ['', Validators.required],
        })
      );
    } else {
      this.vpcForm.setControl('credentials', this.fb.group({}));
    }
  }

  // Network configuration
  createNetwork(name = '', cidr = '', subnets: FormArray = this.fb.array([])): FormGroup {
    return this.fb.group({
      name: [name, Validators.required],
      cidr: [cidr, Validators.required],
      subnets,
    });
  }

  createSubnet(name = '', cidr = ''): FormGroup {
    return this.fb.group({
      name: [name, Validators.required],
      cidr: [cidr, Validators.required],
    });
  }

  addNetwork() {
    this.networkConfig.push(this.createNetwork());
  }

  removeNetwork(index: number) {
    this.networkConfig.removeAt(index);
  }

  getSubnets(network: FormGroup): FormArray {
    return network.get('subnets') as FormArray;
  }

  addSubnet(network: FormGroup) {
    this.getSubnets(network).push(this.createSubnet());
  }

  removeSubnet(network: FormGroup, index: number) {
    this.getSubnets(network).removeAt(index);
  }

  getNetworkGroup(index: number): FormGroup {
  return this.networkConfig.at(index) as FormGroup;
}


  // Submit
  onSubmit() {
    if (this.vpcForm.invalid) {
      alert('Please fill all required fields.');
      return;
    }

    const { provider, credentials, ...rest } = this.vpcForm.value;
    let parsedCredentials = credentials;

    if (provider === 'gcp') {
      try {
        parsedCredentials = {
          ...credentials,
          credentials: JSON.parse(credentials.credentials),
        };
      } catch {
        alert('Invalid GCP JSON credentials.');
        return;
      }
    }

    const payload = {
      ...rest,
      props: { provider, credentials: parsedCredentials },
    };

    console.log('Submitting vpc Config:', payload);

    this.vpcApi.createvpc(payload).subscribe({
      next: () => alert('vpc config submitted successfully!'),
      error: (err) => alert('Error: ' + err.message),
    });
  }

  // JSON preview getter
  get jsonPreview(): string {
    const { provider, credentials, ...rest } = this.vpcForm.value;
    const payload = {
      ...rest,
      props: { provider, credentials },
    };
    return JSON.stringify(payload, null, 2);
  }
}
