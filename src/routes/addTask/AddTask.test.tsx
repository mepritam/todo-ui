import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import AddTask from './AddTask';
import { BrowserRouter } from 'react-router-dom';

const mockSetUser = vi.fn();

vi.mock('../../services/contextConfig', async () => {
	const actual = await vi.importActual('../../services/contextConfig');

	return {
		...actual,
		useAppContext: () => ({
			setUser: mockSetUser,
		}),
	};
});

describe('Add Task Page', () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it('renders the Add Task page without crashing', () => {
		render(
			<BrowserRouter>
				<AddTask />
			</BrowserRouter>
		);

		expect(screen.getByText(/Add New Task/i)).toBeInTheDocument();
	});
});
