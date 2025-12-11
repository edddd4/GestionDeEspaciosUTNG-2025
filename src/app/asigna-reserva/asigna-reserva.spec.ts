import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AsignaReserva } from './asigna-reserva';

describe('AsignaReserva', () => {
  let component: AsignaReserva;
  let fixture: ComponentFixture<AsignaReserva>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AsignaReserva]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AsignaReserva);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
