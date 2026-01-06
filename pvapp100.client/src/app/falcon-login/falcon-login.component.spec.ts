import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FalconLoginComponent } from './falcon-login.component';

describe('FalconLoginComponent', () => {
  let component: FalconLoginComponent;
  let fixture: ComponentFixture<FalconLoginComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FalconLoginComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(FalconLoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
