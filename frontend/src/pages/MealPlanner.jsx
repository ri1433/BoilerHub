import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { RECIPES } from '../data/recipes';

const DAYS_OF_WEEK = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export default function MealPlanner() {
  const { data, loading, saveData } = useData();
  const [modalOpen, setModalOpen] = useState(false);
  const [activeSlot, setActiveSlot] = useState(null); // { day, mealType }
  const [cookOnceEatTwice, setCookOnceEatTwice] = useState(true);

  if (loading) return <div style={{ padding: '2rem' }}>Loading Meal Planner...</div>;

  const planner = data.planner || {};

  const handleOpenSelector = (day, mealType) => {
    setActiveSlot({ day, mealType });
    setModalOpen(true);
  };

  const handleSelectRecipe = (recipeId) => {
    if (!activeSlot) return;
    const { day, mealType } = activeSlot;

    // Update planner state
    const updatedPlanner = { ...planner };
    if (!updatedPlanner[day]) {
      updatedPlanner[day] = { breakfast: null, lunch: null, dinner: null };
    }
    updatedPlanner[day][mealType] = recipeId;

    // Cook once eat twice logic
    if (cookOnceEatTwice && mealType === "dinner") {
      const dayIdx = DAYS_OF_WEEK.indexOf(day);
      if (dayIdx !== -1 && dayIdx < 6) {
        const nextDay = DAYS_OF_WEEK[dayIdx + 1];
        if (!updatedPlanner[nextDay]) {
          updatedPlanner[nextDay] = { breakfast: null, lunch: null, dinner: null };
        }
        updatedPlanner[nextDay].lunch = recipeId;
      }
    }

    saveData('planner', updatedPlanner);
    setModalOpen(false);
    setActiveSlot(null);
  };

  const handleClearSlot = () => {
    if (!activeSlot) return;
    const { day, mealType } = activeSlot;

    const updatedPlanner = { ...planner };
    if (updatedPlanner[day]) {
      updatedPlanner[day][mealType] = null;
    }

    saveData('planner', updatedPlanner);
    setModalOpen(false);
    setActiveSlot(null);
  };

  const handleClearAll = () => {
    if (window.confirm("Are you sure you want to reset your weekly plan?")) {
      saveData('planner', {});
    }
  };

  const getRecipe = (recipeId) => RECIPES.find(r => r.id === recipeId);

  const calculateDailyProtein = (day) => {
    const dayPlan = planner[day] || {};
    return ["breakfast", "lunch", "dinner"].reduce((total, mealType) => {
      const recipe = getRecipe(dayPlan[mealType]);
      return total + (recipe ? recipe.protein : 0);
    }, 0);
  };

  return (
    <>
      <header className="main-header">
        <div className="header-title">
          <h2>Meal Planner</h2>
          <p className="text-muted">Plan your meals and track daily protein goals.</p>
        </div>
      </header>

      <div className="content-viewport" style={{ overflowY: 'auto', padding: '24px' }}>

      <section className="tab-pane active" style={{ display: 'block' }}>
        <div className="planner-controls card p-4 mb-6">
          <div className="flex-row justify-between align-center flex-wrap gap-4" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div className="flex-column" style={{ display: 'flex', flexDirection: 'column' }}>
              <span className="text-sm text-muted">PLANNER SETTING</span>
              <label className="switch-container mt-1" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <input 
                  type="checkbox" 
                  checked={cookOnceEatTwice} 
                  onChange={e => setCookOnceEatTwice(e.target.checked)} 
                />
                <span className="switch-label">
                  <strong>Cook Once, Eat Twice</strong> (Dinner leftovers update next day's Lunch)
                </span>
              </label>
            </div>
            <div className="flex-row gap-2" style={{ display: 'flex', gap: '8px' }}>
              <button className="btn btn-secondary btn-sm" onClick={handleClearAll}>
                <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>delete</span>
                <span>Reset Plan</span>
              </button>
            </div>
          </div>
        </div>

        <div className="planner-grid-wrapper">
          <div className="planner-grid">
            <div className="planner-grid-header">
              <div className="day-col-header">Day</div>
              <div className="meal-col-header">Breakfast (Morning)</div>
              <div className="meal-col-header">Lunch (Leftovers / Quick)</div>
              <div className="meal-col-header">Dinner (Evening Cook)</div>
              <div className="day-stats-header">Daily Protein</div>
            </div>

            {DAYS_OF_WEEK.map(day => {
              const dayPlan = planner[day] || {};
              const dailyProtein = calculateDailyProtein(day);
              const proteinColor = dailyProtein >= 80 ? "text-green" : dailyProtein >= 50 ? "text-gold" : "text-red";

              return (
                <div key={day} className="planner-grid-row">
                  <div className="planner-day-col">
                    <span className="planner-day-name">{day}</span>
                    <span className="planner-day-sub">Fall 2026</span>
                  </div>

                  {["breakfast", "lunch", "dinner"].map(mealType => {
                    const recipeId = dayPlan[mealType];
                    const recipe = getRecipe(recipeId);

                    return (
                      <div 
                        key={mealType} 
                        className="planner-meal-slot"
                        onClick={() => handleOpenSelector(day, mealType)}
                        style={{ cursor: 'pointer' }}
                      >
                        {recipe ? (
                          <>
                            <div className="planner-meal-title text-sm">{recipe.name}</div>
                            <div className="flex-row justify-between align-center mt-1" style={{ display: 'flex', justifyContent: 'space-between' }}>
                              <span className="planner-meal-protein">{recipe.protein}g Protein</span>
                            </div>
                          </>
                        ) : (
                          <div className="planner-meal-empty text-muted" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <span className="material-symbols-outlined">add_circle</span>
                            <span>Add Meal</span>
                          </div>
                        )}
                      </div>
                    );
                  })}

                  <div className="planner-day-protein-col">
                    <span className={`planner-day-protein-val ${proteinColor}`}>{dailyProtein}g</span>
                    <span className="text-xs text-muted">Protein</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>

    {/* Modal for selecting recipe */}
    {modalOpen && (
      <div className="modal-overlay active" onClick={(e) => e.target.classList.contains('modal-overlay') && setModalOpen(false)}>
        <div className="modal-card" style={{ maxWidth: '500px' }}>
          <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="card-title">Select Recipe ({activeSlot?.mealType})</span>
            <button className="modal-close" onClick={() => setModalOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>
          <div className="card-body mt-4">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {RECIPES.map(r => (
                <button 
                  key={r.id} 
                  className="btn btn-secondary w-100 justify-start" 
                  onClick={() => handleSelectRecipe(r.id)}
                  style={{ padding: '12px', textAlign: 'left' }}
                >
                  <strong>{r.name}</strong> ({r.protein}g Protein)
                </button>
              ))}
              <button 
                className="btn btn-danger w-100 mt-4" 
                onClick={handleClearSlot}
              >
                Clear Slot
              </button>
            </div>
          </div>
        </div>
      </div>
    )}
  </>
);
}
