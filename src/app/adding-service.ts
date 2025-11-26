import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AddingService {
  adding(a: number, b: number) {
    return a + b;
  }
}
