import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Cpu, Zap, Shield, Globe, Code, TrendingUp } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%239C92AC" fill-opacity="0.1"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-20"></div>
        
        <div className="relative max-w-6xl mx-auto px-6 py-20 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Hero Content */}
            <div className="text-center lg:text-left">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                Your Universal
                <span className="block bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
                  AI Execution Layer
                </span>
              </h1>
              <p className="mt-6 text-lg md:text-xl text-gray-300 leading-relaxed">
                Run any AI model on any hardware through a single API. Connect to a decentralized 
                marketplace of compute resources optimized for the edge.
              </p>
              
              <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link
                  to="/dashboard"
                  className="inline-flex items-center justify-center px-8 py-4 bg-primary text-white font-semibold rounded-xl hover:bg-blue-600 transition-all duration-200 transform hover:scale-105"
                >
                  Start Building <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
                <Link
                  to="/marketplace"
                  className="inline-flex items-center justify-center px-8 py-4 bg-white/10 text-white font-semibold rounded-xl backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-200"
                >
                  Explore Marketplace
                </Link>
              </div>

              <div className="mt-12 grid grid-cols-3 gap-8 text-center lg:text-left">
                <div>
                  <div className="text-2xl font-bold text-white">10K+</div>
                  <div className="text-sm text-gray-400">Models Deployed</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">50+</div>
                  <div className="text-sm text-gray-400">Compute Nodes</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">99.9%</div>
                  <div className="text-sm text-gray-400">Uptime</div>
                </div>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="relative">
              <div className="relative z-10 bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
                <div className="space-y-4">
                  {/* Mock Dashboard */}
                  <div className="flex items-center justify-between">
                    <h3 className="text-white font-semibold">AI Inference Dashboard</h3>
                    <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse-glow"></div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="bg-white/5 rounded-lg p-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-300">GPT-4 Vision</span>
                        <span className="text-emerald-400">Running</span>
                      </div>
                      <div className="mt-2 bg-white/10 rounded-full h-2">
                        <div className="bg-emerald-400 h-2 rounded-full w-3/4"></div>
                      </div>
                    </div>
                    
                    <div className="bg-white/5 rounded-lg p-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-300">DALL-E 3</span>
                        <span className="text-blue-400">Queued</span>
                      </div>
                      <div className="mt-2 bg-white/10 rounded-full h-2">
                        <div className="bg-blue-400 h-2 rounded-full w-1/4"></div>
                      </div>
                    </div>
                    
                    <div className="bg-white/5 rounded-lg p-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-300">Llama 2</span>
                        <span className="text-emerald-400">Completed</span>
                      </div>
                      <div className="mt-2 bg-white/10 rounded-full h-2">
                        <div className="bg-emerald-400 h-2 rounded-full w-full"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -left-4 w-20 h-20 bg-blue-500/20 rounded-full animate-float"></div>
              <div className="absolute -bottom-6 -right-6 w-16 h-16 bg-emerald-500/20 rounded-full animate-float" style={{animationDelay: '2s'}}></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-surface">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
              Powerful Features for Modern AI
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Everything you need to deploy, scale, and optimize AI models across any infrastructure
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="card hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Code className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-3">Universal API</h3>
              <p className="text-text-secondary">
                Single API endpoint for any AI model. Automatically handles format translation and hardware optimization.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="card hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-3">Smart Orchestration</h3>
              <p className="text-text-secondary">
                Intelligent workload distribution across decentralized nodes for optimal cost and performance.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="card hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center mb-4">
                <Cpu className="w-6 h-6 text-purple-500" />
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-3">Edge Optimization</h3>
              <p className="text-text-secondary">
                Automated model quantization and pruning for efficient deployment on edge devices.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="card hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-12 h-12 bg-orange-500/10 rounded-lg flex items-center justify-center mb-4">
                <Globe className="w-6 h-6 text-orange-500" />
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-3">Global Marketplace</h3>
              <p className="text-text-secondary">
                Access worldwide compute resources or monetize your own hardware through our decentralized network.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="card hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-green-500" />
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-3">Secure & Reliable</h3>
              <p className="text-text-secondary">
                Enterprise-grade security with reputation-based provider scoring and automatic failover.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="card hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-blue-500" />
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-3">Cost Efficient</h3>
              <p className="text-text-secondary">
                Pay-as-you-go pricing with competitive rates through our decentralized compute marketplace.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-accent">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Scale Your AI Infrastructure?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of developers already using DecentraCompute to deploy AI at scale
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/dashboard"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary font-semibold rounded-xl hover:bg-gray-100 transition-all duration-200 transform hover:scale-105"
            >
              Get Started Free <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link
              to="/marketplace"
              className="inline-flex items-center justify-center px-8 py-4 bg-white/10 text-white font-semibold rounded-xl backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-200"
            >
              Browse Compute Nodes
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;