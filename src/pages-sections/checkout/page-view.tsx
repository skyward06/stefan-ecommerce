"use client";

import { useState } from "react";

import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import Container from "@mui/material/Container";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import DialogContent from "@mui/material/DialogContent";
import FormHelperText from "@mui/material/FormHelperText";
import Add from "@mui/icons-material/Add";

import { FlexBetween } from "components/flex-box";
import { FormProvider } from "components/form-hook";
import NotFoundView from "./components/not-found";

import AddressItem from "./components/address-item";
import OrderSummery from "./components/order-summery";
import ShippingMethodSelector from "./components/shipping-method-selector";
import PaymentMethodSelector from "./components/payment-method-selector";
import { AddressForm } from "pages-sections/user-dashboard/address/address-form";

import useCheckout from "./use-checkout";

import Cart from "models/Cart.model";
import Address from "models/Address.model";
import { IdName } from "models/Shipping.model";

interface Props {
  cart: Cart;
  countries: IdName[];
  addresses: Address[];
}

export function CheckoutPageView({ cart, addresses, countries }: Props) {
  const [shippingRate, setShippingRate] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState("TXC_CRYPTO");

  const itemsTotal = cart.items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const total = itemsTotal + shippingRate;

  const {
    errors,
    methods,
    openModal,
    isSubmitting,
    selectedAddress,
    handleOpenModal,
    handleCloseModal,
    handleFormSubmit,
    handleEditAddress
  } = useCheckout({ cart, total, paymentMethod });

  if (cart.totalItems === 0) return <NotFoundView />;

  return (
    <Container className="mt-2 mb-2">
      <Grid container spacing={3}>
        {/* DELIVERY ADDRESS LIST */}
        <Grid size={{ md: 8, xs: 12 }}>
          <FormProvider methods={methods} onSubmit={handleFormSubmit}>
            <Card className="p-2 mb-2">
              <FlexBetween mb={2}>
                <Typography variant="h4">Delivery Address</Typography>

                <IconButton size="small" color="primary" onClick={handleOpenModal}>
                  <Add />
                </IconButton>
              </FlexBetween>

              {/* ADDRESS LIST CONTAINER */}
              <Grid container spacing={3}>
                {addresses.map((address) => (
                  <Grid size={{ md: 4, sm: 6, xs: 12 }} key={address.id}>
                    <AddressItem
                      address={address}
                      onEdit={() => handleEditAddress(address)}
                    />
                  </Grid>
                ))}

                {errors.address && (
                  <Grid size={12}>
                    <FormHelperText error>{errors.address.message}</FormHelperText>
                  </Grid>
                )}
              </Grid>
            </Card>

            {/* SHOW SHIPPING METHODS BASED ON ADDRESS  */}
            {methods.watch("address") && (
              <ShippingMethodSelector setShippingRate={(rate) => setShippingRate(rate)} />
            )}

            {/* PAYMENT METHOD SELECTOR */}
            <PaymentMethodSelector value={paymentMethod} onChange={setPaymentMethod} />

            <Button
              id="submit"
              type="submit"
              color="primary"
              variant="contained"
              loading={isSubmitting}
            >
              Proceed to Pay
            </Button>
          </FormProvider>

          {/* EDIT AND CREATE ADDRESS DIALOG FORM MODAL */}
          <Dialog open={openModal} onClose={handleCloseModal}>
            <DialogContent>
              <Typography variant="h5" sx={{ mb: 4 }}>
                Add New Address
              </Typography>

              <AddressForm
                countries={countries}
                onClose={handleCloseModal}
                address={selectedAddress ?? undefined}
              />
            </DialogContent>
          </Dialog>
        </Grid>

        {/* ORDER SUMMERY */}
        <Grid size={{ md: 4, xs: 12 }}>
          <OrderSummery items={cart.items} total={total} shippingRate={shippingRate} />
        </Grid>
      </Grid>
    </Container>
  );
}
