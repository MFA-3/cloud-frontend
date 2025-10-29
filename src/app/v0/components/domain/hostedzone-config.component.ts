import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { hostedZoneApiService } from '../../services/api/domain/hostedzone-api.service';

@Component({
  selector: 'app-hostedzone-config',
  standalone: true,
  imports: [ReactiveFormsModule, FormsModule, CommonModule],
  templateUrl: './hostedzone-config.component.html',
  styleUrls: ['./hostedzone-config.component.css'],
})
export class hostedzoneConfigComponent implements OnInit {
  hzForm!: FormGroup;

  constructor(private fb: FormBuilder, private hzApi: hostedZoneApiService) {}

  ngOnInit() {
    this.hzForm = this.fb.group({
      name: ['', Validators.required],
      domain: ['', Validators.required],
      provider: ['', Validators.required],
      records: this.fb.array([]),
      credentials: this.fb.group({}),
    });
  }

  get records(): FormArray {
    return this.hzForm.get('records') as FormArray;
  }

  get credentialsGroup(): FormGroup {
    return this.hzForm.get('credentials') as FormGroup;
  }

  // Provider-specific credentials
  onProviderChange(provider: string) {
    if (provider === 'aws') {
      this.hzForm.setControl(
        'credentials',
        this.fb.group({
          accessKeyId: ['', Validators.required],
          secretAccessKey: ['', Validators.required],
          region: ['', Validators.required],
        })
      );
    } else if (provider === 'azure') {
      this.hzForm.setControl(
        'credentials',
        this.fb.group({
          clientId: ['', Validators.required],
          clientSecret: ['', Validators.required],
          tenantId: ['', Validators.required],
          subscriptionId: ['', Validators.required],
        })
      );
    } else if (provider === 'gcp') {
      this.hzForm.setControl(
        'credentials',
        this.fb.group({
          projectId: ['', Validators.required],
          credentials: ['', Validators.required],
        })
      );
    } else {
      this.hzForm.setControl('credentials', this.fb.group({}));
    }
  }

  createRecord(name = '', type = 'A', value = ''): FormGroup {
    return this.fb.group({
      name: [name, Validators.required],
      type: [type, Validators.required],
      value: [value, Validators.required],
    });
  }

  addRecord() {
    this.records.push(this.createRecord());
  }

  removeRecord(index: number) {
    this.records.removeAt(index);
  }

  onSubmit() {
    if (this.hzForm.invalid) {
      alert('Please fill all required fields.');
      return;
    }

    const { provider, credentials, ...rest } = this.hzForm.value;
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

    console.log('Submitting Hosted Zone Config:', payload);

    this.hzApi.createHostedZone(payload).subscribe({
      next: () => alert('Hosted Zone config submitted successfully!'),
      error: (err) => alert('Error: ' + err.message),
    });
  }

  get jsonPreview(): string {
    const { provider, credentials, ...rest } = this.hzForm.value;
    const payload = {
      ...rest,
      props: { provider, credentials },
    };
    return JSON.stringify(payload, null, 2);
  }
}
