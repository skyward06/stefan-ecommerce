export interface IdName {
  id: string;
  name: string;
}

export interface Country {
  id: string;
  name: string;
  code: string;
}

export interface State {
  id: string;
  name: string;
  country: IdName;
}

export interface City {
  id: string;
  name: string;
  stateId: string;
  state: Omit<State, "id">;
}

export interface ShippingMethod {
  id: string;
  name: string;
  shippingRates: { id: string; rate: number }[];
}

export interface ShippingZone {
  id: string;
  name: string;
  cities: IdName[];
  states: IdName[];
  countries: IdName[];
  shippingMethods: IdName[];
}

export interface ShippingRate {
  id: string;
  rate: number;
  shippingMethod: IdName;
  shippingZone: IdName | null;
}

export interface ResponseShippingMethod {
  id: string;
  name: string;
  shippingRate?: {
    id: string;
    rate: number;
    shippingMethodId: string;
    shippingZoneId: string | null;
  };
}

export interface APIShippingMethodsResult {
  totalMethods: number;
  message: null | string;
  shippingMethods: ResponseShippingMethod[];
}
