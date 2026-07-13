import { Routes } from '@angular/router';
import { loadRemoteModule } from '@angular-architects/native-federation';

export const routes: Routes = [

{
    path: '',
    redirectTo: 'available-balance',
    pathMatch: 'full'
  },
  {
    path: 'available-balance', //Handles the link trigger coming from the sidebar
    loadComponent: () =>
      loadRemoteModule('balance-mfe', './Component').then((m:any) => m.AvailableBalance)
  },

  {
    path: 'withdraw',
    loadComponent: () =>
      loadRemoteModule('withdraw-mfe', './Component').then((m:any) => m.Withdraw)
  },


{
  path: 'deposit',
    loadComponent: () =>
      loadRemoteModule('deposit-mfe', './Component').then((m:any) => m.Deposit)
  }
];
