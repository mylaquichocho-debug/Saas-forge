/** @vitest-environment jsdom */
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import DashboardPage from '../frontend/src/pages/DashboardPage';
import LoginPage from '../frontend/src/pages/LoginPage';
import { AuthProvider, useAuth } from '../frontend/src/context/AuthContext';
import { MemoryRouter } from 'react-router-dom';

// Mock the API calls
vi.mock('../frontend/src/api/auth', () => ({
  getMe: vi.fn(),
  login: vi.fn(),
  register: vi.fn(),
}));

// Mock the AuthContext for non-context tests
vi.mock('../frontend/src/context/AuthContext', async (importOriginal) => {
  const actual = await importOriginal() as any;
  return {
    ...actual,
    useAuth: vi.fn(),
  };
});

describe('Frontend Pages', () => {
  describe('DashboardPage', () => {
    beforeEach(() => {
      vi.mocked(useAuth).mockReturnValue({
        user: { name: 'Test User', email: 'test@example.com' },
        logout: vi.fn(),
      } as any);
    });

    it('renders welcome message with user name', () => {
      render(<DashboardPage />);
      expect(screen.getByText(/Welcome, Test User!/i)).toBeDefined();
      expect(screen.getByText(/Your SaaS Forge dashboard is ready/i)).toBeDefined();
    });

    it('renders dashboard cards', () => {
      render(<DashboardPage />);
      expect(screen.getByText(/Active Projects/i)).toBeDefined();
      expect(screen.getByText(/Team Members/i)).toBeDefined();
      expect(screen.getByText(/Recent Activity/i)).toBeDefined();
    });
  });

  describe('LoginPage', () => {
    beforeEach(() => {
      vi.mocked(useAuth).mockReturnValue({
        login: vi.fn(),
        isLoading: false,
        error: null,
      } as any);
    });

    it('renders form fields', () => {
      render(
        <MemoryRouter>
          <LoginPage />
        </MemoryRouter>
      );
      expect(screen.getByLabelText(/Email/i)).toBeDefined();
      expect(screen.getByLabelText(/Password/i)).toBeDefined();
      expect(screen.getByRole('button', { name: /Sign In/i })).toBeDefined();
    });
  });
});

describe('AuthContext', () => {
  it('AuthProvider renders children', () => {
    render(
      <AuthProvider>
        <div data-testid="child">Child</div>
      </AuthProvider>
    );
    expect(screen.getByTestId('child')).toBeDefined();
  });
});

