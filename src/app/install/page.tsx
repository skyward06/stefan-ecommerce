"use client";

import { useCallback, useState } from "react";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import Divider from "@mui/material/Divider";
import Typography from "@mui/material/Typography";
import apiClient from "lib/api";

export default function Seeder() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSeed = useCallback(async () => {
    setLoading(true);
    setSuccess(false);
    setError(null);

    try {
      await apiClient.post("/seeder");
      setSuccess(true);
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Failed to seed data.";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <Card
      sx={{
        p: 3,
        maxWidth: 600,
        margin: "2rem auto"
      }}
    >
      <Typography fontWeight={700} variant="h2">
        Seed Data to Database
      </Typography>

      <Typography variant="body1">
        Click the button below to seed dummy data to the cloud. <br /> This is useful for
        pushing data to the database.
      </Typography>

      <Button
        disableElevation
        color="primary"
        variant="contained"
        onClick={handleSeed}
        disabled={loading}
        sx={{ mt: 2 }}
      >
        {loading ? "Pushing..." : "Push Data"}
      </Button>

      {success && (
        <div>
          <Typography variant="body1" color="success" sx={{ mt: 2 }}>
            Data pushed successfully!
          </Typography>

          <Typography variant="body1" sx={{ mt: 1 }}>
            Admin account created successfully! <br />
            Email: <b>admin@example.com</b> <br />
            Password: <b>admin123</b>
          </Typography>

          <Divider />

          <Typography variant="body1" sx={{ mt: 1 }}>
            User account created successfully! <br />
            Email: <b>user@example.com</b> <br />
            Password: <b>user123</b>
          </Typography>
        </div>
      )}

      {error && (
        <Typography variant="body1" color="error" sx={{ mt: 2 }}>
          {error}
        </Typography>
      )}
    </Card>
  );
}
