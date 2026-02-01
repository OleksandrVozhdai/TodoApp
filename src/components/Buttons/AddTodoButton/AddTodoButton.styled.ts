import { styled } from "@mui/material/styles"; 
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import { Button } from "@mui/material";

const UI = {
  font: { xs: 10, md: 20 },
  height: { xs: 24, md: 48 },
  icon: { xs: 15, md: 30 },
  spacing: { left: { xs: 10, md: 17 }, right: 10 },
  fontWeight: 400,
  letterSpacing: -0.01,
};

export const AddButton = styled(Button)(({ theme }) => ({
  marginTop: 0,
  marginLeft: UI.spacing.left.xs,
  paddingLeft: 1,
  textTransform: "none",
  fontSize: UI.font.xs,
  letterSpacing: `${UI.letterSpacing}em`,
  height: UI.height.xs,
  fontWeight: UI.fontWeight,

  [theme.breakpoints.up("md")]: {
    fontSize: UI.font.md,
    height: UI.height.md,
    marginLeft: UI.spacing.left.md,
  },
}));

export const AddButtonIcon = styled(AddCircleOutlineIcon)(({ theme }) => ({
  marginRight: UI.spacing.right,
  height: UI.icon.xs,
  [theme.breakpoints.up("md")]: {
    height: UI.icon.md,
    width: UI.icon.md,
  },
}));
