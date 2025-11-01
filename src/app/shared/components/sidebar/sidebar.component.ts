import { CommonModule } from '@angular/common';
import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatSidenavModule } from '@angular/material/sidenav';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../../auth/services/auth.service';
import Swal from 'sweetalert2';
import { LocalStorageService } from '../../services/local-storage/local-storage.service';
import { Subscription } from 'rxjs';
import { SharedServiceService } from '../../services/shared-service/shared-service.service';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
  selector: 'app-sidebar',
  imports: [RouterModule, CommonModule, MatTooltipModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css',
})
export class SidebarComponent implements OnInit, OnDestroy {
  navbarItems: any = [];

  private itemsSubscription: Subscription | undefined;
  @Input() isExpanded = false;

  constructor(
    private sharedService: SharedServiceService,
    public authService: AuthService
  ) {}
  isMobileSidebarOpen = false;

  toggleMobileSidebar() {
    this.isMobileSidebarOpen = !this.isMobileSidebarOpen;
  }

  ngOnInit(): void {
    // Subscribe to navbar items updates
    this.itemsSubscription = this.sharedService.navbarItems$.subscribe(
      (items) => {
        this.navbarItems = items;
        console.log(this.navbarItems);
      }
    );
  }

  ngOnDestroy(): void {
    // Unsubscribe to avoid memory leaks
    if (this.itemsSubscription) {
      this.itemsSubscription.unsubscribe();
    }
  }
  logout() {
    Swal.fire({
      title: 'Do you want to Logout?',
      showDenyButton: true,
      showCancelButton: true,
      confirmButtonText: 'Yes',
      denyButtonText: `No`,
    }).then((result) => {
      /* Read more about isConfirmed, isDenied below */
      if (result.isConfirmed) {
        this.authService.logout();
        Swal.fire('Logout SuccessFully!', '', 'success');
      } else if (result.isDenied) {
      }
    });
  }
}
