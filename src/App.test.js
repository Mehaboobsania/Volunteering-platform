import { render, screen } from '@testing-library/react';
import App from './App';

test('original app smoke test renders CleanOcean home and Report Pollution', () => {
  window.localStorage.clear();
  render(<App />);

  expect(
    screen.getByRole('heading', { name: /unite for a cleaner ocean/i })
  ).toBeInTheDocument();

  expect(
    screen.getByRole('button', { name: /report pollution/i })
  ).toBeInTheDocument();
});
