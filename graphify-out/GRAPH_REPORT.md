# Graph Report - .  (2026-07-10)

## Corpus Check
- Corpus is ~37,872 words - fits in a single context window. You may not need a graph.

## Summary
- 208 nodes · 425 edges · 12 communities
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Frontend Shell & Layout
- App State Management
- Python Backend Server
- Calendar & Time Workflows
- Job Scraping Scripts
- Vite Node Dependencies
- Job Management UI
- Budget & Groceries
- Meal & Nutrition Planner
- Linting Configuration
- Notification Engine

## God Nodes (most connected - your core abstractions)
1. `updateDashboardStats()` - 23 edges
2. `BoilerHubHandler` - 21 edges
3. `saveAllState()` - 17 edges
4. `useData()` - 15 edges
5. `switchTab()` - 10 edges
6. `renderVisualCalendar()` - 10 edges
7. `renderGroceryChecklist()` - 9 edges
8. `renderPlanner()` - 8 edges
9. `selectMealForPlanner()` - 8 edges
10. `handleCSVImport()` - 8 edges

## Surprising Connections (you probably didn't know these)
- `Academics()` --calls--> `useData()`  [EXTRACTED]
  BoilerHub/frontend/src/pages/Academics.jsx → BoilerHub/frontend/src/context/DataContext.jsx
- `Calendar()` --calls--> `useData()`  [EXTRACTED]
  BoilerHub/frontend/src/pages/Calendar.jsx → BoilerHub/frontend/src/context/DataContext.jsx
- `Dashboard()` --calls--> `useData()`  [EXTRACTED]
  BoilerHub/frontend/src/pages/Dashboard.jsx → BoilerHub/frontend/src/context/DataContext.jsx
- `Expenses()` --calls--> `useData()`  [EXTRACTED]
  BoilerHub/frontend/src/pages/Expenses.jsx → BoilerHub/frontend/src/context/DataContext.jsx
- `Groceries()` --calls--> `useData()`  [EXTRACTED]
  BoilerHub/frontend/src/pages/Groceries.jsx → BoilerHub/frontend/src/context/DataContext.jsx

## Import Cycles
- None detected.

## Communities (12 total, 0 thin omitted)

### Community 0 - "Frontend Shell & Layout"
Cohesion: 0.12
Nodes (21): App(), Layout(), Sidebar(), DataContext, DataProvider(), useData(), BUDGET_ITEMS, RECIPES (+13 more)

### Community 1 - "App State Management"
Cohesion: 0.07
Nodes (25): assignmentsState, budgetItems, buildInlineCSV(), calendarEventsState, checkedGroceries, coursesState, customQuantities, daysOfWeek (+17 more)

### Community 2 - "Python Backend Server"
Cohesion: 0.17
Nodes (5): BoilerHubHandler, load_all_data(), load_cops_applications(), load_pdf_index(), save_key()

### Community 3 - "Calendar & Time Workflows"
Cohesion: 0.17
Nodes (25): compareTimes(), getDayOfWeekFromDateString(), getTodayName(), handleAddAssignment(), handleAddCalendarEvent(), handleAddCourse(), handleAddExpense(), handleClearCompletedAssignments() (+17 more)

### Community 4 - "Job Scraping Scripts"
Cohesion: 0.15
Nodes (23): clean_text(), extract_job_type(), extract_salary(), generate_id(), load_existing_listings(), load_settings(), main(), matches_listing() (+15 more)

### Community 5 - "Vite Node Dependencies"
Cohesion: 0.10
Nodes (19): dependencies, react, react-dom, react-router-dom, devDependencies, oxlint, @types/react, @types/react-dom (+11 more)

### Community 6 - "Job Management UI"
Cohesion: 0.25
Nodes (11): createJobCard(), formatDate(), getJobTypeChipClass(), getJobTypeLabel(), handleAddJob(), JOB_STATUS_FLOW, JOB_STATUSES, renderDashboardAssignments() (+3 more)

### Community 7 - "Budget & Groceries"
Cohesion: 0.22
Nodes (11): findStapleItem(), getIngredientFraction(), handleResetAllData(), renderBudgetCalculator(), renderGroceryChecklist(), renderJobSettings(), resetGroceryChecklist(), serverSave() (+3 more)

### Community 8 - "Meal & Nutrition Planner"
Cohesion: 0.28
Nodes (9): applyCookOnceEatTwiceLogic(), calculateDailyProtein(), clearPlanner(), closeSelectorModal(), getNextDay(), getPreviousDay(), openSelectorModal(), renderPlanner() (+1 more)

### Community 9 - "Linting Configuration"
Cohesion: 0.33
Nodes (5): plugins, rules, react/only-export-components, react/rules-of-hooks, $schema

### Community 10 - "Notification Engine"
Cohesion: 0.50
Nodes (5): fireBrowserNotification(), handleSaveJobSettings(), initJobNotifications(), refreshJobListings(), showToast()

## Knowledge Gaps
- **42 isolated node(s):** `recipes`, `budgetItems`, `purdueTips`, `checkedGroceries`, `customQuantities` (+37 more)
  These have ≤1 connection - possible missing edges or undocumented components.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `updateDashboardStats()` connect `Calendar & Time Workflows` to `Meal & Nutrition Planner`, `App State Management`, `Job Management UI`, `Budget & Groceries`?**
  _High betweenness centrality (0.004) - this node is a cross-community bridge._
- **What connects `recipes`, `budgetItems`, `purdueTips` to the rest of the system?**
  _53 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Frontend Shell & Layout` be split into smaller, more focused modules?**
  _Cohesion score 0.12063492063492064 - nodes in this community are weakly interconnected._
- **Should `App State Management` be split into smaller, more focused modules?**
  _Cohesion score 0.07258064516129033 - nodes in this community are weakly interconnected._
- **Should `Job Scraping Scripts` be split into smaller, more focused modules?**
  _Cohesion score 0.14855072463768115 - nodes in this community are weakly interconnected._
- **Should `Vite Node Dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._