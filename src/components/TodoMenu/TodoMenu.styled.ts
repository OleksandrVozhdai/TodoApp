import { styled } from "@mui/material/styles";
import Menu from '@mui/material/Menu';
import { Button, Divider, MenuItem } from "@mui/material";
import MoreHoriz from '@mui/icons-material/MoreHoriz';

const UI = {
  spacing: { xs: 4, sm: 8, md: 16, lg: 32 },
  font: { xs: 8, sm: 12, md: 14, lg: 16 },
  menu: {
    minWidth: 57,
    borderRadius: {xs:5, lg:15},
    boxShadow: '0px 0px 6px rgba(0,0,0,0.15)',
  },
  icon: { small: 8, medium: 17, large: 22 }
}

type MenuButtonProps = { open?: boolean; }
type CustomMenuItemProps = { active: boolean; }

export const CustomMenu = styled(Menu)(({ theme }) => ({
  '& .MuiPaper-root': {
    borderRadius: `${UI.menu.borderRadius.xs}px 0px ${UI.menu.borderRadius.xs}px ${UI.menu.borderRadius.xs}px`,
    boxShadow: UI.menu.boxShadow,
    marginTop: 0,
    minHeight: '0 !important',

    minWidth: UI.menu.minWidth,
    [theme.breakpoints.up('md')]: {
      borderRadius: `${UI.menu.borderRadius.lg}px 0px ${UI.menu.borderRadius.lg}px ${UI.menu.borderRadius.lg}px`,
      minWidth: 180, 
    },


    '& .MuiMenu-list': {
      padding: `${UI.spacing.xs}px 0`,
      [theme.breakpoints.down('xs')]: {
        padding: '2px 0', 
      },
    },

    '& .MuiMenuItem-root': {
      '& .MuiSvgIcon-root': {
        fontSize: UI.icon.small,
        [theme.breakpoints.up('lg')]: {
          fontSize: UI.icon.medium, 
        },
        color: theme.palette.text.secondary,
        ...theme.applyStyles('dark', { color: 'inherit' }),
      },
    },
  },
}));

export const MenuIcon = styled(MoreHoriz)(({theme}) => ({
  height: UI.icon.medium + 'px',
  [theme.breakpoints.up('md')]: {
    height: "30px",
    width:"30px"
  }
})); 

export const CustomMenuItem = styled(MenuItem)<CustomMenuItemProps>(({ theme, active }) => ({
  justifyContent: 'center',
  color: active ? theme.palette.primary.main : theme.palette.text.secondary,
  padding: '0px !important',
  minHeight: '0',
  fontSize: UI.font.xs,

  [theme.breakpoints.up('md')]: {
    fontSize: UI.font.lg, 
    minHeight: '45px',
  },
}));

export const MenuDivider = styled(Divider)(({ theme }) => ({
  borderBottomWidth: '1px',
  marginTop: `${UI.spacing.xs}px !important`,
  marginBottom: `${UI.spacing.xs}px !important`,
  
  [theme.breakpoints.up('md')]: {
    marginTop: `${UI.spacing.sm}px !important`,
    marginBottom: `${UI.spacing.sm}px !important`,
  },
}));

export const MenuButton = styled(Button, { 
  shouldForwardProp: (prop) => prop !== 'open' 
})<MenuButtonProps>(({ theme, open }) => ({
  zIndex: 1301,
  backgroundColor: theme.palette.background.paper,
  boxShadow: open ? UI.menu.boxShadow : 'none',
  clipPath: "inset(-5px -5px 0px -5px)",
  borderRadius: `${UI.menu.borderRadius.xs}px ${UI.menu.borderRadius.xs}px 0 0`,
  color: open ? theme.palette.text.primary : theme.palette.text.secondary,
  padding: '0px',
  marginBottom: "3px",
  marginRight: "4px",
  minWidth: '26px',

  [theme.breakpoints.up('md')]: {
    minWidth: '35px',
    marginRight: '0px',
    padding: '8px 18px 8px 18px',
    borderRadius: `${UI.menu.borderRadius.lg}px ${UI.menu.borderRadius.lg}px 0 0`,
  },

  '&:hover': {
    backgroundColor: open ? undefined : theme.palette.background.default,
    boxShadow: open ? UI.menu.boxShadow : undefined,
    borderRadius: !open ? `${UI.menu.borderRadius.xs}px ${UI.menu.borderRadius.xs}px 0 0` : undefined,

    [theme.breakpoints.up('md')]: {
      borderRadius: !open
        ? `${UI.menu.borderRadius.lg}px ${UI.menu.borderRadius.lg}px 0 0`
        : undefined,
    },
  },

}));