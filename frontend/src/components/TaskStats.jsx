// TaskStats.jsx - Component for displaying task statistics
// Easy to modify: Change what statistics are shown here

export default function TaskStats({ total, completed }) {
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
  
  return (
    <div className="footer">
      <span>
        {completed} / {total} completed
        {total > 0 && <span className="percentage"> ({percentage}%)</span>}
      </span>
      <span className="status-text">
        {total === 0 
          ? 'Nothing here yet' 
          : completed === total 
          ? '🎉 All done!' 
          : 'Keep going!'}
      </span>
    </div>
  );
}

