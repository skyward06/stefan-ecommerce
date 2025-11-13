import { memo } from "react";
import Image from "next/image";
import Avatar from "@mui/material/Avatar";
import Rating from "@mui/material/Rating";
import Typography from "@mui/material/Typography";

import { getDateDifference } from "lib/helpers";
import { ReviewRoot } from "../styles";
import { Review } from "../types";

export default function ProductReviews({ reviews }: { reviews: Review[] }) {
  return reviews.map((review) => <ReviewItem key={review.id} review={review} />);
}

const ReviewItem = memo(({ review }: { review: Review }) => {
  const { comment, createdAt, rating, user } = review;

  return (
    <ReviewRoot>
      <div className="user-info">
        <Avatar variant="rounded" className="user-avatar">
          <Image fill sizes="48px" src={user.image} alt={user.firstName} />
        </Avatar>

        <div>
          <Typography variant="h5" className="user-name">
            {user.firstName} {user.lastName}
          </Typography>

          <div className="user-rating">
            <Rating size="small" value={rating} color="warn" readOnly />
            <Typography variant="h6">{rating}</Typography>
            <Typography component="span">{getDateDifference(createdAt)}</Typography>
          </div>
        </div>
      </div>

      <Typography variant="body1" className="user-comment">
        {comment}
      </Typography>
    </ReviewRoot>
  );
});
