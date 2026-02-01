import { Tooltip } from "@mui/material";

type ActionButtonProps = {
    title: string;
    onClick: () => void;
    children?: React.ReactNode;
    component?: React.ElementType;
};

const ActionButton: React.FC<ActionButtonProps> = ({ title, onClick, children, component: Component = 'div' }) => {
    
    return (
    <Tooltip title={title}>
        <Component onClick={onClick}>
            {children}
        </Component>
    </Tooltip>
    )
};

export default ActionButton;
