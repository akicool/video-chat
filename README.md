# Video Chat Application

A real-time video chat application built with React (client) and Node.js with Fastify and WebSockets (server).

## Project Structure

```
video-chat/
├── client/          # React frontend application
│   ├── src/
│   │   ├── components/
│   │   │   ├── Room/        # Video chat room component
│   │   │   └── RoomsList/   # Rooms list component
│   │   ├── App.tsx          # Main app component with routing
│   │   └── main.tsx         # App entry point
│   ├── certs/               # SSL certificates for HTTPS
│   └── package.json
└── server/          # Node.js backend with WebSocket server
    ├── src/
    │   └── index.ts         # Main server file
    └── package.json
```

## Features

- 🎥 Real-time video chat
- 🏠 Multiple chat rooms
- 🔗 WebSocket communication
- 📱 Responsive design
- 🔒 HTTPS support (certificates included)

## Tech Stack

### Client
- **React 19** with TypeScript
- **Vite** for build tooling
- **React Router** for navigation
- **WebRTC** for peer-to-peer video communication
- **WebSocket** for signaling

### Server
- **Node.js** with TypeScript
- **Fastify** web framework
- **WebSocket (ws)** for real-time communication
- **Nodemon** for development

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Modern web browser with WebRTC support

## Quick Start

### 1. Clone the repository
```bash
git clone <repository-url>
cd video-chat
```

### 2. Install dependencies

#### Server
```bash
cd server
npm install
```

#### Client
```bash
cd client
npm install
```

### 3. Start the applications

#### Start the server (Terminal 1)
```bash
cd server
npm run dev
```
The WebSocket server will start on port **9001**.

#### Start the client (Terminal 2)
```bash
cd client
npm run dev
```
The client will start on port **5173** (default Vite port).

### 4. Access the application
Open your browser and navigate to:
- **Client**: http://localhost:5173
- **WebSocket Server**: ws://localhost:9001

## Development Scripts

### Server
- `npm run dev` - Start development server with hot reload
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Start production server
- `npm test` - Run tests (placeholder)

### Client
- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Configuration

### WebSocket Server
The server runs on port 9001 by default. You can modify this in `server/src/index.ts`:

```typescript
const wss = new WebSocketServer({ port: 9001 });
```

### HTTPS Configuration (Optional)
The client includes SSL certificates for HTTPS development. To enable HTTPS:

1. Uncomment the HTTPS configuration in `client/vite.config.ts`
2. The certificates are already included in `client/certs/`

### Environment Variables
You can create `.env` files in both client and server directories for environment-specific configuration.

## API & WebSocket Events

### WebSocket Messages

#### Client to Server
- `join` - Join a specific room
- `leave` - Leave current room
- Video signaling messages (offer, answer, ice-candidate)

#### Server to Client
- `rooms-list` - List of available rooms
- Video signaling messages forwarding
- Connection status updates

## Production Deployment

### Server
```bash
cd server
npm run build
npm start
```

### Client
```bash
cd client
npm run build
# Deploy the dist/ folder to your web server
```

## Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

All browsers must support WebRTC for video functionality.

## Troubleshooting

### Common Issues

1. **WebSocket connection failed**
   - Ensure the server is running on port 9001
   - Check firewall settings

2. **Video not working**
   - Grant camera/microphone permissions
   - Ensure HTTPS is used for production
   - Check WebRTC browser compatibility

3. **Build errors**
   - Clear node_modules and reinstall dependencies
   - Ensure Node.js version compatibility

### Debug Mode
Add `console.log` statements or use browser developer tools to debug WebSocket messages and WebRTC connections.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

ISC License

## Author

akicool

---

For questions or support, please open an issue in the repository.