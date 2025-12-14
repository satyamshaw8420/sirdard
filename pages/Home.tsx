import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Shield, Zap, Heart } from 'lucide-react';

const Home: React.FC = () => {
  // Taglines for the carousel
  const taglines = [
    "Discover wonders",
    "Makes Moments",
    "Find joy",
    "Grow Closer",
    "Explore Forever",
    "Share Adventures",
    "Build Connection"
  ];

  const [currentTaglineIndex, setCurrentTaglineIndex] = useState(0);
  const [backgroundImage, setBackgroundImage] = useState("");
  const [isAnimating, setIsAnimating] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Background images from Unsplash corresponding to taglines
  const backgroundImages = [
    "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2070&auto=format&fit=crop", // Discover wonders - Mountain landscape
    "https://images.unsplash.com/photo-1503220317375-aaad61436b1b?q=80&w=2070&auto=format&fit=crop", // Makes Moments - European cityscape at sunset
    "https://images.unsplash.com/photo-1488085061387-422e29b40080?q=80&w=1974&auto=format&fit=crop", // Find joy - Person on cliff
    "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?q=80&w=1974&auto=format&fit=crop", // Grow Closer - Couple hiking
    "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2070&auto=format&fit=crop", // Explore Forever - Mountain peak
    "https://images.unsplash.com/photo-1504870712357-65ea720d6078?q=80&w=2070&auto=format&fit=crop", // Share Adventures - Colorful birds in flight
    "https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?q=80&w=2070&auto=format&fit=crop"  // Build Connection - Friends around fire
  ];

  useEffect(() => {
    // Set initial background
    setBackgroundImage(backgroundImages[currentTaglineIndex]);

    // Change tagline and background every 4 seconds with perfect synchronization
    intervalRef.current = setInterval(() => {
      setIsAnimating(true);
      // Update both text and background image simultaneously for perfect sync
      setCurrentTaglineIndex(prevIndex => {
        const nextIndex = (prevIndex + 1) % taglines.length;
        setBackgroundImage(backgroundImages[nextIndex]);
        return nextIndex;
      });
      // Reset animation state after the transition duration (700ms)
      setTimeout(() => {
        setIsAnimating(false);
      }, 700);
    }, 4000);

    // Clean up interval on component unmount
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={backgroundImage}
            alt="Travel Background" 
            className={`w-full h-full object-cover transition-all duration-700 ${isAnimating ? 'scale-110 brightness-110' : 'scale-100 brightness-100'}`}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <div className="overflow-hidden h-24 flex flex-col items-center justify-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight drop-shadow-lg">
              Travel Together, 
              <span className={`text-emerald-400 ml-2 inline-block transition-all duration-700 ${isAnimating ? '-translate-y-full opacity-0' : 'translate-y-0 opacity-100'}`}>
                {taglines[currentTaglineIndex]}
              </span>
            </h1>
          </div>
          <p className="text-xl md:text-2xl text-gray-100 mb-8 font-light drop-shadow-md">
            AI-powered itineraries, expert guides, and unforgettable experiences planned in seconds.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/create-trip"
              className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all transform hover:scale-105 shadow-lg shadow-emerald-500/30 flex items-center justify-center gap-2"
            >
              Start Planning Free <ArrowRight className="w-5 h-5" />
            </Link>
            <Link 
              to="/destination"
              className="bg-white/10 backdrop-blur-md hover:bg-white/20 text-white border border-white/30 px-8 py-4 rounded-full text-lg font-semibold transition-all flex items-center justify-center gap-2"
            >
              Explore Destinations <MapPin className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Value Props */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose TravelEase?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">We combine cutting-edge AI with local human expertise to give you the perfect trip every time.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:shadow-xl transition-shadow duration-300">
              <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-6 text-blue-600">
                <Zap className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">AI-Powered Planning</h3>
              <p className="text-gray-600">Get a fully personalized day-by-day itinerary in seconds based on your budget, interests, and style.</p>
            </div>
            
            <div className="p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:shadow-xl transition-shadow duration-300">
              <div className="w-14 h-14 bg-emerald-100 rounded-xl flex items-center justify-center mb-6 text-emerald-600">
                <Shield className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Verified Guides</h3>
              <p className="text-gray-600">Connect with local experts for food walks, photography tours, and cultural immersions. Safe and vetted.</p>
            </div>
            
            <div className="p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:shadow-xl transition-shadow duration-300">
              <div className="w-14 h-14 bg-rose-100 rounded-xl flex items-center justify-center mb-6 text-rose-600">
                <Heart className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Community First</h3>
              <p className="text-gray-600">Join a global community of travelers. Share stories, compare trips, and find hidden gems.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;