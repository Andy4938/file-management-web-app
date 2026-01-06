import { HttpClient, HttpHeaders } from '@angular/common/http';
import { OnInit } from '@angular/core';
import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-new-submission',
  templateUrl: './new-submission.component.html',
  styleUrl: './new-submission.component.css',
})

export class NewSubmissionComponent implements OnInit {
  falconId: number = 1;
  assignments: Assignment[] = [];
  selectedAssignment: Assignment = { id:0, name: 'a', className: 'b', dueDate: 'c'};
  imageAddress: string = 'C:\\Andy\\Files\\Falcons.png';
  fileName: string = '';
  imageName: string = '';
  dataFile: File | undefined;
  imageFile: File | undefined;

  constructor(private http: HttpClient,
    private router: Router,
    private route: ActivatedRoute) { }

  ngOnInit() {
    this.falconId = Number(this.route.snapshot.paramMap.get('id'));
    this.http.get<Assignment[]>('https://localhost:7171/Falcons/assignments')
      .subscribe(
        {
          next: (v: Assignment[]) => this.assignments = v,
          error: e => console.error(e)
        })
  }

  attachFile() {

  }

  attachImage() {

  }

  onFileSelected(event: Event) {
    const target = event.target as HTMLInputElement;
    if (target.files) {
      const file: File = target.files[0];

      if (file) {
        this.fileName = file.name;
        this.dataFile = file;
      }
    }
  }

  onImageSelected(event: Event) {
    const target = event.target as HTMLInputElement;
    if (target.files) {
      const file: File = target.files[0];

      if (file) {
        this.imageName = file.name;
        this.imageFile = file;
      }
    }
  }

  submit() {
    const formData = new FormData();
    formData.append('AssignmentId', this.selectedAssignment.id.toString());
    formData.append('UserId', this.falconId.toString());
    formData.append('FileName', this.fileName);
    formData.append('ImageName', this.imageName);

    if (this.dataFile) {
      formData.append('DataFile', this.dataFile, this.fileName);
    }

    if (this.imageFile) {
      formData.append('ImageFile', this.imageFile, this.imageName);
    }

    const headers = new HttpHeaders();
    headers.append('Content-Type', 'multipart/form-data');
    headers.append('Accept', 'application/json');

    const httpOptions = {
      headers: headers
    };

    this.http.post<any>('https://localhost:7171/Falcons/Submission', formData, httpOptions)
      .subscribe(
        {
          next: (v) => console.info(v),
          error: e => console.error(e)
        });

    this.router.navigate(['Submissions', this.falconId])
  }
}

export interface Assignment {
  id: number;
  name: string;
  className: string;
  dueDate: string;
}

