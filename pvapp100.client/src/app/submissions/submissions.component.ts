import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
//import { AgGridAngular } from 'ag-grid-angular';
//import { ColDef } from 'ag-grid-community';

@Component({
  selector: 'submissions',
  //standalone: true,
  //imports: [AgGridAngular],
  templateUrl: './submissions.component.html',
  styleUrl: './submissions.component.css'
})
export class SubmissionsComponent implements OnInit {
  falconId: number = 0;
  submissions: Submission[] = [];
  //colDef: ColDef[] = [
  //  { field: "Assignment" },
  //  { field: "File" },
  //  { field: "Image" },
  //  { field: "Status" },
  //  { field: "Grade" },
  //];

  constructor(private http: HttpClient,
              private router: Router,
              private route: ActivatedRoute) { }

  ngOnInit() {
    //this.route.paramMap.pipe(
    //  switchMap(params => {
    //    this.falconId = Number(params.get('id'));
    //  }))

    this.falconId = Number(this.route.snapshot.paramMap.get('id'));
    this.http.get<Submission[]>('https://localhost:7171/Falcons/submissionsByU/' + this.falconId)
      .subscribe(
        {
          next: (v: Submission[]) => this.submissions = v,
          error: e => console.error(e)
        })
  }

  addSub() {
    this.router.navigate(['new-submission', this.falconId])
  }
}

export interface Submission {
  id: number;
  assignmentId: number;
  assignmentName: string;
  userId: number;
  userName: string;
  fileName: string;
  fileContent: Blob;
  imageName: string;
  imageContent: Blob;
  status: number;
  grade: number;
}
