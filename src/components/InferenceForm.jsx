import React, { useState } from 'react';
import { X, Upload, Play } from 'lucide-react';

const InferenceForm = ({ onClose }) => {
  const [formData, setFormData] = useState({
    model: '',
    inputType: 'text',
    inputData: '',
    batchSize: 1,
    maxTokens: 100,
    temperature: 0.7
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    alert('Inference request submitted successfully!');
    setIsSubmitting(false);
    onClose();
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-text-primary">Run Inference</h2>
        <button
          onClick={onClose}
          className="text-text-secondary hover:text-text-primary"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Model Selection */}
        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">
            Select Model
          </label>
          <select
            value={formData.model}
            onChange={(e) => handleInputChange('model', e.target.value)}
            className="input-field"
            required
          >
            <option value="">Choose a model...</option>
            <option value="gpt-4-vision">GPT-4 Vision</option>
            <option value="dall-e-3">DALL-E 3</option>
            <option value="custom-model">Custom GPT-4 Fine-tune</option>
          </select>
        </div>

        {/* Input Type */}
        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">
            Input Type
          </label>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => handleInputChange('inputType', 'text')}
              className={`px-3 py-2 text-sm rounded-lg border transition-colors duration-200 ${
                formData.inputType === 'text'
                  ? 'bg-primary text-white border-primary'
                  : 'bg-white text-text-secondary border-gray-200 hover:border-gray-300'
              }`}
            >
              Text
            </button>
            <button
              type="button"
              onClick={() => handleInputChange('inputType', 'image')}
              className={`px-3 py-2 text-sm rounded-lg border transition-colors duration-200 ${
                formData.inputType === 'image'
                  ? 'bg-primary text-white border-primary'
                  : 'bg-white text-text-secondary border-gray-200 hover:border-gray-300'
              }`}
            >
              Image
            </button>
            <button
              type="button"
              onClick={() => handleInputChange('inputType', 'file')}
              className={`px-3 py-2 text-sm rounded-lg border transition-colors duration-200 ${
                formData.inputType === 'file'
                  ? 'bg-primary text-white border-primary'
                  : 'bg-white text-text-secondary border-gray-200 hover:border-gray-300'
              }`}
            >
              File
            </button>
          </div>
        </div>

        {/* Input Data */}
        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">
            Input Data
          </label>
          {formData.inputType === 'text' ? (
            <textarea
              value={formData.inputData}
              onChange={(e) => handleInputChange('inputData', e.target.value)}
              className="input-field resize-none"
              rows="4"
              placeholder="Enter your prompt or text input..."
              required
            />
          ) : formData.inputType === 'image' ? (
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
              <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
              <p className="text-sm text-text-secondary">Upload an image file</p>
              <input type="file" accept="image/*" className="hidden" />
              <button type="button" className="btn-secondary text-sm mt-2">
                Choose File
              </button>
            </div>
          ) : (
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
              <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
              <p className="text-sm text-text-secondary">Upload a file</p>
              <input type="file" className="hidden" />
              <button type="button" className="btn-secondary text-sm mt-2">
                Choose File
              </button>
            </div>
          )}
        </div>

        {/* Advanced Options */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Batch Size
            </label>
            <input
              type="number"
              value={formData.batchSize}
              onChange={(e) => handleInputChange('batchSize', parseInt(e.target.value))}
              className="input-field"
              min="1"
              max="10"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Max Tokens
            </label>
            <input
              type="number"
              value={formData.maxTokens}
              onChange={(e) => handleInputChange('maxTokens', parseInt(e.target.value))}
              className="input-field"
              min="1"
              max="2048"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">
            Temperature: {formData.temperature}
          </label>
          <input
            type="range"
            value={formData.temperature}
            onChange={(e) => handleInputChange('temperature', parseFloat(e.target.value))}
            className="w-full"
            min="0"
            max="1"
            step="0.1"
          />
          <div className="flex justify-between text-xs text-text-secondary mt-1">
            <span>Focused</span>
            <span>Creative</span>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex gap-3 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="btn-secondary flex-1"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-primary flex-1 flex items-center justify-center"
          >
            {isSubmitting ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
            ) : (
              <Play className="w-4 h-4 mr-2" />
            )}
            {isSubmitting ? 'Processing...' : 'Run Inference'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default InferenceForm;