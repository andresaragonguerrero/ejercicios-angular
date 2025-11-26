import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class SquareAreaService {
  calculateArea(side: number): number {
    return side * side;
  }
}
