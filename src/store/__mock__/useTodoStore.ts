import { Status } from '../../types/todo';

export const mockSetFilter = jest.fn();
export const mockCompleteTodo = jest.fn();
export const mockUnCompleteTodo = jest.fn();
export const mockGetTodo = jest.fn();
export const mockDeleteTodo = jest.fn();
export const mockRemoveTodo = jest.fn();
export const mockRenameTodo = jest.fn();

export const useTodoFilter = jest.fn(() => Status.ACTIVE);
export const useTodos = jest.fn(() => []); 