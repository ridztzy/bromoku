import Link from 'next/link';
import {ArrowLeft, Search} from 'lucide-react';
import './globals.css';

export default function NotFound() {
  return (
    <html>
      <body>
        <div className="min-h-screen flex items-center justify-center bg-gray-900 relative overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-black/60 z-10" />
            <img
              src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=1080&fit=crop"
              alt="Mount Bromo Mist"
              className="w-full h-full object-cover blur-sm"
            />
          </div>

          <div className="relative z-20 text-center px-4">
            <h1 className="text-9xl font-bold text-orange-500 mb-4 animate-pulse">404</h1>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Lost within the Mist?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-lg mx-auto">
              The page you are looking for seems to have disappeared into the crater. But don&apos;t worry, the adventure continues!
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/"
                className="inline-flex items-center gap-2 px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white rounded-lg font-medium transition-all hover:scale-105"
              >
                <ArrowLeft className="w-5 h-5" />
                Back to Home
              </Link>
              <Link
                 href="/packages"
                 className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 text-white rounded-lg font-medium transition-all hover:scale-105"
              >
                <Search className="w-5 h-5" />
                Find Packages
              </Link>
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}
