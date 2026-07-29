import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from 'shared-auth';
import { AccountService } from 'shared-auth';
import { ToastService  } from 'shared-ui';


@Component({
  selector: 'app-available-balance',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './available-balance.html',
  styleUrl: './available-balance.css',
})
export class AvailableBalance implements OnInit {

// instead of using constructor, use inject for Dependency Injection

  private authService = inject(AuthService); //handles authentication and current user
  private accountService = inject(AccountService); // calls the backend balance api
  private cdr = inject(ChangeDetectorRef); //forces angular to update the UI
  private toast = inject(ToastService ); //shows success or error notifications

  balance = 0;

ngOnInit(): void {

  const user = this.authService.getCurrentUser();

  if (user) {
    this.loadBalance(user.id);
  }

  this.authService.currentUser$.subscribe(user => {

    if (user) {
      this.loadBalance(user.id);
    }

  });

}

    //Gets balance from the backend
loadBalance(userId: number): void {

  this.accountService.getBalance(userId).subscribe({

    next: (response) => {

// console.log('Balance Response:', response);

      this.balance = Number(response);

// console.log('Balance Variable:', this.balance);

      this.cdr.detectChanges();

    },

       //Runs if API calls fail
    error: (err) => {

      this.toast.error('Failed to load balance');

    }

  });

}
}
