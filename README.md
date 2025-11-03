# WebSocket Notification System

A full-stack real-time notification system built with Angular frontend and Node.js backend, integrated with native WebSocket.

![WebSocket Demo](https://img.shields.io/badge/WebSocket-Real--time-brightgreen)
![Angular](https://img.shields.io/badge/Angular-17-red)
![Node.js](https://img.shields.io/badge/Node.js-Backend-green)
![Native WebSocket](https://img.shields.io/badge/Native%20WebSocket-ws-blue)

## 🚀 Features

- **Real-time WebSocket Communication**: Instant notification count updates using native WebSocket
- **Modern Angular Frontend**: Responsive UI with beautiful animations and real-time connection status
- **RESTful API**: Backend endpoints for notification management
- **Auto-simulation**: Automatic notification increments for testing
- **Connection Management**: Visual connection status indicators with auto-reconnection
- **Cross-platform**: Works on desktop and mobile devices

## 📁 Project Structure

```
websocket/
├── backend/                 # Node.js + Native WebSocket server
│   ├── server.js           # Main server file
│   ├── package.json        # Backend dependencies
│   └── README.md           # Backend documentation
├── frontend/               # Angular application
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/
│   │   │   │   └── notification-counter.component.ts
│   │   │   ├── services/
│   │   │   │   └── websocket.service.ts
│   │   │   └── app.component.ts
│   │   ├── index.html
│   │   ├── main.ts
│   │   └── styles.css
│   ├── package.json        # Frontend dependencies
│   ├── angular.json        # Angular configuration
│   └── tsconfig.json       # TypeScript configuration
└── README.md               # This file
```

## 🛠️ Setup Instructions

### Prerequisites

- Node.js (v18 or higher)
- npm (v9 or higher)
- Angular CLI (optional, for development)

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Start the server:
```bash
# Development mode with auto-restart
npm run dev

# Or production mode
npm start
```

The backend server will run on `http://localhost:3000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Install Angular CLI globally (if not already installed):
```bash
npm install -g @angular/cli
```

4. Start the Angular development server:
```bash
npm start
# or
ng serve
```

The frontend application will run on `http://localhost:4200`

## 🎯 Usage

1. **Start Backend**: Run the Node.js server first
2. **Start Frontend**: Launch the Angular application
3. **Access App**: Open `http://localhost:4200` in your browser
4. **Real-time Updates**: Watch the notification count update in real-time
5. **Manual Controls**: Use the buttons to increment or reset notifications
6. **Auto-simulation**: Automatic notifications occur every 10 seconds (30% chance)

## 🔧 API Endpoints

### GET `/api/notifications/count`
Returns the current notification count.

### POST `/api/notifications/increment`
Increments the notification count and broadcasts update via WebSocket.

### POST `/api/notifications/reset`
Resets the notification count to 0 and broadcasts update via WebSocket.

## 🔌 WebSocket Communication

### Connection
- **URL**: `ws://localhost:3000`
- **Protocol**: Native WebSocket (RFC 6455)

### Message Format
All WebSocket messages are JSON objects with a `type` field.

### Server → Client
- `notificationCountUpdate`: Broadcasts when notification count changes

### Client → Server
- `requestNotificationCount`: Request current count
- Connection events handled automatically

## 🎨 Features Showcase

### Real-time Connection Status
- Visual indicators showing WebSocket connection status
- Automatic reconnection handling (up to 5 attempts)
- Connection state management

### Modern UI/UX
- Gradient backgrounds with glassmorphism effects
- Smooth animations and transitions
- Responsive design for all devices
- Font Awesome icons integration
- Inter font family for modern typography

### Interactive Controls
- Refresh notification count
- Manually increment notifications
- Reset notifications to zero
- All buttons disabled when disconnected

## 🔍 Testing

### Backend API Testing
```bash
# Get current count
curl http://localhost:3000/api/notifications/count

# Increment count
curl -X POST http://localhost:3000/api/notifications/increment

# Reset count
curl -X POST http://localhost:3000/api/notifications/reset
```

### WebSocket Testing
```bash
# Using wscat
npx wscat -c ws://localhost:3000

# Send message
> {"type":"requestNotificationCount"}
< {"type":"notificationCountUpdate","count":0}
```

### Frontend Testing
1. Open multiple browser tabs to see real-time sync
2. Use developer console to monitor WebSocket events
3. Test connection by stopping/starting the backend server

## 🚀 Production Deployment

### Backend Deployment
- Set `PORT` environment variable
- Configure CORS origins for production domains
- Use PM2 or similar for process management

### Frontend Deployment
```bash
# Build for production
ng build --prod

# Deploy dist/ folder to web server
```

## 🛠️ Technologies Used

### Backend
- **Node.js**: JavaScript runtime
- **Express.js**: Web framework
- **ws**: Native WebSocket implementation
- **CORS**: Cross-origin resource sharing

### Frontend  
- **Angular 17**: Modern web framework
- **Native WebSocket API**: Built-in browser WebSocket support
- **RxJS**: Reactive programming
- **TypeScript**: Type-safe JavaScript
- **CSS3**: Modern styling with animations

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📞 Support

If you have any questions or need help with setup, please open an issue in the GitHub repository.

---

**Happy Coding!** 🎉 