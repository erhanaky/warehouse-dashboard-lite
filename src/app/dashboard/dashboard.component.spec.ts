import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CommonModule } from '@angular/common';
import { RouterTestingModule } from '@angular/router/testing';
import { of } from 'rxjs';

import { DashboardComponent } from './dashboard.component';
import { JobStateService } from './job-state.service';

describe('DashboardComponent', () => {
  let component: DashboardComponent;
  let fixture: ComponentFixture<DashboardComponent>;
  let mockJobState: Partial<JobStateService>;

  beforeEach(async () => {
    mockJobState = {
      selectedJobId$: of(null),
      loadJobs: jasmine.createSpy('loadJobs'),
      selectJob: jasmine.createSpy('selectJob'),
      updateStatus: jasmine.createSpy('updateStatus'),
    };

    await TestBed.configureTestingModule({
      imports: [CommonModule, RouterTestingModule, DashboardComponent],
      providers: [{ provide: JobStateService, useValue: mockJobState }],
    }).compileComponents();

    fixture = TestBed.createComponent(DashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
