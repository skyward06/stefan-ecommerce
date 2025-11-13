interface Address {
  id: string;
  name: string;
  phone: string;
  addressLine: string;
  city: { id: string; name: string };
  state: { id: string; name: string };
  country: { id: string; name: string };
}

export default Address;
