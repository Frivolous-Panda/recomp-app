import React, { useState } from 'react';
import './index.css';
import { useStore } from './useStore';
import BottomNav from './BottomNav';
import FoodTab from './FoodTab';
import CyclingTab from './CyclingTab';
import WorkoutTab from './WorkoutTab';
import { HabitsTab } from './HabitsTab';
import GroceryTab from './GroceryTab';
import { RemindersTab, ProgressTab } from './ProgressTab';

export default function App() {
  const [activeTab, setActiveTab] = useState('food');
  const store = useStore();
  const { state } = store;

  const renderTab = () => {
    switch (activeTab) {
      case 'food':
        return <FoodTab state={state} toggleMeal={store.toggleMeal} addCustomMeal={store.addCustomMeal} toggleCustomMeal={store.toggleCustomMeal} deleteCustomMeal={store.deleteCustomMeal} toggleWater={store.toggleWater} selectDay={store.selectDay} />;
      case 'cycling':
        return <CyclingTab state={state} addRide={store.addRide} deleteRide={store.deleteRide} />;
      case 'workout':
        return <WorkoutTab state={state} setExerciseWeight={store.setExerciseWeight} logWorkout={store.logWorkout} />;
      case 'habits':
        return <HabitsTab state={state} toggleHabit={store.toggleHabit} logWeight={store.logWeight} />;
      case 'grocery':
        return <GroceryTab state={state} setGroceryState={store.setGroceryState} resetGrocery={store.resetGrocery} />;
      case 'reminders':
        return <RemindersTab state={state} toggleReminder={store.toggleReminder} />;
      case 'progress':
        return <ProgressTab state={state} />;
      default:
        return null;
    }
  };

  return (
    <>
      {renderTab()}
      <BottomNav active={activeTab} onChange={setActiveTab} />
    </>
  );
}
