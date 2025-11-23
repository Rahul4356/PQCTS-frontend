# Backend Integration Guide

This document provides comprehensive instructions for integrating the PQCTS frontend with your backend services.

## Table of Contents

- [Quick Start](#quick-start)
- [Configuration](#configuration)
- [Required Backend Endpoints](#required-backend-endpoints)
- [WebSocket Integration](#websocket-integration)
- [CORS Configuration](#cors-configuration)
- [Environment Setup](#environment-setup)
- [Security Considerations](#security-considerations)

---

## Quick Start

### 1. Configure Backend URLs

Edit `config.js` to point to your backend services:

```javascript
window.PQCTS_CONFIG = {
    api: {
        baseUrl: 'http://localhost:4000',      // Main API server
        wsUrl: 'ws://localhost:4000',          // WebSocket server
        quantumUrl: 'http://localhost:3001'    // Quantum API server
    },
    // ... other configuration
};
```

### 2. Deploy the Frontend

The frontend is a static HTML application. Simply serve the files using any web server:

```bash
# Using Python
python3 -m http.server 8080

# Using Node.js http-server
npx http-server -p 8080

# Using nginx (copy files to web root)
cp -r . /var/www/html/
```

### 3. Access the Application

Open your browser and navigate to:
- **Development**: http://localhost:8080
- **Production**: https://yourdomain.com

---

## Configuration

### Configuration File: `config.js`

The frontend uses `config.js` for all environment-specific settings.

#### Key Configuration Options

| Setting | Description | Default |
|---------|-------------|---------|
| `api.baseUrl` | Main API endpoint | `http://localhost:4000` |
| `api.wsUrl` | WebSocket endpoint | `ws://localhost:4000` |
| `api.quantumUrl` | Quantum crypto API | `http://localhost:3001` |
| `api.timeout` | Request timeout (ms) | `15000` |
| `websocket.maxReconnectAttempts` | Max WS reconnect tries | `10` |
| `app.timezone` | Display timezone | `Asia/Kolkata` |

#### Production Configuration Example

For production deployment with HTTPS:

```javascript
if (window.location.hostname !== 'localhost') {
    window.PQCTS_CONFIG.api.baseUrl = 'https://api.yourdomain.com';
    window.PQCTS_CONFIG.api.wsUrl = 'wss://api.yourdomain.com';
    window.PQCTS_CONFIG.api.quantumUrl = 'https://quantum.yourdomain.com';
    window.PQCTS_CONFIG.environment = 'production';
}
```

**Important**: When using HTTPS for the frontend, you **must** use HTTPS (`https://`) for APIs and WSS (`wss://`) for WebSockets to avoid mixed content errors.

---

## Required Backend Endpoints

Your backend must implement the following REST API endpoints:

### Authentication Endpoints

#### POST `/api/register`
Register a new user account.

**Request:**
```json
{
    "username": "string (3-50 chars, alphanumeric + _-)",
    "email": "string (valid email)",
    "password": "string (min 8 chars)"
}
```

**Response:** `201 Created`
```json
{
    "message": "User registered successfully",
    "user_id": "string"
}
```

---

#### POST `/api/login`
Authenticate a user and return access token.

**Request:**
```json
{
    "username": "string",
    "password": "string"
}
```

**Response:** `200 OK`
```json
{
    "access_token": "string (JWT or Bearer token)",
    "username": "string"
}
```

**Error Response:** `401 Unauthorized`
```json
{
    "error": "Invalid credentials"
}
```

---

#### POST `/api/logout`
Logout current user (invalidate token).

**Headers:**
```
Authorization: Bearer <token>
```

**Response:** `200 OK`
```json
{
    "message": "Logged out successfully"
}
```

---

### User Management Endpoints

#### GET `/api/users/available`
Get list of users available for quantum session requests.

**Headers:**
```
Authorization: Bearer <token>
```

**Response:** `200 OK`
```json
{
    "users": [
        {
            "username": "string",
            "status": "online|busy|offline",
            "last_seen": "ISO8601 timestamp (optional)"
        }
    ]
}
```

---

### Quantum Session Endpoints

#### POST `/api/connection/request`
Initiate a quantum session connection request.

**Headers:**
```
Authorization: Bearer <token>
```

**Request:**
```json
{
    "receiver_username": "string",
    "initiator_public_key": "string (base64-encoded ML-KEM-768 public key)",
    "initiator_signature_public_key": "string (base64-encoded Falcon-512 public key)"
}
```

**Response:** `201 Created`
```json
{
    "request_id": "string",
    "status": "pending",
    "created_at": "ISO8601 timestamp"
}
```

---

#### GET `/api/connection/pending`
Get pending connection requests for current user.

**Headers:**
```
Authorization: Bearer <token>
```

**Response:** `200 OK`
```json
{
    "requests": [
        {
            "request_id": "string",
            "initiator_username": "string",
            "created_at": "ISO8601 timestamp"
        }
    ]
}
```

---

#### POST `/api/connection/respond`
Accept or reject a connection request.

**Headers:**
```
Authorization: Bearer <token>
```

**Request:**
```json
{
    "request_id": "string",
    "action": "accept|reject",
    "receiver_public_key": "string (base64, required if accepting)",
    "receiver_signature_public_key": "string (base64, required if accepting)"
}
```

**Response (Accept):** `200 OK`
```json
{
    "session_id": "string",
    "initiator_username": "string",
    "receiver_username": "string",
    "initiator_public_key": "string (base64)",
    "initiator_signature_public_key": "string (base64)",
    "receiver_public_key": "string (base64)",
    "receiver_signature_public_key": "string (base64)",
    "established_at": "ISO8601 timestamp"
}
```

**Response (Reject):** `200 OK`
```json
{
    "message": "Connection request rejected"
}
```

---

#### GET `/api/session/status`
Get current active session status for logged-in user.

**Headers:**
```
Authorization: Bearer <token>
```

**Response (Active Session):** `200 OK`
```json
{
    "session_id": "string",
    "peer_username": "string",
    "established_at": "ISO8601 timestamp",
    "initiator_public_key": "string (base64)",
    "receiver_public_key": "string (base64)"
}
```

**Response (No Session):** `200 OK`
```json
{
    "session_id": null
}
```

---

#### POST `/api/session/terminate`
Terminate the current quantum session.

**Headers:**
```
Authorization: Bearer <token>
```

**Request:**
```json
{
    "session_id": "string"
}
```

**Response:** `200 OK`
```json
{
    "message": "Session terminated successfully"
}
```

---

### Messaging Endpoints

#### GET `/api/messages`
Fetch messages for current session with pagination.

**Headers:**
```
Authorization: Bearer <token>
```

**Query Parameters:**
- `session_id` (required): Current session ID
- `before_id` (optional): Message ID for pagination (fetch messages before this ID)
- `limit` (optional): Number of messages to fetch (default: 50)

**Response:** `200 OK`
```json
{
    "messages": [
        {
            "id": "string (unique message ID)",
            "session_id": "string",
            "sender_username": "string",
            "content": "string (encrypted message content)",
            "timestamp": "ISO8601 timestamp",
            "message_type": "secured|critical",
            "verified": "boolean (true if signature verified for critical messages)"
        }
    ],
    "has_more": "boolean (true if more messages available)"
}
```

**Note**: Messages should be returned in reverse chronological order (newest first).

---

#### POST `/api/message/send`
Send a message in current session.

**Headers:**
```
Authorization: Bearer <token>
```

**Request:**
```json
{
    "session_id": "string",
    "content": "string (encrypted message)",
    "message_type": "secured|critical",
    "signature": "string (base64, required if message_type is 'critical')"
}
```

**Response:** `201 Created`
```json
{
    "id": "string (unique message ID)",
    "timestamp": "ISO8601 timestamp",
    "verified": "boolean (for critical messages)"
}
```

---

### Quantum Cryptography Endpoints

#### GET `/api/quantum/info`
Get information about quantum cryptography availability.

**Response:** `200 OK`
```json
{
    "mode": "REAL QUANTUM CRYPTOGRAPHY|SIMULATED",
    "quantum_version": "string (e.g., liboqs 0.11.0)",
    "available_kems": "number",
    "available_sigs": "number",
    "server_time": "ISO8601 timestamp"
}
```

---

#### POST `/api/quantum/keygen`
Generate quantum-resistant key pairs (optional endpoint if backend handles key generation).

**Headers:**
```
Authorization: Bearer <token>
```

**Request:**
```json
{
    "algorithm": "ML-KEM-768"
}
```

**Response:** `200 OK`
```json
{
    "public_key": "string (base64)",
    "private_key": "string (base64)"
}
```

**Note**: The frontend currently generates keys client-side using liboqs-wasm. This endpoint is optional if you prefer server-side key generation.

---

## WebSocket Integration

### WebSocket Endpoint

**URL:** `ws://<host>:<port>/ws/<username>`

**Example:** `ws://localhost:4000/ws/alice`

### Authentication

WebSocket connections should be authenticated using the JWT token:

**Option 1: Query Parameter**
```
ws://localhost:4000/ws/alice?token=<jwt_token>
```

**Option 2: First Message**
```json
{
    "type": "auth",
    "token": "<jwt_token>"
}
```

### Message Types (Client → Server)

#### Typing Indicator (Start)
```json
{
    "type": "typing",
    "session_id": "string",
    "peer_username": "string"
}
```

#### Typing Indicator (Stop)
```json
{
    "type": "stopped_typing",
    "session_id": "string",
    "peer_username": "string"
}
```

### Message Types (Server → Client)

#### New Message Notification
```json
{
    "type": "new_message",
    "session_id": "string",
    "message": {
        "id": "string",
        "sender_username": "string",
        "content": "string",
        "timestamp": "ISO8601 timestamp",
        "message_type": "secured|critical",
        "verified": "boolean"
    }
}
```

#### Typing Indicator
```json
{
    "type": "typing",
    "user": "string (username)",
    "session_id": "string"
}
```

#### Stopped Typing
```json
{
    "type": "stopped_typing",
    "user": "string (username)",
    "session_id": "string"
}
```

#### Connection Request Notification
```json
{
    "type": "connection_request",
    "request_id": "string",
    "initiator_username": "string",
    "preview": "Connection request from <username>"
}
```

#### Session Established
```json
{
    "type": "session_established",
    "session_id": "string",
    "peer_username": "string",
    "established_at": "ISO8601 timestamp"
}
```

#### Session Terminated
```json
{
    "type": "session_terminated",
    "session_id": "string",
    "reason": "string (optional)"
}
```

### WebSocket Reconnection

The frontend implements automatic reconnection with:
- **Max attempts**: 10
- **Backoff strategy**: Exponential (1s, 2s, 4s, 8s, ..., max 30s)
- **Message queuing**: Messages sent while offline are queued and retried on reconnect

---

## CORS Configuration

Your backend **must** enable CORS for the frontend to make cross-origin requests.

### Required CORS Headers

```
Access-Control-Allow-Origin: <frontend-origin>
Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS
Access-Control-Allow-Headers: Content-Type, Authorization
Access-Control-Allow-Credentials: true
```

### Example (Express.js)

```javascript
const cors = require('cors');

app.use(cors({
    origin: 'http://localhost:8080', // or your frontend URL
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
```

### Example (Flask)

```python
from flask_cors import CORS

CORS(app,
     origins=['http://localhost:8080'],
     supports_credentials=True,
     methods=['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
     allow_headers=['Content-Type', 'Authorization'])
```

### Production CORS

For production, **restrict** the allowed origins to your actual frontend domain:

```javascript
Access-Control-Allow-Origin: https://yourdomain.com
```

**Never use `*` (wildcard) in production**, especially when using credentials.

---

## Environment Setup

### Development

1. **Start Backend Services**
   ```bash
   # Terminal 1: Main API
   cd backend
   npm start  # Should run on port 4000

   # Terminal 2: Quantum API (if separate)
   cd quantum-service
   npm start  # Should run on port 3001
   ```

2. **Start Frontend**
   ```bash
   # Terminal 3: Frontend
   cd frontend
   python3 -m http.server 8080
   ```

3. **Access Application**
   - Frontend: http://localhost:8080
   - API: http://localhost:4000
   - Quantum API: http://localhost:3001

### Production

1. **Update `config.js`** with production URLs:
   ```javascript
   window.PQCTS_CONFIG.api.baseUrl = 'https://api.yourdomain.com';
   window.PQCTS_CONFIG.api.wsUrl = 'wss://api.yourdomain.com';
   window.PQCTS_CONFIG.api.quantumUrl = 'https://quantum.yourdomain.com';
   ```

2. **Deploy Frontend** to a static hosting service:
   - **Netlify**: Drag and drop the folder
   - **Vercel**: `vercel deploy`
   - **AWS S3 + CloudFront**: Upload to S3 bucket
   - **Nginx**: Copy to `/var/www/html/`

3. **Deploy Backend** with HTTPS:
   - Use a reverse proxy (nginx, Apache)
   - Obtain SSL certificates (Let's Encrypt)
   - Configure WebSocket support

### Example Nginx Configuration

```nginx
server {
    listen 443 ssl;
    server_name api.yourdomain.com;

    ssl_certificate /path/to/cert.pem;
    ssl_certificate_key /path/to/key.pem;

    # API endpoints
    location /api {
        proxy_pass http://localhost:4000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }

    # WebSocket endpoint
    location /ws {
        proxy_pass http://localhost:4000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
    }
}
```

---

## Security Considerations

### 1. **HTTPS in Production**
- **Always** use HTTPS for frontend and backend in production
- Mixed content (HTTPS frontend + HTTP backend) will be blocked by browsers

### 2. **Token Security**
- Store tokens in `localStorage` (default) or `sessionStorage`
- Tokens should be JWT with expiration
- Implement token refresh mechanism for long sessions

### 3. **Input Validation**
- Backend must validate all user inputs
- Sanitize username, email, and message content
- Prevent SQL injection, XSS attacks

### 4. **Rate Limiting**
- Implement rate limiting on login, registration endpoints
- Limit message send rate to prevent spam

### 5. **WebSocket Security**
- Authenticate WebSocket connections with tokens
- Validate session ownership before sending messages
- Implement heartbeat/ping to detect dead connections

### 6. **Quantum Key Management**
- Private keys should **never** be sent to the server
- Keys are generated client-side using ML-KEM-768 and Falcon-512
- Only public keys are exchanged via backend

### 7. **Message Encryption**
- Messages are encrypted client-side before sending
- Backend should **not** decrypt messages (end-to-end encryption)
- Server only stores and forwards encrypted content

---

## Testing the Integration

### 1. **Test Authentication**
```bash
# Register a user
curl -X POST http://localhost:4000/api/register \
  -H "Content-Type: application/json" \
  -d '{"username":"alice","email":"alice@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:4000/api/login \
  -H "Content-Type: application/json" \
  -d '{"username":"alice","password":"password123"}'
```

### 2. **Test API Endpoints**
```bash
# Get available users (replace TOKEN with actual token)
curl -X GET http://localhost:4000/api/users/available \
  -H "Authorization: Bearer TOKEN"

# Check quantum info
curl -X GET http://localhost:4000/api/quantum/info
```

### 3. **Test WebSocket**
Use a WebSocket client (e.g., `wscat`):
```bash
npm install -g wscat
wscat -c "ws://localhost:4000/ws/alice?token=TOKEN"
```

---

## Troubleshooting

### Issue: "Failed to fetch" or CORS errors
**Solution**: Ensure backend has proper CORS headers enabled

### Issue: WebSocket connection fails
**Solution**:
- Check if WebSocket endpoint is accessible
- Verify token authentication
- Ensure no firewall blocking WS connections

### Issue: "Mixed Content" errors in production
**Solution**: Ensure all URLs use HTTPS/WSS in production config

### Issue: Messages not appearing in real-time
**Solution**:
- Check WebSocket connection is established
- Verify server sends `new_message` events
- Check browser console for errors

---

## Support

For issues or questions about backend integration:
1. Check this documentation
2. Review the API endpoint implementations
3. Test with curl/Postman to isolate frontend vs backend issues
4. Check browser console and network tab for error messages

---

**Last Updated**: 2025-11-23
**Frontend Version**: 1.0.0
**Required Backend API Version**: 1.0.0+
