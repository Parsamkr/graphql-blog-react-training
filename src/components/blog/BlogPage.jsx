import { useQuery } from "@apollo/client/react";
import Loader from "../shared/Loader";
import { useNavigate, useParams } from "react-router-dom";
import { GET_BLOG_INFO } from "../../graphql/queries";
import { Avatar, Box, Container, Grid, Typography } from "@mui/material";
import { ArrowBackRounded } from "@mui/icons-material";
import DOMPurify from "dompurify";
import CommentForm from "../comment/CommentForm";
import Comments from "../comment/Comments";

function BlogPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { loading, data, error } = useQuery(GET_BLOG_INFO, {
    variables: { slug },
  });

  if (loading) return <Loader />;
  if (error) return <h4>{error.message}</h4>;

  return (
    <Container maxWidth="lg">
      <Grid container>
        <Grid
          size={{ xs: 12 }}
          mt={9}
          display="flex"
          justifyContent="flex-start"
        >
          <ArrowBackRounded
            sx={{ cursor: "pointer", pr: 2, mb: 2, pt: 1 }}
            onClick={() => navigate(-1)}
          />
          <Typography
            component="h2"
            variant="h4"
            fontWeight={700}
            color="primary"
          >
            {data.post.title}
          </Typography>
        </Grid>
        <Grid size={{ xs: 12 }} mt={6}>
          <img
            src={data.post.coverPhoto.url}
            alt={data.post.title}
            style={{ width: "100%", borderRadius: 15 }}
          />
        </Grid>
        <Grid size={{ xs: 12 }} mt={7} display="flex" alignItems="center">
          <Avatar
            src={data.post.author.avatar.url}
            sx={{ width: 80, height: 80, mr: 2 }}
          />
          <Box component="div">
            <Typography component="p" variant="h5" fontWeight={700}>
              {data.post.author.name}
            </Typography>
            <Typography component="p" variant="p" color="text.secondary">
              {data.post.author.field}
            </Typography>
          </Box>
        </Grid>
        <Grid size={{ xs: 12 }} mt={5}>
          <div
            dangerouslySetInnerHTML={{
              __html: DOMPurify.sanitize(data.post.content.html),
            }}
          ></div>
        </Grid>
        <Grid size={{ xs: 12 }} mt={5}>
          <CommentForm slug={slug} />
        </Grid>
        <Grid size={{ xs: 12 }} mt={5}>
          <Comments slug={slug} />
        </Grid>
      </Grid>
    </Container>
  );
}

export default BlogPage;
