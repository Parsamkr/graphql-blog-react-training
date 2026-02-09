import { Container, Grid, Typography } from "@mui/material";
import Authors from "../author/Authors";
import Blogs from "../blog/Blogs";

function HomePage() {
  return (
    <Container maxWidth="lg">
      <Grid container spacing={2} p={3}>
        <Grid size={{ xs: 12, md: 3 }} mt={4}>
          <Typography component="h3" variant="h5" mb={3} fontWeight={700}>
            authors
          </Typography>
          <Authors />
        </Grid>
        <Grid size={{ xs: 12, md: 9 }} mt={4}>
          <Typography component="h3" variant="h5" mb={3} fontWeight={700}>
            blogs
          </Typography>
          <Blogs />
        </Grid>
      </Grid>
    </Container>
  );
}

export default HomePage;
