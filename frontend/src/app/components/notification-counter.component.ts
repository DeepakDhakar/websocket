import { Component, OnInit, OnDestroy, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { WebSocketService } from '../services/websocket.service';

@Component({
  selector: 'app-notification-counter',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="notification-container" [class.dark-mode]="isDarkMode">
      <div class="notification-header">
        <h2><i class="fas fa-bell"></i> Real-time Notifications</h2>
        <div class="header-controls">
          <div class="connection-status" [class.connected]="isConnected" [class.disconnected]="!isConnected">
            <span class="status-dot"></span>
            {{ isConnected ? 'Connected' : 'Disconnected' }}
          </div>
          <button class="sound-toggle-btn" (click)="toggleSound()" [class.active]="soundEnabled">
            <i class="fas" [class.fa-volume-up]="soundEnabled" [class.fa-volume-mute]="!soundEnabled"></i>
          </button>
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

      <div class="notification-history">
        <h3><i class="fas fa-history"></i> Recent Activity</h3>
        <div class="history-list" *ngIf="notificationHistory.length > 0; else noHistory">
          <div class="history-item" *ngFor="let item of notificationHistory; trackBy: trackByIndex" 
               [class.fade-in]="item.isNew">
            <div class="history-content">
              <span class="history-action">{{ item.action }}</span>
              <span class="history-time">{{ item.timestamp | date:'short' }}</span>
            </div>
            <div class="history-count">{{ item.count }}</div>
          </div>
        </div>
        <ng-template #noHistory>
          <div class="no-history">
            <i class="fas fa-inbox"></i>
            <p>No recent activity</p>
          </div>
        </ng-template>
      </div>

      <div class="info-section">
        <h3>How it works:</h3>
        <ul>
          <li>Real-time WebSocket connection to backend server</li>
          <li>Automatic updates when notifications change</li>
          <li>Simulated notifications every 10 seconds (30% chance)</li>
          <li>Manual controls to test the functionality</li>
          <li>Sound notifications when enabled</li>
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
      transition: all 0.3s ease;
    }

    .notification-container.dark-mode {
      background: #1e1e2e;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
      color: #e0e0e0;
    }

    .notification-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
      padding-bottom: 1rem;
      border-bottom: 2px solid #f0f0f0;
    }

    .dark-mode .notification-header {
      border-bottom-color: #3a3a4a;
    }

    .header-controls {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .notification-header h2 {
      margin: 0;
      color: #2c3e50;
      font-weight: 600;
    }

    .dark-mode .notification-header h2 {
      color: #e0e0e0;
    }

    .notification-header h2 i {
      color: #3498db;
      margin-right: 0.5rem;
    }

    .sound-toggle-btn {
      background: rgba(52, 152, 219, 0.1);
      border: 2px solid rgba(52, 152, 219, 0.3);
      color: #3498db;
      width: 40px;
      height: 40px;
      border-radius: 50%;
      cursor: pointer;
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1rem;
    }

    .sound-toggle-btn:hover {
      background: rgba(52, 152, 219, 0.2);
      border-color: rgba(52, 152, 219, 0.5);
      transform: scale(1.1);
    }

    .sound-toggle-btn.active {
      background: #3498db;
      color: white;
      border-color: #3498db;
    }

    .dark-mode .sound-toggle-btn {
      background: rgba(52, 152, 219, 0.2);
      border-color: rgba(52, 152, 219, 0.4);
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
      transition: all 0.3s ease;
    }

    .dark-mode .notification-count-card {
      background: linear-gradient(135deg, #4a5568 0%, #2d3748 100%);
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

    .dark-mode .btn-primary {
      background-color: #4a90e2;
    }

    .dark-mode .btn-success {
      background-color: #2ecc71;
    }

    .dark-mode .btn-danger {
      background-color: #e67e22;
    }

    .notification-history {
      margin-bottom: 2rem;
    }

    .notification-history h3 {
      margin: 0 0 1rem 0;
      color: #2c3e50;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .dark-mode .notification-history h3 {
      color: #e0e0e0;
    }

    .notification-history h3 i {
      color: #3498db;
    }

    .history-list {
      max-height: 200px;
      overflow-y: auto;
      border: 1px solid #e0e0e0;
      border-radius: 8px;
      background: #fafafa;
    }

    .dark-mode .history-list {
      border-color: #3a3a4a;
      background: #2a2a3a;
    }

    .history-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0.75rem 1rem;
      border-bottom: 1px solid #e0e0e0;
      transition: all 0.3s ease;
    }

    .dark-mode .history-item {
      border-bottom-color: #3a3a4a;
    }

    .history-item:last-child {
      border-bottom: none;
    }

    .history-item:hover {
      background: #f0f0f0;
    }

    .dark-mode .history-item:hover {
      background: #3a3a4a;
    }

    .history-content {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
    }

    .history-action {
      font-weight: 500;
      color: #2c3e50;
    }

    .dark-mode .history-action {
      color: #e0e0e0;
    }

    .history-time {
      font-size: 0.8rem;
      color: #7f8c8d;
    }

    .dark-mode .history-time {
      color: #bdc3c7;
    }

    .history-count {
      font-weight: 600;
      color: #3498db;
      font-size: 1.1rem;
    }

    .no-history {
      text-align: center;
      padding: 2rem;
      color: #7f8c8d;
    }

    .dark-mode .no-history {
      color: #bdc3c7;
    }

    .no-history i {
      font-size: 2rem;
      margin-bottom: 0.5rem;
      display: block;
    }

    .info-section {
      background-color: #f8f9fa;
      padding: 1.5rem;
      border-radius: 8px;
      border-left: 4px solid #3498db;
    }

    .dark-mode .info-section {
      background-color: #2a2a3a;
      border-left-color: #4a90e2;
    }

    .info-section h3 {
      margin: 0 0 1rem 0;
      color: #2c3e50;
      font-weight: 600;
    }

    .dark-mode .info-section h3 {
      color: #e0e0e0;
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

    .dark-mode .info-section li {
      color: #bdc3c7;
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
  @Input() isDarkMode = false;
  
  notificationCount = 0;
  previousCount = 0;
  isConnected = false;
  soundEnabled = true;
  notificationHistory: Array<{
    action: string;
    count: number;
    timestamp: Date;
    isNew: boolean;
  }> = [];
  
  private subscriptions: Subscription[] = [];
  private audio?: HTMLAudioElement;

  constructor(private webSocketService: WebSocketService) {
    // Load sound preference from localStorage
    const savedSound = localStorage.getItem('soundEnabled');
    this.soundEnabled = savedSound !== 'false';
    
    // Create audio element for notification sound
    this.audio = new Audio();
    this.audio.src = 'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmUdBSuBzvLZiTYIG2m98OScTgwOUarm7blmGgU7k9n1unEiBC13yO/eizEIHWq+8+OWT';
  }

  ngOnInit(): void {
    // Subscribe to notification count updates
    const countSub = this.webSocketService.getNotificationCount().subscribe(count => {
      this.previousCount = this.notificationCount;
      const isIncrease = count > this.notificationCount;
      this.notificationCount = count;
      
      // Add to history
      if (this.previousCount !== count) {
        this.addToHistory(
          isIncrease ? 'Notification received' : 'Count updated',
          count
        );
        
        // Play sound if enabled and count increased
        if (isIncrease && this.soundEnabled) {
          this.playNotificationSound();
        }
      }
    });

    // Subscribe to connection status updates
    const statusSub = this.webSocketService.getConnectionStatus().subscribe(status => {
      this.isConnected = status;
      this.addToHistory(
        status ? 'Connected to server' : 'Disconnected from server',
        this.notificationCount
      );
    });

    this.subscriptions.push(countSub, statusSub);
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }

  requestCount(): void {
    this.webSocketService.requestNotificationCount();
    this.addToHistory('Count refreshed', this.notificationCount);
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
      this.addToHistory('Notification added manually', this.notificationCount + 1);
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
      this.addToHistory('Notifications reset', 0);
    } catch (error) {
      console.error('Error resetting notifications:', error);
    }
  }

  toggleSound(): void {
    this.soundEnabled = !this.soundEnabled;
    localStorage.setItem('soundEnabled', this.soundEnabled.toString());
    this.addToHistory(
      this.soundEnabled ? 'Sound enabled' : 'Sound disabled',
      this.notificationCount
    );
  }

  trackByIndex(index: number): number {
    return index;
  }

  private addToHistory(action: string, count: number): void {
    const historyItem = {
      action,
      count,
      timestamp: new Date(),
      isNew: true
    };
    
    this.notificationHistory.unshift(historyItem);
    
    // Keep only last 10 items
    if (this.notificationHistory.length > 10) {
      this.notificationHistory = this.notificationHistory.slice(0, 10);
    }
    
    // Remove isNew flag after animation
    setTimeout(() => {
      historyItem.isNew = false;
    }, 500);
  }

  private playNotificationSound(): void {
    if (this.audio) {
      this.audio.currentTime = 0;
      this.audio.play().catch(error => {
        console.log('Could not play notification sound:', error);
      });
    }
  }
} 