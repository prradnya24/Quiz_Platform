import { useState } from 'react';
import { Card, Alert } from '../components/UI';
import { Container, Flex, StatsGrid, Divider, Section } from '../components/Layout';

// Stats Card Component
function StatCard({ label, value, icon }) {
  return (
    <Card>
      <div className="text-center">
        {icon && <div className="text-3xl mb-2">{icon}</div>}
        <p className="text-muted text-sm mb-2">{label}</p>
        <h3 className="text-2xl">{value}</h3>
      </div>
    </Card>
  );
}

// Recent Attempt Card Component
function RecentAttemptCard({ title, date, score, status }) {
  const statusColor = status === 'pass' ? 'text-success' : 'text-error';
  
  return (
    <Card>
      <Flex justify="between" align="start" className="flex-column gap-2">
        <div>
          <h4>{title}</h4>
          <p className="text-muted text-sm">{date}</p>
        </div>
        <div className={`font-bold ${statusColor}`}>
          {score}%
        </div>
      </Flex>
    </Card>
  );
}

export default function Dashboard_Example() {
  const [recentAttempts] = useState([
    { id: 1, title: 'General Knowledge', date: 'Today at 2:30 PM', score: 85, status: 'pass' },
    { id: 2, title: 'Programming Basics', date: 'Yesterday', score: 72, status: 'pass' },
    { id: 3, title: 'Advanced JavaScript', date: '2 days ago', score: 65, status: 'fail' },
  ]);

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className="dashboard-sidebar">
        <ul className="sidebar-menu">
          <li><a href="#" className="active">📊 Dashboard</a></li>
          <li><a href="#quizzes">📝 Quizzes</a></li>
          <li><a href="#results">🏆 Results</a></li>
          <li><a href="#profile">👤 Profile</a></li>
          <li><a href="#settings">⚙️ Settings</a></li>
        </ul>
      </aside>

      {/* Main Content */}
      <main className="dashboard-content">
        {/* Page Header */}
        <div className="page-header">
          <h1>Dashboard</h1>
          <p className="page-subtitle">Welcome back! Here's your quiz performance overview</p>
        </div>

        {/* Stats Section */}
        <Section title="Your Stats">
          <StatsGrid>
            <StatCard label="Quizzes Taken" value="12" icon="📊" />
            <StatCard label="Avg. Score" value="78%" icon="⭐" />
            <StatCard label="Certificates" value="5" icon="🎓" />
            <StatCard label="Streak" value="7 days" icon="🔥" />
          </StatsGrid>
        </Section>

        <Divider />

        {/* Recent Attempts */}
        <Section title="Recent Attempts">
          <div className="card-grid">
            {recentAttempts.map(attempt => (
              <RecentAttemptCard
                key={attempt.id}
                title={attempt.title}
                date={attempt.date}
                score={attempt.score}
                status={attempt.status}
              />
            ))}
          </div>
        </Section>

        <Divider />

        {/* Available Quizzes Preview */}
        <Section title="Available Quizzes">
          <Alert type="info" title="Continue Learning">
            Explore more quizzes to enhance your knowledge and earn certifications
          </Alert>
        </Section>
      </main>
    </div>
  );
}
