import React, { useState, useEffect } from 'react';
import { databaseService } from '../services/databaseService';

const DatabaseDebug: React.FC = () => {
  const [databaseContents, setDatabaseContents] = useState<any>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Update database contents periodically
    const interval = setInterval(() => {
      if (databaseService.isServiceInitialized()) {
        setDatabaseContents(databaseService.getDatabaseContents());
      }
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  if (!isVisible) {
    return (
      <button 
        onClick={() => setIsVisible(true)}
      
      >
        
      </button>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 bg-white border border-gray-300 rounded-lg shadow-lg z-50 w-96 max-h-96 overflow-auto">
      <div className="p-3 bg-gray-100 border-b border-gray-300 flex justify-between items-center">
        <h3 className="font-bold text-gray-800">Database Debug</h3>
        <button 
          onClick={() => setIsVisible(false)}
          className="text-gray-500 hover:text-gray-700"
        >
          Close
        </button>
      </div>
      <div className="p-3">
        <pre className="text-xs">
          {JSON.stringify(databaseContents, null, 2)}
        </pre>
      </div>
    </div>
  );
};

export default DatabaseDebug;