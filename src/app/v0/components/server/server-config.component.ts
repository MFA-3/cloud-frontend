import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ServerApiService } from '../../services/api/server/server-api.service';

@Component({
  selector: 'app-server-config',
  standalone: true,
  imports: [ReactiveFormsModule, FormsModule, CommonModule],
  templateUrl: './server-config.component.html',
  styleUrls: ['./server-config.component.css']
})
export class ServerConfigComponent implements OnInit {
  serverForm!: FormGroup;
  createdServers: any[] = [];

  constructor(private fb: FormBuilder, private serverApi: ServerApiService) {}

  ngOnInit() {
    this.serverForm = this.fb.group({
      provider: ['', Validators.required],
      region: ['', Validators.required],
      serverName: ['', Validators.required],
      os: ['', Validators.required],
      ramType: ['', Validators.required],
      storageGiB: [10, Validators.required],
      subnetId: ['', Validators.required],
      instanceCount: [1, Validators.required],
      credentials: this.fb.group({})
    });
  }

  get credentialsGroup(): FormGroup {
    return this.serverForm.get('credentials') as FormGroup;
  }

  onProviderChange(provider: string) {
    if (provider === 'aws') {
      this.serverForm.setControl(
        'credentials',
        this.fb.group({
          accessKeyId: ['', Validators.required],
          secretAccessKey: ['', Validators.required]
        })
      );
    } else if (provider === 'azure') {
      this.serverForm.setControl(
        'credentials',
        this.fb.group({
          clientId: ['', Validators.required],
          clientSecret: ['', Validators.required],
          tenantId: ['', Validators.required],
          subscriptionId: ['', Validators.required]
        })
      );
    } else if (provider === 'gcp') {
      this.serverForm.setControl(
        'credentials',
        this.fb.group({
          projectId: ['', Validators.required],
          credentials: ['', Validators.required]
        })
      );
    } else {
      this.serverForm.setControl('credentials', this.fb.group({}));
    }
  }

  onSubmit() {
    if (this.serverForm.invalid) {
      alert('Please fill all required fields.');
      return;
    }

    const { provider, credentials, ...rest } = this.serverForm.value;
    let parsedCredentials = credentials;

    if (provider === 'gcp') {
      try {
        parsedCredentials = { ...credentials, credentials: JSON.parse(credentials.credentials) };
      } catch {
        alert('Invalid GCP JSON credentials.');
        return;
      }
    }

    const payload = {
      ...rest,
      props: {
        provider,
        credentials: parsedCredentials
      }
    };

    this.serverApi.createServer(payload).subscribe({
      next: (res: any) => {
        alert('Server created successfully!');
        this.createdServers.push(res);
      },
      error: (err) => alert('Error: ' + err.message)
    });
  }

  connectServer(server: any) {
    alert(`Connect to server ${server.serverName} at IP: ${server.ipAddress}`);
  }

  get jsonPreview(): string {
    const { provider, credentials, ...rest } = this.serverForm.value;
    const payload = {
      ...rest,
      props: { provider, credentials }
    };
    return JSON.stringify(payload, null, 2);
  }
}
