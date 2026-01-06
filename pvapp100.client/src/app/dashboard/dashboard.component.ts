import { Component, OnInit } from '@angular/core';
import { Falcon } from '../falcon';
import { FalconService } from '../falcon.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: [ './dashboard.component.css' ]
})
export class DashboardComponent implements OnInit {
  falcones: Falcon[] = [];

  constructor(private falconService: FalconService) { }

  ngOnInit(): void {
    this.getFalcons();
  }

  getFalcons(): void {
    this.falconService.getFalcons()
      .subscribe(falcones => this.falcones = falcones.slice(1, 5));
  }
}
