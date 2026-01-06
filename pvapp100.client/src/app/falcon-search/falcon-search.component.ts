import { Component, OnInit } from '@angular/core';

import { Observable, Subject } from 'rxjs';

import {
   debounceTime, distinctUntilChanged, switchMap
 } from 'rxjs/operators';

import { Falcon } from '../falcon';
import { FalconService } from '../falcon.service';

@Component({
  selector: 'app-falcon-search',
  templateUrl: './falcon-search.component.html',
  styleUrls: [ './falcon-search.component.css' ]
})
export class FalconSearchComponent implements OnInit {
  falcones$!: Observable<Falcon[]>;
  private searchTerms = new Subject<string>();

  constructor(private falconService: FalconService) {}

  // Push a search term into the observable stream.
  search(term: string): void {
    this.searchTerms.next(term);
  }

  ngOnInit(): void {
    this.falcones$ = this.searchTerms.pipe(
      // wait 300ms after each keystroke before considering the term
      debounceTime(300),

      // ignore new term if same as previous term
      distinctUntilChanged(),

      // switch to new search observable each time the term changes
      switchMap((term: string) => this.falconService.searchFalcons(term)),
    );
  }
}
