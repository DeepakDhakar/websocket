import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationCounterComponent } from './components/notification-counter.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, NotificationCounterComponent],
  template: `
    <div class="app-container" [class.dark-mode]="isDarkMode">
      <header class="app-header">
        <div class="header-content">
          <div class="title-section">
            <h1><i class="fas fa-satellite-dish"></i> WebSocket Notification Demo</h1>
            <p>Real-time notification count using Angular + Node.js + Socket.IO</p>
          </div>
          <div class="theme-toggle">
            <button class="theme-btn" (click)="toggleDarkMode()" [attr.aria-label]="isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'">
              <i class="fas" [class.fa-sun]="isDarkMode" [class.fa-moon]="!isDarkMode"></i>
            </button>
          </div>
        </div>
      </header>
      
      <main>
        <app-notification-counter [isDarkMode]="isDarkMode"></app-notification-counter>
      </main>
      
      <footer class="app-footer">
        <p>Built with Angular 17 & Node.js | WebSocket Integration Demo</p>
      </footer>
    </div>
  `,
  styles: [`
    .app-container {
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 0;
      margin: 0;
      transition: all 0.3s ease;
    }

    .app-container.dark-mode {
      background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
    }

    .app-header {
      padding: 3rem 2rem 2rem;
      color: white;
    }

    .header-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      max-width: 1200px;
      margin: 0 auto;
    }

    .title-section {
      text-align: left;
    }

    .app-header h1 {
      font-size: 2.5rem;
      font-weight: 700;
      margin: 0 0 1rem 0;
      text-shadow: 0 2px 4px rgba(0,0,0,0.3);
    }

    .app-header h1 i {
      margin-right: 1rem;
      color: #ffd700;
    }

    .app-header p {
      font-size: 1.2rem;
      margin: 0;
      opacity: 0.9;
      font-weight: 400;
    }

    .theme-toggle {
      display: flex;
      align-items: center;
    }

    .theme-btn {
      background: rgba(255, 255, 255, 0.2);
      border: 2px solid rgba(255, 255, 255, 0.3);
      color: white;
      width: 50px;
      height: 50px;
      border-radius: 50%;
      cursor: pointer;
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.2rem;
      backdrop-filter: blur(10px);
    }

    .theme-btn:hover {
      background: rgba(255, 255, 255, 0.3);
      border-color: rgba(255, 255, 255, 0.5);
      transform: scale(1.1);
    }

    .theme-btn:active {
      transform: scale(0.95);
    }

    main {
      position: relative;
      z-index: 1;
    }

    .app-footer {
      text-align: center;
      padding: 2rem;
      color: white;
      font-size: 0.9rem;
      opacity: 0.8;
    }

    .app-footer p {
      margin: 0;
    }

    @media (max-width: 768px) {
      .app-header {
        padding: 2rem 1rem 1rem;
      }

      .header-content {
        flex-direction: column;
        gap: 1.5rem;
        align-items: center;
      }

      .title-section {
        text-align: center;
      }

      .app-header h1 {
        font-size: 2rem;
      }

      .app-header p {
        font-size: 1rem;
      }
    }
  `]
})
export class AppComponent {
  title = 'WebSocket Notification App';
  isDarkMode = false;

  constructor() {
    // Load dark mode preference from localStorage
    const savedTheme = localStorage.getItem('darkMode');
    this.isDarkMode = savedTheme === 'true';
  }

  toggleDarkMode(): void {
    this.isDarkMode = !this.isDarkMode;
    localStorage.setItem('darkMode', this.isDarkMode.toString());
  }
} 