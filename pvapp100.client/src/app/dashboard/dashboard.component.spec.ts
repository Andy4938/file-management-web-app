import {ComponentFixture, TestBed, waitForAsync} from '@angular/core/testing';
import {RouterModule} from '@angular/router';
import {of} from 'rxjs';

import {FalconSearchComponent} from '../falcon-search/falcon-search.component';
import {FalconService} from '../falcon.service';

import {DashboardComponent} from './dashboard.component';

//describe('DashboardComponent', () => {
//  let component: DashboardComponent;
//  let fixture: ComponentFixture<DashboardComponent>;
//  let falconService;
//  let getFalconsSpy: jasmine.Spy;

//  beforeEach(waitForAsync(() => {
//    falconService = jasmine.createSpyObj('FalconService', ['getFalcons']);
//    getFalconsSpy = falconService.getFalcons.and.returnValue(of(HEROES));
//    TestBed
//        .configureTestingModule({
//          declarations: [DashboardComponent, FalconSearchComponent],
//          imports: [RouterModule.forRoot([])],
//          providers: [
//            {provide: FalconService, useValue: falconService},
//          ]
//        })
//        .compileComponents();

//    fixture = TestBed.createComponent(DashboardComponent);
//    component = fixture.componentInstance;
//    fixture.detectChanges();
//  }));

//  it('should be created', () => {
//    expect(component).toBeTruthy();
//  });

//  it('should display "Top Falcons" as headline', () => {
//    expect(fixture.nativeElement.querySelector('h2').textContent).toEqual('Top Falcons');
//  });

//  it('should call falconService', waitForAsync(() => {
//       expect(getFalconsSpy.calls.any()).toBe(true);
//     }));

//  it('should display 4 links', waitForAsync(() => {
//       expect(fixture.nativeElement.querySelectorAll('a').length).toEqual(4);
//     }));
//});
