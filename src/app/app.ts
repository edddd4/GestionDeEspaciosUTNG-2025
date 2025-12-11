import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { FontAwesomeModule} from '@fortawesome/angular-fontawesome'
import { faCat } from '@fortawesome/free-solid-svg-icons'
import { faTrash } from '@fortawesome/free-solid-svg-icons'

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FontAwesomeModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('proyecto3');
  faCat = faCat;
  faTrash = faTrash;

}
