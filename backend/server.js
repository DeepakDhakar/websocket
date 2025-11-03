const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const cors = require('cors');

const app = express();
const server = http.createServer(app);

// Create WebSocket server
const wss = new WebSocket.Server({ server });

// Middleware
app.use(cors({
  origin: "http://localhost:4200",
  credentials: true
}));
app.use(express.json());

// Store notification count and connected clients
let notificationCount = 0;
const connectedClients = new Set();

// Routes
app.get('/api/notifications/count', (req, res) => {
  res.json({ count: notificationCount });
});

app.post('/api/notifications/increment', (req, res) => {
  notificationCount++;
  
  // Broadcast the updated count to all connected WebSocket clients
  const message = JSON.stringify({
    type: 'notificationCountUpdate',
    count: notificationCount
  });
  
  connectedClients.forEach(client => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(message);
    }
  });
  
  res.json({ count: notificationCount, message: 'Notification count incremented' });
});

app.post('/api/notifications/reset', (req, res) => {
  notificationCount = 0;
  
  // Broadcast the updated count to all connected WebSocket clients
  const message = JSON.stringify({
    type: 'notificationCountUpdate',
    count: notificationCount
  });
  
  connectedClients.forEach(client => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(message);
    }
  });
  
  res.json({ count: notificationCount, message: 'Notification count reset' });
});

// WebSocket connection handling
wss.on('connection', (ws) => {
  console.log('New WebSocket client connected');
  
  // Add client to connected clients set
  connectedClients.add(ws);
  
  // Send current notification count to newly connected client
  const welcomeMessage = JSON.stringify({
    type: 'notificationCountUpdate',
    count: notificationCount
  });
  ws.send(welcomeMessage);
  
  // Handle messages from client
  ws.on('message', (message) => {
    try {
      const data = JSON.parse(message.toString());
      console.log('Received message from client:', data);
      
      // Handle different message types
      switch (data.type) {
        case 'requestNotificationCount':
          const countMessage = JSON.stringify({
            type: 'notificationCountUpdate',
            count: notificationCount
          });
          ws.send(countMessage);
          break;
        default:
          console.log('Unknown message type:', data.type);
      }
    } catch (error) {
      console.error('Error parsing message:', error);
    }
  });
  
  // Handle client disconnect
  ws.on('close', () => {
    console.log('WebSocket client disconnected');
    connectedClients.delete(ws);
  });
  
  // Handle WebSocket errors
  ws.on('error', (error) => {
    console.error('WebSocket error:', error);
    connectedClients.delete(ws);
  });
});

// Simulate automatic notification increments (optional)
setInterval(() => {
  if(Math.random() > 0.7) { // 30% chance every 10 seconds
    notificationCount++;
    
    const message = JSON.stringify({
      type: 'notificationCountUpdate',
      count: notificationCount
    });
    
    // Broadcast to all connected clients
    connectedClients.forEach(client => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(message);
      }
    });
    
    console.log(`Auto-incremented notification count to: ${notificationCount}`);
  }
}, 10000);

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Native WebSocket server ready for connections`);
}); 