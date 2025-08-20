import React from 'react';
import ReactDOM from 'react-dom/client';
// (Day 11) Import the Redux store and Provider
import { store } from './store';
import { Provider } from 'react-redux';
import './index.css';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* (Day 11) Wrap the App with the Redux Provider and pass it the store */}
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);