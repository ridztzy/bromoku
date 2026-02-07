import { createServer } from 'http';
import { parse } from 'url';
import next from 'next';

// FORCE PRODUCTION MODE - CRITICAL for cPanel deployment
const dev = false;
const hostname = 'localhost';
const port = process.env.PORT || 3000;

console.log('[Server] Initializing Next.js app...');
console.log('[Server] Environment:', { 
  NODE_ENV: process.env.NODE_ENV, 
  PORT: port,
  dev 
});

// Initialize Next.js app
const app = next({ 
  dev, 
  hostname, 
  port,
  dir: process.cwd()
});

const handle = app.getRequestHandler();

console.log('[Server] Preparing Next.js app...');

app.prepare()
  .then(() => {
    console.log('[Server] Next.js app prepared successfully');
    
    const server = createServer(async (req, res) => {
      try {
        // Parse URL
        const parsedUrl = parse(req.url, true);
        
        // Handle request
        await handle(req, res, parsedUrl);
      } catch (err) {
        console.error('[Server] Error handling request:', req.url, err);
        res.statusCode = 500;
        res.end('Internal server error');
      }
    });

    server.once('error', (err) => {
      console.error('[Server] Server error:', err);
      process.exit(1);
    });

    // For Phusion Passenger: DO NOT specify port
    // Passenger will provide socket via file descriptor
    if (process.env.PASSENGER_APP_ENV) {
      console.log('[Server] Running in Passenger mode');
      server.listen();
    } else {
      console.log('[Server] Running in standalone mode on port', port);
      server.listen(port, hostname);
    }

    console.log('[Server] Server is ready and listening');
  })
  .catch((err) => {
    console.error('[Server] Error preparing Next.js app:', err);
    console.error('[Server] Stack:', err.stack);
    process.exit(1);
  });

// Handle process termination
process.on('SIGTERM', () => {
  console.log('[Server] SIGTERM received, shutting down gracefully');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('[Server] SIGINT received, shutting down gracefully');
  process.exit(0);
});
