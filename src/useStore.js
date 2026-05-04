import { useState, useEffect, useCallback } from 'react';
import { MEALS, GROCERY_ITEMS, HABITS, REMINDERS } from './data';

const STORAGE_KEY = 'recomp_v2';

function getInitialState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch {}
  return {
    selectedDay: (new Date().getDay() + 6) % 7,
    // food
    loggedMeals: MEALS.map(d => d.map(() => false)),
    customMeals: MEALS.map(() => []),   // per-day custom entries
    water: Array(8).fill(false),
    // cycling
    rides: [],
    // workout
    exerciseWeights: {},   // { 'Goblet Squat': '7kg' }
    workoutSessions: [],   // { date, completed: true }
    // habits
    habits: {},
    weights: [],
    // grocery
    groceryState: {
      proteins: Array(GROCERY_ITEMS.proteins.length).fill(''),
      vegs:     Array(GROCERY_ITEMS.vegs.length).fill(''),
      pantry:   Array(GROCERY_ITEMS.pantry.length).fill(''),
    },
    // reminders
    reminderToggles: REMINDERS.map(() => true),
    // meta
    startDate: new Date().toISOString().slice(0, 10),
    weekNum: 1,
  };
}

export function useStore() {
  const [state, setState] = useState(getInitialState);

  // Persist on every change
  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  }, [state]);

  const update = useCallback((updater) => {
    setState(s => ({ ...s, ...(typeof updater === 'function' ? updater(s) : updater) }));
  }, []);

  // Food
  const toggleMeal = useCallback((day, idx) => {
    setState(s => {
      const loggedMeals = s.loggedMeals.map(d => [...d]);
      loggedMeals[day][idx] = !loggedMeals[day][idx];
      return { ...s, loggedMeals };
    });
  }, []);

  const addCustomMeal = useCallback((day, meal) => {
    setState(s => {
      const customMeals = s.customMeals.map(d => [...d]);
      customMeals[day] = [...customMeals[day], { ...meal, id: Date.now(), logged: true }];
      return { ...s, customMeals };
    });
  }, []);

  const toggleCustomMeal = useCallback((day, id) => {
    setState(s => {
      const customMeals = s.customMeals.map(d => d.map(m =>
        m.id === id ? { ...m, logged: !m.logged } : m
      ));
      return { ...s, customMeals };
    });
  }, []);

  const deleteCustomMeal = useCallback((day, id) => {
    setState(s => {
      const customMeals = s.customMeals.map(d => d.filter(m => m.id !== id));
      return { ...s, customMeals };
    });
  }, []);

  const toggleWater = useCallback((i) => {
    setState(s => {
      const water = [...s.water];
      water[i] = !water[i];
      return { ...s, water };
    });
  }, []);

  // Cycling
  const addRide = useCallback((ride) => {
    setState(s => ({ ...s, rides: [ride, ...s.rides] }));
  }, []);

  const deleteRide = useCallback((id) => {
    setState(s => ({ ...s, rides: s.rides.filter(r => r.id !== id) }));
  }, []);

  // Workout
  const setExerciseWeight = useCallback((name, weight) => {
    setState(s => ({
      ...s,
      exerciseWeights: { ...s.exerciseWeights, [name]: weight },
    }));
  }, []);

  const logWorkout = useCallback((date) => {
    setState(s => {
      const exists = s.workoutSessions.find(w => w.date === date);
      if (exists) return s;
      return { ...s, workoutSessions: [{ date, completed: true }, ...s.workoutSessions] };
    });
  }, []);

  // Habits
  const toggleHabit = useCallback((id) => {
    setState(s => ({
      ...s,
      habits: { ...s.habits, [id]: !s.habits[id] },
    }));
  }, []);

  const logWeight = useCallback((val) => {
    const entry = {
      date: new Date().toLocaleDateString('en-AU', { day: 'numeric', month: 'short' }),
      isoDate: new Date().toISOString().slice(0, 10),
      val,
    };
    setState(s => ({ ...s, weights: [entry, ...s.weights] }));
  }, []);

  // Grocery
  const setGroceryState = useCallback((cat, i, val) => {
    setState(s => {
      const groceryState = {
        proteins: [...s.groceryState.proteins],
        vegs:     [...s.groceryState.vegs],
        pantry:   [...s.groceryState.pantry],
      };
      groceryState[cat][i] = groceryState[cat][i] === val ? '' : val;
      return { ...s, groceryState };
    });
  }, []);

  const resetGrocery = useCallback(() => {
    setState(s => ({
      ...s,
      groceryState: {
        proteins: Array(GROCERY_ITEMS.proteins.length).fill(''),
        vegs:     Array(GROCERY_ITEMS.vegs.length).fill(''),
        pantry:   Array(GROCERY_ITEMS.pantry.length).fill(''),
      },
    }));
  }, []);

  // Reminders
  const toggleReminder = useCallback((i) => {
    setState(s => {
      const reminderToggles = [...s.reminderToggles];
      reminderToggles[i] = !reminderToggles[i];
      return { ...s, reminderToggles };
    });
  }, []);

  const selectDay = useCallback((day) => {
    update({ selectedDay: day });
  }, [update]);

  return {
    state,
    update,
    toggleMeal,
    addCustomMeal,
    toggleCustomMeal,
    deleteCustomMeal,
    toggleWater,
    addRide,
    deleteRide,
    setExerciseWeight,
    logWorkout,
    toggleHabit,
    logWeight,
    setGroceryState,
    resetGrocery,
    toggleReminder,
    selectDay,
  };
}
