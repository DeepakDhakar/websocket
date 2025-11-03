# WebSocket Backend Server

A Node.js backend server with native WebSocket for real-time notification count updates.

## Features

- Real-time WebSocket communication using native WebSocket (ws library)
- REST API endpoints for notification management
- CORS configured for Angular frontend
- Automatic notification simulation every 10 seconds
- Connection management and broadcasting to multiple clients

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start the server:
```bash
# Development mode with auto-restart
npm run dev

# Production mode
npm start
```

The server will run on `http://localhost:3000`

## API Endpoints

### GET /api/notifications/count
Returns the current notification count.

**Response:**
```json
{
  "count": 5
}
```

### POST /api/notifications/increment
Increments the notification count by 1 and broadcasts the update via WebSocket.

**Response:**
```json
{
  "count": 6,
  "message": "Notification count incremented"
}
```

### POST /api/notifications/reset
Resets the notification count to 0 and broadcasts the update via WebSocket.

**Response:**
```json
{
  "count": 0,
  "message": "Notification count reset"
}
```

## WebSocket Communication

### Connection
Connect to: `ws://localhost:3000`

### Message Format
All WebSocket messages are JSON objects with a `type` field and additional data.

### Server → Client Messages

#### notificationCountUpdate
Sent when notification count changes:
```json
{
  "type": "notificationCountUpdate",
  "count": 5
}
```

### Client → Server Messages

#### requestNotificationCount
Request current notification count:
```json
{
  "type": "requestNotificationCount"
}
```

## Testing

### API Testing
```bash
# Get current count
curl http://localhost:3000/api/notifications/count

# Increment count
curl -X POST http://localhost:3000/api/notifications/increment

# Reset count
curl -X POST http://localhost:3000/api/notifications/reset
```

### WebSocket Testing
You can test WebSocket connection using tools like:
- Browser Developer Console
- WebSocket testing tools
- wscat: `npx wscat -c ws://localhost:3000`

Example wscat session:
```bash
npx wscat -c ws://localhost:3000
Connected (press CTRL+C to quit)
< {"type":"notificationCountUpdate","count":0}
> {"type":"requestNotificationCount"}
< {"type":"notificationCountUpdate","count":0}
``` 