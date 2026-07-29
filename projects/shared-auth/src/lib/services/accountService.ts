import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AccountService {

  private http = inject(HttpClient);

  private baseUrl = 'http://localhost:8082/api/account';

  deposit(userId: number, amount: number): Observable<any> {

    return this.http.post(
      `${this.baseUrl}/deposit`,
      {
        userId,
        amount
      },
      {
        withCredentials: true
      }
    );
  }

  withdraw(userId: number, amount: number): Observable<any> {

    return this.http.post(
      `${this.baseUrl}/withdraw`,
      {
        userId,
        amount
      },
      {
        withCredentials: true
      }
    );
  }

 getBalance(userId: number): Observable<number> {

   return this.http.get<number>(
     `${this.baseUrl}/balance/${userId}`,
     {
       withCredentials: true
     }
   );
 }
}
