import { configureStore } from '@reduxjs/toolkit';
import tasksReducer from './features/tasks/tasksSlice';

// Create the Redux store with the `tasksReducer` managing state under the `tasks` key
export const store = configureStore({
  reducer: {
    tasks: tasksReducer, // You can add more reducers here later (e.g., `users: usersReducer`)
  },
});

export default store;