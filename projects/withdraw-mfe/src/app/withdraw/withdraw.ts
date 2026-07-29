import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from 'shared-auth';
import { AccountService } from 'shared-auth';
import { ToastService  } from 'shared-ui';

@Component({
  selector: 'app-withdraw',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './withdraw.html',
  styleUrl: './withdraw.css',
})
export class Withdraw {

  private authService = inject(AuthService);
  private accountService = inject(AccountService);
  private toast = inject(ToastService );

  amount = 0;

  withdraw() {

    const user: any = this.authService.getCurrentUser();

    if (!user) {
      this.toast.error('No logged in user.');
      return;
    }

    this.accountService.withdraw(user.id, this.amount).subscribe({

      next: (response) => {

        this.toast.success('Withdrawal Successful');

        this.amount = 0;

      },

      error: (err) => {

        this.toast.error('Withdrawal Failed');

        console.error(err);

      }

    });
  }
}
