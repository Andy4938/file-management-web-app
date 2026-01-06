import { Component, OnInit } from '@angular/core';

import { Falcon } from '../falcon';
import { FalconService } from '../falcon.service';

@Component({
  selector: 'app-falcones',
  templateUrl: './falcones.component.html',
  styleUrls: ['./falcones.component.css']
})
export class FalconsComponent implements OnInit {
  falcones: Falcon[] = [];

  constructor(private falconService: FalconService) { }

  ngOnInit(): void {
    this.getFalcons();
  }

  getFalcons(): void {
    this.falconService.getFalcons()
    .subscribe(falcones => this.falcones = falcones);
  }

  //add(name: string): void {
  //  name = name.trim();
  //  if (!name) { return; }
  //  this.falconService.addFalcon({ Name } as Falcon)
  //    .subscribe(falcon => {
  //      this.falcones.push(falcon);
  //    });
  //}

  delete(falcon: Falcon): void {
    this.falcones = this.falcones.filter(h => h !== falcon);
    this.falconService.deleteFalcon(falcon.id).subscribe();
  }

}
