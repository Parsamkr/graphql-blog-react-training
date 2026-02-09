import { useQuery } from "@apollo/client/react";
import { Avatar, Divider, Grid, Typography } from "@mui/material";
import { GET_AUTHORS_INFO } from "../../graphql/queries";
import { Link } from "react-router-dom";
import { Fragment } from "react";
import Loader from "../shared/Loader";

function Authors() {
  const { loading, error, data } = useQuery(GET_AUTHORS_INFO);
  if (loading) return <Loader />;
  if (error) return <h4>{error.message}</h4>;
  const { authors } = data;
  return (
    <Grid
      container
      sx={{ boxShadow: "rgba(0,0,0,0.1) 0px 4px 12px", borderRadius: 4 }}
    >
      {authors.map((author, index) => (
        <Fragment key={author.id}>
          <Grid size={{ xs: 12 }} p={2}>
            <Link
              to={`/authors/${author.slug}`}
              style={{
                display: "flex",
                textDecoration: "none",
                alignItems: "center",
              }}
            >
              <Avatar src={author.avatar.url} sx={{ mr: 2 }} />
              <Typography component="p" variant="p" color="text.secondary">
                {author.name}
              </Typography>
            </Link>
          </Grid>
          {index !== authors.length - 1 && (
            <Grid size={{ xs: 12 }}>
              <Divider variant="middle" />
            </Grid>
          )}
        </Fragment>
      ))}
    </Grid>
  );
}

export default Authors;
