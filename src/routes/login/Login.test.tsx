import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import Login from './Login';
import { BrowserRouter } from 'react-router-dom';
import * as loginApi from './Login.api';

// Define mocks
const mockSetUser = vi.fn();
const mockNavigate = vi.fn();

// Mock dependencies
vi.mock('../../services/contextConfig', async () => {
	const actual = await vi.importActual('../../services/contextConfig');
	return {
		...actual,
		useAppContext: vi.fn(() => ({
			setUser: mockSetUser,
		})),
	};
});

vi.mock('react-router-dom', async () => {
	const actual = await vi.importActual('react-router-dom');
	return {
		...actual,
		useNavigate: () => mockNavigate,
	};
});

vi.mock('./Login.api', () => ({
	validateUser: vi.fn(),
}));

describe('Login Component', () => {

	// clear the vi memory before each test
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it('shows validation error when username is less than 3 characters (e.g. 2 chars)', async () => {
		render(
			<BrowserRouter>
				<Login />
			</BrowserRouter>
		);

		const input = screen.getByPlaceholderText('Enter your username');
		const submitButton = screen.getByRole('button', { name: /access/i });

		// Type 2 chars
		fireEvent.change(input, { target: { value: 'ab' } });
		fireEvent.click(submitButton);

		// Expect validation error
		await waitFor(() => {
			expect(screen.getByText(/Username must be at least 3 characters/i)).toBeInTheDocument();
		});

		// Ensure API was not called
		expect(loginApi.validateUser).not.toHaveBeenCalled();
	});

	it('performs successful login with valid username (3 chars)', async () => {
		// Setup API mock for success
		const mockUserResponse = { name: 'Test User', email: '123' };
		(loginApi.validateUser as any).mockResolvedValue(mockUserResponse);

		render(
			<BrowserRouter>
				<Login />
			</BrowserRouter>
		);

		const input = screen.getByPlaceholderText('Enter your username');
		const submitButton = screen.getByRole('button', { name: /access/i });

		// Type 3 chars "123"
		fireEvent.change(input, { target: { value: '123' } });
		fireEvent.click(submitButton);

		// Wait for API call
		await waitFor(() => {
			expect(loginApi.validateUser).toHaveBeenCalledWith('123');
		});

		// Check context update
		expect(mockSetUser).toHaveBeenCalledWith(expect.objectContaining(mockUserResponse));

		// Check navigation
		expect(mockNavigate).toHaveBeenCalledWith('/tasks');
	});
});
