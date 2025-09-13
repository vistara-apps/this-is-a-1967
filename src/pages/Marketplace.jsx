import React, { useState } from 'react';
import { Search, Filter, MapPin, Cpu, DollarSign, Star } from 'lucide-react';
import NodeStatusIndicator from '../components/NodeStatusIndicator';
import PricingCalculator from '../components/PricingCalculator';
import { usePaymentContext } from '../hooks/usePaymentContext';

const Marketplace = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('reputation');
  const [filterRegion, setFilterRegion] = useState('all');
  const [showPricingCalculator, setShowPricingCalculator] = useState(false);
  const [selectedNode, setSelectedNode] = useState(null);
  const { createSession } = usePaymentContext();

  // Mock compute nodes data
  const mockNodes = [
    {
      id: 1,
      name: 'PowerGPU Cluster',
      provider: 'TechCorp',
      location: 'US West',
      hardware: {
        gpu: 'NVIDIA A100 x8',
        cpu: 'Intel Xeon Gold',
        ram: '512GB',
        storage: '10TB NVMe'
      },
      pricing: {
        perHour: 4.50,
        perInference: 0.02,
        bulkDiscount: 15
      },
      reputation: 4.9,
      uptime: 99.8,
      status: 'online',
      load: 65,
      availability: 'high',
      specialties: ['LLM', 'Image Generation', 'Training'],
      stakingAmount: 10000
    },
    {
      id: 2,
      name: 'Edge Computing Hub',
      provider: 'EdgeNet',
      location: 'EU Central',
      hardware: {
        gpu: 'NVIDIA RTX 4090 x4',
        cpu: 'AMD Ryzen 9',
        ram: '128GB',
        storage: '2TB SSD'
      },
      pricing: {
        perHour: 2.80,
        perInference: 0.015,
        bulkDiscount: 10
      },
      reputation: 4.7,
      uptime: 99.5,
      status: 'online',
      load: 45,
      availability: 'medium',
      specialties: ['Edge AI', 'Real-time Inference', 'IoT'],
      stakingAmount: 7500
    },
    {
      id: 3,
      name: 'Mobile Edge Fleet',
      provider: 'MobileAI',
      location: 'Asia Pacific',
      hardware: {
        gpu: 'ARM Mali-G78',
        cpu: 'ARM Cortex-A78',
        ram: '16GB',
        storage: '256GB'
      },
      pricing: {
        perHour: 0.85,
        perInference: 0.005,
        bulkDiscount: 20
      },
      reputation: 4.4,
      uptime: 98.9,
      status: 'busy',
      load: 90,
      availability: 'low',
      specialties: ['Mobile AI', 'Low Latency', 'Lightweight Models'],
      stakingAmount: 3000
    },
    {
      id: 4,
      name: 'Quantum Ready Cluster',
      provider: 'QuantumCorp',
      location: 'US East',
      hardware: {
        gpu: 'NVIDIA H100 x16',
        cpu: 'Intel Xeon Platinum',
        ram: '1TB',
        storage: '50TB NVMe'
      },
      pricing: {
        perHour: 12.00,
        perInference: 0.08,
        bulkDiscount: 25
      },
      reputation: 5.0,
      uptime: 99.9,
      status: 'online',
      load: 30,
      availability: 'high',
      specialties: ['Large Models', 'Research', 'High Performance'],
      stakingAmount: 25000
    }
  ];

  const filteredNodes = mockNodes
    .filter(node => 
      node.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      node.provider.toLowerCase().includes(searchTerm.toLowerCase()) ||
      node.specialties.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()))
    )
    .filter(node => filterRegion === 'all' || node.location.includes(filterRegion))
    .sort((a, b) => {
      switch (sortBy) {
        case 'price': return a.pricing.perHour - b.pricing.perHour;
        case 'reputation': return b.reputation - a.reputation;
        case 'availability': return a.load - b.load;
        default: return 0;
      }
    });

  const handleBookNode = async (node) => {
    try {
      await createSession();
      alert(`Successfully booked ${node.name}! Your inference will begin shortly.`);
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please check your wallet connection.');
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-2">Compute Marketplace</h1>
        <p className="text-text-secondary">
          Discover and connect to decentralized compute resources worldwide
        </p>
      </div>

      {/* Search and Filters */}
      <div className="mb-8 space-y-4">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary w-5 h-5" />
            <input
              type="text"
              placeholder="Search nodes, providers, or specialties..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field pl-10"
            />
          </div>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="input-field lg:w-48"
          >
            <option value="reputation">Sort by Reputation</option>
            <option value="price">Sort by Price</option>
            <option value="availability">Sort by Availability</option>
          </select>

          {/* Region Filter */}
          <select
            value={filterRegion}
            onChange={(e) => setFilterRegion(e.target.value)}
            className="input-field lg:w-48"
          >
            <option value="all">All Regions</option>
            <option value="US">United States</option>
            <option value="EU">Europe</option>
            <option value="Asia">Asia Pacific</option>
          </select>
        </div>

        {/* Quick Actions */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setShowPricingCalculator(true)}
            className="btn-secondary text-sm"
          >
            <DollarSign className="w-4 h-4 mr-1" />
            Cost Calculator
          </button>
          <span className="text-text-secondary text-sm flex items-center">
            <Filter className="w-4 h-4 mr-1" />
            {filteredNodes.length} nodes available
          </span>
        </div>
      </div>

      {/* Nodes Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredNodes.map(node => (
          <div key={node.id} className="card hover:shadow-xl transition-all duration-300">
            {/* Node Header */}
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-semibold text-text-primary text-lg">{node.name}</h3>
                <p className="text-text-secondary text-sm">by {node.provider}</p>
              </div>
              <NodeStatusIndicator status={node.status} />
            </div>

            {/* Location and Hardware */}
            <div className="space-y-3 mb-4">
              <div className="flex items-center text-sm">
                <MapPin className="w-4 h-4 text-text-secondary mr-2" />
                <span className="text-text-secondary">{node.location}</span>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-3">
                <div className="flex items-center mb-2">
                  <Cpu className="w-4 h-4 text-primary mr-2" />
                  <span className="text-sm font-medium text-text-primary">Hardware Specs</span>
                </div>
                <div className="space-y-1 text-xs text-text-secondary">
                  <div>GPU: {node.hardware.gpu}</div>
                  <div>CPU: {node.hardware.cpu}</div>
                  <div>RAM: {node.hardware.ram}</div>
                </div>
              </div>
            </div>

            {/* Specialties */}
            <div className="mb-4">
              <div className="flex flex-wrap gap-1">
                {node.specialties.map(specialty => (
                  <span
                    key={specialty}
                    className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full"
                  >
                    {specialty}
                  </span>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
              <div className="flex items-center">
                <Star className="w-4 h-4 text-yellow-500 mr-1" />
                <span className="text-text-primary font-medium">{node.reputation}</span>
              </div>
              <div className="text-text-secondary">
                Load: {node.load}%
              </div>
              <div className="text-text-secondary">
                Uptime: {node.uptime}%
              </div>
              <div className="text-text-secondary">
                Staked: ${node.stakingAmount.toLocaleString()}
              </div>
            </div>

            {/* Pricing */}
            <div className="bg-accent/5 rounded-lg p-3 mb-4">
              <div className="text-lg font-bold text-accent">
                ${node.pricing.perHour}/hour
              </div>
              <div className="text-sm text-text-secondary">
                ${node.pricing.perInference} per inference
              </div>
              {node.pricing.bulkDiscount > 0 && (
                <div className="text-xs text-accent font-medium">
                  {node.pricing.bulkDiscount}% bulk discount available
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              <button
                onClick={() => handleBookNode(node)}
                disabled={node.status === 'offline'}
                className={`flex-1 px-4 py-2 rounded-lg font-medium text-sm transition-colors duration-200 ${
                  node.status === 'offline'
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : 'bg-primary text-white hover:bg-blue-600'
                }`}
              >
                {node.status === 'offline' ? 'Offline' : 'Book Now'}
              </button>
              <button
                onClick={() => setSelectedNode(node)}
                className="px-4 py-2 border border-gray-200 text-text-secondary hover:text-text-primary rounded-lg font-medium text-sm transition-colors duration-200"
              >
                Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Pricing Calculator Modal */}
      {showPricingCalculator && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-surface rounded-xl shadow-modal max-w-lg w-full">
            <PricingCalculator onClose={() => setShowPricingCalculator(false)} />
          </div>
        </div>
      )}

      {/* Node Details Modal */}
      {selectedNode && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-surface rounded-xl shadow-modal max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-text-primary">{selectedNode.name}</h2>
                  <p className="text-text-secondary">by {selectedNode.provider}</p>
                </div>
                <button
                  onClick={() => setSelectedNode(null)}
                  className="text-text-secondary hover:text-text-primary"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-6">
                {/* Detailed Hardware */}
                <div>
                  <h3 className="font-semibold text-text-primary mb-3">Hardware Specifications</h3>
                  <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                    <div className="flex justify-between">
                      <span className="text-text-secondary">GPU:</span>
                      <span className="text-text-primary font-medium">{selectedNode.hardware.gpu}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-secondary">CPU:</span>
                      <span className="text-text-primary font-medium">{selectedNode.hardware.cpu}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-secondary">RAM:</span>
                      <span className="text-text-primary font-medium">{selectedNode.hardware.ram}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-secondary">Storage:</span>
                      <span className="text-text-primary font-medium">{selectedNode.hardware.storage}</span>
                    </div>
                  </div>
                </div>

                {/* Performance Metrics */}
                <div>
                  <h3 className="font-semibold text-text-primary mb-3">Performance & Reliability</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-50 rounded-lg p-3 text-center">
                      <div className="text-2xl font-bold text-accent">{selectedNode.reputation}</div>
                      <div className="text-sm text-text-secondary">Reputation Score</div>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3 text-center">
                      <div className="text-2xl font-bold text-primary">{selectedNode.uptime}%</div>
                      <div className="text-sm text-text-secondary">Uptime</div>
                    </div>
                  </div>
                </div>

                {/* Pricing Details */}
                <div>
                  <h3 className="font-semibold text-text-primary mb-3">Pricing</h3>
                  <div className="bg-accent/5 rounded-lg p-4">
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-text-secondary">Per Hour:</span>
                        <span className="text-accent font-bold">${selectedNode.pricing.perHour}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-text-secondary">Per Inference:</span>
                        <span className="text-accent font-bold">${selectedNode.pricing.perInference}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-text-secondary">Bulk Discount:</span>
                        <span className="text-accent font-bold">{selectedNode.pricing.bulkDiscount}%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => {
                    handleBookNode(selectedNode);
                    setSelectedNode(null);
                  }}
                  className="btn-primary flex-1"
                >
                  Book This Node
                </button>
                <button
                  onClick={() => setSelectedNode(null)}
                  className="btn-secondary"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Marketplace;