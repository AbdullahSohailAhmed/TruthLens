import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Zap, Shield } from 'lucide-react';
import Header from '../components/Header';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main className="relative px-8 py-16">
        {/* Hero Section */}
        <div className="max-w-6xl mx-auto text-center mb-20">
          <div className="floating-animation mb-8">
            <h1 className="text-6xl md:text-7xl font-bold text-black mb-6 leading-tight">
              Truth in Every
              <span className="block text-gradient">
                Video
              </span>
            </h1>
          </div>
          
          <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed">
            TruthLens uses advanced AI to automatically fact-check YouTube videos in real-time, 
            helping you distinguish truth from misinformation with confidence.
          </p>
          
          <Link 
            to="/register"
            className="inline-flex items-center space-x-3 px-8 py-4 btn-primary rounded-xl text-white font-semibold text-lg group"
          >
            <span>Start Fact-Checking</span>
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </div>

        {/* Features Section */}
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 mb-20">
          <div className="glass-card rounded-2xl p-8 text-center slide-up scale-hover">
            <div className="w-16 h-16 bg-black rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Zap className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-black mb-4">Real-Time Analysis</h3>
            <p className="text-gray-600 leading-relaxed">
              Get instant fact-checking results as you watch. Our AI processes claims in seconds.
            </p>
          </div>

          <div className="glass-card rounded-2xl p-8 text-center slide-up scale-hover" style={{animationDelay: '0.2s'}}>
            <div className="w-16 h-16 bg-black rounded-2xl flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-black mb-4">Verified Sources</h3>
            <p className="text-gray-600 leading-relaxed">
              Every fact-check is backed by credible sources and academic references.
            </p>
          </div>

          <div className="glass-card rounded-2xl p-8 text-center slide-up scale-hover" style={{animationDelay: '0.4s'}}>
            <div className="w-16 h-16 bg-black rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-black mb-4">Privacy First</h3>
            <p className="text-gray-600 leading-relaxed">
              Your viewing habits stay private. We only analyze the content, not your data.
            </p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="max-w-4xl mx-auto text-center glass-card rounded-3xl p-12 shadow-elegant">
          <h2 className="text-4xl font-bold text-black mb-6">
            Ready to Fight Misinformation?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Join thousands of users who trust TruthLens to keep them informed with accurate information.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/register"
              className="px-8 py-4 btn-primary rounded-xl text-white font-semibold"
            >
              Get Started Free
            </Link>
            <Link 
              to="/login"
              className="px-8 py-4 btn-secondary rounded-xl text-black font-semibold"
            >
              Sign In
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Home;