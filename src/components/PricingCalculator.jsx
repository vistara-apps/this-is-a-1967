import React, { useState } from 'react';
import { X, Calculator } from 'lucide-react';

const PricingCalculator = ({ onClose }) => {
  const [inputs, setInputs] = useState({
    inferenceCount: 1000,
    modelSize: 'medium',
    duration: 1, // hours
    region: 'us',
    priority: 'standard'
  });

  const pricingRates = {
    small: { base: 0.01, perInference: 0.001 },
    medium: { base: 0.025, perInference: 0.005 },
    large: { base: 0.05, perInference: 0.015 },
    xlarge: { base: 0.12, perInference: 0.04 }
  };

  const regionMultipliers = {
    us: 1.0,
    eu: 1.1,
    asia: 0.9
  };

  const priorityMultipliers = {
    standard: 1.0,
    high: 1.5,
    realtime: 2.0
  };

  const calculateCost = () => {
    const modelRates = pricingRates[inputs.modelSize];
    const baseHourlyCost = modelRates.base * inputs.duration;
    const inferenceCost = modelRates.perInference * inputs.inferenceCount;
    const subtotal = baseHourlyCost + inferenceCost;
    
    const regionAdjusted = subtotal * regionMultipliers[inputs.region];
    const finalCost = regionAdjusted * priorityMultipliers[inputs.priority];
    
    return {
      baseHourlyCost,
      inferenceCost,
      subtotal,
      finalCost,
      savings: subtotal * 0.3 // Mock bulk discount
    };
  };

  const costs = calculateCost();

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <Calculator className="w-6 h-6 text-primary mr-2" />
          <h2 className="text-xl font-bold text-text-primary">Cost Calculator</h2>
        </div>
        <button
          onClick={onClose}
          className="text-text-secondary hover:text-text-primary"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      <div className="space-y-6">
        {/* Input Controls */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Number of Inferences
            </label>
            <input
              type="number"
              value={inputs.inferenceCount}
              onChange={(e) => setInputs({...inputs, inferenceCount: parseInt(e.target.value) || 0})}
              className="input-field"
              min="1"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Model Size
            </label>
            <select
              value={inputs.modelSize}
              onChange={(e) => setInputs({...inputs, modelSize: e.target.value})}
              className="input-field"
            >
              <option value="small">Small (&lt;1B params)</option>
              <option value="medium">Medium (1-10B params)</option>
              <option value="large">Large (10-100B params)</option>
              <option value="xlarge">X-Large (&gt;100B params)</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Duration (hours)
            </label>
            <input
              type="number"
              value={inputs.duration}
              onChange={(e) => setInputs({...inputs, duration: parseFloat(e.target.value) || 0})}
              className="input-field"
              min="0.1"
              step="0.1"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Region
              </label>
              <select
                value={inputs.region}
                onChange={(e) => setInputs({...inputs, region: e.target.value})}
                className="input-field"
              >
                <option value="us">US (Standard)</option>
                <option value="eu">EU (+10%)</option>
                <option value="asia">Asia (-10%)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Priority
              </label>
              <select
                value={inputs.priority}
                onChange={(e) => setInputs({...inputs, priority: e.target.value})}
                className="input-field"
              >
                <option value="standard">Standard</option>
                <option value="high">High (+50%)</option>
                <option value="realtime">Real-time (+100%)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Cost Breakdown */}
        <div className="bg-gray-50 rounded-lg p-4">
          <h3 className="font-semibold text-text-primary mb-3">Cost Breakdown</h3>
          
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-text-secondary">Base compute time:</span>
              <span className="text-text-primary">${costs.baseHourlyCost.toFixed(3)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-secondary">Inference costs:</span>
              <span className="text-text-primary">${costs.inferenceCost.toFixed(3)}</span>
            </div>
            <div className="flex justify-between border-t border-gray-200 pt-2">
              <span className="text-text-secondary">Subtotal:</span>
              <span className="text-text-primary">${costs.subtotal.toFixed(3)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-secondary">Regional adjustment:</span>
              <span className="text-text-primary">
                {regionMultipliers[inputs.region] !== 1.0 && 
                  `${regionMultipliers[inputs.region] > 1 ? '+' : ''}${((regionMultipliers[inputs.region] - 1) * 100).toFixed(0)}%`
                }
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-secondary">Priority adjustment:</span>
              <span className="text-text-primary">
                {priorityMultipliers[inputs.priority] !== 1.0 && 
                  `+${((priorityMultipliers[inputs.priority] - 1) * 100).toFixed(0)}%`
                }
              </span>
            </div>
          </div>
        </div>

        {/* Final Cost */}
        <div className="bg-primary/5 rounded-lg p-4 border border-primary/20">
          <div className="flex justify-between items-center">
            <div>
              <div className="text-2xl font-bold text-primary">${costs.finalCost.toFixed(2)}</div>
              <div className="text-sm text-text-secondary">Total estimated cost</div>
            </div>
            <div className="text-right">
              <div className="text-sm text-accent font-medium">Save ${costs.savings.toFixed(2)}</div>
              <div className="text-xs text-text-secondary">with bulk pricing</div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="btn-secondary flex-1"
          >
            Close
          </button>
          <button className="btn-primary flex-1">
            Proceed to Payment
          </button>
        </div>
      </div>
    </div>
  );
};

export default PricingCalculator;