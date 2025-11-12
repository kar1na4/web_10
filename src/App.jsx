import { useState } from 'react';
import UserCard from './components/UserCard';
import TimeCard from './components/TimeCard';
import { trackingData } from './data/data';
import './App.css';

export default function App() {
  const [timeframe, setTimeframe] = useState('daily');
  
  return (
    <div className="app">
      <div className="dashboard">
        <div className="user-card-wrapper">
          <UserCard 
            activeTimeframe={timeframe} 
            onTimeframeChange={setTimeframe}
          />
        </div>
        {trackingData.map((item) => (
          <TimeCard
            key={item.title}
            title={item.title}
            color={item.color}
            current={item.timeframes[timeframe].current}
            previous={item.timeframes[timeframe].previous}
            timeframe={timeframe}
          />
        ))}
      </div>
    </div>
  );
}
