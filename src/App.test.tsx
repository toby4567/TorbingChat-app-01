import { render, screen } from '@testing-library/react';
import App from './App';

test('renders TorbingChat title and input', () => {
  render(<App />);
  expect(screen.getByText('TorbingChat')).toBeInTheDocument();
  expect(screen.getByPlaceholderText('Type a message...')).toBeInTheDocument();
});
