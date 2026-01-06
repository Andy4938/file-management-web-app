import { HttpClientModule } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
//import { MatDialogModule } from '@angular/material/dialog';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AssignmentsComponent } from './assignments/assignments.component';
import { SubmissionsComponent } from './submissions/submissions.component';
import { FalconLoginComponent } from './falcon-login/falcon-login.component';
import { NewSubmissionComponent } from './new-submission/new-submission.component';
import { TeacherViewComponent } from './teacher-view/teacher-view.component';
import { RegisterComponent } from './register/register.component';
import { SuccessComponent } from './success/success.component';
import { FileSaverModule } from 'ngx-filesaver';

@NgModule({
  declarations: [
    AppComponent,
    AssignmentsComponent,
    SubmissionsComponent,
    FalconLoginComponent,
    NewSubmissionComponent,
    TeacherViewComponent,
    RegisterComponent,
    SuccessComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    HttpClientModule,
    AppRoutingModule,
    FileSaverModule
   // MatDialogModule,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
