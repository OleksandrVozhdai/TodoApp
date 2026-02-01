import { styled } from "@mui/material/styles";
import { Box } from "@mui/material";

export const HomePageContainer = styled(Box)(({theme})=>({
    width: '100%',
    height:"auto",

    [theme.breakpoints.down('sm')]: {
        width: '414px',
    }
}))