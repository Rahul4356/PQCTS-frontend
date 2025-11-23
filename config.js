/**
 * PQCTS Frontend Configuration
 *
 * This file contains all environment-specific configuration for the frontend.
 * Update these values based on your deployment environment.
 */

window.PQCTS_CONFIG = {
    // Environment: 'development', 'staging', or 'production'
    environment: 'development',

    // API Configuration
    api: {
        // Main API base URL (without trailing slash)
        // Development: http://localhost:4000
        // Production: https://api.yourdomain.com
        baseUrl: window.location.hostname === 'localhost'
            ? 'http://localhost:4000'
            : `${window.location.protocol}//${window.location.hostname}:4000`,

        // WebSocket base URL (without trailing slash)
        // Development: ws://localhost:4000
        // Production: wss://api.yourdomain.com
        wsUrl: window.location.hostname === 'localhost'
            ? 'ws://localhost:4000'
            : `${window.location.protocol === 'https:' ? 'wss:' : 'ws:'}//${window.location.hostname}:4000`,

        // Quantum API base URL (without trailing slash)
        // Development: http://localhost:3001
        // Production: https://quantum.yourdomain.com
        quantumUrl: window.location.hostname === 'localhost'
            ? 'http://localhost:3001'
            : `${window.location.protocol}//${window.location.hostname}:3001`,

        // Request timeout in milliseconds
        timeout: 15000,

        // Retry configuration
        maxRetries: 3,
        retryDelay: 1000
    },

    // WebSocket Configuration
    websocket: {
        // Reconnection settings
        maxReconnectAttempts: 10,
        reconnectBackoffBase: 1000,
        reconnectBackoffMax: 30000,

        // Heartbeat/ping interval (milliseconds)
        heartbeatInterval: 30000
    },

    // Application Configuration
    app: {
        // Timezone for displaying times
        timezone: 'Asia/Kolkata',

        // Locale for date/time formatting
        locale: 'en-IN',

        // Polling intervals (milliseconds)
        polling: {
            users: 5000,
            sessionStatus: 10000,
            pendingRequests: 3000,
            messages: 2000
        },

        // Features
        features: {
            offlineSupport: true,
            desktopNotifications: true,
            messageQueue: true,
            messageDrafts: true
        }
    },

    // Storage Configuration
    storage: {
        // Storage keys prefix
        prefix: 'pqcts_',

        // Enable IndexedDB for message caching
        useIndexedDB: true,

        // Message cache size limit (number of messages per session)
        messageCacheLimit: 1000
    },

    // Security Configuration
    security: {
        // Token storage location: 'localStorage' or 'sessionStorage'
        tokenStorage: 'localStorage',

        // Auto-logout after inactivity (milliseconds, 0 to disable)
        inactivityTimeout: 0,

        // Quantum cryptography algorithms
        kem: 'ML-KEM-768',
        signature: 'Falcon-512'
    }
};

// For production deployment, you can override specific values:
// Example for production:
/*
if (window.location.hostname !== 'localhost') {
    window.PQCTS_CONFIG.api.baseUrl = 'https://api.yourdomain.com';
    window.PQCTS_CONFIG.api.wsUrl = 'wss://api.yourdomain.com';
    window.PQCTS_CONFIG.api.quantumUrl = 'https://quantum.yourdomain.com';
    window.PQCTS_CONFIG.environment = 'production';
}
*/
