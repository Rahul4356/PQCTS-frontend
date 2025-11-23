/**
 * PQCTS Frontend Configuration Example
 *
 * Copy this file to config.js and update the values for your environment.
 *
 * cp config.example.js config.js
 */

window.PQCTS_CONFIG = {
    // Environment: 'development', 'staging', or 'production'
    environment: 'development',

    // API Configuration
    api: {
        // Development Configuration (localhost)
        baseUrl: 'http://localhost:4000',
        wsUrl: 'ws://localhost:4000',
        quantumUrl: 'http://localhost:3001',

        // --- PRODUCTION CONFIGURATION ---
        // Uncomment and update these values for production deployment:

        // baseUrl: 'https://api.yourdomain.com',
        // wsUrl: 'wss://api.yourdomain.com',
        // quantumUrl: 'https://quantum.yourdomain.com',

        // --- STAGING CONFIGURATION ---
        // Uncomment and update these values for staging deployment:

        // baseUrl: 'https://api-staging.yourdomain.com',
        // wsUrl: 'wss://api-staging.yourdomain.com',
        // quantumUrl: 'https://quantum-staging.yourdomain.com',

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
        // Use IANA timezone format: https://en.wikipedia.org/wiki/List_of_tz_database_time_zones
        timezone: 'Asia/Kolkata',  // India Standard Time (IST)
        // Other examples:
        // 'America/New_York'  // Eastern Time
        // 'Europe/London'     // GMT/BST
        // 'Asia/Tokyo'        // Japan Standard Time
        // 'UTC'               // Coordinated Universal Time

        // Locale for date/time formatting
        locale: 'en-IN',  // English (India)
        // Other examples: 'en-US', 'en-GB', 'ja-JP'

        // Polling intervals (milliseconds)
        polling: {
            users: 5000,           // Refresh available users every 5 seconds
            sessionStatus: 10000,  // Check session status every 10 seconds
            pendingRequests: 3000, // Check pending requests every 3 seconds
            messages: 2000         // Poll for new messages every 2 seconds
        },

        // Features
        features: {
            offlineSupport: true,          // Enable offline message queuing
            desktopNotifications: true,    // Enable desktop notifications
            messageQueue: true,            // Enable message queueing
            messageDrafts: true            // Enable draft auto-save
        }
    },

    // Storage Configuration
    storage: {
        // Storage keys prefix (to avoid conflicts with other apps)
        prefix: 'pqcts_',

        // Enable IndexedDB for message caching
        // Falls back to localStorage if IndexedDB is unavailable
        useIndexedDB: true,

        // Message cache size limit (number of messages per session)
        messageCacheLimit: 1000
    },

    // Security Configuration
    security: {
        // Token storage location: 'localStorage' or 'sessionStorage'
        // localStorage: Token persists across browser sessions
        // sessionStorage: Token cleared when browser tab is closed
        tokenStorage: 'localStorage',

        // Auto-logout after inactivity (milliseconds, 0 to disable)
        // Example: 1800000 = 30 minutes
        inactivityTimeout: 0,

        // Quantum cryptography algorithms
        // These must match what the backend supports
        kem: 'ML-KEM-768',      // Key Encapsulation Mechanism
        signature: 'Falcon-512'  // Digital Signature Algorithm
    }
};

// Advanced: Dynamic configuration based on hostname
// Uncomment to enable automatic environment detection

/*
(function() {
    const hostname = window.location.hostname;
    const config = window.PQCTS_CONFIG;

    // Production environment
    if (hostname === 'app.yourdomain.com') {
        config.environment = 'production';
        config.api.baseUrl = 'https://api.yourdomain.com';
        config.api.wsUrl = 'wss://api.yourdomain.com';
        config.api.quantumUrl = 'https://quantum.yourdomain.com';
    }
    // Staging environment
    else if (hostname === 'staging.yourdomain.com') {
        config.environment = 'staging';
        config.api.baseUrl = 'https://api-staging.yourdomain.com';
        config.api.wsUrl = 'wss://api-staging.yourdomain.com';
        config.api.quantumUrl = 'https://quantum-staging.yourdomain.com';
    }
    // Development environment (localhost or other)
    else {
        config.environment = 'development';
        // Use existing localhost config
    }

    console.log(`PQCTS running in ${config.environment} mode`);
})();
*/
