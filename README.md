# PQCTS Frontend - Quantum Messaging System

A post-quantum cryptography enabled secure messaging application frontend.

## Features

- 🔐 **Post-Quantum Cryptography**: ML-KEM-768 for key exchange, Falcon-512 for digital signatures
- 💬 **Real-time Messaging**: WebSocket-based instant messaging
- 🔒 **End-to-End Encryption**: Messages encrypted client-side
- 📡 **Offline Support**: Message queueing and offline functionality
- 🔔 **Desktop Notifications**: Real-time alerts for new messages and requests
- 📱 **Responsive Design**: Works on desktop, tablet, and mobile
- ♿ **Accessible**: Keyboard navigation and screen reader support
- 🌍 **Timezone Support**: Configurable timezone display (default: IST)

## Quick Start

### 1. Clone the Repository

```bash
git clone <repository-url>
cd PQCTS-frontend
```

### 2. Configure Backend URLs

Copy the example configuration and update it with your backend URLs:

```bash
cp config.example.js config.js
```

Edit `config.js` and update the API endpoints:

```javascript
window.PQCTS_CONFIG = {
    api: {
        baseUrl: 'http://localhost:4000',      // Your backend API
        wsUrl: 'ws://localhost:4000',          // Your WebSocket endpoint
        quantumUrl: 'http://localhost:3001'    // Your Quantum API
    },
    // ... other configuration
};
```

### 3. Start a Web Server

The frontend is a static HTML application. You can serve it with any web server:

**Option 1: Python**
```bash
python3 -m http.server 8080
```

**Option 2: Node.js**
```bash
npx http-server -p 8080
```

**Option 3: PHP**
```bash
php -S localhost:8080
```

### 4. Open in Browser

Navigate to: http://localhost:8080

## Project Structure

```
PQCTS-frontend/
├── index.html                    # Main application file (SPA)
├── config.js                     # Configuration (create from config.example.js)
├── config.example.js             # Configuration template
├── BACKEND_INTEGRATION.md        # Backend integration guide
├── DEPLOYMENT_CHECKLIST.md       # Deployment checklist
└── README.md                     # This file
```

## Configuration

The application uses `config.js` for all environment-specific settings. Key configuration options:

| Setting | Description | Default |
|---------|-------------|---------|
| `api.baseUrl` | Main API endpoint | `http://localhost:4000` |
| `api.wsUrl` | WebSocket endpoint | `ws://localhost:4000` |
| `api.quantumUrl` | Quantum crypto API | `http://localhost:3001` |
| `app.timezone` | Display timezone | `Asia/Kolkata` |
| `app.locale` | Date/time locale | `en-IN` |
| `security.tokenStorage` | Token storage location | `localStorage` |

See `config.example.js` for all available options.

## Backend Integration

This frontend requires a compatible backend implementing the PQCTS API specification.

### Required Backend Endpoints

- **Authentication**: `/api/register`, `/api/login`, `/api/logout`
- **Users**: `/api/users/available`
- **Connections**: `/api/connection/request`, `/api/connection/respond`, `/api/connection/pending`
- **Sessions**: `/api/session/status`, `/api/session/terminate`
- **Messages**: `/api/messages`, `/api/message/send`
- **Quantum**: `/api/quantum/info`, `/api/quantum/keygen`
- **WebSocket**: `/ws/<username>`

### CORS Configuration Required

Your backend must enable CORS with:

```javascript
Access-Control-Allow-Origin: <frontend-origin>
Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS
Access-Control-Allow-Headers: Content-Type, Authorization
Access-Control-Allow-Credentials: true
```

**📖 Full backend integration guide**: See [BACKEND_INTEGRATION.md](BACKEND_INTEGRATION.md)

## Deployment

### Development

```bash
# 1. Configure
cp config.example.js config.js
# Edit config.js with local backend URLs

# 2. Start server
python3 -m http.server 8080

# 3. Open browser
open http://localhost:8080
```

### Production

**Before deploying to production:**

1. ✅ Complete the [DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md)
2. ✅ Update `config.js` with production URLs (HTTPS/WSS)
3. ✅ Ensure backend CORS is configured for your domain
4. ✅ Test all functionality in staging environment

**Deployment Options:**

- **Static Hosting**: Netlify, Vercel, GitHub Pages, AWS S3 + CloudFront
- **Traditional Server**: Nginx, Apache
- **CDN**: Cloudflare, Fastly

Example production configuration:

```javascript
// config.js for production
window.PQCTS_CONFIG = {
    environment: 'production',
    api: {
        baseUrl: 'https://api.yourdomain.com',
        wsUrl: 'wss://api.yourdomain.com',
        quantumUrl: 'https://quantum.yourdomain.com'
    }
};
```

**📖 Detailed deployment guide**: See [DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md)

## Technology Stack

- **Framework**: Vanilla JavaScript (ES6+)
- **Styling**: Tailwind CSS (via CDN)
- **Storage**: IndexedDB (via idb-keyval), localStorage
- **Real-time**: WebSocket
- **Cryptography**: liboqs (ML-KEM-768, Falcon-512) - client-side

