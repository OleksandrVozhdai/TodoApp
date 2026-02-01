import { useTodoActions, useTodoFilter } from "../../store/useTodoStore";
import { CustomMenu, CustomMenuItem, MenuButton, MenuDivider, MenuIcon } from "./TodoMenu.styled";
import React from "react";
import { Status } from "../../types/todo";

const TodoMenu = () => {
    const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);
    const filter = useTodoFilter()
    const { setFilter } = useTodoActions();

    const handleClick = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    return(
    <div>
        <MenuButton 
            onClick={handleClick}
            id="demo-customized-button" 
            aria-controls={open ? 'demo-customized-menu' : undefined}
            aria-haspopup="true"
            aria-expanded={open ? 'true' : undefined}
            open={open}>
                <MenuIcon/>
        </MenuButton>

        <CustomMenu 
            open = {open}
            anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'right',
            }}
            transformOrigin={{
                vertical: 'top',
                horizontal: 'right',
            }}
            id="demo-customized-menu"
            anchorEl={anchorEl}
            slotProps={{
                list: {
                'aria-labelledby': 'demo-customized-button',
                },
            }}
            onClose={handleClose}>
                
            <CustomMenuItem 
            onClick={()=>setFilter(Status.COMPLETED)}
            active={filter === Status.COMPLETED}>
                Completed
            </CustomMenuItem>

            <MenuDivider />

            <CustomMenuItem 
            onClick={()=>setFilter(Status.ACTIVE)}
            active={filter === Status.ACTIVE}>
                In Progress
            </CustomMenuItem> 
            
            <MenuDivider  />
            
            <CustomMenuItem 
            onClick={()=>setFilter(Status.REMOVED)}
            active={filter === Status.REMOVED}>
                Removed
            </CustomMenuItem>
            
        </CustomMenu>
    </div>)
}

export default TodoMenu;