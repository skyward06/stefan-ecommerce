import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";

const styles = {
  card: {
    padding: 2,
    height: "100%",
    display: "grid",
    textAlign: "center",
    placeItems: "center"
  },
  title: {
    mt: 1
  }
};

export default function Card1({ title, amount }: { title: string; amount: number }) {
  return (
    <Card sx={styles.card}>
      <div>
        <Typography variant="h2">{amount}</Typography>
        <Typography variant="h6" color="grey.600" sx={styles.title}>
          {title}
        </Typography>
      </div>
    </Card>
  );
}
