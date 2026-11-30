import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the home page in Bangla by default', () => {
  render(<App />);
  expect(screen.getByText('ক্যাটাগরি অনুযায়ী কিনুন')).toBeInTheDocument();
});
