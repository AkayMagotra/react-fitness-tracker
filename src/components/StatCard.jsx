import './StatCard.css';

/**
 * StatCard Component - Displays a statistic with icon, label, and value
 * @param {string} icon - Emoji or icon to display
 * @param {string} label - Description of the statistic
 * @param {string|number} value - The actual statistic value
 * @param {string} color - Optional accent color (primary, secondary, danger)
 */
function StatCard({ icon, label, value, color = 'primary' }) {
  return (
    <div className={`stat-card stat-card-${color} fade-in`}>
      <div className="stat-icon">{icon}</div>
      <div className="stat-content">
        <h3 className="stat-value">{value}</h3>
        <p className="stat-label">{label}</p>
      </div>
    </div>
  );
}

export default StatCard;
