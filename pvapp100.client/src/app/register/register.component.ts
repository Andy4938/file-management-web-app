import { Component, OnInit } from '@angular/core';
import { Falcon } from '../falcon';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})

export class RegisterComponent implements OnInit {
  falcon: Falcon = { id: 0, role: 1, studentId: "", name: "", email: "", userPw: "" };
  //class: Class = { id: 0, name: '', teacherId: 0, code: 0 };
  classCode: number = NaN;
  showCodeError: boolean = false;
  showNameError: boolean = false;
  showIdError: boolean = false;
  showEmailError: boolean = false;
  showPasswordError: boolean = false;
  validID: boolean = false;
  validPW: boolean = false;
  validEmail: boolean = false;
  validName: boolean = false;
  hasDuplicate: boolean = false;
  falcons: Falcon[] = [];
  classes: Class[] = [];

  constructor(private http: HttpClient,
    private router: Router) { }

  ngOnInit() {
    this.http.get<Falcon[]>('https://localhost:7171/Falcons')
      .subscribe({
        next: (v: Falcon[]) => this.falcons = v,
        error: (e) => console.log(e)
      });

    this.http.get<Class[]>('https://localhost:7171/Falcons/Classes')
      .subscribe({
        next: (v: Class[]) => this.classes = v,
        error: (e) => console.log(e)
      });
  }

  toLogin() {
    this.router.navigate(['/FalconLogin'])
  }

  hideErrors() {
    this.showNameError = false;
    this.showIdError = false;
    this.showEmailError = false;
    this.showPasswordError = false;
    this.hasDuplicate = false;
  }

  register() {
    for (var c of this.classes) {
      if (c.code == this.classCode) {
        this.hideErrors();
        this.showCodeError = false;
        this.verifyRegistration(this.falcon);
      }
      else {
        this.showCodeError = true;
        this.hideErrors();
      }
    }
  }

  verifyRegistration(f: Falcon) {
    this.hideErrors();
    this.showCodeError = false;
    this.validID = (this.validateStudentID(f.studentId));
    this.validPW = (this.validatePassword(f.userPw));
    this.validEmail = (this.validateEmail(f.email));
    this.validName = (this.validateName(f.name));
    if (this.validID && this.validPW && this.validEmail && this.validName) {
      if (!this.checkDuplicate(f.studentId, f.email)) {
        this.http.post<any>('https://localhost:7171/Falcons/Register', f)
          .subscribe(
            {
              next: (v) => console.info(v),
              error: e => console.error(e)
            });
        this.router.navigate(['/Register/Success'])
      }
      else {
        this.hasDuplicate = true;
      }
    }
    else {
      if (this.validName) {
        if (this.validID) {
          if (this.validEmail) {
            this.showPasswordError = true;
          }
          else {
            this.showEmailError = true;
          }
        }
        else {
          this.showIdError = true;
        }
      }
      else {
        this.showNameError = true;
        console.log(this.validName);
      }
    }
  }

  validateStudentID(sID: string): boolean{
    return /^[0-9]+$/.test(sID); //Must be a number
  }

  validatePassword(pw: string): boolean {
    return pw.trim().length >= 6;
  }

  validateEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; //Character before @, character between @ and ., character after .
    return emailRegex.test(email);
  }

  validateName(name: string): boolean {
    const nameRegex = /^[a-zA-Z]+([ '-][a-zA-Z]+)*$/;
    return nameRegex.test(name);
  }

  checkDuplicate(sID: string, email: string): boolean {
    console.log(this.falcons);
    for (var falcon of this.falcons) {
      console.log(falcon.email);
      console.log(falcon.studentId);
      if (email == falcon.email || sID == falcon.studentId) {
        console.log("oh");
        return true;
      }
    }
    console.log("what");
    return false;
    //this.hasDuplicate = false;
    //falcons.forEach((item) => {
    //  console.log("h");
    //  item.forEach((f) => {
    //    if (email == f.email || sID == f.studentId) {
    //      this.hasDuplicate = true;
    //      console.log("Duplicate present");
    //      console.log(this.hasDuplicate);
    //    }
    //  })
    //})
    //console.log(this.hasDuplicate);
    //return this.hasDuplicate;
  }
}

export interface Class {
  id: number;
  name: string;
  teacherId: number;
  code: number;
}
