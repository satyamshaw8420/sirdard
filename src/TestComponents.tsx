import React from 'react';
import { MapPin, Calendar, Users } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import GlobeVisualization from './GlobeVisualization';

// Sample data for the chart
const sampleData = [
  { name: 'Jan', uv: 4000, pv: 2400, amt: 2400 },
  { name: 'Feb', uv: 3000, pv: 1398, amt: 2210 },
  { name: 'Mar', uv: 2000, pv: 9800, amt: 2290 },
  { name: 'Apr', uv: 2780, pv: 3908, amt: 2000 },
  { name: 'May', uv: 1890, pv: 4800, amt: 2181 },
];

const TestComponents: React.FC = () => {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-emerald-900 mb-6 text-center">Technology Stack Implementation</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="glass p-4 flex items-center">
          <MapPin className="text-sky-400 mr-2" size={24} />
          <span className="font-medium">Lucide React Icons</span>
        </div>
        <div className="glass p-4 flex items-center">
          <Calendar className="text-sky-400 mr-2" size={24} />
          <span className="font-medium">Tailwind CSS</span>
        </div>
        <div className="glass p-4 flex items-center">
          <Users className="text-sky-400 mr-2" size={24} />
          <span className="font-medium">Glassmorphism</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="glass p-4">
          <h2 className="text-xl font-semibold text-emerald-900 mb-4">Recharts Visualization</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={sampleData}
                margin={{
                  top: 5,
                  right: 30,
                  left: 20,
                  bottom: 5,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="pv" stroke="#015F63" activeDot={{ r: 8 }} />
                <Line type="monotone" dataKey="uv" stroke="#4FC3F7" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <GlobeVisualization />
      </div>

      <div className="glass p-6 text-center">
        <h2 className="text-2xl font-bold text-emerald-900 mb-4">Tech Stack Summary</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-emerald-900 text-white p-3 rounded-lg">React 19</div>
          <div className="bg-sky-400 text-gray-800 p-3 rounded-lg">Tailwind CSS</div>
          <div className="bg-emerald-900 text-white p-3 rounded-lg">TypeScript</div>
          <div className="bg-sky-400 text-gray-800 p-3 rounded-lg">Recharts</div>
          <div className="bg-emerald-900 text-white p-3 rounded-lg">Lucide React</div>
          <div className="bg-sky-400 text-gray-800 p-3 rounded-lg">Three.js</div>
          <div className="bg-emerald-900 text-white p-3 rounded-lg">React Globe GL</div>
          <div className="bg-sky-400 text-gray-800 p-3 rounded-lg">Google Generative AI</div>
        </div>
      </div>
    </div>
  );
};

export default TestComponents;