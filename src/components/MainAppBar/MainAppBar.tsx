import TodoMenu from "../TodoMenu/TodoMenu";
import { Root, StyledAppBar, StyledToolbar, Icon, Title } from "./MainAppBar.styled";

const MainAppBar = () => {
  return (
    <Root>
      <StyledAppBar position="static" elevation={0}>
        <StyledToolbar disableGutters>
          <Icon />
          <Title variant="h6">
            Today
          </Title>
          <TodoMenu/>
        </StyledToolbar>
      </StyledAppBar>
    </Root>
  );
};

export default MainAppBar;
