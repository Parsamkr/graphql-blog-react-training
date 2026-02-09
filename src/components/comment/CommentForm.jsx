import { useMutation } from "@apollo/client/react";
import { Button, Grid, TextField, Typography } from "@mui/material";
import { useState, useEffect } from "react";
import { CREATE_COMMENT } from "../../graphql/mutations";
import { ToastContainer, toast } from "react-toastify";

function CommentForm({ slug }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [comment, setComment] = useState("");

  const [sendComment, { loading, data, error }] = useMutation(CREATE_COMMENT, {
    variables: { name, email, text: comment, slug },
  });

  const sendHandler = () => {
    if (name && email && comment) {
      sendComment();
    } else {
      toast.warn("please fill all the fields");
    }
  };

  useEffect(() => {
    if (data) {
      toast.success("comment sent successfully");
      setName("");
      setEmail("");
      setComment("");
    }
    if (error) {
      toast.error("something went wrong");
    }
  }, [data, error]);

  return (
    <Grid
      container
      size={{ xs: 12 }}
      sx={{
        boxShadow: "rgba(0,0,0,0.1) 0px 4px 12px",
        borderRadius: 4,
        py: 1,
        mt: 5,
      }}
    >
      <Grid size={{ xs: 12 }} m={2}>
        <Typography component="p" variant="h6" fontWeight={700} color="primary">
          Leave a comment
        </Typography>
      </Grid>
      <Grid size={{ xs: 12 }} m={2}>
        <TextField
          label="Name"
          variant="outlined"
          fullWidth
          sx={{ mb: 2, width: "100%" }}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <TextField
          label="Email"
          variant="outlined"
          fullWidth
          sx={{ mb: 2, width: "100%" }}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <TextField
          label="Comment"
          variant="outlined"
          fullWidth
          multiline
          minRows={4}
          sx={{ mb: 2, width: "100%" }}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
      </Grid>
      <Grid size={{ xs: 12 }} m={2} display="flex" justifyContent="flex-end">
        {loading ? (
          <Button variant="contained" color="primary" disabled>
            submitting...
          </Button>
        ) : (
          <Button variant="contained" color="primary" onClick={sendHandler}>
            Submit
          </Button>
        )}
      </Grid>
      <ToastContainer position="top-center" />
    </Grid>
  );
}

export default CommentForm;
