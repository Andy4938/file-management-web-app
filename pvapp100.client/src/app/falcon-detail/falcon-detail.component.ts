import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';

import { Falcon } from '../falcon';
import { FalconService } from '../falcon.service';

@Component({
  selector: 'app-falcon-detail',
  templateUrl: './falcon-detail.component.html',
  styleUrls: [ './falcon-detail.component.css' ]
})
export class FalconDetailComponent implements OnInit {
  falcon: Falcon = { id: 0, name: "", role: 1, email: "", studentId: "", userPw: "" };

  constructor(
    private route: ActivatedRoute,
    private falconService: FalconService,
    private location: Location
  ) {}

  ngOnInit(): void {
    this.getFalcon();
  }

  getFalcon(): void {
    const id = parseInt(this.route.snapshot.paramMap.get('id')!, 10);
    this.falconService.getFalcon(id)
      .subscribe(falcon => this.falcon = falcon);
  }

  goBack(): void {
    this.location.back();
  }

  save(): void {
    if (this.falcon) {
      this.falconService.updateFalcon(this.falcon)
        .subscribe(() => this.goBack());
    }
  }
}
