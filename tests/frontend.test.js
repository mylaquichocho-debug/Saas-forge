/** @vitest-environment jsdom */
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import DashboardPage from '../frontend/src/pages/DashboardPage';
// Mock the AuthContext
vi.mock('../frontend/src/context/AuthContext', () => ({
    useAuth: () => ({
        user: { name: 'Test User', email: 'test@example.com' },
        logout: vi.fn(),
    }),
}));
describe('Frontend DashboardPage', () => {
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
//# sourceMappingURL=frontend.test.js.map