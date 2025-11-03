import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { WebSocketService } from '../services/websocket.service';

@Component({
  selector: 'app-notification-counter',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="notification-container">
      <div class="notification-header">
        <h2><i class="fas fa-bell"></i> Real-time Notifications</h2>
        <div class="connection-status" [class.connected]="isConnected" [class.disconnected]="!isConnected">
          <span class="status-dot"></span>
          {{ isConnected ? 'Connected' : 'Disconnected' }}
        </div>
      </div>
      
      <div class="notification-count-card">
        <div class="count-display">
          <span class="count-number">{{ notificationCount }}</span>
          <span class="count-label">Notifications</span>
        </div>
        <div class="count-icon">
          <i class="fas fa-bell" [class.bell-ring]="notificationCount > previousCount"></i>
        </div>
      </div>

      <div class="controls">
        <button 
          class="btn btn-primary" 
          (click)="requestCount()"
          [disabled]="!isConnected">
          <i class="fas fa-sync"></i> Refresh Count
        </button>
        <button 
          class="btn btn-success" 
          (click)="incrementNotification()"
          [disabled]="!isConnected">
          <i class="fas fa-plus"></i> Add Notification
        </button>
        <button 
          class="btn btn-danger" 
          (click)="resetNotifications()"
          [disabled]="!isConnected">
          <i class="fas fa-trash"></i> Reset Count
        </button>
      </div>

      <div class="info-section">
        <h3>How it works:</h3>
        <ul>
          <li>Real-time WebSocket connection to backend server</li>
          <li>Automatic updates when notifications change</li>
          <li>Simulated notifications every 10 seconds (30% chance)</li>
          <li>Manual controls to test the functionality</li>
        </ul>
      </div>
    </div>
  `,
  styles: [`
    .notification-container {
      max-width: 600px;
      margin: 2rem auto;
      padding: 2rem;
      background: #ffffff;
      border-radius: 12px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
      font-family: 'Inter', sans-serif;
    }

    .notification-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
      padding-bottom: 1rem;
      border-bottom: 2px solid #f0f0f0;
    }

    .notification-header h2 {
      margin: 0;
      color: #2c3e50;
      font-weight: 600;
    }

    .notification-header h2 i {
      color: #3498db;
      margin-right: 0.5rem;
    }

    .connection-status {
      display: flex;
      align-items: center;
      padding: 0.5rem 1rem;
      border-radius: 20px;
      font-weight: 500;
      font-size: 0.9rem;
    }

    .connection-status.connected {
      background-color: #d4edda;
      color: #155724;
    }

    .connection-status.disconnected {
      background-color: #f8d7da;
      color: #721c24;
    }

    .status-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      margin-right: 0.5rem;
    }

    .connected .status-dot {
      background-color: #28a745;
      animation: pulse 2s infinite;
    }

    .disconnected .status-dot {
      background-color: #dc3545;
    }

    @keyframes pulse {
      0% { opacity: 1; }
      50% { opacity: 0.5; }
      100% { opacity: 1; }
    }

    .notification-count-card {
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 2rem;
      border-radius: 12px;
      margin-bottom: 2rem;
      position: relative;
      overflow: hidden;
    }

    .notification-count-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(45deg, rgba(255,255,255,0.1) 0%, transparent 50%);
      pointer-events: none;
    }

    .count-display {
      display: flex;
      flex-direction: column;
      z-index: 1;
    }

    .count-number {
      font-size: 3.5rem;
      font-weight: 700;
      line-height: 1;
      margin-bottom: 0.5rem;
    }

    .count-label {
      font-size: 1.1rem;
      opacity: 0.9;
      font-weight: 500;
    }

    .count-icon {
      font-size: 4rem;
      opacity: 0.3;
      z-index: 1;
    }

    .bell-ring {
      animation: ring 1s ease-in-out;
    }

    @keyframes ring {
      0%, 100% { transform: rotate(0deg); }
      10%, 30%, 50%, 70%, 90% { transform: rotate(-10deg); }
      20%, 40%, 60%, 80% { transform: rotate(10deg); }
    }

    .controls {
      display: flex;
      gap: 1rem;
      margin-bottom: 2rem;
      flex-wrap: wrap;
    }

    .btn {
      padding: 0.75rem 1.5rem;
      border: none;
      border-radius: 8px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 0.9rem;
    }

    .btn:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    .btn-primary {
      background-color: #3498db;
      color: white;
    }

    .btn-primary:hover:not(:disabled) {
      background-color: #2980b9;
      transform: translateY(-2px);
    }

    .btn-success {
      background-color: #27ae60;
      color: white;
    }

    .btn-success:hover:not(:disabled) {
      background-color: #229954;
      transform: translateY(-2px);
    }

    .btn-danger {
      background-color: #e74c3c;
      color: white;
    }

    .btn-danger:hover:not(:disabled) {
      background-color: #c0392b;
      transform: translateY(-2px);
    }

    .info-section {
      background-color: #f8f9fa;
      padding: 1.5rem;
      border-radius: 8px;
      border-left: 4px solid #3498db;
    }

    .info-section h3 {
      margin: 0 0 1rem 0;
      color: #2c3e50;
      font-weight: 600;
    }

    .info-section ul {
      margin: 0;
      padding-left: 1.5rem;
    }

    .info-section li {
      margin-bottom: 0.5rem;
      color: #5a6c7d;
      line-height: 1.5;
    }

    @media (max-width: 768px) {
      .notification-container {
        margin: 1rem;
        padding: 1.5rem;
      }

      .notification-header {
        flex-direction: column;
        gap: 1rem;
        align-items: flex-start;
      }

      .controls {
        flex-direction: column;
      }

      .btn {
        justify-content: center;
      }
    }
  `]
})
export class NotificationCounterComponent implements OnInit, OnDestroy {
  notificationCount = 0;
  previousCount = 0;
  isConnected = false;
  private subscriptions: Subscription[] = [];

  constructor(private webSocketService: WebSocketService) {}

  ngOnInit(): void {
    // Subscribe to notification count updates
    const countSub = this.webSocketService.getNotificationCount().subscribe(count => {
      this.previousCount = this.notificationCount;
      this.notificationCount = count;
    });

    // Subscribe to connection status updates
    const statusSub = this.webSocketService.getConnectionStatus().subscribe(status => {
      this.isConnected = status;
    });

    this.subscriptions.push(countSub, statusSub);
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }

  requestCount(): void {
    this.webSocketService.requestNotificationCount();
  }

  async incrementNotification(): Promise<void> {
    try {
      const response = await fetch('http://localhost:3000/api/notifications/increment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include'
      });
      
      if (!response.ok) {
        throw new Error('Failed to increment notification');
      }
      
      const data = await response.json();
      console.log('Notification incremented:', data);
    } catch (error) {
      console.error('Error incrementing notification:', error);
    }
  }

  async resetNotifications(): Promise<void> {
    try {
      const response = await fetch('http://localhost:3000/api/notifications/reset', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include'
      });
      
      if (!response.ok) {
        throw new Error('Failed to reset notifications');
      }
      
      const data = await response.json();
      console.log('Notifications reset:', data);
    } catch (error) {
      console.error('Error resetting notifications:', error);
    }
  }
} 