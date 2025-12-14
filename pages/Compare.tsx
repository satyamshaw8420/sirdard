import React, { useState, useEffect } from 'react';
import { SavedTrip } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { AlertCircle } from 'lucide-react';

const Compare: React.FC = () => {
  const [trips, setTrips] = useState<SavedTrip[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  useEffect(() => {
     const saved = localStorage.getItem('myTrips');
     if (saved) setTrips(JSON.parse(saved));
  }, []);

  const toggleTrip = (id: string) => {
    if (selectedIds.includes(id)) {
        setSelectedIds(selectedIds.filter(i => i !== id));
    } else {
        if (selectedIds.length < 3) {
            setSelectedIds([...selectedIds, id]);
        } else {
            alert("You can compare up to 3 trips at a time.");
        }
    }
  };

  const comparisonData = selectedIds.map(id => {
      const trip = trips.find(t => t.id === id);
      return {
          name: trip?.tripName,
          cost: trip?.totalEstimatedCost,
          days: trip?.dailyItinerary.length,
          activities: trip?.dailyItinerary.reduce((acc, day) => acc + day.activities.length, 0)
      };
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Compare Trips</h1>
        
        {trips.length === 0 ? (
            <div className="bg-amber-50 text-amber-800 p-4 rounded-lg flex items-center gap-3">
                <AlertCircle className="w-5 h-5" />
                <p>You need to create some trips first to compare them!</p>
            </div>
        ) : (
            <div className="grid lg:grid-cols-4 gap-8">
                {/* Selection Sidebar */}
                <div className="lg:col-span-1 space-y-4">
                    <h3 className="font-semibold text-gray-700">Select Trips to Compare (Max 3)</h3>
                    {trips.map(trip => (
                        <div 
                            key={trip.id} 
                            onClick={() => toggleTrip(trip.id)}
                            className={`p-4 rounded-xl border cursor-pointer transition-all ${
                                selectedIds.includes(trip.id) 
                                ? 'border-emerald-500 bg-emerald-50 shadow-md ring-1 ring-emerald-500' 
                                : 'border-gray-200 bg-white hover:border-emerald-300'
                            }`}
                        >
                            <h4 className="font-bold text-gray-900">{trip.tripName}</h4>
                            <div className="text-sm text-gray-500 mt-1 flex justify-between">
                                <span>{trip.dailyItinerary.length} Days</span>
                                <span>{trip.currency}{trip.totalEstimatedCost}</span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Charts Area */}
                <div className="lg:col-span-3 space-y-8">
                    {selectedIds.length > 0 ? (
                        <>
                            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                                <h3 className="text-lg font-bold mb-6 text-gray-800">Cost Comparison</h3>
                                <div className="h-[300px]">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart data={comparisonData}>
                                            <CartesianGrid strokeDasharray="3 3" />
                                            <XAxis dataKey="name" />
                                            <YAxis />
                                            <Tooltip />
                                            <Legend />
                                            <Bar dataKey="cost" fill="#10b981" name="Est. Cost" radius={[4, 4, 0, 0]} />
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>

                            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                                <h3 className="text-lg font-bold mb-6 text-gray-800">Duration & Activity Density</h3>
                                <div className="h-[300px]">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart data={comparisonData}>
                                            <CartesianGrid strokeDasharray="3 3" />
                                            <XAxis dataKey="name" />
                                            <YAxis />
                                            <Tooltip />
                                            <Legend />
                                            <Bar dataKey="days" fill="#3b82f6" name="Days" radius={[4, 4, 0, 0]} />
                                            <Bar dataKey="activities" fill="#f59e0b" name="Total Activities" radius={[4, 4, 0, 0]} />
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>
                        </>
                    ) : (
                        <div className="h-full flex items-center justify-center text-gray-400 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 min-h-[400px]">
                            Select trips from the sidebar to visualize comparison.
                        </div>
                    )}
                </div>
            </div>
        )}
    </div>
  );
};

export default Compare;
