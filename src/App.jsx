import React, { useState } from 'react';
import './index.css';
import { useStore } from './useStore';
import BottomNav from './BottomNav';
import FoodTab from './FoodTab';
import CyclingTab from './CyclingTab';
import WorkoutTab from './WorkoutTab';
import { HabitsTab } from './HabitsTab';
import GroceryTab from './GroceryTab';
import RecipeTab from './RecipeTab';
import { RemindersTab, ProgressTab } from './ProgressTab';

export default function App() {
  const [tab, setTab] = useState('food');
  const s = useStore();
  const { state } = s;
  const render = () => {
    switch(tab) {
      case 'food':     return <FoodTab state={state} toggleMeal={s.toggleMeal} addCustomMeal={s.addCustomMeal} toggleCustomMeal={s.toggleCustomMeal} deleteCustomMeal={s.deleteCustomMeal} toggleWater={s.toggleWater} selectDay={s.selectDay}/>;
      case 'cycling':  return <CyclingTab state={state} addRide={s.addRide} deleteRide={s.deleteRide}/>;
      case 'workout':  return <WorkoutTab state={state} setExerciseWeight={s.setExerciseWeight} logWorkout={s.logWorkout}/>;
      case 'recipes':  return <RecipeTab/>;
      case 'grocery':  return <GroceryTab state={state} setGroceryState={s.setGroceryState} resetGrocery={s.resetGrocery}/>;
      case 'habits':   return <HabitsTab state={state} toggleHabit={s.toggleHabit} logWeight={s.logWeight}/>;
      case 'progress': return <ProgressTab state={state}/>;
      case 'reminders':return <RemindersTab state={state} toggleReminder={s.toggleReminder}/>;
      default: return null;
    }
  };
  return <>{render()}<BottomNav active={tab} onChange={setTab}/></>;
}
