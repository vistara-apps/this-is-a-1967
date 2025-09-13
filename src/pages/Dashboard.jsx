import React, { useState } from 'react';
import { Plus, Play, Pause, BarChart3, DollarSign, Cpu, Zap } from 'lucide-react';
import ModelCard from '../components/ModelCard';
import NodeStatusIndicator from '../components/NodeStatusIndicator';
import InferenceForm from '../components/InferenceForm';
import PricingCalculator from '../components/PricingCalculator';

const Dashboard = ({ userRole }) => {
  const [activeTab, setActiveTab] = useState(userRole === 'provider' ? 'nodes' : 'models');
  const [showInferenceForm, setShowInferenceForm] = useState(false);

  // Mock data
  const mockModels = [
    {
      id: 1,
      name: 'GPT-4 Vision',
      description: 'Advanced multimodal language model',
      framework: 'PyTorch',
      status: 'active',
      inferenceCount: 1243,
      avgLatency: '2.3s'
    },
    {
      id: 2,
      name: 'DALL-E 3',
      description: 'Text-to-image generation model',
      framework: 'TensorFlow',
      status: 'optimizing',
      inferenceCount: 856,
      avgLatency: '5.1s'
    }
  ];

  const mockNodes = [
    {
      id: 1,
      name: 'GPU Node Alpha',
      hardware: 'NVIDIA RTX 4090',
      status: 'online',
      load: 75,
      earnings: 24.5,
      reputation: 4.8
    },
    {
      id: 2,
      name: 'Edge Cluster Beta',
      hardware: 'ARM Cortex-A78',
      status: 'busy',
      load: 95,
      earnings: 12.3,
      reputation: 4.6
    }
  ];

  const mockInferences = [
    {
      id: 1,
      model: 'GPT-4 Vision',
      status: 'completed',
      timestamp: '2 minutes ago',
      cost: 0.023,
      node: 'GPU Node Alpha'
    },
    {
      id: 2,
      model: 'DALL-E 3',
      status: 'processing',
      timestamp: '5 minutes ago',
      cost: 0.045,
      node: 'GPU Node Beta'
    }
  ];

  const ConsumerDashboard = () => (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-secondary">Total Inferences</p>
              <p className="text-2xl font-bold text-text-primary">2,847</p>
            </div>
            <BarChart3 className="w-8 h-8 text-primary" />
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-secondary">Credits Remaining</p>
              <p className="text-2xl font-bold text-text-primary">$156.20</p>
            </div>
            <DollarSign className="w-8 h-8 text-accent" />
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-secondary">Active Models</p>
              <p className="text-2xl font-bold text-text-primary">5</p>
            </div>
            <Cpu className="w-8 h-8 text-purple-500" />
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-secondary">Avg Response Time</p>
              <p className="text-2xl font-bold text-text-primary">1.8s</p>
            </div>
            <Zap className="w-8 h-8 text-orange-500" />
          </div>
        </div>
      </div>

      {/* Action Bar */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        <h2 className="text-2xl font-bold text-text-primary">Your AI Models</h2>
        <div className="flex gap-3">
          <button
            onClick={() => setShowInferenceForm(true)}
            className="btn-primary flex items-center"
          >
            <Play className="w-4 h-4 mr-2" />
            Run Inference
          </button>
          <button className="btn-secondary flex items-center">
            <Plus className="w-4 h-4 mr-2" />
            Add Model
          </button>
        </div>
      </div>

      {/* Models Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {mockModels.map(model => (
          <ModelCard key={model.id} model={model} variant="detailed" />
        ))}
      </div>

      {/* Recent Inferences */}
      <div className="card">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Recent Inferences</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-2 text-sm font-medium text-text-secondary">Model</th>
                <th className="text-left py-2 text-sm font-medium text-text-secondary">Status</th>
                <th className="text-left py-2 text-sm font-medium text-text-secondary">Time</th>
                <th className="text-left py-2 text-sm font-medium text-text-secondary">Cost</th>
                <th className="text-left py-2 text-sm font-medium text-text-secondary">Node</th>
              </tr>
            </thead>
            <tbody>
              {mockInferences.map(inference => (
                <tr key={inference.id} className="border-b border-gray-100">
                  <td className="py-3 text-sm text-text-primary">{inference.model}</td>
                  <td className="py-3">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      inference.status === 'completed' 
                        ? 'bg-green-100 text-green-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {inference.status}
                    </span>
                  </td>
                  <td className="py-3 text-sm text-text-secondary">{inference.timestamp}</td>
                  <td className="py-3 text-sm text-text-primary">${inference.cost}</td>
                  <td className="py-3 text-sm text-text-secondary">{inference.node}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const ProviderDashboard = () => (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-secondary">Total Earnings</p>
              <p className="text-2xl font-bold text-text-primary">$1,234.56</p>
            </div>
            <DollarSign className="w-8 h-8 text-accent" />
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-secondary">Active Nodes</p>
              <p className="text-2xl font-bold text-text-primary">3</p>
            </div>
            <Cpu className="w-8 h-8 text-primary" />
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-secondary">Jobs Completed</p>
              <p className="text-2xl font-bold text-text-primary">847</p>
            </div>
            <BarChart3 className="w-8 h-8 text-purple-500" />
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-secondary">Reputation Score</p>
              <p className="text-2xl font-bold text-text-primary">4.8</p>
            </div>
            <Zap className="w-8 h-8 text-orange-500" />
          </div>
        </div>
      </div>

      {/* Action Bar */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        <h2 className="text-2xl font-bold text-text-primary">Your Compute Nodes</h2>
        <button className="btn-primary flex items-center">
          <Plus className="w-4 h-4 mr-2" />
          Register Node
        </button>
      </div>

      {/* Nodes Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {mockNodes.map(node => (
          <div key={node.id} className="card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-text-primary">{node.name}</h3>
              <NodeStatusIndicator status={node.status} />
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Hardware:</span>
                <span className="text-text-primary">{node.hardware}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Current Load:</span>
                <span className="text-text-primary">{node.load}%</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">24h Earnings:</span>
                <span className="text-accent font-medium">${node.earnings}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Reputation:</span>
                <span className="text-text-primary">⭐ {node.reputation}</span>
              </div>
            </div>
            
            <div className="mt-4 pt-4 border-t border-gray-100">
              <div className="bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-primary h-2 rounded-full transition-all duration-300"
                  style={{ width: `${node.load}%` }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-2">
          {userRole === 'provider' ? 'Provider Dashboard' : 'AI Dashboard'}
        </h1>
        <p className="text-text-secondary">
          {userRole === 'provider' 
            ? 'Manage your compute nodes and track earnings'
            : 'Deploy and manage your AI models across our decentralized network'
          }
        </p>
      </div>

      {/* Dashboard Content */}
      {userRole === 'provider' ? <ProviderDashboard /> : <ConsumerDashboard />}

      {/* Inference Form Modal */}
      {showInferenceForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-surface rounded-xl shadow-modal max-w-md w-full">
            <InferenceForm onClose={() => setShowInferenceForm(false)} />
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;