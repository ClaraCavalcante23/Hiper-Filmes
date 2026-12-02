import { render, screen } from '@testing-library/react';
import App from './App';

test('exibe o catálogo na página inicial', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Melhores' })).toBeInTheDocument();
});
