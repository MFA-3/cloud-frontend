import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-provision',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
  imports: [CommonModule],
  standalone: true,
})
export class homeComponent {
  constructor(private router: Router) {}

  // ✅ Simple navigation helper
  navigate(path: string) {
    this.router.navigate([path]);
  }
}
