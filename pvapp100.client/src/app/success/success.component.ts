import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-success',
  templateUrl: './success.component.html',
  styleUrl: './success.component.css'
})
export class SuccessComponent {
  constructor(private http: HttpClient,
    private router: Router) { }

  toLogin() {
    this.router.navigate(['/FalconLogin'])
  }
}
