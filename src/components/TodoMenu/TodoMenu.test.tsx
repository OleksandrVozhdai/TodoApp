import '@testing-library/jest-dom';
import { render, screen, fireEvent } from '@testing-library/react';
import TodoMenu from './TodoMenu';
import { Status } from '../../types/todo';
import { mockSetFilter } from '../../store/__mock__/useTodoStore';

jest.mock('../../store/useTodoStore', () => ({
  useTodoFilter: () => Status.ACTIVE, 
  useTodoActions: () => ({
    setFilter: mockSetFilter 
  }),
}));

jest.mock('./TodoMenu.styled', () => ({
  CustomMenu: ({ children, open }: any) => open ? <div data-testid="custom-menu">{children}</div> : null,
  MenuButton: (props: any) => <button {...props} data-testid="menu-button" />, 
  MenuIcon: (props: any) => <div {...props} data-testid="menu-icon" />,
  CustomMenuItem: (props: any) => <div {...props} data-testid="custom-menu-item" />,
  MenuDivider: (props: any) => <div {...props} data-testid="menu-divider" />,
}));

describe('TodoMenu', () => {
    describe('TodoMenuButton', () => {
        it('renders the MenuButton', () => {
            render(<TodoMenu />);
            const button = screen.getByTestId('menu-button');
            expect(button).toBeInTheDocument();
        });

        it('opens the menu on click', () => {
            render(<TodoMenu />);
            const button = screen.getByTestId('menu-button');

            fireEvent.click(button);

            const menu = screen.getByTestId('custom-menu');
            const menuItems = screen.getAllByTestId('custom-menu-item');

            expect(menu).toBeInTheDocument();
            expect(menuItems).toHaveLength(3);  
            expect(menuItems[0]).toBeInTheDocument();
        });
    });

    describe('TodoMenuItemList', () => { 
        it('clicks on the ItemList', () => {
            render(<TodoMenu />);

            const button = screen.getByTestId('menu-button');

            fireEvent.click(button);
           
            const menuItems = screen.getAllByTestId('custom-menu-item');

            fireEvent.click(menuItems[0]);
            expect(mockSetFilter).toHaveBeenCalledWith(Status.COMPLETED);

            mockSetFilter.mockClear();

            fireEvent.click(menuItems[1]);
            expect(mockSetFilter).toHaveBeenCalledWith(Status.ACTIVE);

            mockSetFilter.mockClear();

            fireEvent.click(menuItems[2]);
            expect(mockSetFilter).toHaveBeenCalledWith(Status.REMOVED);

        });
    });
});
