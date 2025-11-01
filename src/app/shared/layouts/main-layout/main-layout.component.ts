import { Component } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { SidebarComponent } from '../../components/sidebar/sidebar.component';
import { CommonModule } from '@angular/common';
import { Header } from 'primeng/api';
import { HeaderComponent } from '../../components/header/header.component';
import { SecondNavbarComponent } from '../../components/second-navbar/second-navbar.component';
import { MainContentComponent } from '../../components/main-content/main-content.component';

@Component({
  selector: 'app-main-layout',
  imports: [
    RouterOutlet,
    SidebarComponent,
    RouterModule,
    CommonModule,
    HeaderComponent,
    SecondNavbarComponent,
    MainContentComponent,
  ],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.css',
})
export class MainLayoutComponent {
  isSidebarExpanded = false;

  raindrops: { left: string; delay: string }[] = [];
  thunderActive = false;
  showSun = false;
  // Placeholder for future live weather state
  weather: 'rain' | 'sunny' | 'cloudy' = 'rain';
  sunLeft = '50vw'; // Default center
  manVisible = false;
  manGesture: 'wave' | 'point' | 'idle' = 'idle';
  manLeft = 24;
  jerryVisible = false;
  jerryGesture: 'wave' | 'point' | 'idle' = 'idle';
  jerryLeft = 24;

  constructor() {
    // Generate 60 random raindrops with random horizontal positions and animation delays
    // for (let i = 0; i < 60; i++) {
    //   this.raindrops.push({
    //     left: `${Math.random() * 100}vw`,
    //     delay: `${Math.random() * 1.2}s`,
    //   });
    // }
    // this.fetchWeather();
    // this.startJerryAssistant();
  }

  toggleSidebar() {
    this.isSidebarExpanded = !this.isSidebarExpanded;
  }

  getRaindropStyle(i: number) {
    return {
      left: this.raindrops[i].left,
      animationDelay: this.raindrops[i].delay,
    };
  }

  startThunder() {
    setInterval(() => {
      // Randomly trigger thunder every 3-8 seconds
      if (Math.random() > 0.7) {
        this.triggerThunder();
      }
    }, 1200 + Math.random() * 4000);
  }

  triggerThunder() {
    this.thunderActive = true;
    setTimeout(() => {
      this.thunderActive = false;
    }, 120 + Math.random() * 180); // Flash duration 120-300ms
  }

  async fetchWeather() {
    // Al Hassan, Jordan coordinates (approx): 32.5514° N, 35.8515° E
    const lat = 32.5514;
    const lon = 35.8515;
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code,is_day&timezone=auto`;

    try {
      const res = await fetch(url);
      const data = await res.json();
      console.log('Weather API response:', data);

      // Open-Meteo weather codes: https://open-meteo.com/en/docs
      // 0: clear, 1/2/3: mainly clear/partly cloudy/overcast, 45/48: fog, 51-67: drizzle, 80-99: rain/snow/thunder
      const code = data.current.weather_code;
      const isDay = data.current.is_day;
      if (code === 0 && isDay) {
        this.weather = 'sunny';
        this.showSun = true;
      } else if ([1, 2, 3, 45, 48].includes(code)) {
        this.weather = 'cloudy';
        this.showSun = true;
      } else if ((code >= 51 && code <= 67) || (code >= 80 && code <= 99)) {
        this.weather = 'rain';
        this.showSun = false;
      } else {
        this.weather = 'cloudy';
        this.showSun = false;
      }

      // Sun position for day
      if (isDay && this.weather === 'sunny') {
        const hour = new Date().getHours();
        // Sunrise 6, sunset 18
        const percent = Math.min(Math.max((hour - 6) / 12, 0), 1);
        this.sunLeft = `${5 + percent * 90}vw`;
      }
    } catch (e) {
      // fallback to local time logic if fetch fails
      const hour = new Date().getHours();
      if (hour >= 6 && hour < 18) {
        this.weather = 'sunny';
        this.showSun = true;
        const percent = (hour - 6) / 12;
        this.sunLeft = `${5 + percent * 90}vw`;
      }
    }
  }

  startJerryAssistant() {
    this.showJerry();
  }

  showJerry() {
    // Randomize gesture and horizontal position (within 24px to 120px from left)
    const gestures: ('wave' | 'point' | 'idle')[] = ['wave', 'point', 'idle'];
    this.jerryGesture = gestures[Math.floor(Math.random() * gestures.length)];
    this.jerryLeft = 24 + Math.floor(Math.random() * 96);
    this.jerryVisible = true;
    setTimeout(() => {
      this.jerryVisible = false;
      setTimeout(() => this.showJerry(), 10000 + Math.random() * 1000); // Show again after 10-20s
    }, 4000 + Math.random() * 2000); // Visible for 4-6s
  }
}
