import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
  FormsModule,
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ecrApiService } from '../../services/api/artifact/artifact-api.service';
import { ecrConfig } from '../../services/api/artifact/artifact-config.dto';

@Component({
  selector: 'app-ecr-config',
  standalone: true,
  imports: [ReactiveFormsModule, FormsModule, CommonModule],
  templateUrl: './artifact-config.component.html',
  styleUrls: ['./artifact-config.component.css'],
})
export class EcrConfigComponent implements OnInit {
  ecrForm!: FormGroup;

  constructor(private fb: FormBuilder, private ecrApi: ecrApiService) {}

  ngOnInit() {
    this.ecrForm = this.fb.group({
      name: ['', Validators.required],
      region: ['', Validators.required],
      provider: ['', Validators.required],
      repositoryName: ['', Validators.required],
      visibility: ['private', Validators.required],
      credentials: this.fb.group({}),
    });
  }

  get credentialsGroup(): FormGroup {
    return this.ecrForm.get('credentials') as FormGroup;
  }

  onProviderChange(provider: string) {
    if (provider === 'aws') {
      this.ecrForm.setControl(
        'credentials',
        this.fb.group({
          accessKeyId: ['', Validators.required],
          secretAccessKey: ['', Validators.required],
          region: ['', Validators.required],
        })
      );
    } else if (provider === 'azure') {
      this.ecrForm.setControl(
        'credentials',
        this.fb.group({
          clientId: ['', Validators.required],
          clientSecret: ['', Validators.required],
          tenantId: ['', Validators.required],
          subscriptionId: ['', Validators.required],
          registryName: ['', Validators.required],
        })
      );
    } else if (provider === 'gcp') {
      this.ecrForm.setControl(
        'credentials',
        this.fb.group({
          projectId: ['', Validators.required],
          credentials: ['', Validators.required],
        })
      );
    } else {
      this.ecrForm.setControl('credentials', this.fb.group({}));
    }
  }

  onSubmit() {
    if (this.ecrForm.invalid) {
      alert('Please fill all required fields.');
      return;
    }

    const { name, region, provider, repositoryName, visibility, credentials } =
      this.ecrForm.value;

    let parsedCredentials = credentials;

    if (provider === 'gcp') {
  try {
    const json = JSON.parse(credentials.credentials);
    parsedCredentials = {
      projectId: credentials.projectId,
      client_email: json.client_email,
      private_key: json.private_key,
    };
  } catch (err) {
    alert('Invalid GCP JSON credentials.');
    return;
  }
}

    const payload: ecrConfig = {
      name,
      region,
      repositoryName,
      visibility,
      props: {
        provider,
        credentials: parsedCredentials,
      },
    };

    console.log('Submitting ECR config:', payload);

    this.ecrApi.createEcr(payload).subscribe({
      next: () => alert('Registry created successfully!'),
      error: (err) => alert('Error: ' + err.message),
    });
  }

  get jsonPreview(): string {
    const { name, region, provider, repositoryName, visibility, credentials } =
      this.ecrForm.value;

    return JSON.stringify(
      {
        name,
        region,
        repositoryName,
        visibility,
        props: {
          provider,
          credentials,
        },
      },
      null,
      2
    );
  }
}
