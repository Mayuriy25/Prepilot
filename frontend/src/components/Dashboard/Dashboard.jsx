
import './Dashboard.css';

function Dashboard({ selectedPath, onNavigate, onChangeCareer }) {
  const dashboardItems = [
    {
      icon: '📚',
      title: 'My Courses',
      description: 'Explore learning resources.',
      page: 'courses',
    },
    {
      icon: '🎯',
      title: 'Interview Practice',
      description: 'Revise common questions.',
      page: 'practice',
    },
    {
      icon: '🎤',
      title: 'Mock Interviews',
      description: 'Practise answering aloud.',
      page: 'mock',
    },
    {
      icon: '📈',
      title: 'My Progress',
      description: 'Track your practice checklist.',
      page: 'progress',
    },
  ];

  return (
    <section className="dashboard">
      <p className="eyebrow">YOUR LEARNING SPACE</p>

      <h1>Welcome to PrePilot! ✨</h1>

      <p className="description">
        Your career path: {selectedPath}
      </p>

      <h2>Your dashboard</h2>

      <div className="career-grid">
        {dashboardItems.map((item) => (
          <button
            key={item.page}
            type="button"
            className="career-card"
            onClick={() => onNavigate(item.page)}
          >
            <span>{item.icon}</span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </button>
        ))}
      </div>

      <button
        type="button"
        className="text-button"
        onClick={onChangeCareer}
      >
        ← Change career path
      </button>
    </section>
  );
}

export default Dashboard;
