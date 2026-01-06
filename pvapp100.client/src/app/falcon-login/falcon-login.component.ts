import { Component } from '@angular/core';
import { Falcon } from '../falcon';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-falcon-login',
  templateUrl: './falcon-login.component.html',
  styleUrl: './falcon-login.component.css'
})
export class FalconLoginComponent {
  falcon: Falcon = { id: 0, role: 1, name: "", email: "", studentId: "", userPw: "" };
  showError: boolean = false;

  constructor(private http: HttpClient,
    private router: Router) { }
  //constructor(private falconService: FalconService) { }

  login() {
    this.http.get<Falcon>('https://localhost:7171/Falcons/login/' + this.falcon.email)
      .subscribe(
        {
          next: (v: Falcon) => this.verifyFalcon(v),
          error: e => console.error(e)
        })
  }

  toRegister() {
    this.router.navigate(['Register'])
  }

  verifyFalcon(f: Falcon) {
    if (f.id >= 0 && f.userPw === this.falcon.userPw) {
      this.showError = false;

      if (f.role > 1) {
        this.router.navigate(['teacher-view', f.id])
      }
      else {
        this.router.navigate(['Submissions', f.id])
      }
    }
    else {
      this.showError = true;
      this.falcon.email = '';
      this.falcon.userPw = '';
    }
  }

  title = 'pvapp100.client';
}
