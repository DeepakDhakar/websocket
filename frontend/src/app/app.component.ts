import { Component } from '@angular/core';
import { NotificationCounterComponent } from './components/notification-counter.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NotificationCounterComponent],
  template: `
    <div class="app-container">
      <header class="app-header">
        <h1><i class="fas fa-satellite-dish"></i> WebSocket Notification Demo</h1>
        <p>Real-time notification count using Angular + Node.js + Socket.IO</p>
      </header>
      
      <main>
        <app-notification-counter></app-notification-counter>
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
    }

    .app-header {
      text-align: center;
      padding: 3rem 2rem 2rem;
      color: white;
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
} 