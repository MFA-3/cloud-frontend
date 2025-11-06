import { Component, OnDestroy } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router'; // ✅ added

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

  constructor(private http: HttpClient, private router: Router) {} // ✅ router added

  // ✅ Navigation helper
  navigate(path: string) {
    this.router.navigate([path]);
  }

  startEventStream() {
    if (this.es) this.es.close();
    this.es = new EventSource('/api/aws/provision-events');
    this.es.onmessage = ev => {
      try {
        const d = JSON.parse(ev.data);
        if (d.event === 'log') {
          this.logs.push(String(d.payload));
        } else if (d.event === 'error') {
          this.logs.push('ERROR: ' + JSON.stringify(d.payload));
        } else if (d.event === 'done') {
          this.logs.push('DONE');
        } else {
          this.logs.push(JSON.stringify(d));
        }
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
    try {
      const res: any = await this.http.post('http://localhost:3000/aws/provision-all', {}).toPromise();
      this.resultJson = res.resources || res;
      this.logs.push('Provisioning API returned');
    } catch (err: any) {
      console.error(err);
      this.error = err?.message || JSON.stringify(err);
      this.logs.push('Provisioning failed: ' + this.error);
    } finally {
      this.busy = false;
    }
  }

  ngOnDestroy(): void {
    if (this.es) this.es.close();
  }
}
