import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Editer } from './editer';

describe('Editer', () => {
  let component: Editer;
  let fixture: ComponentFixture<Editer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Editer],
    }).compileComponents();

    fixture = TestBed.createComponent(Editer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
