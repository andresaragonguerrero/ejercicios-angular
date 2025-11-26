import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';

// servicios
import { AddingService } from './adding-service';
import { SquareAreaService } from './square-area-service';
import { CircleAreaService } from './circle-area-service';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    FormsModule,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('ejercicios');

  // propiedades
  inputValue = '';
  inputValueCoincidences = '';
  countriesArray: string[] = [
    "Alemania",
    "Italia",
    "Francia",
    "Luxemburgo",
    "Chile",
    "Argentina",
  ];
  circle = false;
  square = false;

  // funciones
  ngOnInit() {
    // addingService: simplemente suma 8 + 8
    const addingService = new AddingService();
    if (typeof window !== 'undefined') {
      globalThis.alert("Se ejecutó el servicio addingService. " + addingService.adding(8, 8));
    }
  }
  calculateChars(inputValue: string) {
    const result = document.getElementById('result-calculate-char');
    if (result) {
      result.textContent = `${inputValue} - (${inputValue.length})`;
    }
  }
  getCoincidences(inputValue: string, inputValueCoincidences: string) {
    const result = document.getElementById('result-get-coincidences');
    inputValueCoincidences = inputValueCoincidences.toLowerCase();
    inputValue = inputValue.toLowerCase();
    const coincidences = Array.from(inputValue).filter((char) => Array.from(inputValueCoincidences).includes(char));
    if (result) {
      result.textContent = `Coincidencias: ${coincidences.join(', ')}`;
    }
  } // getCoincidences.end
  changeColor() {
    const body = document.body;
    const bgBlue = body.getElementsByClassName('blue');
    const bgRed = body.getElementsByClassName('red');
    const bgGreen = body.getElementsByClassName('green');
    bgBlue[0].addEventListener('click', () => body.style.backgroundColor = `rgb(${0}, ${0}, ${Math.floor(Math.random() * 256)})`);
    bgRed[0].addEventListener('click', () => body.style.backgroundColor = `rgb(${Math.floor(Math.random() * 256)}, ${0}, ${0})`);
    bgGreen[0].addEventListener('click', () => body.style.backgroundColor = `rgb(${0}, ${Math.floor(Math.random() * 256)}, ${0})`);
    body.style.transition = 'background-color 0.25s ease-in-out';
  }
  showInput(isPositive: boolean) {
    const inputContainer = document.getElementById('input-container');

    if (!inputContainer) return;
    inputContainer.style.visibility = isPositive ? 'visible' : 'hidden';
    this.showCountriesArray();
  }
  showCountriesArray() {
    const ulElement = document.createElement('ul');
    this.countriesArray.forEach(country => {
      const liElement = document.createElement('li');
      liElement.textContent = country;
      ulElement.appendChild(liElement);
    });
    const ulContainer = document.getElementById('ul-container');
    if (ulContainer) {
      ulContainer.textContent = '';
      ulContainer.appendChild(ulElement);
    }
  } //showCountriesArray.end
  calculateArea() {
    const numberEntry = document.getElementById('numberEntry') as HTMLInputElement | null;
    const circleAreaService = new CircleAreaService();
    const squareAreaService = new SquareAreaService();
    const circleElement = document.getElementById('circle') as HTMLInputElement | null;
    const squareElement = document.getElementById('square') as HTMLInputElement | null;
    if (circleElement?.checked) {
      if (numberEntry) {
        alert(circleAreaService.calculateArea(Number(numberEntry.value)));
      }
    } else if (squareElement?.checked) {
      if (numberEntry) {
        alert(squareAreaService.calculateArea(Number(numberEntry.value)));
      } // if.end
    } // elseif.end
  } // calculateArea.end
  calculateIMC() {
    // el imc es el peso partido por el cuadrado de la altura
    const name = document.getElementById('name') as HTMLInputElement | null;
    const weight = document.getElementById('weight') as HTMLInputElement | null;
    const height = document.getElementById('height') as HTMLInputElement | null;
    const imcResult = document.getElementById('imc-result') as HTMLInputElement | null;
    if (name && weight && height && imcResult) {
      imcResult.value = (Number(weight.value) / (Number(height.value) * Number(height.value)) * 10000).toFixed(2);
      let resultado = imcResult.value.toString();
      imcResult.textContent = `El IMC de ${name.value} es: ${resultado}`;
    } // if.end
  } // calculateIMC.end
} // class.end
