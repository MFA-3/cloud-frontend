import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { TunnelService } from '../../tunnel.service';
import { Subscription } from 'rxjs';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-webhooks-config',
  templateUrl: './webhooks-config.html',
  imports: [CommonModule, FormsModule],
  styleUrls: ['./webhooks-config.css']
})
export class WebhooksConfig implements OnInit, OnDestroy {
  status: 'Running' | 'Exited' = 'Exited';
  url: string | null = null;
  logs: string = '';
  backendBase = 'https://api.devops.geeth.io';
  envFile?: File;
  uploadingEnv = false;
  loading = false;
  private statusPoller?: Subscription;

  // ✅ Environment variable section
  envVars: Record<string, string> = {};
  newKey = '';
  newValue = '';

  constructor(
    private http: HttpClient,
    private tunnelService: TunnelService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.checkStatus();
    this.loadEnvVars(); // 👈 Load environment variables on page init
  }

  ngOnDestroy() {
    this.statusPoller?.unsubscribe();
  }

  // 🟢 STATUS HANDLING
  checkStatus() {
    this.tunnelService.getStatus().subscribe({
      next: (res) => {
        this.status = res.running ? 'Running' : 'Exited';
        this.url = res.url;
        this.cdr.detectChanges();
      },
      error: () => {
        this.status = 'Exited';
        this.url = null;
        this.cdr.detectChanges();
      }
    });
  }

  toggleTunnel() {
    this.loading = true;

    if (this.status === 'Running') {
      this.stopPolling();
      this.tunnelService.stopTunnel().subscribe({
        next: () => {
          this.status = 'Exited';
          this.url = null;
          this.loading = false;
          this.cdr.detectChanges();
        },
        error: () => (this.loading = false)
      });
    } else {
      this.tunnelService.startTunnel().subscribe({
        next: (res) => {
          console.log('Tunnel response:', res);
          if (res.url) {
            this.status = 'Running';
            this.url = res.url;
            this.cdr.detectChanges();
          } else {
            setTimeout(() => this.checkStatus(), 4000);
          }
          this.loading = false;
        },
        error: () => (this.loading = false)
      });
    }
  }

  private stopPolling() {
    this.statusPoller?.unsubscribe();
    this.statusPoller = undefined;
  }

  // 🟢 ENV FILE UPLOAD
  onFileSelected(event: any) {
    this.envFile = event.target.files[0];
  }

  uploadEnv() {
    if (!this.envFile) return;
    const formData = new FormData();
    formData.append('file', this.envFile);
    this.uploadingEnv = true;

    this.http.post(`${this.backendBase}/env/upload`, formData).subscribe({
      next: () => {
        alert('✅ .env uploaded successfully');
        this.uploadingEnv = false;
      },
      error: () => {
        alert('❌ Failed to upload .env');
        this.uploadingEnv = false;
      }
    });
  }

  // 🟢 PIPELINE LOGS
 loadLogs() {
  this.http.get('https://api.devops.geeth.io/webhook/logs', { responseType: 'text' })
    .subscribe({
      next: res => this.logs = res,
      error: () => this.logs = '❌ Failed to load logs'
    });
}

  // 🟢 COPY URL
  copyUrl() {
    if (this.url) {
      navigator.clipboard.writeText(this.url);
      alert('📋 URL copied to clipboard!');
    }
  }

  // 🟢 ENVIRONMENT VARIABLES FEATURE
  objectKeys(obj: any) {
    return Object.keys(obj);
  }

  loadEnvVars() {
    this.http.get<Record<string, string>>(`${this.backendBase}/env`).subscribe({
      next: (data) => this.envVars = data,
      error: () => alert('❌ Failed to load environment variables')
    });
  }

  addEnvVar() {
    if (!this.newKey || !this.newValue) {
      alert('⚠️ Please enter both key and value');
      return;
    }

    const payload: Record<string, string> = {};
    payload[this.newKey] = this.newValue;

    this.http.post(`${this.backendBase}/env`, payload).subscribe({
      next: (res: any) => {
        alert(res.message);
        this.newKey = '';
        this.newValue = '';
        this.loadEnvVars();
      },
      error: () => alert('❌ Failed to update environment.json')
    });
  }
}
