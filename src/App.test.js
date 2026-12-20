import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

jest.mock('./components/footer', () => function Footer() {
  return null;
});
jest.mock('./components/scroll-to-top', () => function ScrollToTop() {
  return null;
});

test('renders the subject search', () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>
  );

  expect(screen.getByRole('textbox', { name: /search subject or code/i })).toBeInTheDocument();
});
