import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from 'shared-auth';
import { AccountService } from 'shared-auth';
import { ToastService  } from 'shared-ui';

@Component({
  selector: 'app-deposit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './deposit.html',
  styleUrl: './deposit.css',
})
export class Deposit {

  private authService = inject(AuthService);
  private accountService = inject(AccountService);
  private toast = inject(ToastService );

  amount = 0;

  deposit() {

    const user = this.authService.getCurrentUser();
    //console.log('Current User:', user);

    if (!user) {

      this.toast.error(
        'Please log in first'

      );

      return;
    }

    this.accountService.deposit(user.id, this.amount).subscribe({

      next: (response) => {

        this.toast.success(
          `R${this.amount} deposited successfully`

        );

        this.amount = 0;

      },

      error: (err) => {

        this.toast.error(
          'Deposit failed'
        );

        console.error(err);

      }

    });

  }

}
