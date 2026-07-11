import React from 'react';
import { useData } from '../context/DataContext';
import { RECIPES } from '../data/recipes';
import { BUDGET_ITEMS } from '../data/budgetItems';

const STORES = ["Fresh Thyme", "Pay-Less", "Masala Grocery"];

export default function Groceries() {
  const { data, loading, saveData } = useData();

  if (loading) return <div style={{ padding: '2rem' }}>Loading Grocery List...</div>;

  const planner = data.planner || {};
  const checkedGroceries = data.groceries_checked || {};

  const findStapleItem = (ingName) => {
    const n = ingName.toLowerCase();
    if (n.includes("egg"))           return BUDGET_ITEMS.find(i => i.id === "eggs");
    if (n.includes("greek yogurt"))  return BUDGET_ITEMS.find(i => i.id === "greek-yogurt");
    if (n.includes("tofu"))          return BUDGET_ITEMS.find(i => i.id === "tofu");
    if (n.includes("paneer"))        return BUDGET_ITEMS.find(i => i.id === "paneer");
    if (n.includes("chicken"))       return BUDGET_ITEMS.find(i => i.id === "rotisserie-chicken");
    if (n.includes("oat"))           return BUDGET_ITEMS.find(i => i.id === "oats");
    if (n.includes("pasta") && n.includes("wheat")) return BUDGET_ITEMS.find(i => i.id === "whole-pasta");
    if (n.includes("marinara") || n.includes("safe") || n.includes("sauce")) return BUDGET_ITEMS.find(i => i.id === "marinara");
    if (n.includes("rice"))          return BUDGET_ITEMS.find(i => i.id === "basmati-rice");
    if (n.includes("chickpea"))      return BUDGET_ITEMS.find(i => i.id === "canned-chickpeas");
    if (n.includes("coconut milk"))  return BUDGET_ITEMS.find(i => i.id === "coconut-milk");
    if (n.includes("spinach"))       return BUDGET_ITEMS.find(i => i.id === "spinach");
    if (n.includes("veggie") || n.includes("vegetables")) return BUDGET_ITEMS.find(i => i.id === "frozen-veggies");
    if (n.includes("banana"))        return BUDGET_ITEMS.find(i => i.id === "bananas");
    if (n.includes("onion") || n.includes("potato")) return BUDGET_ITEMS.find(i => i.id === "onions-potatoes");
    if (n.includes("milk"))          return BUDGET_ITEMS.find(i => i.id === "milk");
    if (n.includes("peanut butter")) return BUDGET_ITEMS.find(i => i.id === "peanut-butter");
    return null;
  };

  const getIngredientFraction = (amount, id) => {
    const a = amount.toLowerCase();
    if (id === "eggs")          return a.includes("3") ? 3/18 : 1/18;
    if (id === "greek-yogurt")  return a.includes("1/2") ? 0.125 : a.includes("1/3") ? 0.08 : 0.05;
    if (id === "tofu")          return 0.5;
    if (id === "paneer")        return 0.25;
    if (id === "rotisserie-chicken") return 0.25;
    if (id === "oats")          return 0.03;
    if (id === "whole-pasta")   return 0.125;
    if (id === "marinara")      return 0.16;
    if (id === "basmati-rice")  return 0.01;
    if (id === "canned-chickpeas") return 0.5;
    if (id === "coconut-milk")  return 0.25;
    if (id === "spinach")       return 0.1;
    if (id === "frozen-veggies")return 0.08;
    if (id === "bananas")       return 0.2;
    if (id === "onions-potatoes") return 0.1;
    if (id === "milk")          return a.includes("1/2") ? 0.03 : 0.06;
    if (id === "peanut-butter") return 0.03;
    return 0.1;
  };

  // Compute daily meals
  const mealCounts = {};
  Object.keys(planner).forEach(day => {
    ["breakfast", "lunch", "dinner"].forEach(meal => {
      const id = planner[day]?.[meal];
      if (id) mealCounts[id] = (mealCounts[id] || 0) + 1;
    });
  });

  // Aggregate ingredients
  const gathered = {};
  Object.keys(mealCounts).forEach(recipeId => {
    const count = mealCounts[recipeId];
    const recipe = RECIPES.find(r => r.id === recipeId);
    if (!recipe) return;

    recipe.ingredients.forEach(ing => {
      const staple = findStapleItem(ing.name);
      if (staple) {
        const fraction = getIngredientFraction(ing.amount, staple.id);
        gathered[staple.id] = (gathered[staple.id] || 0) + (fraction * count);
      }
    });
  });

  const toggleCheck = (itemId) => {
    const updated = {
      ...checkedGroceries,
      [itemId]: !checkedGroceries[itemId]
    };
    saveData('groceries_checked', updated);
  };

  const resetList = () => {
    saveData('groceries_checked', {});
  };

  return (
    <>
      <header className="main-header">
        <div className="header-title">
          <h2>Grocery List</h2>
          <p className="text-muted">Auto-generated checklist based on your weekly meals.</p>
        </div>
      </header>

      <div className="content-viewport" style={{ overflowY: 'auto', padding: '24px' }}>
        <div className="grid grid-3-1">
          <div className="card">
            <div className="card-header-bold justify-between" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3>Weekly Groceries Checklist</h3>
              <button className="btn btn-secondary btn-sm" onClick={resetList}>
                <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>restart_alt</span>
                <span>Reset List</span>
              </button>
            </div>
            <div className="card-body">
              {Object.keys(gathered).length === 0 ? (
                <p className="text-sm text-muted text-center py-8">
                  Your Weekly Planner is empty. Add meals to see your groceries list automatically populate!
                </p>
              ) : (
                STORES.map(store => {
                  const storeItems = BUDGET_ITEMS.filter(item => item.store === store && gathered[item.id] !== undefined);
                  if (storeItems.length === 0) return null;

                  const storeIcon = store === "Fresh Thyme" ? "directions_walk" : store === "Pay-Less" ? "directions_bus" : "lunch_dining";

                  return (
                    <div key={store} className="grocery-store-section mb-6">
                      <div className="grocery-store-title" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                        <span className="material-symbols-outlined text-gold">{storeIcon}</span>
                        <strong style={{ fontSize: '16px' }}>{store} Group</strong>
                      </div>

                      <div className="grocery-checklist" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {storeItems.map(item => {
                          const totalNeeded = gathered[item.id];
                          const quantityToBuy = Math.ceil(totalNeeded);
                          const isChecked = !!checkedGroceries[item.id];

                          return (
                            <div 
                              key={item.id} 
                              style={{ 
                                display: 'flex', 
                                alignItems: 'center', 
                                gap: '12px', 
                                padding: '8px 12px', 
                                background: 'var(--card)', 
                                borderRadius: 'var(--radius-sm)',
                                border: '1px solid var(--border)',
                                opacity: isChecked ? 0.6 : 1
                              }}
                            >
                              <input 
                                type="checkbox" 
                                checked={isChecked} 
                                onChange={() => toggleCheck(item.id)} 
                              />
                              <div style={{ flexGrow: 1, textDecoration: isChecked ? 'line-through' : 'none' }}>
                                <span>{item.name}</span>
                               <span className="text-xs text-muted" style={{ marginLeft: '8px' }}>
                                  (Need: {quantityToBuy} {item.unit})
                                </span>
                              </div>
                              <strong style={{ color: 'var(--success)' }}>
                                ${(item.price * quantityToBuy).toFixed(2)}
                              </strong>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          <div className="card">
            <div className="card-header-bold">
              <h3>Grocery Efficiency Guide</h3>
            </div>
            <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <p className="text-sm text-muted">Optimize your shopping by buying ingredients that span multiple recipes:</p>
              <div className="efficiency-item">
                <strong>Greek Yogurt (Bulk Tub)</strong>
                <p className="text-xs text-muted mt-1">Used in oats, high-protein pasta sauce, or as a side for Paneer wraps.</p>
              </div>
              <div className="efficiency-item">
                <strong>Spinach (Large Tub)</strong>
                <p className="text-xs text-muted mt-1">Sautéed into masala oats, pasta sauce, scrambles, or paneer tikka.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
