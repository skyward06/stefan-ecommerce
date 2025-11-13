import Grid from "@mui/material/Grid";
import Avatar from "@mui/material/Avatar";
import Typography from "@mui/material/Typography";

import { ProfileAnalyticsCard, ProfileCard } from "./styles";

interface Props {
  bio: string;
  userName: string;
  userImage: string;
  orders: {
    total: number;
    cancelled: number;
    awaiting: number;
  };
}

export default function UserAnalytics({ userName, userImage, orders, bio }: Props) {
  const INFO_LIST = [
    { amount: orders.total, title: "All Orders" },
    { amount: orders.cancelled, title: "Cancelled Orders" },
    { amount: orders.awaiting, title: "Awaiting Delivery" }
  ];

  return (
    <Grid container spacing={3}>
      <Grid size={{ md: 6, xs: 12 }}>
        <ProfileCard>
          <Avatar variant="rounded" alt={userName} src={userImage} className="avatar" />

          <div>
            <Typography variant="h5">{userName}</Typography>
            {bio ? (
              <Typography variant="body1" color="grey.600">
                {bio}
              </Typography>
            ) : null}
          </div>
        </ProfileCard>
      </Grid>

      <Grid container spacing={3} size={{ md: 6, xs: 12 }}>
        {INFO_LIST.map((item) => (
          <Grid size={{ lg: 3, xs: 6 }} key={item.title}>
            <ProfileAnalyticsCard>
              <Typography variant="h3" color="primary">
                {item.amount}
              </Typography>

              <Typography variant="body1" className="title">
                {item.title}
              </Typography>
            </ProfileAnalyticsCard>
          </Grid>
        ))}
      </Grid>
    </Grid>
  );
}
