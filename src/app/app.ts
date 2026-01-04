import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Calculater-App');
  result:string = ''

  add(FirstNumber:string, SecondNumber:string){
    this.result = (Number(FirstNumber)+Number(SecondNumber)).toString();
  }

  substract(FirstNumber:string, SecondNumber:string){
    this.result = (Number(FirstNumber)-Number(SecondNumber)).toString();
  }

    multiplication(FirstNumber:string, SecondNumber:string){
    this.result = (Number(FirstNumber)*Number(SecondNumber)).toString();
  }

    division(FirstNumber:string, SecondNumber:string){
    this.result = (Number(FirstNumber)/Number(SecondNumber)).toString();
  }
}
