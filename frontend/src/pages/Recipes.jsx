import React, { useState } from 'react';
import { RECIPES } from '../data/recipes';

const DIET_FILTERS = [
  { key: 'all', label: 'All Diets' },
  { key: 'vegetarian', label: 'Vegetarian' },
  { key: 'egg-chicken', label: 'Non-Veg' }
];

export default function Recipes() {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [dietFilter, setDietFilter] = useState('all');
  const [expandedId, setExpandedId] = useState(null);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const filtered = RECIPES.filter(r => {
    const matchesSearch = r.name.toLowerCase().includes(search.toLowerCase()) || 
                          r.desc.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || r.category === categoryFilter;
    const matchesDiet = dietFilter === 'all' || r.diet === dietFilter;
    return matchesSearch && matchesCategory && matchesDiet;
  });

  return (
    <>
      <header className="main-header">
        <div className="header-title">
          <h2>Recipe Book</h2>
          <p className="text-muted">{RECIPES.length} high-protein meals optimized for budget & student life.</p>
        </div>
      </header>
      
      <div className="content-viewport" style={{ overflowY: 'auto', padding: '24px' }}>
        
        {/* Filters Bar */}
        <div className="card mb-6" style={{ padding: '16px 20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            {/* Search */}
            <div style={{ position: 'relative', flexGrow: 1, minWidth: '200px' }}>
              <span className="material-symbols-outlined" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', fontSize: '18px', pointerEvents: 'none' }}>search</span>
              <input 
                type="text" 
                placeholder="Search recipes..." 
                value={search} 
                onChange={e => setSearch(e.target.value)} 
                style={{ 
                  width: '100%', padding: '8px 12px 8px 36px', 
                  background: 'var(--input)', border: '1px solid var(--input-border)', 
                  borderRadius: 'var(--radius-md)', color: 'var(--text)', 
                  fontFamily: 'var(--font-sans)', fontSize: '13px', outline: 'none' 
                }}
              />
            </div>

            {/* Meal type pills */}
            <div className="filter-pills">
              <button className={`filter-pill ${categoryFilter === 'all' ? 'active' : ''}`} onClick={() => setCategoryFilter('all')}>All Meals</button>
              <button className={`filter-pill ${categoryFilter === 'breakfast' ? 'active' : ''}`} onClick={() => setCategoryFilter('breakfast')}>Breakfast</button>
              <button className={`filter-pill ${categoryFilter === 'lunch' ? 'active' : ''}`} onClick={() => setCategoryFilter('lunch')}>Lunch</button>
              <button className={`filter-pill ${categoryFilter === 'dinner' ? 'active' : ''}`} onClick={() => setCategoryFilter('dinner')}>Dinner</button>
            </div>

            {/* Diet type pills */}
            <div className="filter-pills">
              {DIET_FILTERS.map(d => (
                <button key={d.key} className={`filter-pill ${dietFilter === d.key ? 'active' : ''}`} onClick={() => setDietFilter(d.key)}>
                  {d.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results count */}
        <div className="mb-4">
          <span className="text-xs text-muted">{filtered.length} recipe{filtered.length !== 1 ? 's' : ''} found</span>
        </div>

        {/* Recipe cards list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {filtered.map(recipe => {
            const isExpanded = expandedId === recipe.id;
            return (
              <div key={recipe.id} className="recipe-detail-card">
                <div className="recipe-detail-header" onClick={() => toggleExpand(recipe.id)}>
                  <div style={{ flexGrow: 1, paddingRight: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                      <h4 style={{ margin: 0, fontSize: '15px', fontWeight: '700' }}>{recipe.name}</h4>
                      <span className="badge badge-blue" style={{ fontSize: '10px' }}>{recipe.categoryLabel}</span>
                      <span className="badge badge-gold" style={{ fontSize: '10px' }}>{recipe.dietLabel}</span>
                    </div>
                    <p className="text-sm text-muted" style={{ margin: '4px 0 0', lineHeight: 1.5 }}>{recipe.desc}</p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '24px', flexShrink: 0 }}>
                    <div style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                      <span className="font-bold text-green" style={{ display: 'block', fontSize: '14px' }}>{recipe.protein}g Protein</span>
                      <span className="text-xs text-muted" style={{ display: 'block' }}>{recipe.calories} kcal • ${recipe.cost.toFixed(2)} • {recipe.time}</span>
                    </div>
                    <span className="material-symbols-outlined text-muted" style={{ transition: 'transform 0.2s', transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                      expand_more
                    </span>
                  </div>
                </div>

                {isExpanded && (
                  <div className="recipe-detail-body">
                    <div className="grid grid-2 mt-4" style={{ gap: '24px' }}>
                      <div>
                        <h5 className="font-semibold text-sm mb-2" style={{ borderBottom: '1px solid var(--border)', paddingBottom: '4px' }}>Ingredients</h5>
                        <ul className="recipe-ingredient-list">
                          {recipe.ingredients.map((ing, idx) => (
                            <li key={idx}>
                              <span>{ing.name}</span>
                              <strong className="text-muted">{ing.amount}</strong>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h5 className="font-semibold text-sm mb-2" style={{ borderBottom: '1px solid var(--border)', paddingBottom: '4px' }}>Preparation Steps</h5>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                          {recipe.steps.map((step, idx) => (
                            <div key={idx} className="recipe-step">
                              <div className="recipe-step-number">{idx + 1}</div>
                              <div>{step}</div>
                            </div>
                          ))}
                        </div>
                        {recipe.efficiencyTip && (
                          <div className="recipe-efficiency-tip">
                            <strong>Smart Tip: </strong>{recipe.efficiencyTip}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: '48px 0' }}>
              <span className="material-symbols-outlined" style={{ fontSize: '48px', color: 'var(--text-muted)', opacity: 0.3 }}>search_off</span>
              <p className="text-muted text-sm mt-4">No recipes found matching your filters.</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
