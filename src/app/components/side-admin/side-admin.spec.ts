import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SideAdmin } from './side-admin';

describe('SideAdmin', () => {
  let component: SideAdmin;
  let fixture: ComponentFixture<SideAdmin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SideAdmin]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SideAdmin);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
