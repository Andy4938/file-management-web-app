import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Assignment } from '../new-submission/new-submission.component';
import { Submission } from '../submissions/submissions.component';
import { Observable } from 'rxjs/internal/Observable';
import { FileSaverService } from 'ngx-filesaver';
import { saveAs } from '@progress/kendo-file-saver';
import { Falcon } from '../falcon';

@Component({
  selector: 'app-teacher-view',
  templateUrl: './teacher-view.component.html',
  styleUrl: './teacher-view.component.css'
})

export class TeacherViewComponent implements OnInit {
  falconId: number = 1;
  assignments: Assignment[] = [];
  selectedAssignment: Assignment = { id: 0, name: 'a', className: 'b', dueDate: 'c' };
  submissions: Submission[] = [];
  showSubs: boolean = false;
  showListView: boolean = true;
  showImageView: boolean = false;
  imgData: string = '';
  subChanged: boolean[] = Array.apply(null, Array(200)).map(function () { return false; });
  isTeacher: boolean = true;
  falcons: Falcon[] = [];

  constructor(private http: HttpClient,
    private router: Router,
    private route: ActivatedRoute,
    private fileSaver: FileSaverService) { }

  ngOnInit() {
    this.falconId = Number(this.route.snapshot.paramMap.get('id'));

    this.http.get<Falcon[]>('https://localhost:7171/Falcons')
      .subscribe({
        next: (v: Falcon[]) => {
          this.falcons = v;
            for (var f of v) {
              if (f.id == this.falconId) {
                this.isTeacher = (f.role == 3);
                break;
              }
            }
          },
        error: (e) => console.log(e)
      });

    this.http.get<Assignment[]>('https://localhost:7171/Falcons/teacherAssignments/' + 3)
      .subscribe(
        {
          next: (v: Assignment[]) => this.assignments = v,
          error: e => console.error(e)
        })
  }

  onAssignmentChange() {
    this.http.get<Submission[]>('https://localhost:7171/Falcons/submissionsByA/' + this.selectedAssignment.id)
      .subscribe(
        {
          next: (v: Submission[]) => this.submissions = v,
          error: e => console.error(e)
        })

    this.showSubs = true;
  }

  showImage(subId: number) {
    for (var sub of this.submissions) {
      if (sub.id === subId) {
        this.imgData = 'data:image/jpeg;base64,' + sub.imageContent;
        break;
      }
    }
    this.showImageView = true;
    this.showListView = false;
  }

  saveFile(subId: number) {
    for (var sub of this.submissions) {
      if (sub.id === subId) {
        const res = 'data: ${application/octet-stream};base64, ' + sub.fileContent;
        saveAs(res, sub.fileName);
        break;  
      }
    }
  }

  showList() {
    this.showImageView = false;
    this.showListView = true;
  }

  saveSubmission(subId: number) {
    for (var sub of this.submissions) {
      if (sub.id === subId) {
        this.saveToServer(sub);
        break;
      }
    }
  }

  onSubChange(subId: number) {
    this.subChanged[subId] = true;
  }

  private saveToServer(sub: Submission) {
    const headers = new HttpHeaders();
    headers.append('Content-Type', 'application/json');
    headers.append('Accept', 'application/json');

    const httpOptions = {
      headers: headers
    };

    this.http.post<any>('https://localhost:7171/Falcons/submissions', sub, httpOptions)
      .subscribe(
        {
          next: (v) => console.info(v),
          error: e => console.error(e)
        });

    this.subChanged[sub.id] = false;
  }
}
