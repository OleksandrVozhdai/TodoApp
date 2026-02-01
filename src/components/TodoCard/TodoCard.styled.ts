import { styled } from "@mui/material/styles"; 
import { IconButton, Paper, TextField, Typography, type SvgIconProps } from "@mui/material";
import { RadioButtonUnchecked } from "@mui/icons-material";
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import HighlightOffIcon from '@mui/icons-material/HighlightOff';
import RotateLeftIcon from '@mui/icons-material/RotateLeft';
import DeleteIcon from '@mui/icons-material/Delete';
import { type TodoStatus } from "../../types/todo";

type TodoCardStyleProp = { status: TodoStatus; }

const UI = { 
    spacing: { xs: 2, sm: 5, md: 10, lg: 18, xl: 22},
    font: { xs: 10, md: 15, xl: 20 },
    borderRadius: { xs:5, lg:15 }
};

const SHADOW = '0px 3px 6px 1px rgba(0,0,0,0.15)';

const icon = (Icon: React.FC<SvgIconProps>) => styled(Icon)(({ theme }) => ({
  height: "15px",
  [theme.breakpoints.up('md')]: {
    height: "30px",
  },
}))

export const TodoContainer = styled(Paper)(({theme})=>({
    height: "30px",
    width:"auto",
    display: "flex",
    alignItems: "center",
    backgroundColor:"transparent",
    marginTop: "0px",
    marginLeft: '3px',
    marginRight: '7px',
    marginBottom: '1px',
    cursor:"pointer",
    borderRadius: `${UI.borderRadius.xs}px`,
    '&:hover': { 
        boxShadow: SHADOW,
    },

    [theme.breakpoints.up('md')]: {
        height: "60px",
        borderRadius: `${UI.borderRadius.lg}px`,
    }
}));

export const CustomCheckCircleIcon = icon(CheckCircleIcon);
export const CustomHighlightOffIcon = icon(HighlightOffIcon);
export const CustomRotateLeftIcon = icon(RotateLeftIcon);
export const CustomDeleteIcon = icon(DeleteIcon);
export const CustomRadioButtonUncheckedIcon = icon(RadioButtonUnchecked)

export const TodoUnchecked = styled(IconButton)(({theme})=>({
    color: theme.palette.todo.textLight,
    height:"15px",
    width:"15px",
    marginLeft:"12px",
    '&:hover': {
        color: theme.palette.todo.textHover,
    },

    [theme.breakpoints.up('md')]: {
        height:UI.font.md,
        width:UI.font.md, 
        marginLeft:"22px",
    }
}));

export const TodoChecked = styled(IconButton)(({theme})=>({
    color: theme.palette.todo.text,
    height:"15px",
    width:"15px",
    marginLeft:"12px",
    '&:hover': {
        color: theme.palette.todo.textDarkHover,
    },

    [theme.breakpoints.up('md')]: {
        height:UI.font.md,
        width:UI.font.md,   
        marginLeft:"22px",
    }
}));

export const TodoTitle = styled(Typography)<TodoCardStyleProp>(({status, theme})=>({
    marginLeft: "14px",
    marginTop: UI.spacing.xs + 'px',
    fontSize: UI.font.xs + 'px',
    color: theme.palette.todo.text,
    letterSpacing: "0",
    fontWeight: 400,
    ...((status === "completed" || status === "removed") && {     
        textDecoration:"line-through"
    }),

    [theme.breakpoints.up('md')]: {
        fontSize: UI.font.xl + 'px',
        marginLeft: "28px"
    }
}));

export const RemoveButton = styled(IconButton)(({theme})=>({
    marginRight: UI.spacing.md + 'px',
    height: "15px",
    width: "15px", 
    marginLeft: "auto",
    color: theme.palette.todo.danger,

    [theme.breakpoints.up('md')]: {
        height:UI.font.md,
        width:UI.font.md,   
        marginRight: UI.spacing.xl+ 'px',
    }
}));

export const ReopenButton = styled(IconButton)(({theme})=>({
    marginRight: UI.spacing.sm + 'px',
    marginLeft: "auto",
    height: "15px",
    width: "15px",
    color: theme.palette.todo.text,
    [theme.breakpoints.up('md')]: {
        fontSize: UI.font.xl + 'px',
        marginRight: UI.spacing.xl+ 'px',
    }
}));

export const DeleteButton = styled(IconButton)(({theme})=>({
    marginRight: UI.spacing.md + 'px',
    marginLeft: UI.spacing.sm + 'px',
    height: "15px",
    width: "15px",
    color: theme.palette.todo.danger,
    [theme.breakpoints.up('md')]: {
        fontSize: UI.font.xl + 'px',
        marginRight: UI.spacing.xl+ 'px',
    }
}));

export const TodoTextField = styled(TextField)(({theme})=>({
    width:"100%",
    disableUnderline: true,
    '& .MuiOutlinedInput-root': {
        '&.Mui-focused fieldset': {
            border: 'none'
        }
    },
    '& input': {
        fontSize: UI.font.xs + 'px',
    },
    [theme.breakpoints.up('md')]: {
        '& input': {
            fontSize: UI.font.xl + 'px',
            marginLeft:"12px",
        }
    }
}));
