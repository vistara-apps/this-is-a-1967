import React from 'react';

const NodeStatusIndicator = ({ status }) => {
  const getStatusConfig = (status) => {
    switch (status) {
      case 'online':
        return {
          color: 'bg-green-500',
          text: 'Online',
          textColor: 'text-green-700'
        };
      case 'offline':
        return {
          color: 'bg-red-500',
          text: 'Offline',
          textColor: 'text-red-700'
        };
      case 'busy':
        return {
          color: 'bg-yellow-500',
          text: 'Busy',
          textColor: 'text-yellow-700'
        };
      default:
        return {
          color: 'bg-gray-500',
          text: 'Unknown',
          textColor: 'text-gray-700'
        };
    }
  };

  const config = getStatusConfig(status);

  return (
    <div className="flex items-center space-x-2">
      <div className={`w-3 h-3 rounded-full ${config.color} ${status === 'online' ? 'animate-pulse-glow' : ''}`}></div>
      <span className={`text-sm font-medium ${config.textColor}`}>
        {config.text}
      </span>
    </div>
  );
};

export default NodeStatusIndicator;