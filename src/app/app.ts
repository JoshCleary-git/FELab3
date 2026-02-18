import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AComponent } from './acomponent/acomponent';
import { BComponent } from './bcomponent/bcomponent';

@Component({
  selector: 'root-directive', /* needed to be changed from app-root to make index.html usable */ 
  imports: [RouterOutlet, AComponent, BComponent], /*import both components to use in app.html*/
  templateUrl: './app.html',
  styleUrl: './app.css'
})


export class App {
  name:string = "Josh";
  age:number = 20;
  protected readonly title = signal('first-app');
}
