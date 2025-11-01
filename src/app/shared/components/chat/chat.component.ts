import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { LocalStorageService } from '../../services/local-storage/local-storage.service';
@Component({
  selector: 'app-chat',
  imports: [CommonModule],
  templateUrl: './chat.component.html',
  styleUrl: './chat.component.css',
})
export class ChatComponent {
  isOpen = false;
  currentStep = 'root';
  historyStack: string[] = [];
  chatHistory: any[] = [];
  greeting: string = '';
  chatFlow: any = {};

  constructor(
    private router: Router,
    private localstorage: LocalStorageService
  ) {
    const hour = new Date().getHours();
    this.greeting = 'Hello';
    if (hour < 12) this.greeting = 'Good Morning ';
    else if (hour < 18) this.greeting = 'Good Afternoon ';
    else this.greeting = 'Good Evening ';
    this.greeting += this.localstorage.getItem('username');
    this.chatFlow = {
      root: {
        message:
          this.greeting + `, Welcome to Styx. I'm Cassie. How can I help you?`,
        options: [
          { label: 'Reports', key: 'support' },
          { label: 'Applications', key: 'products' },
          { label: 'Live Chat', key: 'contact' },
        ],
      },
      support: {
        message: 'Please select a support option:',
        options: [
          { label: 'Technical Issue', route: '/support/technical' },
          { label: 'Billing Issue', route: '/support/billing' },
        ],
      },
      products: {
        message: 'Select application, i will open for you:',
        options: [
          { label: 'WorkVault', route: '/pms/welcome' },
          { label: 'WMS', route: '/wms/welcome' },
        ],
      },
      contact: {
        message: 'Choose how you want to contact us:',
        options: [
          { label: 'Email Us', route: '/contact/email' },
          { label: 'Call Us', route: '/contact/call' },
        ],
      },
    };
  }

  toggleChat() {
    this.isOpen = !this.isOpen;
    if (this.isOpen) {
      this.currentStep = 'root';
      this.historyStack = [];
      this.chatHistory = [
        { sender: 'bot', message: this.chatFlow['root'].message },
      ];
    }
  }

  handleOptionClick(option: any) {
    this.chatHistory.push({ sender: 'user', message: option.label });

    if (option.route) {
      this.chatHistory.push({
        sender: 'bot',
        message: `Opening ${option.label}. bye`,
      });
      setTimeout(() => {
        this.router.navigate([option.route]);
        this.toggleChat(); // optional: close chat after routing
      }, 3000);
    } else if (option.key) {
      this.historyStack.push(this.currentStep);
      this.currentStep = option.key;
      setTimeout(() => {
        this.chatHistory.push({
          sender: 'bot',
          message: this.chatFlow[this.currentStep].message,
        });
      }, 300);
    }
  }

  goBack() {
    if (this.historyStack.length > 0) {
      this.currentStep = this.historyStack.pop()!;
      this.chatHistory.push({ sender: 'user', message: '🔙 Back' });

      // setTimeout(() => {
      //   this.chatHistory.push({
      //     sender: 'bot',
      //     message: 'please select options below to proceed',
      //   });
      // }, 300);
    }
  }

  get options() {
    return this.chatFlow[this.currentStep]?.options || [];
  }
}
