import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

describe('App voting flow', () => {
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  test('shows a friendly contract error from the backend', async () => {
    global.fetch.mockResolvedValue({
      ok: false,
      json: async () => ({
        status: 'error',
        errorType: 'contract_invocation_failed',
        message: 'The Stellar contract call failed on testnet.'
      })
    });

    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /yes/i }));

    expect(await screen.findByText(/The Stellar contract call failed on testnet/i)).toBeInTheDocument();
  });
});
