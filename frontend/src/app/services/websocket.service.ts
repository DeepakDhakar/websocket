import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WebSocketService {
  private socket!: WebSocket;
  private notificationCountSubject = new BehaviorSubject<number>(0);
  private connectionStatusSubject = new BehaviorSubject<boolean>(false);
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private reconnectInterval = 3000; // 3 seconds

  constructor() {
    this.connect();
  }

  private connect(): void {
    try {
      this.socket = new WebSocket('https://cmsqa-cdn.yo-digital.com/notifications/ws-notifications');
      console.log(this.socket,'this.socket');
      
      this.initializeSocketListeners();
    } catch (error) {
      console.error('Failed to create WebSocket connection:', error);
      this.connectionStatusSubject.next(false);
      this.attemptReconnect();
    }
  }

  private initializeSocketListeners(): void {
    this.socket.onopen = () => {
      console.log('WebSocket connected successfully!');
      this.connectionStatusSubject.next(true);
      this.reconnectAttempts = 0; // Reset reconnect attempts on successful connection
    };

    this.socket.onclose = (event) => {
      console.log('WebSocket connection closed:', event.code, event.reason);
      this.connectionStatusSubject.next(false);
      this.attemptReconnect();
    };

    this.socket.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        console.log('Message received from server:', data);
        
        // Handle different message types
        switch (data.type) {
          case 'notificationCountUpdate':
            this.notificationCountSubject.next(data.count);
            break;
          default:
            console.log('Unknown message type received:', data.type);
        }
      } catch (error) {
        console.error('Error parsing WebSocket message:', error);
      }
    };

    this.socket.onerror = (error) => {
      console.error('WebSocket error:', error);
      this.connectionStatusSubject.next(false);
    };
  }

  private attemptReconnect(): void {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      console.log(`Attempting to reconnect... (${this.reconnectAttempts}/${this.maxReconnectAttempts})`);
      
      setTimeout(() => {
        this.connect();
      }, this.reconnectInterval);
    } else {
      console.error('Max reconnect attempts reached. Please refresh the page.');
    }
  }

  private sendMessage(message: any): void {
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      this.socket.send(JSON.stringify(message));
    } else {
      console.warn('WebSocket is not connected. Cannot send message:', message);
    }
  }

  // Observable for notification count
  getNotificationCount(): Observable<number> {
    return this.notificationCountSubject.asObservable();
  }

  // Observable for connection status
  getConnectionStatus(): Observable<boolean> {
    return this.connectionStatusSubject.asObservable();
  }

  // Request current notification count
  requestNotificationCount(): void {
    this.sendMessage({
      type: 'requestNotificationCount'
    });
  }

  // Get current notification count value
  getCurrentNotificationCount(): number {
    return this.notificationCountSubject.value;
  }

  // Get current connection status
  isConnected(): boolean {
    return this.connectionStatusSubject.value;
  }

  // Disconnect from server
  disconnect(): void {
    if (this.socket) {
      this.socket.close();
    }
  }

  // Reconnect to server
  reconnect(): void {
    this.disconnect();
    this.reconnectAttempts = 0;
    setTimeout(() => {
      this.connect();
    }, 1000);
  }
} 