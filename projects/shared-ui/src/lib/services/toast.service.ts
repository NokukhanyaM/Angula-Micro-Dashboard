import { Injectable } from '@angular/core';
import Toastify from 'toastify-js';

@Injectable({
  providedIn: 'root'
})
export class ToastService {

  success(message: string): void {

    Toastify({
      text: message,
      duration: 3000,
      gravity: "top",
      position: "right",
      close: true,
      style: {
        backgroundColor: "linear-gradient(to right, #00b09b, #96c93d)"
      }
    }).showToast();

  }

  error(message: string): void {

    Toastify({
      text: message,
      duration: 3000,
      gravity: "top",
      position: "right",
      close: true,
      style: {
        backgroundColor: "linear-gradient(to right, #ff5f6d, #ffc371)"
      }
    }).showToast();

  }

}
