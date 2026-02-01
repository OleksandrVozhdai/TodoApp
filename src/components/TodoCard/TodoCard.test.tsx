import { render, screen, act, fireEvent } from '@testing-library/react';
import TodoCard from './TodoCard';
import '@testing-library/jest-dom';
import { theme } from '../../theme/theme';
import { ThemeProvider } from '@emotion/react';
import { Status } from '../../types/todo';
import { mockCompleteTodo, 
  mockGetTodo, 
  mockUnCompleteTodo, 
  mockDeleteTodo, 
  mockRemoveTodo, 
  mockRenameTodo 
} from '../../store/__mock__/useTodoStore';

const renderWithTheme = (ui: React.ReactElement) => {
  return render(
    <ThemeProvider theme={theme}>
      {ui}
    </ThemeProvider>
  );
};

jest.mock('../../store/useTodoStore', () => ({
  useTodoActions: () => ({
    completeTodo: mockCompleteTodo,
    getTodo: mockGetTodo,
    unCompleteTodo: mockUnCompleteTodo,
    removeTodo: mockRemoveTodo,
    deleteTodo: mockDeleteTodo,
    renameTodo: mockRenameTodo,
  }),
}));

jest.mock('./TodoCard.styled', () => ({
  TodoContainer: ({ children, ...props }: any) => (
    <div data-testid="todo-container" {...props}>{children}</div>
  ),
  TodoTitle: ({ children }: any) => <div data-testid="title">{children}</div>,
  RemoveButton: (props: any) => <div data-testid="remove-button" {...props} />,
  TodoUnchecked: (props: any) => <div data-testid="radio-unchecked" {...props} />,
  TodoChecked: (props: any) => <div data-testid="radio-checked" {...props} />,
  DeleteButton: (props: any) => <div data-testid="delete-button" {...props} />,
  ReopenButton: (props: any) => <div data-testid="reopen-button" {...props} />,
  CustomCheckCircleIcon: (props: any) => <div data-testid="custom-check-circle" {...props} />,
  CustomHighlightOffIcon: (props: any) => <div data-testid="custom-highlight-off" {...props} />,
  CustomRotateLeftIcon: (props: any) => <div data-testid="custom-rotate-left" {...props} />,
  CustomDeleteIcon: (props: any) => <div data-testid="custom-delete" {...props} />,
  CustomRadioButtonUncheckedIcon: (props: any) => <div data-testid="custom-radio-unchecked" {...props} />,
  TodoTextField: (props: any) => <input data-testid="todo-textfield" {...props} />
}));

describe('TodoCard', () => {

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Rendering', () => {
    it('renders the title', () => {
      renderWithTheme(<TodoCard id={0} title="Test Todo" />);

      const title = screen.getByTestId('title');
      expect(title).toBeInTheDocument();
      expect(title).toHaveTextContent('Test Todo');
    });

    it('renders the uncheck icon', () => {
      render(
        <ThemeProvider theme={theme}>
          <TodoCard id={0} title="Test Todo" />
        </ThemeProvider>
      );
      expect(screen.getByTestId('radio-unchecked')).toBeInTheDocument();
    });

    it('renders the check icon', () => {
      renderWithTheme(<TodoCard id={0} title="Test Todo" defaultStatus={Status.COMPLETED} />);
      expect(screen.getByTestId('radio-checked')).toBeInTheDocument();
    });
  });

  describe('Focus behavior', () => {
    it('shows remove button on focus with active status', async () => {
      renderWithTheme(<TodoCard id={0} title="Test Todo" />);

      expect(screen.queryByTestId('remove-button')).not.toBeInTheDocument();

      await act(async () => {
        screen.getByTestId('todo-container').focus();
      });

      expect(screen.getByTestId('todo-container')).toHaveFocus();
      expect(await screen.findByTestId('remove-button')).toBeInTheDocument();
    });

    it('shows remove button on focus with completed status', async () => {
      renderWithTheme(<TodoCard id={0} title="Test Todo" defaultStatus={Status.COMPLETED} />);

      expect(screen.queryByTestId('remove-button')).not.toBeInTheDocument();

      await act(async () => {
        screen.getByTestId('todo-container').focus();
      });

      expect(screen.getByTestId('todo-container')).toHaveFocus();
      expect(await screen.findByTestId('remove-button')).toBeInTheDocument();
    });

    it('shows delete and reopen buttons on focus with removed status', async () => {
      renderWithTheme(<TodoCard id={0} title="Test Todo" defaultStatus={Status.REMOVED} />);

      expect(screen.queryByTestId('delete-button')).not.toBeInTheDocument();
      expect(screen.queryByTestId('reopen-button')).not.toBeInTheDocument();

      await act(async () => {
        screen.getByTestId('todo-container').focus();
      });

      expect(screen.getByTestId('todo-container')).toHaveFocus();

      expect(await screen.findByTestId('delete-button')).toBeInTheDocument();
      expect(await screen.findByTestId('reopen-button')).toBeInTheDocument();
    });
  });

  describe('Status toggle behavior', () => {
    it('calls completeTodo on click', () => {
      mockGetTodo.mockReturnValue({ id: 0, status: 'active' });

      renderWithTheme(<TodoCard id={0} title="Test Todo" />);

      const uncheckedIcon = screen.getByTestId('radio-unchecked');

      fireEvent.click(uncheckedIcon);
     
      expect(mockCompleteTodo).toHaveBeenCalledWith(0);
    });

    it('calls reopenTodo on click on checkedButton', () => {
      mockGetTodo.mockReturnValue({ id: 0, status: 'completed' });

      renderWithTheme(<TodoCard id={0} title="Test Todo" />);

      const checkedIcon = screen.getByTestId('radio-checked');

      fireEvent.click(checkedIcon);

      expect(mockUnCompleteTodo).toHaveBeenCalledWith(0);
    });

    it('calls reopenTodo on click on reopenButton', async () => {
      mockGetTodo.mockReturnValue({ id: 0, status: 'removed' });

      renderWithTheme(<TodoCard id={0} title="Test Todo" />);

      await act(async () => {
        screen.getByTestId('todo-container').focus();
      });

      const reopenIcon = screen.getByTestId('reopen-button');

      fireEvent.click(reopenIcon);

      expect(mockUnCompleteTodo).toHaveBeenCalledWith(0);
    });

    it('calls deleteTodo on click on deleteButton', async () => {
      mockGetTodo.mockReturnValue({ id: 0, status: 'removed' });

      renderWithTheme(<TodoCard id={0} title="Test Todo" />);

      await act(async () => {
        screen.getByTestId('todo-container').focus();
      });

      const deleteIcon = screen.getByTestId('delete-button');

      fireEvent.click(deleteIcon);
    
      expect(mockDeleteTodo).toHaveBeenCalledWith(0);
    });
  });
});
