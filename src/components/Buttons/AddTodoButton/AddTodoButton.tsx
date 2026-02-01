
import { AddButton, AddButtonIcon } from "./AddTodoButton.styled";

type AddTodoButtonProps = {
    onClick: () => void;
}

const AddTodoButton:React.FC<AddTodoButtonProps> = ({onClick}) => {
    return (
    <>   
        <AddButton variant="text" onClick={onClick}>
            <AddButtonIcon/>
            Create New Item
        </AddButton>
    </>   
    )
}

export default AddTodoButton;