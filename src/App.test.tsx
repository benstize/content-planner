import { render, screen } from '@testing-library/react';
import App from './App';

test('renders planner heading', () => {
  render(<App />);
  expect(screen.getByText(/Content planner will be here soon/i)).toBeInTheDocument();
});
