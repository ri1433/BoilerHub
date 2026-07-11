import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../context/DataContext';

export default function Dashboard() {
  const { data, loading, error } = useData();
  const navigate = useNavigate();

  if (loading) return <div style={{ padding: '2rem' }}>Loading dashboard data...</div>;
  if (error) return <div style={{ padding: '2rem' }}>Error loading data!</div>;

  // Stats calculation
  const totalSpent = (data.expenses || []).reduce((acc, curr) => acc + (parseFloat(curr.amount) || 0), 0);
  const budgetLimit = data.fixed_costs?.budget_limit || 1000;
  const budgetPct = Math.min(100, Math.max(0, (totalSpent / budgetLimit) * 100));

  const activeJobs = (data.jobs || []).filter(j => ['discovered', 'applied', 'interview'].includes(j.status));
  const interviewJobs = (data.jobs || []).filter(j => j.status === 'interview' && j.interviewDate);

  // Filter pending assignments sorted by due date
  const pendingAssignments = (data.assignments || [])
    .filter(a => !a.completed)
    .sort((a, b) => new Date(a.due) - new Date(b.due))
    .slice(0, 3); // top 3 next deadlines

  // Today's day of week
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
  const todayMeals = data.planner?.[today] || { breakfast: null, lunch: null, dinner: null };

  // Calculate calendar events for today
  const todayEvents = (data.calendar || []).filter(e => e.day === today);

  return (
    <>
      <header className="main-header">
        <div className="header-title">
          <h2>Dashboard Overview</h2>
          <p className="text-muted">Welcome back! Here is your quick academic, career, and meal summary.</p>
        </div>
      </header>

      <div className="content-viewport" style={{ overflowY: 'auto', padding: '24px' }}>
        
        {/* Core Stats Grid */}
        <div className="grid grid-3">
          
          {/* Meal Planner Summary */}
          <div className="card stat-card stat-card-clickable border-glow" onClick={() => navigate('/planner')}>
            <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="card-title">Meal Planner</span>
              <span className="material-symbols-outlined icon-box text-blue">restaurant_menu</span>
            </div>
            <div className="card-body mt-2">
              <div className="stat-value">Weekly Planner</div>
              <div className="text-xs text-muted" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                <span>Today ({today}):</span>
                <span className="font-semibold text-blue">
                  {todayMeals.breakfast || todayMeals.lunch || todayMeals.dinner ? (
                    `${todayMeals.breakfast ? 'Breakfast' : ''}${todayMeals.breakfast && todayMeals.lunch ? ', ' : ''}${todayMeals.lunch ? 'Lunch' : ''}${(todayMeals.breakfast || todayMeals.lunch) && todayMeals.dinner ? ', ' : ''}${todayMeals.dinner ? 'Dinner' : ''}`
                  ) : (
                    'No meals planned today'
                  )}
                </span>
              </div>
            </div>
          </div>

          {/* Finances Summary */}
          <div className="card stat-card stat-card-clickable" onClick={() => navigate('/expenses')}>
            <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="card-title">Total Monthly Spend</span>
              <span className="material-symbols-outlined icon-box text-green">payments</span>
            </div>
            <div className="card-body mt-2">
              <div className="stat-value">${totalSpent.toFixed(2)}<span className="stat-unit"> / ${budgetLimit}</span></div>
              <div className="progress-bar-container mt-2" style={{ background: 'var(--border)', borderRadius: '999px', height: '8px', overflow: 'hidden' }}>
                <div className="progress-bar bg-green" style={{ width: `${budgetPct}%`, height: '100%', background: 'var(--success)' }}></div>
              </div>
            </div>
          </div>

          {/* Academics Summary */}
          <div className="card stat-card stat-card-clickable" onClick={() => navigate('/academics')}>
            <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="card-title">Active Classes</span>
              <span className="material-symbols-outlined icon-box text-gold">school</span>
            </div>
            <div className="card-body mt-2">
              <div className="stat-value">{(data.courses || []).length}<span className="stat-unit"> courses</span></div>
              <span className="text-xs text-muted">
                {(data.assignments || []).filter(a => !a.completed).length} pending assignments
              </span>
            </div>
          </div>

        </div>

        {/* Quick Actions Row */}
        <div className="mt-6">
          <h3 className="text-sm font-semibold text-muted mb-2" style={{ textTransform: 'uppercase', letterSpacing: '0.05em' }}>Quick Actions</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
            <button className="quick-action-btn" onClick={() => navigate('/expenses')}>
              <span className="material-symbols-outlined text-green">add_card</span>
              <span>Log Expense</span>
            </button>
            <button className="quick-action-btn" onClick={() => navigate('/academics')}>
              <span className="material-symbols-outlined text-gold">add_task</span>
              <span>Add Assignment</span>
            </button>
            <button className="quick-action-btn" onClick={() => navigate('/planner')}>
              <span className="material-symbols-outlined text-blue">set_meal</span>
              <span>Plan Daily Meals</span>
            </button>
            <button className="quick-action-btn" onClick={() => navigate('/jobs')}>
              <span className="material-symbols-outlined text-purple">post_add</span>
              <span>Add Job Application</span>
            </button>
          </div>
        </div>

        {/* Dynamic Detail Content Row */}
        <div className="grid grid-3 mt-6">
          
          {/* Today's Schedule & Job tracker count */}
          <div className="card">
            <div className="card-header-bold justify-between" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0 }}>Schedule & Jobs</h3>
              <span className="badge badge-blue">{today}</span>
            </div>
            <div className="card-body mt-4">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ padding: '12px', background: 'var(--card-hover)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)' }}>
                  <div className="text-xs text-muted font-semibold">CAREER PIPELINE</div>
                  <div className="stat-value mt-1" style={{ fontSize: '22px' }}>{activeJobs.length} <span style={{ fontSize: '13px', fontWeight: 'normal', color: 'var(--text-muted)' }}>Active Apps</span></div>
                </div>
                <div>
                  <div className="text-xs text-muted font-semibold mb-2">TODAY'S SCHEDULE</div>
                  {todayEvents.length === 0 ? (
                    <p className="text-xs text-muted">No classes or chores scheduled for today.</p>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      {todayEvents.map(e => (
                        <div key={e.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 8px', background: 'var(--card-hover)', borderLeft: `3px solid ${e.type === 'class' ? 'var(--primary)' : e.type === 'chore' ? 'var(--accent)' : 'var(--border)'}`, borderRadius: 'var(--radius-sm)', fontSize: '12px' }}>
                          <span>{e.title}</span>
                          <span className="font-semibold">{e.time}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Upcoming Interviews widget */}
          <div className="card">
            <div className="card-header-bold justify-between" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0 }}>Upcoming Interviews</h3>
              <span className="badge badge-purple">{interviewJobs.length} Scheduled</span>
            </div>
            <div className="card-body mt-4">
              {interviewJobs.length === 0 ? (
                <p className="text-sm text-muted">No interviews scheduled yet. Track jobs and set interview dates in the Job Tracker.</p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {interviewJobs.map(j => (
                    <div key={j.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 12px', background: 'var(--card-hover)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)' }}>
                      <div>
                        <strong>{j.company}</strong>
                        <div className="text-xs text-muted">{j.title}</div>
                      </div>
                      <div className="text-xs text-purple font-semibold" style={{ textAlign: 'right' }}>
                        <div>{j.interviewDate}</div>
                        {j.interviewTime && <div>{j.interviewTime}</div>}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Upcoming Academic Deadlines widget */}
          <div className="card">
            <div className="card-header-bold justify-between" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0 }}>Upcoming Deadlines</h3>
              <span className="badge badge-red">{pendingAssignments.length} Pending</span>
            </div>
            <div className="card-body mt-4">
              {pendingAssignments.length === 0 ? (
                <p className="text-sm text-muted">No pending assignments! All tasks are completed.</p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {pendingAssignments.map(task => (
                    <div 
                      key={task.id} 
                      onClick={() => navigate('/academics')}
                      style={{ 
                        display: 'flex', 
                        justifyContent: 'space-between', 
                        alignItems: 'center', 
                        padding: '8px 12px', 
                        background: 'var(--card-hover)', 
                        borderRadius: 'var(--radius-sm)', 
                        border: '1px solid var(--border)',
                        cursor: 'pointer'
                      }}
                    >
                      <div>
                        <span className="badge badge-blue text-xs" style={{ padding: '2px 6px', fontSize: '9px' }}>{task.course}</span>
                        <div className="font-semibold text-sm mt-1">{task.title}</div>
                      </div>
                      <div className="text-xs text-red font-semibold" style={{ minWidth: '80px', textAlign: 'right' }}>
                        {task.due}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

        </div>

      </div>
    </>
  );
}
