import { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import useToast from "hooks/useToast";
import apiClient from "lib/api";

import Cart from "models/Cart.model";
import Address from "models/Address.model";
import { PaymentMethod } from "@prisma/client";

const validationSchema = z.object({
  address: z.string().nonempty("Select an address"),
  shippingRateId: z.string().optional(),
  shippingMethodId: z.string().nonempty("Select a shipping method")
});

interface useCheckoutOptions {
  cart: Cart;
  total: number;
  paymentMethod?: string;
}

export default function useCheckout({
  cart,
  total,
  paymentMethod = PaymentMethod.TXC_CRYPTO
}: useCheckoutOptions) {
  const { errorToast } = useToast();
  const [openModal, setOpenModal] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState<Address | null>(null);

  const handleOpenModal = useCallback(() => {
    setOpenModal(true);
  }, []);

  const handleEditAddress = useCallback(
    (address: Address) => {
      setSelectedAddress(address);
      handleOpenModal();
    },
    [handleOpenModal]
  );

  const handleCloseModal = useCallback(() => {
    setOpenModal(false);
    setSelectedAddress(null);
  }, []);

  const methods = useForm({
    resolver: zodResolver(validationSchema),
    defaultValues: {
      address: "",
      shippingRateId: "",
      shippingMethodId: ""
    }
  });

  const {
    handleSubmit,
    formState: { isSubmitting, errors }
  } = methods;

  const handleFormSubmit = handleSubmit(async (values) => {
    try {
      const { data } = await apiClient.post("/checkout", {
        total,
        items: cart.items,
        address: values.address,
        shippingRateId: values.shippingRateId,
        shippingMethodId: values.shippingMethodId,
        paymentMethod
      });

      window.location.href = data.url;
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "An unknown error occurred";
      errorToast(errorMessage);
    }
  });

  return {
    errors,
    methods,
    openModal,
    isSubmitting,
    selectedAddress,
    handleOpenModal,
    handleFormSubmit,
    handleCloseModal,
    handleEditAddress
  };
}
