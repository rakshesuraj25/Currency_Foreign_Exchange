import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomModelDialog } from './custom-model-dialog';

describe('CustomModelDialog', () => {
  let component: CustomModelDialog;
  let fixture: ComponentFixture<CustomModelDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CustomModelDialog],
    }).compileComponents();

    fixture = TestBed.createComponent(CustomModelDialog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
