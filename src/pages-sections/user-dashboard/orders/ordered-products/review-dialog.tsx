import { useState } from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import Rating from "@mui/material/Rating";
import TextField from "@mui/material/TextField";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Typography from "@mui/material/Typography";

interface Props {
  error: string;
  openModal: boolean;
  handleCloseModal: () => void;
  handleSubmitReview: (rating: number, comment: string) => Promise<void>;
}

export default function ReviewDialog({
  error,
  openModal,
  handleCloseModal,
  handleSubmitReview
}: Props) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  const onClose = () => {
    handleCloseModal();
    setComment("");
    setRating(0);
  };

  return (
    <Dialog onClose={onClose} open={openModal} fullWidth>
      <DialogContent>
        <Typography variant="body1" mb={0.5}>
          Rating:
        </Typography>

        <Rating
          value={rating}
          size="large"
          onChange={(_, newValue) => setRating(newValue!)}
        />

        <Typography variant="body1" mt={2} mb={0.5}>
          Comment:
        </Typography>

        <TextField
          fullWidth
          multiline
          rows={4}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Write your review here..."
        />

        {error && (
          <Typography variant="body1" color="error.main" mt={1}>
            {error}
          </Typography>
        )}
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button autoFocus onClick={onClose}>
          Cancel
        </Button>

        <Button
          autoFocus
          color="primary"
          variant="contained"
          onClick={() => handleSubmitReview(rating, comment)}
        >
          Submit
        </Button>
      </DialogActions>
    </Dialog>
  );
}
