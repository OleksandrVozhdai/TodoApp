import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom'; 
import AddTodoButton from './AddTodoButton';

describe('AddTodoButton', () => {
  it('renders button with text', () => {
    render(<AddTodoButton onClick={() => {}} />);

    const button = screen.getByRole('button', { name: /create new item/i });
    expect(button).toBeInTheDocument();
  });

  it('calls onClick when button is clicked', async() => {
    const handleClick = jest.fn(); 
    render(<AddTodoButton onClick={handleClick} />);
    
    const button = screen.getByRole('button', { name: /create new item/i });

    fireEvent.click(button); 

    expect(handleClick).toHaveBeenCalledTimes(1); 
  });
});
