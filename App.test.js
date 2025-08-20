import { render, screen } from '@testing-library/react';
import App from './App';

test('renders app name', () => {
  render(<App />);
  // Look for the name of your app, which is in the Navbar
  const appNameElement = screen.getByText(/productiveify/i); // The 'i' makes it case-insensitive
  expect(appNameElement).toBeInTheDocument();
});