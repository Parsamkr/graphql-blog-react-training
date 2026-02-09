import { AppBar, Container, Toolbar, Typography } from "@mui/material";
import BookIcon from "@mui/icons-material/Book";

function Header() {
  return (
    <header>
      <AppBar position="sticky">
        <Container maxWidth="lg">
          <Toolbar>
            <Typography
              variant="h5"
              component="h1"
              fontWeight="700"
              flexGrow={1}
            >
              parsa's blog
            </Typography>
            <BookIcon />
          </Toolbar>
        </Container>
      </AppBar>
    </header>
  );
}

export default Header;
