import { styled } from "@mui/material/styles";
import Container from "@mui/material/Container";

export const AppContainer = styled(Container)(({theme}) => ({
  display: "flex",
  justifyContent: "center",
  padding:"7px",

  [theme.breakpoints.up('sm')]: { 
    maxWidth: '500px',
  },
  [theme.breakpoints.up('md')]: { 
    maxWidth: '700px',
  },
  [theme.breakpoints.up('lg')]: { 
    maxWidth: '900px',
  },
}));
