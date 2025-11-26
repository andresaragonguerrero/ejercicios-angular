import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CircleAreaService {
  calculateArea(radius: number): number {
    return Math.PI * radius * radius;
  }
}
