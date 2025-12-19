"use client";

import { useState, useEffect } from "react";
import Card from "@mui/material/Card";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormControl from "@mui/material/FormControl";
import FormLabel from "@mui/material/FormLabel";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Skeleton from "@mui/material/Skeleton";
import CurrencyBitcoin from "@mui/icons-material/CurrencyBitcoin";
import CreditCard from "@mui/icons-material/CreditCard";
import LocalAtm from "@mui/icons-material/LocalAtm";

import apiClient from "lib/api";

interface PaymentMethod {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
  networks?: { network: string; currency: string }[];
}

interface PaymentMethodSelectorProps {
  value: string;
  onChange: (value: string) => void;
}

const getIcon = (icon: string) => {
  switch (icon) {
    case "crypto":
      return <CurrencyBitcoin color="primary" />;
    case "card":
      return <CreditCard color="primary" />;
    case "cash":
      return <LocalAtm color="primary" />;
    default:
      return <CurrencyBitcoin color="primary" />;
  }
};

export default function PaymentMethodSelector({
  value,
  onChange
}: PaymentMethodSelectorProps) {
  const [methods, setMethods] = useState<PaymentMethod[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMethods = async () => {
      try {
        const { data } = await apiClient.get("/checkout/payment-methods");
        if (data.success && data.paymentMethods) {
          setMethods(data.paymentMethods);
          // Auto-select first method if none selected
          if (!value && data.paymentMethods.length > 0) {
            onChange(data.paymentMethods[0].id);
          }
        }
      } catch (error) {
        console.error("Failed to fetch payment methods:", error);
        // Fallback to TXC_CRYPTO
        setMethods([
          {
            id: "TXC_CRYPTO",
            name: "TXC Crypto",
            description: "Pay with TXC cryptocurrency",
            enabled: true
          }
        ]);
        if (!value) {
          onChange("TXC_CRYPTO");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchMethods();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loading) {
    return (
      <Card className="p-2 mb-2">
        <Typography variant="h6" gutterBottom>
          Payment Method
        </Typography>
        <Skeleton variant="rounded" height={60} sx={{ mb: 1 }} />
        <Skeleton variant="rounded" height={60} />
      </Card>
    );
  }

  return (
    <Card className="p-2 mb-2">
      <FormControl component="fieldset" fullWidth>
        <FormLabel component="legend">
          <Typography variant="h6" gutterBottom>
            Payment Method
          </Typography>
        </FormLabel>

        <RadioGroup
          value={value}
          onChange={(e) => onChange(e.target.value)}
          name="payment-method"
        >
          {methods.map((method) => (
            <Card
              key={method.id}
              variant="outlined"
              sx={{
                mb: 1,
                p: 1.5,
                cursor: "pointer",
                borderColor: value === method.id ? "primary.main" : "divider",
                borderWidth: value === method.id ? 2 : 1,
                bgcolor: value === method.id ? "primary.lighter" : "background.paper",
                "&:hover": {
                  borderColor: "primary.main",
                  bgcolor: "action.hover"
                }
              }}
              onClick={() => onChange(method.id)}
            >
              <FormControlLabel
                value={method.id}
                control={<Radio />}
                sx={{ m: 0, width: "100%" }}
                label={
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      width: "100%",
                      ml: 1
                    }}
                  >
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                      <Box>
                        <Typography variant="subtitle1" fontWeight={600}>
                          {method.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {method.description}
                        </Typography>
                      </Box>
                    </Box>

                    {method.id === "TXC_CRYPTO" && (
                      <Chip label="Recommended" size="small" color="primary" />
                    )}
                  </Box>
                }
              />

              {/* Show available networks for crypto */}
              {method.id === "TXC_CRYPTO" &&
                method.networks &&
                method.networks.length > 0 &&
                value === method.id && (
                  <Box
                    sx={{ mt: 1.5, ml: 4, display: "flex", gap: 0.5, flexWrap: "wrap" }}
                  >
                    {method.networks.map((net) => (
                      <Chip
                        key={`${net.network}-${net.currency}`}
                        label={`${net.currency} (${net.network})`}
                        size="small"
                        variant="outlined"
                      />
                    ))}
                  </Box>
                )}
            </Card>
          ))}
        </RadioGroup>
      </FormControl>
    </Card>
  );
}
