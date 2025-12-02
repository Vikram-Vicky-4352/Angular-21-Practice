import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Variables } from '../components/variables/variables';
import { DataBinding } from '../components/data-binding/data-binding';
import { SignalComponent } from '../components/signal/signal';
import { ControlFlow } from '../components/control-flow/control-flow';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet ,RouterLink,DataBinding,Variables,SignalComponent,ControlFlow],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular21_practice');
}
