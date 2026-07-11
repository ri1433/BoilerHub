import React, { useState } from 'react';
import { useData } from '../context/DataContext';

const DAYS_OF_WEEK = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export default function Calendar() {
  const { data, loading, saveData } = useData();
  const [filter, setFilter] = useState('all');

  const [formData, setFormData] = useState({
    title: '', type: 'chore', day: 'Monday', time: '6:00 PM', desc: ''
  });

  if (loading) return <div style={{ padding: '2rem' }}>Loading Calendar...</div>;

  const events = data.calendar || [];

  const handleAddEvent = (e) => {
    e.preventDefault();
    if (!formData.title) return;

    const newEvent = {
      id: `cal-e-${Date.now()}`,
      ...formData
    };

    const updatedEvents = [...events, newEvent];
    saveData('calendar', updatedEvents);

    setFormData({
      title: '', type: 'chore', day: 'Monday', time: '6:00 PM', desc: ''
    });
  };

  const handleDeleteEvent = (id) => {
    if (window.confirm("Delete this event?")) {
      const updatedEvents = events.filter(e => e.id !== id);
      saveData('calendar', updatedEvents);
    }
  };

  const filteredEvents = events.filter(e => {
    if (filter === 'all') return true;
    return e.type === filter;
  });

  return (
    <>
      <header className="main-header">
        <div className="header-title">
          <h2>Weekly Schedule</h2>
          <p className="text-muted">Weekly class schedules, roommate chores, academic deadlines, and career interviews.</p>
        </div>
        <div className="header-actions">
          <div className="filter-pills">
            <button className={`filter-pill ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>All</button>
            <button className={`filter-pill ${filter === 'class' ? 'active' : ''}`} onClick={() => setFilter('class')}>Classes</button>
            <button className={`filter-pill ${filter === 'chore' ? 'active' : ''}`} onClick={() => setFilter('chore')}>Chores</button>
            <button className={`filter-pill ${filter === 'deadline' ? 'active' : ''}`} onClick={() => setFilter('deadline')}>Deadlines</button>
            <button className={`filter-pill ${filter === 'interview' ? 'active' : ''}`} onClick={() => setFilter('interview')}>Interviews</button>
          </div>
        </div>
      </header>

      <div className="content-viewport" style={{ overflowY: 'auto', padding: '24px' }}>
        <div className="grid grid-3-1">
          
          {/* Calendar Weekly Board */}
          <div className="card">
            <div className="card-header-bold">
              <h3>Schedule Planner</h3>
            </div>
            <div className="card-body mt-4" style={{ overflowX: 'auto' }}>
              <div className="calendar-weekly-board" style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '10px', minWidth: '750px' }}>
                {DAYS_OF_WEEK.map(day => {
                  const dayEvents = filteredEvents.filter(e => e.day === day);
                  return (
                    <div key={day} className="cal-day-column">
                      <div className="cal-day-header">
                        <span>{day.substring(0, 3)}</span>
                        <span className="cal-day-count">{dayEvents.length}</span>
                      </div>
                      
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', overflowY: 'auto' }}>
                        {dayEvents.map(e => (
                          <div 
                            key={e.id} 
                            className={`cal-event-chip type-${e.type || 'other'}`}
                          >
                            <button 
                              onClick={() => handleDeleteEvent(e.id)}
                              className="cal-event-delete"
                              title="Delete Event"
                            >
                              <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>close</span>
                            </button>
                            <div style={{ fontWeight: '700', fontSize: '10px', opacity: 0.8 }}>{e.time}</div>
                            <div style={{ fontWeight: '600', marginTop: '2px', lineBreak: 'anywhere' }}>{e.title}</div>
                            {e.desc && <div className="text-muted text-xs" style={{ fontSize: '9px', marginTop: '2px' }}>{e.desc}</div>}
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Schedule Event Form */}
          <div className="card">
            <div className="card-header-bold">
              <h3>Schedule Event / Chore</h3>
            </div>
            <form className="student-form mt-4" onSubmit={handleAddEvent} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div className="form-group">
                <label>Event Title</label>
                <input 
                  type="text" 
                  required 
                  placeholder="e.g. Trash duty" 
                  value={formData.title} 
                  onChange={e => setFormData({ ...formData, title: e.target.value })} 
                />
              </div>
              <div className="form-group">
                <label>Category</label>
                <select 
                  value={formData.type} 
                  onChange={e => setFormData({ ...formData, type: e.target.value })}
                >
                  <option value="chore">Roommate Chore</option>
                  <option value="class">Class Session</option>
                  <option value="deadline">Academic Deadline</option>
                  <option value="interview">Job Interview</option>
                  <option value="other">Other / Social</option>
                </select>
              </div>
              <div className="form-group">
                <label>Day of Week</label>
                <select 
                  value={formData.day} 
                  onChange={e => setFormData({ ...formData, day: e.target.value })}
                >
                  {DAYS_OF_WEEK.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Time</label>
                <input 
                  type="text" 
                  required 
                  placeholder="e.g. 6:00 PM" 
                  value={formData.time} 
                  onChange={e => setFormData({ ...formData, time: e.target.value })} 
                />
              </div>
              <div className="form-group">
                <label>Notes / Details</label>
                <input 
                  type="text" 
                  placeholder="Details..." 
                  value={formData.desc} 
                  onChange={e => setFormData({ ...formData, desc: e.target.value })} 
                />
              </div>
              <button type="submit" className="btn btn-primary mt-4" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                <span className="material-symbols-outlined">add</span>
                <span>Add Event</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
