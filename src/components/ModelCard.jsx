import React from 'react';
import { Play, Settings, BarChart3 } from 'lucide-react';

const ModelCard = ({ model, variant = 'compact' }) => {
  if (variant === 'compact') {
    return (
      <div className="card">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-text-primary">{model.name}</h3>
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
        
        <p className="text-sm text-text-secondary mb-3">{model.description}</p>
        
        <div className="flex items-center justify-between text-sm text-text-secondary">
          <span>{model.framework}</span>
          <span>{model.inferenceCount} runs</span>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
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

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-gray-50 rounded-lg p-3 text-center">
          <div className="text-lg font-bold text-primary">{model.inferenceCount.toLocaleString()}</div>
          <div className="text-xs text-text-secondary">Total Inferences</div>
        </div>
        <div className="bg-gray-50 rounded-lg p-3 text-center">
          <div className="text-lg font-bold text-accent">{model.avgLatency}</div>
          <div className="text-xs text-text-secondary">Avg Latency</div>
        </div>
      </div>

      <div className="flex gap-2">
        <button className="flex-1 btn-primary text-sm">
          <Play className="w-4 h-4 mr-1" />
          Run
        </button>
        <button className="btn-secondary text-sm">
          <Settings className="w-4 h-4" />
        </button>
        <button className="btn-secondary text-sm">
          <BarChart3 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default ModelCard;