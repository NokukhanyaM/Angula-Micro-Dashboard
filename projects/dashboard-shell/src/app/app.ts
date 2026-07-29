import { Component, inject, OnInit } from '@angular/core';
import { CommonModule, NgComponentOutlet } from '@angular/common';
import {RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from 'shared-auth';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})

export class App implements OnInit{

    isSidebarOpen = false;

    private authService = inject(AuthService);


    ngOnInit(): void{

      this.authService.loadCurrentUser();

      }

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;

  }

 logout(): void {

   this.authService.logout();

   window.location.href = 'http://localhost:8081/api/auth/login';
   }
}
