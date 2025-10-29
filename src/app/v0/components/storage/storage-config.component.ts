import { Component, OnInit } from '@angular/core';
import {
  AbstractControl,
  FormArray,
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { StorageApiService } from '../../services/api/storage/storage-api.service';
import { CommonModule } from '@angular/common';
import { FolderNodeComponent } from './folder-node/folder-node.component';

@Component({
  selector: 'app-storage-config',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, FormsModule, FolderNodeComponent],
  templateUrl: './storage-config.component.html',
  styleUrls: ['./storage-config.component.css']
})
export class StorageConfigComponent implements OnInit {
  storageForm!: FormGroup;

  constructor(private fb: FormBuilder, private storageApi: StorageApiService) {}

  ngOnInit() {
    this.storageForm = this.fb.group({
      name: ['', Validators.required],
      country: ['', Validators.required],
      countryLocation: [''],
      countryTimeZone: [''],
      multiZone: [false],
      backup: [false],
      backupCron: [''],
      provider: ['', Validators.required],
      credentials: this.fb.group({}),
      folderStructure: this.fb.array([])
    });
  }

  // ✅ Getters
  get folderStructure(): FormArray {
    return this.storageForm.get('folderStructure') as FormArray;
  }

  get credentialsGroup(): FormGroup {
    return this.storageForm.get('credentials') as FormGroup;
  }
getChildren(folder: AbstractControl): FormArray {
  return (folder as FormGroup).get('children') as FormArray;
}


  // ✅ Folder operations
  createFolder(name = '', children: FormArray = this.fb.array([])): FormGroup {
    return this.fb.group({
      name: [name, Validators.required],
      children
    });
  }

  addRootFolder() {
    this.folderStructure.push(this.createFolder());
  }

   removeFolder(index: number) {
    this.folderStructure.removeAt(index);
  }

  addChildFolder(folder: AbstractControl) {
  const fg = folder as FormGroup;
  this.getChildren(fg).push(this.createFolder());
}

removeChildFolder(parent: AbstractControl, index: number) {
  const fg = parent as FormGroup;
  this.getChildren(fg).removeAt(index);
}


  // ✅ Provider-specific credentials
  onProviderChange(provider: string) {
    if (provider === 'aws') {
      this.storageForm.setControl(
        'credentials',
        this.fb.group({
          accessKeyId: ['', Validators.required],
          secretAccessKey: ['', Validators.required],
          region: ['', Validators.required]
        })
      );
    } else if (provider === 'azure') {
      this.storageForm.setControl(
        'credentials',
        this.fb.group({
          connectionString: ['', Validators.required]
        })
      );
    } else if (provider === 'gcp') {
      this.storageForm.setControl(
        'credentials',
        this.fb.group({
          projectId: ['', Validators.required],
          credentials: ['', Validators.required]
        })
      );
    } else {
      this.storageForm.setControl('credentials', this.fb.group({}));
    }
  }

  // ✅ Submit
 onSubmit() {
  if (this.storageForm.invalid) {
    alert('Please fill required fields.');
    return;
  }

  const { provider, credentials, ...rest } = this.storageForm.value;

  // If GCP, parse credentials JSON
  let parsedCredentials = credentials;
  if (provider === 'gcp') {
    try {
      parsedCredentials = {
        ...credentials,
        credentials: JSON.parse(credentials.credentials)
      };
    } catch (e) {
      alert('Invalid GCP JSON credentials.');
      return;
    }
  }

  const payload = {
    ...rest,
    props: { provider, credentials: parsedCredentials }
  };

  console.log('Submitting:', payload);

  this.storageApi.createStorage(payload).subscribe({
    next: () => alert('Storage config submitted successfully!'),
    
    error: (err) => alert('Error: ' + err.message)
  });
}


  // ✅ JSON preview getter
  get jsonPreview(): string {
    const { provider, credentials, ...rest } = this.storageForm.value;
    const payload = {
      ...rest,
      props: { provider, credentials }
    };
    return JSON.stringify(payload, null, 2);
  }
}