### Browser Requirements

- ES6+ JavaScript support
- IndexedDB / localStorage
- WebSocket support
- Service Worker support (optional, for offline mode)
- Notification API (optional, for desktop notifications)

**Supported Browsers**: Chrome 80+, Firefox 75+, Safari 13+, Edge 80+

## Security

### Client-Side Encryption

- All messages are encrypted **client-side** before sending
- Private keys **never leave** the client
- Backend only stores and forwards encrypted content (end-to-end encryption)

### Post-Quantum Algorithms

- **ML-KEM-768**: NIST-approved post-quantum key encapsulation mechanism
- **Falcon-512**: Post-quantum digital signature algorithm
- Future-proof against quantum computer attacks

### Token-Based Authentication

- JWT/Bearer tokens for API authentication
- Tokens stored in localStorage (configurable to sessionStorage)
- Automatic logout on token expiration

## Features in Detail

### Quantum Session Management

1. **Request Connection**: User A requests quantum session with User B
2. **Key Exchange**: Both users generate ML-KEM-768 keypairs
3. **Accept/Reject**: User B accepts or rejects the request
4. **Session Established**: Quantum-resistant encrypted session is active
5. **Secure Messaging**: All messages encrypted with session keys

### Message Types

- **Secured Messages**: Encrypted with ML-KEM-768
- **Critical Messages**: Encrypted + digitally signed with Falcon-512

### Offline Support

- Messages queued when offline
- Automatic retry when connection restored
- Message drafts auto-saved every 500ms
- Message cache persisted to IndexedDB

### Real-Time Features

- Typing indicators
- Live user status (online/busy/offline)
- Connection request notifications
- Instant message delivery via WebSocket

## Development

### File Structure

The application is a **single-page application (SPA)** with all code in `index.html`:

- **Lines 1-730**: HTML structure and CSS
- **Lines 731-2000+**: JavaScript application logic

### Key Components

- **wsManager**: WebSocket lifecycle management
- **cacheManager**: IndexedDB message caching
- **queueManager**: Offline message queuing
- **toastManager**: Toast notifications
- **draftManager**: Message draft auto-save

### Modifying the Code

1. All changes should be made to `index.html`
2. Configuration changes go in `config.js`
3. Test thoroughly before deployment
4. Ensure ARIA labels and accessibility features remain intact

## Troubleshooting

### Common Issues

**"Failed to load config.js"**
- Ensure `config.js` exists in the same directory as `index.html`
- Check web server is serving `.js` files correctly

**CORS errors**
- Verify backend CORS headers include your frontend domain
- Check `Access-Control-Allow-Credentials: true` is set

**WebSocket connection failed**
- Verify `wsUrl` in `config.js` is correct
- Check backend WebSocket server is running
- Ensure no firewall blocking WebSocket connections

**Messages not appearing**
- Check WebSocket connection in Network tab
- Verify backend sends `new_message` events
- Check browser console for JavaScript errors

**"Mixed content blocked" (production)**
- Ensure all URLs use HTTPS/WSS, not HTTP/WS
- Check `config.js` has correct protocol for production

### Debug Mode

Open browser console and check:

```javascript
// Check configuration
console.log(window.PQCTS_CONFIG);

// Check if connected to WebSocket
// Should show WebSocket connection in Network tab

// Check localStorage
console.log(localStorage);
```

## Testing

### Manual Testing

1. **Registration & Login**
   - Create new account
   - Login with credentials
   - Verify token stored

2. **Quantum Session**
   - Request connection to another user
   - Accept/reject requests
   - Verify session established

3. **Messaging**
   - Send secured messages
   - Send critical (signed) messages
   - Verify real-time delivery
   - Test pagination

4. **Offline Mode**
   - Disconnect network
   - Send messages (should queue)
   - Reconnect network
   - Verify messages sent

### API Testing

Use curl or Postman to test backend endpoints:

```bash
# Test quantum info endpoint
curl http://localhost:4000/api/quantum/info

# Test login
curl -X POST http://localhost:4000/api/login \
  -H "Content-Type: application/json" \
  -d '{"username":"test","password":"test123"}'
```

## Performance

- **Initial Load**: < 3 seconds
- **Message Delivery**: < 100ms (WebSocket)
- **API Response**: < 500ms
- **Offline Operation**: Instant (from cache)

## Accessibility

- ♿ Full keyboard navigation support
- 🔊 Screen reader compatible (ARIA labels)
- 🎯 Focus management in modals
- ⌨️ Keyboard shortcuts for common actions

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

[Your License Here]

## Support

- **Documentation**: [BACKEND_INTEGRATION.md](BACKEND_INTEGRATION.md)
- **Deployment**: [DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md)
- **Issues**: [GitHub Issues](https://github.com/your-repo/issues)

---

**Built with ❤️ using Post-Quantum Cryptography**

Last Updated: 2025-11-23
