import './UserCard.css';

function UserCard({ activeTimeframe, onTimeframeChange }) {
  return (
    <div className="user-card">
      <div className="user-card-header">
        <img 
          src="/web_10/assets/avatar-femail.png" 
          alt="Profile" 
          className="user-avatar"
        />
        <div className="user-label">Report for</div>
        <div className="user-name">
          Karina<br />Vasylchenko
        </div>
      </div>
      <div className="user-card-nav">
        <button 
          onClick={() => onTimeframeChange('daily')}
          className={`nav-button ${activeTimeframe === 'daily' ? 'active' : ''}`}
        >
          Daily
        </button>
        <button 
          onClick={() => onTimeframeChange('weekly')}
          className={`nav-button ${activeTimeframe === 'weekly' ? 'active' : ''}`}
        >
          Weekly
        </button>
      </div>
    </div>
  );
}

export default UserCard;

