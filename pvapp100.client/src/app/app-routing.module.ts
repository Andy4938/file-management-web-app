import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { SubmissionsComponent } from './submissions/submissions.component';
import { FalconLoginComponent } from './falcon-login/falcon-login.component';
import { NewSubmissionComponent } from './new-submission/new-submission.component';
import { TeacherViewComponent } from './teacher-view/teacher-view.component';
import { RegisterComponent } from './register/register.component';
import { SuccessComponent } from './success/success.component';

const routes: Routes = [
  { path: '', redirectTo: '/FalconLogin', pathMatch: 'full' },
  { path: 'FalconLogin', component: FalconLoginComponent },
  { path: 'Submissions/:id', component: SubmissionsComponent },
  { path: 'new-submission/:id', component: NewSubmissionComponent },
  { path: 'teacher-view/:id', component: TeacherViewComponent },
  { path: 'Register', component: RegisterComponent },
  { path: 'Register/Success', component: SuccessComponent }
];

@NgModule({
  imports: [
    BrowserModule,
    FormsModule,
    RouterModule.forRoot(routes)],
  exports: [RouterModule]
})

export class AppRoutingModule { }
