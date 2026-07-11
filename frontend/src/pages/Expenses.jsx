import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { BUDGET_ITEMS } from '../data/budgetItems';

const RENT_STATION21 = 790;
const UTILITIES = 60;
const MONTHLY_LIMIT = 1000;

export default function Expenses() {
  const { data, loading, saveData } = useData();

  const [formData, setFormData] = useState({
    desc: '', amount: '', category: 'academic', date: new Date().toISOString().split('T')[0]
  });

  if (loading) return <div style={{ padding: '2rem' }}>Loading Expenses...</div>;

  const expenses = data.expenses || [];
  const groceryQuantities = data.quantities || BUDGET_ITEMS.reduce((acc, item) => {
    acc[item.id] = item.defaultQty;
    return acc;
  }, {});

  const handleAddExpense = (e) => {
    e.preventDefault();
    if (!formData.desc || !formData.amount) return;

    const newExpense = {
      id: `exp-${Date.now()}`,
      desc: formData.desc,
      amount: parseFloat(formData.amount),
      category: formData.category,
      date: formData.date
    };

    const updated = [...expenses, newExpense];
    saveData('expenses', updated);

    setFormData({
      desc: '', amount: '', category: 'academic', date: new Date().toISOString().split('T')[0]
    });
  };

  const handleDeleteExpense = (id) => {
    if (window.confirm("Delete this expense?")) {
      const updated = expenses.filter(e => e.id !== id);
      saveData('expenses', updated);
    }
  };

  const handleUpdateGroceryQty = (itemId, qty) => {
    const updated = { ...groceryQuantities, [itemId]: Math.max(0, qty) };
    saveData('quantities', updated);
  };

  const handleResetLedger = () => {
    if (window.confirm("Reset all variable expenses?")) {
      saveData('expenses', []);
    }
  };

  // Calculations
  const variableTotal = expenses.reduce((sum, e) => sum + e.amount, 0);

  const groceryTotal = BUDGET_ITEMS.reduce((sum, item) => {
    const qty = groceryQuantities[item.id] !== undefined ? groceryQuantities[item.id] : item.defaultQty;
    return sum + (item.price * qty);
  }, 0);

  const overallTotal = RENT_STATION21 + UTILITIES + groceryTotal + variableTotal;
  const progressPercent = Math.min(100, (overallTotal / MONTHLY_LIMIT) * 100);

  const groceryProgressPercent = Math.min(100, (groceryTotal / 200) * 100);

  const getCategoryBadge = (category) => {
    switch (category) {
      case 'academic': return 'badge-blue';
      case 'dining': return 'badge-gold';
      case 'transport': return 'badge-purple';
      default: return 'badge-green';
    }
  };

  return (
    <>
      <header className="main-header">
        <div className="header-title">
          <h2>Expense Ledger</h2>
          <p className="text-muted">Manage your monthly budget, fixed rent, groceries, and variable expenses.</p>
        </div>
      </header>

      <div className="content-viewport" style={{ overflowY: 'auto', padding: '24px' }}>

        {/* Budget Summary Card */}
        <div className="card mb-6">
          <div className="card-header-bold justify-between" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h3>Total Student Monthly Finances</h3>
              <span className="text-xs text-muted">Rent at Station 21 ($790) + Utilities ($60) + Grocery Budget + Variable Spending.</span>
            </div>
            <div style={{ textAlign: 'right' }}>
              <span className="text-sm">Monthly Goal Limit: <strong>${MONTHLY_LIMIT}</strong></span>
              <div className="badge badge-gold" style={{ marginLeft: '12px' }}>Total Spend: ${overallTotal.toFixed(2)}</div>
            </div>
          </div>
          <div className="card-body mt-4">
            <div className="progress-bar-container large" style={{ background: 'var(--border)', borderRadius: '999px', height: '12px', overflow: 'hidden' }}>
              <div className="progress-bar bg-blue" style={{ width: `${progressPercent}%`, height: '100%', background: 'var(--primary)', transition: 'width 0.3s' }}></div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px', fontSize: '12px' }}>
              <span className={overallTotal > MONTHLY_LIMIT ? "text-red" : "text-green"}>
                {overallTotal > MONTHLY_LIMIT ? "Over Budget Limit!" : "Under monthly allowance"}
              </span>
              <span className="font-bold">${overallTotal.toFixed(2)} / ${MONTHLY_LIMIT}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-3-1">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            
            {/* Variable Spending Ledger */}
            <div className="card">
              <div className="card-header-bold justify-between" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3>Variable Spending Ledger</h3>
                <button className="btn btn-secondary btn-sm" onClick={handleResetLedger}>Reset Ledger</button>
              </div>
              <div className="card-body">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '16px' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', paddingBottom: '8px', borderBottom: '1px solid var(--border)', fontWeight: '600', fontSize: '13px' }}>
                    <span>Item Description</span>
                    <span style={{ textAlign: 'center' }}>Category</span>
                    <span style={{ textAlign: 'center' }}>Date</span>
                    <span style={{ textAlign: 'right' }}>Amount</span>
                  </div>
                  {expenses.length === 0 ? (
                    <p className="text-sm text-muted text-center py-4">No variable expenses logged yet.</p>
                  ) : (
                    [...expenses].sort((a,b) => new Date(b.date) - new Date(a.date)).map(exp => (
                      <div key={exp.id} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid var(--border)', fontSize: '13px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <button 
                            onClick={() => handleDeleteExpense(exp.id)} 
                            style={{ 
                              border: 'none', 
                              background: 'none', 
                              color: 'var(--text-muted)', 
                              cursor: 'pointer', 
                              padding: 0,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              transition: 'color var(--transition-fast)'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.color = 'var(--danger)'}
                            onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
                            title="Delete item"
                          >
                            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>delete</span>
                          </button>
                          <span>{exp.desc}</span>
                        </div>
                        <span className={`badge ${getCategoryBadge(exp.category)}`} style={{ margin: '0 auto', fontSize: '10px' }}>
                          {exp.category}
                        </span>
                        <span style={{ textAlign: 'center', color: 'var(--text-muted)' }}>{exp.date}</span>
                        <strong style={{ textAlign: 'right', color: 'var(--warning)' }}>${exp.amount.toFixed(2)}</strong>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>

            {/* Grocery Budget Calculator */}
            <div className="card">
              <div className="card-header-bold justify-between" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3>Monthly Grocery Budget Calculator</h3>
                  <span className="text-xs text-muted">Adjust item quantities to recalculate monthly food budget.</span>
                </div>
                <div>
                  <span className="badge badge-green">Total: ${groceryTotal.toFixed(2)}/mo</span>
                </div>
              </div>
              <div className="card-body">
                <div className="progress-bar-container large mt-4" style={{ background: 'var(--border)', borderRadius: '999px', height: '12px', overflow: 'hidden' }}>
                  <div className="progress-bar bg-green" style={{ width: `${groceryProgressPercent}%`, height: '100%', background: 'var(--success)', transition: 'width 0.3s' }}></div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px', fontSize: '12px' }}>
                  <span className={groceryTotal > 200 ? "text-red" : "text-green"}>
                    {groceryTotal > 200 ? "Over $200 Budget Limit!" : "Within target range ($150-$200)"}
                  </span>
                  <span className="font-bold">${groceryTotal.toFixed(2)} / $200</span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '24px' }}>
                  {BUDGET_ITEMS.map(item => {
                    const qty = groceryQuantities[item.id] !== undefined ? groceryQuantities[item.id] : item.defaultQty;
                    return (
                      <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px', background: 'var(--card-hover)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)' }}>
                        <div>
                          <strong>{item.name}</strong>
                          <div className="text-xs text-muted">{item.store} • ${item.price.toFixed(2)} / {item.unit}</div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <input 
                            type="number" 
                            value={qty} 
                            onChange={e => handleUpdateGroceryQty(item.id, parseInt(e.target.value) || 0)} 
                            style={{ width: '60px', padding: '4px', textAlign: 'center', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', background: 'var(--card)' }}
                          />
                          <strong style={{ width: '80px', textAlign: 'right' }}>${(item.price * qty).toFixed(2)}</strong>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Add Variable Expense Form */}
          <div className="card">
            <div className="card-header-bold">
              <h3>Add Variable Expense</h3>
            </div>
            <form className="student-form mt-4" onSubmit={handleAddExpense} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div className="form-group">
                <label>Description</label>
                <input 
                  type="text" 
                  required 
                  placeholder="e.g. Boba tea at PMU" 
                  value={formData.desc} 
                  onChange={e => setFormData({ ...formData, desc: e.target.value })} 
                />
              </div>
              <div className="form-group">
                <label>Amount ($)</label>
                <input 
                  type="number" 
                  step="0.01" 
                  required 
                  placeholder="e.g. 7.50" 
                  value={formData.amount} 
                  onChange={e => setFormData({ ...formData, amount: e.target.value })} 
                />
              </div>
              <div className="form-group">
                <label>Category</label>
                <select 
                  value={formData.category} 
                  onChange={e => setFormData({ ...formData, category: e.target.value })}
                >
                  <option value="academic">Academic / Supplies</option>
                  <option value="dining">Dining Out / Boba</option>
                  <option value="transport">Transport / Rideshare</option>
                  <option value="misc">Miscellaneous</option>
                </select>
              </div>
              <div className="form-group">
                <label>Date</label>
                <input 
                  type="date" 
                  required 
                  value={formData.date} 
                  onChange={e => setFormData({ ...formData, date: e.target.value })} 
                />
              </div>
              <button type="submit" className="btn btn-primary mt-4" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                <span className="material-symbols-outlined">payments</span>
                <span>Add Expense</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
