import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject } from 'rxjs';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private http = inject(HttpClient);

  private currentUserSubject = new BehaviorSubject<User | null>(null);

  currentUser$ = this.currentUserSubject.asObservable();

  loadCurrentUser(): void {

    this.http.get<User>(
      'http://localhost:8081/api/auth/me',
      {
        withCredentials: true
      }
    ).subscribe({

      next: (user) => {

        console.log('Logged in user:', user);

        this.currentUserSubject.next(user);

        localStorage.setItem(
          'currentUser',
          JSON.stringify(user)
        );
      },

      error: (error) => {

        console.error(
          'Failed to load current user',
          error
        );

        localStorage.removeItem('currentUser');
      }

    });
  }

  getCurrentUser(): User | null {

    const user = localStorage.getItem('currentUser');

    if (user) {
      return JSON.parse(user);
    }

    return this.currentUserSubject.value;
  }

  logout(): void {

    localStorage.removeItem('currentUser');

    this.currentUserSubject.next(null);
  }
}
