import { useQuery } from "@apollo/client/react";
import { useParams } from "react-router-dom";
import { GET_AUTHOR_INFO } from "../../graphql/queries";
import { Avatar, Container, Grid, Typography } from "@mui/material";
import DOMPurify from "dompurify";
import CardEl from "../shared/CardEl";
import Loader from "../shared/Loader";

function AuhtorPage() {
  const { slug } = useParams();
  const { loading, error, data } = useQuery(GET_AUTHOR_INFO, {
    variables: { slug },
  });

  if (loading) return <Loader />;
  if (error) return <h4>{error.message}</h4>;
  const { author } = data;
  const { name, field, avatar, description, posts } = author;
  return (
    <Container maxWidth="lg">
      <Grid container mt={10}>
        <Grid
          size={{ xs: 12 }}
          display={"flex"}
          flexDirection={"column"}
          alignItems={"center"}
        >
          <Avatar src={avatar.url} sx={{ width: "250px", height: "250px" }} />
          <Typography component="h3" variant="h5" mt={4}>
            {name}
          </Typography>
          <Typography component="p" variant="p" color="text.secondary" mt={2}>
            {field}
          </Typography>
        </Grid>
        <Grid size={{ xs: 12 }} mt={5}>
          <div
            dangerouslySetInnerHTML={{
              __html: DOMPurify.sanitize(description.html),
            }}
          ></div>
        </Grid>
        <Grid size={{ xs: 12 }} mt={6}>
          <Typography component="h3" variant="h5">
            {name}'s blogs
          </Typography>
          <Grid container size={{ xs: 12 }} spacing={2} mt={2}>
            {posts.map((post) => (
              <Grid key={post.id} size={{ xs: 12, sm: 6, md: 4 }}>
                <CardEl
                  title={post.title}
                  slug={post.slug}
                  coverPhoto={post.coverPhoto}
                />
              </Grid>
            ))}
          </Grid>
        </Grid>
      </Grid>
    </Container>
  );
}

export default AuhtorPage;
