import { Component, OnDestroy } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-provision',
  templateUrl: './provision.component.html',
  styleUrls: ['./provision.component.css'],
  imports: [FormsModule, CommonModule],
  standalone: true,
})
export class ProvisionComponent implements OnDestroy {
  logs: string[] = [];
  es: EventSource | null = null;
  busy = false;
  resultJson: any = null;
  error: string | null = null;

  // Form fields
  accessKeyId = '';
  secretAccessKey = '';
  region = 'us-east-1';
  projectName = '';

  constructor(private http: HttpClient) {}

  startEventStream() {
    if (this.es) this.es.close();
    this.es = new EventSource('http://localhost:3000/aws/provision-events');
    this.es.onmessage = ev => {
      try {
        const msg = typeof ev.data === 'string' ? ev.data : JSON.stringify(ev.data);
        this.logs.push(msg);
      } catch {
        this.logs.push(ev.data);
      }
    };
    this.es.onerror = (err) => {
      console.error('SSE error', err);
    };
  }

  async provisionAll() {
    this.logs = [];
    this.resultJson = null;
    this.error = null;
    this.busy = true;
    this.startEventStream();

    const payload = {
      accessKeyId: this.accessKeyId,
      secretAccessKey: this.secretAccessKey,
      region: this.region,
      projectName: this.projectName || `project-${Date.now()}`
    };

    try {
      const res: any = await this.http
        .post('http://localhost:3000/aws/provision-all', payload)
        .toPromise();
      this.resultJson = res.resources || res;
      this.logs.push('✅ Provisioning API returned successfully');
    } catch (err: any) {
      console.error(err);
      this.error = err?.message || JSON.stringify(err);
      this.logs.push('❌ Provisioning failed: ' + this.error);
    } finally {
      this.busy = false;
    }
  }

  ngOnDestroy(): void {
    if (this.es) this.es.close();
  }
}
