import { useQuery } from "@apollo/client/react";
import { GET_COMMENTS } from "../../graphql/queries";
import { Avatar, Box, Grid, Typography } from "@mui/material";

function Comments({ slug }) {
  const { loading, error, data } = useQuery(GET_COMMENTS, {
    variables: { slug },
  });
  console.log(data);

  if (loading) return;
  if (error) return <h4>{error.message}</h4>;

  return (
    <Grid
      container
      sx={{
        boxShadow: "rgba(0,0,0,0.1) 0px 4px 12px",
        borderRadius: 4,
        py: 1,
        mt: 8,
      }}
    >
      <Grid size={{ xs: 12 }} m={2}>
        <Typography component="p" variant="h6" fontWeight={700} color="primary">
          comments
        </Typography>
        {data.post.comment.map((comment) => (
          <Grid
            key={comment.id}
            size={{ xs: 12 }}
            m={2}
            p={2}
            border="1px solid silver"
            borderRadius={1}
          >
            <Box display="flex" alignItems="center" gap={1}>
              <Avatar>{comment.name[0]}</Avatar>
              <Typography component="span" variant="p" fontWeight={700}>
                {comment.name}
              </Typography>
            </Box>
            <Typography component="p" variant="p" p={2}>
              {comment.text}
            </Typography>
          </Grid>
        ))}
      </Grid>
    </Grid>
  );
}

export default Comments;
