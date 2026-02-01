import { render, screen } from '@testing-library/react';
import MainAppBar from './MainAppBar';
import '@testing-library/jest-dom'; 

jest.mock('./MainAppBar.styled', () => ({
  Root: ({ children }: any) => <div data-testid="root">{children}</div>,
  StyledAppBar: ({ children }: any) => <div data-testid="appbar">{children}</div>,
  StyledToolbar: ({ children }: any) => <div data-testid="toolbar">{children}</div>,
  Icon: () => <div data-testid="icon" />,
  Title: ({ children }: any) => <div data-testid="title">{children}</div>,
}));

jest.mock('../TodoMenu/TodoMenu', () => () => <div data-testid="todo-menu" />);

describe('MainAppBar', () => {
  it('renders the title', () => {
    render(<MainAppBar />);
    const title = screen.getByTestId('title');
    expect(title).toBeInTheDocument();
    expect(title).toHaveTextContent(/today/i);
  });

  it('renders the menu button', () => {
    render(<MainAppBar />);
    const menuButton = screen.getByTestId('todo-menu');
    expect(menuButton).toBeInTheDocument();
  });

  it('renders the menu icon', () => {
    render(<MainAppBar />);
    const icon = screen.getByTestId('icon');
    expect(icon).toBeInTheDocument();
  });
});
