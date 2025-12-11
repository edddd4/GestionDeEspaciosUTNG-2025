import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModificarReserva } from './modificar-reserva';

describe('ModificarReserva', () => {
  let component: ModificarReserva;
  let fixture: ComponentFixture<ModificarReserva>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModificarReserva]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModificarReserva);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
