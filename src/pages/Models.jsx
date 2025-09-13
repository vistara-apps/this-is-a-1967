import React, { useState } from 'react';
import { Upload, Download, Settings, Play, Trash2, Plus } from 'lucide-react';
import ModelCard from '../components/ModelCard';

const Models = () => {
  const [activeTab, setActiveTab] = useState('my-models');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [optimizeSettings, setOptimizeSettings] = useState({
    target: 'edge',
    quantization: '8bit',
    pruning: false
  });

  // Mock models data
  const myModels = [
    {
      id: 1,
      name: 'Custom GPT-4 Fine-tune',
      description: 'Fine-tuned for customer service conversations',
      framework: 'PyTorch',
      status: 'active',
      size: '7.2GB',
      inferenceCount: 1543,
      avgLatency: '2.1s',
      accuracy: '94.2%',
      createdAt: '2024-01-15'
    },
    {
      id: 2,
      name: 'Image Classifier v2',
      description: 'Product categorization model',
      framework: 'TensorFlow',
      status: 'optimizing',
      size: '450MB',
      inferenceCount: 892,
      avgLatency: '0.8s',
      accuracy: '87.5%',
      createdAt: '2024-01-10'
    }
  ];

  const publicModels = [
    {
      id: 3,
      name: 'Llama 2 7B',
      description: 'Open-source large language model',
      framework: 'PyTorch',
      status: 'available',
      size: '13.5GB',
      downloads: 15243,
      rating: 4.8,
      provider: 'Meta'
    },
    {
      id: 4,
      name: 'DALL-E Mini',
      description: 'Lightweight text-to-image model',
      framework: 'JAX',
      status: 'available',
      size: '2.3GB',
      downloads: 8934,
      rating: 4.5,
      provider: 'Hugging Face'
    }
  ];

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      // Simulate upload progress
      setUploadProgress(0);
      const interval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setShowUploadModal(false);
            return 100;
          }
          return prev + 10;
        });
      }, 200);
    }
  };

  const handleOptimizeModel = (modelId) => {
    console.log('Optimizing model:', modelId, 'with settings:', optimizeSettings);
    alert('Model optimization started! You will be notified when complete.');
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-2">AI Models</h1>
        <p className="text-text-secondary">
          Deploy, optimize, and manage your AI models for edge and cloud execution
        </p>
      </div>

      {/* Tabs */}
      <div className="mb-8">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('my-models')}
              className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                activeTab === 'my-models'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-text-secondary hover:text-text-primary hover:border-gray-300'
              }`}
            >
              My Models
            </button>
            <button
              onClick={() => setActiveTab('public-models')}
              className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                activeTab === 'public-models'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-text-secondary hover:text-text-primary hover:border-gray-300'
              }`}
            >
              Public Models
            </button>
            <button
              onClick={() => setActiveTab('optimization')}
              className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                activeTab === 'optimization'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-text-secondary hover:text-text-primary hover:border-gray-300'
              }`}
            >
              Edge Optimization
            </button>
          </nav>
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'my-models' && (
        <div className="space-y-6">
          {/* Action Bar */}
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
            <h2 className="text-xl font-semibold text-text-primary">Your Models ({myModels.length})</h2>
            <button
              onClick={() => setShowUploadModal(true)}
              className="btn-primary flex items-center"
            >
              <Upload className="w-4 h-4 mr-2" />
              Upload Model
            </button>
          </div>

          {/* Models Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {myModels.map(model => (
              <div key={model.id} className="card">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-semibold text-text-primary text-lg">{model.name}</h3>
                    <p className="text-text-secondary text-sm">{model.description}</p>
                  </div>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    model.status === 'active' 
                      ? 'bg-green-100 text-green-700'
                      : model.status === 'optimizing'
                      ? 'bg-yellow-100 text-yellow-700'
                      : 'bg-gray-100 text-gray-700'
                  }`}>
                    {model.status}
                  </span>
                </div>

                <div className="space-y-3 mb-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-text-secondary">Framework:</span>
                      <span className="ml-2 text-text-primary">{model.framework}</span>
                    </div>
                    <div>
                      <span className="text-text-secondary">Size:</span>
                      <span className="ml-2 text-text-primary">{model.size}</span>
                    </div>
                    <div>
                      <span className="text-text-secondary">Inferences:</span>
                      <span className="ml-2 text-text-primary">{model.inferenceCount.toLocaleString()}</span>
                    </div>
                    <div>
                      <span className="text-text-secondary">Avg Latency:</span>
                      <span className="ml-2 text-text-primary">{model.avgLatency}</span>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="text-sm font-medium text-text-primary mb-1">Performance</div>
                    <div className="text-2xl font-bold text-accent">{model.accuracy}</div>
                    <div className="text-xs text-text-secondary">Accuracy Score</div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button className="flex-1 btn-primary text-sm">
                    <Play className="w-4 h-4 mr-1" />
                    Deploy
                  </button>
                  <button 
                    onClick={() => handleOptimizeModel(model.id)}
                    className="btn-secondary text-sm"
                  >
                    <Settings className="w-4 h-4" />
                  </button>
                  <button className="btn-secondary text-sm text-red-600 hover:text-red-700">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'public-models' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
            <h2 className="text-xl font-semibold text-text-primary">Public Model Registry</h2>
            <input
              type="text"
              placeholder="Search models..."
              className="input-field w-full sm:w-80"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {publicModels.map(model => (
              <div key={model.id} className="card">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-semibold text-text-primary text-lg">{model.name}</h3>
                    <p className="text-text-secondary text-sm">{model.description}</p>
                    <p className="text-text-secondary text-xs mt-1">by {model.provider}</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center text-sm">
                      <span className="text-yellow-500">★</span>
                      <span className="ml-1 text-text-primary">{model.rating}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 mb-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-text-secondary">Framework:</span>
                      <span className="ml-2 text-text-primary">{model.framework}</span>
                    </div>
                    <div>
                      <span className="text-text-secondary">Size:</span>
                      <span className="ml-2 text-text-primary">{model.size}</span>
                    </div>
                    <div>
                      <span className="text-text-secondary">Downloads:</span>
                      <span className="ml-2 text-text-primary">{model.downloads.toLocaleString()}</span>
                    </div>
                    <div>
                      <span className="text-text-secondary">Status:</span>
                      <span className="ml-2 text-green-600">Available</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button className="flex-1 btn-primary text-sm">
                    <Download className="w-4 h-4 mr-1" />
                    Import
                  </button>
                  <button className="btn-secondary text-sm">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'optimization' && (
        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-text-primary">Edge AI Optimizer</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Optimization Settings */}
            <div className="card">
              <h3 className="font-semibold text-text-primary mb-4">Optimization Settings</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Target Platform
                  </label>
                  <select
                    value={optimizeSettings.target}
                    onChange={(e) => setOptimizeSettings({...optimizeSettings, target: e.target.value})}
                    className="input-field"
                  >
                    <option value="edge">Edge Devices</option>
                    <option value="mobile">Mobile Devices</option>
                    <option value="cloud">Cloud GPU</option>
                    <option value="cpu">CPU Only</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Quantization
                  </label>
                  <select
                    value={optimizeSettings.quantization}
                    onChange={(e) => setOptimizeSettings({...optimizeSettings, quantization: e.target.value})}
                    className="input-field"
                  >
                    <option value="none">None (FP32)</option>
                    <option value="16bit">16-bit (FP16)</option>
                    <option value="8bit">8-bit Integer</option>
                    <option value="4bit">4-bit Integer</option>
                  </select>
                </div>

                <div>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={optimizeSettings.pruning}
                      onChange={(e) => setOptimizeSettings({...optimizeSettings, pruning: e.target.checked})}
                      className="mr-2"
                    />
                    <span className="text-sm text-text-primary">Enable Model Pruning</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Optimization Results Preview */}
            <div className="card">
              <h3 className="font-semibold text-text-primary mb-4">Expected Results</h3>
              
              <div className="space-y-4">
                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-text-secondary">Model Size</span>
                    <span className="text-sm font-medium text-text-primary">7.2GB → 1.8GB</span>
                  </div>
                  <div className="bg-gray-200 rounded-full h-2">
                    <div className="bg-accent h-2 rounded-full w-1/4"></div>
                  </div>
                  <div className="text-xs text-accent mt-1">75% reduction</div>
                </div>

                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-text-secondary">Inference Speed</span>
                    <span className="text-sm font-medium text-text-primary">2.1s → 0.8s</span>
                  </div>
                  <div className="bg-gray-200 rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full w-3/5"></div>
                  </div>
                  <div className="text-xs text-primary mt-1">62% faster</div>
                </div>

                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-text-secondary">Memory Usage</span>
                    <span className="text-sm font-medium text-text-primary">8GB → 2GB</span>
                  </div>
                  <div className="bg-gray-200 rounded-full h-2">
                    <div className="bg-purple-500 h-2 rounded-full w-1/4"></div>
                  </div>
                  <div className="text-xs text-purple-500 mt-1">75% reduction</div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-gray-200">
                <div className="text-sm text-text-secondary mb-2">Estimated optimization time: 15-30 minutes</div>
                <button className="btn-primary w-full">
                  Start Optimization
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-surface rounded-xl shadow-modal max-w-md w-full">
            <div className="p-6">
              <h2 className="text-xl font-bold text-text-primary mb-4">Upload AI Model</h2>
              
              {uploadProgress === 0 ? (
                <div>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                    <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-text-secondary mb-4">
                      Upload your model file (.pt, .onnx, .h5, .pb)
                    </p>
                    <input
                      type="file"
                      accept=".pt,.onnx,.h5,.pb,.pkl"
                      onChange={handleFileUpload}
                      className="hidden"
                      id="model-upload"
                    />
                    <label htmlFor="model-upload" className="btn-primary cursor-pointer">
                      Choose File
                    </label>
                  </div>
                  
                  <div className="mt-4">
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      Model Name
                    </label>
                    <input type="text" className="input-field" placeholder="Enter model name" />
                  </div>
                  
                  <div className="mt-4">
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      Description
                    </label>
                    <textarea 
                      className="input-field resize-none" 
                      rows="3"
                      placeholder="Describe your model..."
                    ></textarea>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="text-center mb-4">
                    <div className="text-lg font-semibold text-text-primary">Uploading...</div>
                    <div className="text-text-secondary">Processing your model file</div>
                  </div>
                  
                  <div className="bg-gray-200 rounded-full h-3 mb-4">
                    <div 
                      className="bg-primary h-3 rounded-full transition-all duration-300"
                      style={{ width: `${uploadProgress}%` }}
                    ></div>
                  </div>
                  
                  <div className="text-center text-sm text-text-secondary">
                    {uploadProgress}% complete
                  </div>
                </div>
              )}
              
              <div className="flex gap-3 mt-6">
                {uploadProgress === 0 && (
                  <>
                    <button
                      onClick={() => setShowUploadModal(false)}
                      className="btn-secondary flex-1"
                    >
                      Cancel
                    </button>
                    <button className="btn-primary flex-1">
                      Upload
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Models;