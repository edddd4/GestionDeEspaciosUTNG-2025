import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AltaEspacios } from './alta-espacios';

describe('AltaEspacios', () => {
  let component: AltaEspacios;
  let fixture: ComponentFixture<AltaEspacios>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AltaEspacios]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AltaEspacios);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
