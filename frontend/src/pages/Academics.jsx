import React, { useState } from 'react';
import { useData } from '../context/DataContext';

export default function Academics() {
  const { data, loading, saveData } = useData();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [showCourses, setShowCourses] = useState(true);
  
  // Course editing state
  const [courseModalOpen, setCourseModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [courseForm, setCourseForm] = useState({
    code: '', name: '', prof: '', loc: '', schedule: '', credits: 3
  });
  
  const [formData, setFormData] = useState({
    title: '', course: '', due: '', notes: '', completed: false
  });

  if (loading) return <div style={{padding: '2rem'}}>Loading...</div>;

  const assignments = data.assignments || [];
  const courses = data.courses || [];

  // ─── Assignment Handlers ───
  const openModal = (id = null) => {
    if (id) {
      const task = assignments.find(a => a.id === id);
      if (task) {
        setFormData({
          title: task.title || '',
          course: task.course || '',
          due: task.due || '',
          notes: task.notes || '',
          completed: !!task.completed
        });
      }
      setEditingId(id);
    } else {
      setFormData({ title: '', course: courses.length > 0 ? courses[0].code : 'General Tasks', due: new Date().toISOString().split('T')[0], notes: '', completed: false });
      setEditingId(null);
    }
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingId(null);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!formData.title) return;

    let updatedAssignments;
    if (editingId) {
      updatedAssignments = assignments.map(a => a.id === editingId ? { ...a, ...formData } : a);
    } else {
      const newTask = { id: `task-${Date.now()}`, ...formData };
      updatedAssignments = [...assignments, newTask];
    }
    
    saveData('assignments', updatedAssignments);
    closeModal();
  };

  const handleDelete = () => {
    if (editingId) {
      const updatedAssignments = assignments.filter(a => a.id !== editingId);
      saveData('assignments', updatedAssignments);
      closeModal();
    }
  };

  const toggleComplete = (id, e) => {
    e.stopPropagation();
    const updatedAssignments = assignments.map(a => 
      a.id === id ? { ...a, completed: !a.completed } : a
    );
    saveData('assignments', updatedAssignments);
  };

  // ─── Course Handlers ───
  const openCourseModal = (course = null) => {
    if (course) {
      setEditingCourse(course.code);
      setCourseForm({
        code: course.code, name: course.name, prof: course.prof,
        loc: course.loc, schedule: course.schedule, credits: course.credits
      });
    } else {
      setEditingCourse(null);
      setCourseForm({ code: '', name: '', prof: '', loc: '', schedule: '', credits: 3 });
    }
    setCourseModalOpen(true);
  };

  const closeCourseModal = () => {
    setCourseModalOpen(false);
    setEditingCourse(null);
  };

  const handleSaveCourse = (e) => {
    e.preventDefault();
    if (!courseForm.code || !courseForm.name) return;

    let updatedCourses;
    if (editingCourse) {
      updatedCourses = courses.map(c => c.code === editingCourse ? { ...courseForm } : c);
    } else {
      updatedCourses = [...courses, { ...courseForm }];
    }
    saveData('courses', updatedCourses);
    closeCourseModal();
  };

  const handleDeleteCourse = () => {
    if (editingCourse) {
      const updatedCourses = courses.filter(c => c.code !== editingCourse);
      saveData('courses', updatedCourses);
      closeCourseModal();
    }
  };

  // ─── Utilities ───
  const getDaysUntil = (dateStr) => {
    if (!dateStr) return Infinity;
    return Math.ceil((new Date(dateStr) - new Date()) / (1000 * 60 * 60 * 24));
  };

  const getPriorityClass = (days) => {
    if (days <= 3) return 'priority-urgent';
    if (days <= 7) return 'priority-soon';
    return 'priority-later';
  };

  const getPriorityLabel = (days) => {
    if (days < 0) return 'Overdue';
    if (days === 0) return 'Due today';
    if (days === 1) return 'Due tomorrow';
    if (days <= 7) return `${days} days left`;
    return `${days} days`;
  };

  const sortedAssignments = [...assignments].sort((a, b) => {
    if (a.completed !== b.completed) return a.completed ? 1 : -1;
    return new Date(a.due) - new Date(b.due);
  });

  const pendingCount = assignments.filter(a => !a.completed).length;
  const completedCount = assignments.filter(a => a.completed).length;

  return (
    <>
      <header className="main-header">
        <div className="header-title">
          <h2>Academics Hub</h2>
          <p className="text-muted">Manage your classes, assignments, and academic progress.</p>
        </div>
        <div className="header-actions">
          <div className="flex-row gap-2">
            <span className="badge badge-blue">{pendingCount} Pending</span>
            <span className="badge badge-green">{completedCount} Done</span>
          </div>
        </div>
      </header>
      
      <div className="content-viewport" style={{ overflowY: 'auto', padding: '24px' }}>
        
        {/* Enrolled Courses Section */}
        <div className="card mb-6">
          <div className="card-header-bold" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }} onClick={() => setShowCourses(!showCourses)}>
              <span className="material-symbols-outlined text-gold" style={{ fontSize: '20px' }}>school</span>
              <h3 style={{ margin: 0 }}>Enrolled Courses</h3>
              <span className="badge badge-blue">{courses.length} courses</span>
              <span className="material-symbols-outlined text-muted" style={{ transition: 'transform 0.2s', transform: showCourses ? 'rotate(0deg)' : 'rotate(-90deg)' }}>
                expand_more
              </span>
            </div>
            <button className="btn btn-primary btn-sm" onClick={() => openCourseModal()}>
              <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>add</span>
              Add Course
            </button>
          </div>
          {showCourses && (
            <div className="card-body">
              {courses.length === 0 ? (
                <p className="text-sm text-muted" style={{ textAlign: 'center', padding: '24px 0' }}>No courses enrolled. Click "Add Course" to get started.</p>
              ) : (
                <div className="grid grid-3" style={{ gap: '16px' }}>
                  {courses.map(course => (
                    <div key={course.code} className="course-card" style={{ cursor: 'pointer' }} onClick={() => openCourseModal(course)}>
                      <div className="course-card-header">
                        <div>
                          <div className="course-card-code">{course.code}</div>
                          <div className="course-card-name">{course.name}</div>
                        </div>
                        <span className="badge badge-gold">{course.credits} cr</span>
                      </div>
                      <div className="course-card-detail">
                        <span className="material-symbols-outlined">person</span>
                        <span>{course.prof}</span>
                      </div>
                      <div className="course-card-detail">
                        <span className="material-symbols-outlined">location_on</span>
                        <span>{course.loc}</span>
                      </div>
                      <div className="course-card-detail">
                        <span className="material-symbols-outlined">schedule</span>
                        <span>{course.schedule}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Assignments & Tasks */}
        <div className="card">
          <div className="card-header-bold" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span className="material-symbols-outlined text-blue" style={{ fontSize: '20px' }}>assignment</span>
              <h3 style={{ margin: 0 }}>Assignments & Tasks</h3>
            </div>
            <button className="btn btn-primary" onClick={() => openModal()}>
              <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>add</span> 
              Add Assignment
            </button>
          </div>
          <div className="card-body">
            {sortedAssignments.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '48px 0' }}>
                <span className="material-symbols-outlined" style={{ fontSize: '48px', color: 'var(--text-muted)', opacity: 0.3 }}>task</span>
                <p className="text-sm text-muted mt-4">No assignments yet. Click "Add Assignment" to get started.</p>
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '12px' }}>
                {sortedAssignments.map(task => {
                  const daysUntil = getDaysUntil(task.due);
                  return (
                    <div 
                      key={task.id} 
                      className="card stat-card stat-card-clickable"
                      onClick={() => openModal(task.id)}
                      style={{ 
                        padding: '16px', 
                        cursor: 'pointer', 
                        opacity: task.completed ? 0.5 : 1,
                        borderLeft: task.completed ? '3px solid var(--success)' : `3px solid ${daysUntil <= 3 ? 'var(--danger)' : daysUntil <= 7 ? 'var(--warning)' : 'var(--primary)'}`
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <span className="badge badge-blue text-xs">{task.course}</span>
                        <button 
                          onClick={(e) => toggleComplete(task.id, e)}
                          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
                          title={task.completed ? 'Mark incomplete' : 'Mark complete'}
                        >
                          <span className="material-symbols-outlined" style={{ fontSize: '20px', color: task.completed ? 'var(--success)' : 'var(--text-muted)' }}>
                            {task.completed ? 'check_circle' : 'radio_button_unchecked'}
                          </span>
                        </button>
                      </div>
                      <h4 style={{ margin: '8px 0 4px 0', fontSize: '14px', textDecoration: task.completed ? 'line-through' : 'none' }}>{task.title}</h4>
                      {task.notes && (
                        <p className="text-xs text-muted" style={{ marginBottom: '8px', lineHeight: 1.4 }}>
                          {task.notes.length > 80 ? task.notes.substring(0, 80) + '...' : task.notes}
                        </p>
                      )}
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px' }}>
                        <div className="text-xs text-muted" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>calendar_today</span>
                          <span>{task.due}</span>
                        </div>
                        {!task.completed && (
                          <span className={`assignment-priority ${getPriorityClass(daysUntil)}`}>
                            {getPriorityLabel(daysUntil)}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Assignment Modal */}
      {modalOpen && (
        <div className="modal-overlay active" onClick={(e) => e.target.classList.contains('modal-overlay') && closeModal()}>
          <div className="modal-card" style={{ maxWidth: '500px' }}>
            <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="card-title">{editingId ? 'Edit Assignment' : 'Add Assignment'}</span>
              <button onClick={closeModal} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="card-body mt-4">
              <form className="student-form" onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div className="form-group">
                  <label>Assignment Title</label>
                  <input type="text" required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} placeholder="e.g. Homework 1" />
                </div>
                <div className="form-group">
                  <label>Course</label>
                  <select value={formData.course} onChange={e => setFormData({...formData, course: e.target.value})}>
                    <option value="General Tasks">General Tasks</option>
                    {courses.map(c => <option key={c.code} value={c.code}>{c.code} - {c.name}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label>Due Date</label>
                  <input type="date" required value={formData.due} onChange={e => setFormData({...formData, due: e.target.value})} />
                </div>
                <div className="form-group mt-2">
                  <label>Detailed Notes</label>
                  <textarea rows="4" value={formData.notes} onChange={e => setFormData({...formData, notes: e.target.value})} placeholder="Add detailed notes, links, or context here..."></textarea>
                </div>
                <div className="form-group mt-2" style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '8px' }}>
                  <input type="checkbox" checked={formData.completed} onChange={e => setFormData({...formData, completed: e.target.checked})} style={{ margin: 0 }} />
                  <label style={{ margin: 0 }}>Mark as Completed</label>
                </div>
                <div className="form-actions mt-4" style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                  {editingId && <button type="button" className="btn btn-danger" onClick={handleDelete}>Delete</button>}
                  <button type="button" className="btn btn-secondary" onClick={closeModal}>Cancel</button>
                  <button type="submit" className="btn btn-primary">Save Assignment</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Course Edit/Add Modal */}
      {courseModalOpen && (
        <div className="modal-overlay active" onClick={(e) => e.target.classList.contains('modal-overlay') && closeCourseModal()}>
          <div className="modal-card" style={{ maxWidth: '500px' }}>
            <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="card-title">{editingCourse ? 'Edit Course' : 'Add Course'}</span>
              <button onClick={closeCourseModal} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="card-body mt-4">
              <form className="student-form" onSubmit={handleSaveCourse} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div className="form-group">
                  <label>Course Code</label>
                  <input type="text" required value={courseForm.code} onChange={e => setCourseForm({...courseForm, code: e.target.value})} placeholder="e.g. CS 381" disabled={!!editingCourse} />
                </div>
                <div className="form-group">
                  <label>Course Name</label>
                  <input type="text" required value={courseForm.name} onChange={e => setCourseForm({...courseForm, name: e.target.value})} placeholder="e.g. Data Structures" />
                </div>
                <div className="form-group">
                  <label>Professor</label>
                  <input type="text" value={courseForm.prof} onChange={e => setCourseForm({...courseForm, prof: e.target.value})} placeholder="e.g. Dr. Smith" />
                </div>
                <div className="form-group">
                  <label>Location</label>
                  <input type="text" value={courseForm.loc} onChange={e => setCourseForm({...courseForm, loc: e.target.value})} placeholder="e.g. Rawls Hall 2020" />
                </div>
                <div className="form-group">
                  <label>Schedule</label>
                  <input type="text" value={courseForm.schedule} onChange={e => setCourseForm({...courseForm, schedule: e.target.value})} placeholder="e.g. Mon/Wed 1:30 PM - 2:45 PM" />
                </div>
                <div className="form-group">
                  <label>Credits</label>
                  <input type="number" min="1" max="6" value={courseForm.credits} onChange={e => setCourseForm({...courseForm, credits: parseInt(e.target.value) || 3})} />
                </div>
                <div className="form-actions mt-4" style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                  {editingCourse && <button type="button" className="btn btn-danger" onClick={handleDeleteCourse}>Delete Course</button>}
                  <button type="button" className="btn btn-secondary" onClick={closeCourseModal}>Cancel</button>
                  <button type="submit" className="btn btn-primary">{editingCourse ? 'Save Changes' : 'Add Course'}</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
