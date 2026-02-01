import { AppBar, Box, Toolbar, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import { CalendarSvg } from "../Icons/CalendarSvg";

export const Root = styled(Box)(({theme}) => ({
  flexGrow: 1,
  padding: "2px 10px 0 5px",
  marginBottom:"4px",

  [theme.breakpoints.up('md')]: {
    marginBottom:"18px",
    padding: "2px 5px 0 5px",
  },  
}));

export const StyledAppBar = styled(AppBar)(() => ({
  backgroundColor: "#ffffff",
  color: "#000",
}));

export const StyledToolbar = styled(Toolbar)(() => ({
  display: "flex",
  alignItems: "center",
}));


export const Icon = styled(CalendarSvg)(({theme}) => ({
  color: "#3D82EB",
  height:"20px",
  marginLeft:"11px",

  [theme.breakpoints.up('md')]: {
    height:"32px",
    width:"32px",
    marginLeft:"12px",
  },
}));

export const Title = styled(Typography)(({theme}) => ({
  marginLeft: "14px",
  fontWeight: 700,
  fontSize: "18px",
  flexGrow: 1,
  letterSpacing:"-0.04em",
  color:"#323232",

  [theme.breakpoints.up('md')]: {
    fontSize: "32px",
    marginLeft: "19px",
  },
}));
