import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { SidebarComponent } from './shared/components/sidebar/sidebar.component';
import { AuthService } from './auth/services/auth.service';
import { PreloaderComponent } from './shared/components/preloader/preloader.component';
import { ThemeComponent } from './shared/components/theme/theme.component';
import { ThemeService } from './shared/services/theme/theme.service';
import { CustomCursorComponent } from './shared/components/custom-cursor/custom-cursor.component';
import { ChatComponent } from './shared/components/chat/chat.component';
@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    CommonModule,
    PreloaderComponent,
    CustomCursorComponent,
    ChatComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'frontend';
  constructor(
    public authService: AuthService,
    private themeService: ThemeService
  ) {
    this.themeService.fetchColorsFromApi();
  }
  logout() {
    this.authService.logout();
  }
}
