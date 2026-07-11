import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { DataProvider } from './context/DataContext';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Academics from './pages/Academics';
import JobTracker from './pages/JobTracker';
import Recipes from './pages/Recipes';
import MealPlanner from './pages/MealPlanner';
import Groceries from './pages/Groceries';
import Calendar from './pages/Calendar';
import Expenses from './pages/Expenses';

export default function App() {
  return (
    <DataProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="planner" element={<MealPlanner />} />
            <Route path="recipes" element={<Recipes />} />
            <Route path="groceries" element={<Groceries />} />
            <Route path="academics" element={<Academics />} />
            <Route path="calendar" element={<Calendar />} />
            <Route path="expenses" element={<Expenses />} />
            <Route path="jobs" element={<JobTracker />} />
            <Route path="*" element={<div style={{padding: '2rem'}}>Page under construction...</div>} />
          </Route>
        </Routes>
      </BrowserRouter>
    </DataProvider>
  );
}
