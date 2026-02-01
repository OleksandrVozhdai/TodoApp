import { 
    CustomCheckCircleIcon,
    CustomDeleteIcon,
    CustomHighlightOffIcon,
    CustomRadioButtonUncheckedIcon,
    CustomRotateLeftIcon,
    DeleteButton, 
    RemoveButton, 
    ReopenButton, 
    TodoChecked, 
    TodoContainer,
    TodoTextField, 
    TodoTitle, 
    TodoUnchecked, 
} from "./TodoCard.styled";
import { useState } from "react";
import { useTodoActions } from "../../store/useTodoStore";
import ActionButton from "../Buttons/ActionButton/ActionButton";
import { useCallback } from "react";
import { type TodoStatus, Status } from "../../types/todo";

type TodoCardProps = {
    id: number,
    title: string,
    defaultStatus?: TodoStatus;
}

const TodoCard: React.FC<TodoCardProps> = ({id, title, defaultStatus = Status.ACTIVE}) => {
    const [isActive, setIsActive] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editValue, setEditValue] = useState(title);

    const {completeTodo, unCompleteTodo, removeTodo, deleteTodo, getTodo, renameTodo} = useTodoActions();
    
    const status = getTodo(id)?.status ?? defaultStatus;

    const handleComplete = useCallback(() => completeTodo(id), [completeTodo, id]);
    const handleUncomplete = useCallback(() => unCompleteTodo(id), [unCompleteTodo, id]);
    const handleRemove = useCallback(() => removeTodo(id), [removeTodo, id]);
    const handleDelete = useCallback(() => deleteTodo(id), [deleteTodo, id]);
    const handleRename = useCallback(() => {
        renameTodo(id, editValue.trim());
        setIsEditing(false);
    }, [renameTodo, id, editValue]);

    return (
        <TodoContainer 
            onClick={() => setIsEditing(true)}
            elevation={0} 
            tabIndex={0}
            onFocus={() => setIsActive(true)}
            onKeyDown={(e) => {
                if (e.key === " ") {
                    setIsEditing(true);
                    e.preventDefault();
                }
            }}
            onMouseOver={()=> setIsActive(true)}
            onMouseLeave={()=> setIsActive(false)}>
            
            {status === Status.ACTIVE && (
                <ActionButton title="Complete" 
                    aria-label="Complete todo"
                    onClick={handleComplete} 
                    component={TodoUnchecked}>
                        <CustomRadioButtonUncheckedIcon />
                </ActionButton>
            )}
            {status === Status.COMPLETED && (
                <ActionButton title="Reopen"
                    aria-label="Reopen todo"
                    onClick={handleUncomplete} 
                    component={TodoChecked} >
                        <CustomCheckCircleIcon/>
                    </ActionButton>
            )}

           {isEditing ? (
            <TodoTextField
                variant="outlined"
                value={editValue}
                onChange={e => setEditValue(e.target.value)}
                onBlur={handleRename}
                onKeyDown={e => {
                    if (e.key === "Enter") handleRename();
                    if (e.key === "Escape") {
                        setEditValue(title);
                        setIsEditing(false);
                    }
                }}
                size="small"
                autoFocus/>
            ) : (
                <TodoTitle
                    status={status || Status.ACTIVE}
                    variant="body1">
                        {title}
                </TodoTitle>
            )}

            {isActive && status !== Status.REMOVED && (
                <ActionButton 
                    aria-label= "Remove todo"
                    title="Remove" 
                    onClick={handleRemove} 
                    component={RemoveButton} >
                        <CustomHighlightOffIcon sx={{}}/>
                    </ActionButton>
            )}

            {isActive && status === Status.REMOVED && (
                <>
                    <ActionButton 
                        aria-label="Reopen todo"
                        title="Reopen" 
                        onClick={handleUncomplete} 
                        component={ReopenButton}>
                            <CustomRotateLeftIcon />
                    </ActionButton>

                    <ActionButton 
                        aria-label="Delete todo"
                        title="Delete forever" 
                        onClick={handleDelete} 
                        component={DeleteButton}>
                            <CustomDeleteIcon />
                    </ActionButton>
                </>
            )}
        </TodoContainer>
    )
}

export default TodoCard;