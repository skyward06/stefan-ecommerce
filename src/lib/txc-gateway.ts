/**
 * TXC Payment Gateway Client
 * This client communicates with the TXC Payment Gateway API via GraphQL
 */

import { appConfig } from "utils/config";

// GraphQL mutation for creating a payment
const CREATE_PAYMENT_MUTATION = `
  mutation CreatePayment($apiKey: String!, $data: CreatePaymentInput!) {
    createPayment(apiKey: $apiKey, data: $data) {
      id
      externalId
      amountRequested
      amountPaid
      fiatAmount
      fiatCurrency
      exchangeRate
      network
      currency
      paymentAddress
      status
      requiredConfirmations
      currentConfirmations
      expiresAt
      detectedAt
      confirmedAt
      completedAt
      customerEmail
      customerName
      successUrl
      cancelUrl
      merchantId
      createdAt
    }
  }
`;

// GraphQL query for getting payment by external ID
const GET_PAYMENT_BY_EXTERNAL_ID_QUERY = `
  query PaymentByExternalId($apiKey: String!, $externalId: String!) {
    paymentByExternalId(apiKey: $apiKey, externalId: $externalId) {
      id
      externalId
      amountRequested
      amountPaid
      fiatAmount
      fiatCurrency
      exchangeRate
      network
      currency
      paymentAddress
      status
      requiredConfirmations
      currentConfirmations
      expiresAt
      detectedAt
      confirmedAt
      completedAt
      customerEmail
      customerName
      successUrl
      cancelUrl
      merchantId
      createdAt
    }
  }
`;

// GraphQL query for getting payment by ID
const GET_PAYMENT_QUERY = `
  query Payment($data: IDInput!) {
    payment(data: $data) {
      id
      externalId
      amountRequested
      amountPaid
      fiatAmount
      fiatCurrency
      exchangeRate
      network
      currency
      paymentAddress
      status
      requiredConfirmations
      currentConfirmations
      expiresAt
      detectedAt
      confirmedAt
      completedAt
      customerEmail
      customerName
      successUrl
      cancelUrl
      merchantId
      createdAt
    }
  }
`;

// GraphQL query for getting supported payment methods
const GET_PAYMENT_METHODS_QUERY = `
  query PaymentMethods($apiKey: String) {
    paymentMethods(apiKey: $apiKey) {
      network
      currencies
      enabled
    }
  }
`;

// GraphQL mutation for cancelling a payment
const CANCEL_PAYMENT_MUTATION = `
  mutation CancelPayment($apiKey: String!, $data: IDInput!) {
    cancelPayment(apiKey: $apiKey, data: $data) {
      id
      status
    }
  }
`;

export type PaymentNetwork = "TXC" | "ETH" | "BASE" | "BSC" | "POLYGON";
export type PaymentCurrency = "TXC" | "ETH" | "USDC" | "USDT";
export type PaymentStatus =
  | "PENDING"
  | "DETECTED"
  | "CONFIRMING"
  | "UNDERPAID"
  | "OVERPAID"
  | "COMPLETED"
  | "EXPIRED"
  | "REFUNDED"
  | "CANCELLED";

export interface CreatePaymentInput {
  externalId?: string;
  amount: number; // Amount in cents for fiat
  fiatCurrency?: string;
  network: PaymentNetwork;
  currency: PaymentCurrency;
  customerEmail?: string;
  customerName?: string;
  successUrl?: string;
  cancelUrl?: string;
  metadata?: Record<string, any>;
  expirationMinutes?: number;
}

export interface TXCPayment {
  id: string;
  externalId?: string;
  amountRequested: string;
  amountPaid: string;
  fiatAmount?: string;
  fiatCurrency?: string;
  exchangeRate?: string;
  network: PaymentNetwork;
  currency: PaymentCurrency;
  paymentAddress: string;
  status: PaymentStatus;
  requiredConfirmations: number;
  currentConfirmations: number;
  expiresAt: string;
  detectedAt?: string;
  confirmedAt?: string;
  completedAt?: string;
  customerEmail?: string;
  customerName?: string;
  successUrl?: string;
  cancelUrl?: string;
  merchantId: string;
  createdAt: string;
}

export interface PaymentMethodInfo {
  network: PaymentNetwork;
  currencies: PaymentCurrency[];
  enabled: boolean;
}

class TXCGatewayError extends Error {
  constructor(
    message: string,
    public errors?: any[]
  ) {
    super(message);
    this.name = "TXCGatewayError";
  }
}

async function graphqlRequest<T>(
  query: string,
  variables: Record<string, any>
): Promise<T> {
  const response = await fetch(appConfig.txcGateway.apiUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ query, variables })
  });

  const responseText = await response.text();

  if (!response.ok) {
    throw new TXCGatewayError(`HTTP error: ${response.status} ${response.statusText}`);
  }

  let result;
  try {
    result = JSON.parse(responseText);
  } catch (e) {
    throw new TXCGatewayError(`Failed to parse response: ${responseText}`);
  }

  if (result.errors && result.errors.length > 0) {
    throw new TXCGatewayError(result.errors[0].message, result.errors);
  }

  return result.data;
}

/**
 * Create a new payment in the TXC Payment Gateway
 */
export async function createTXCPayment(input: CreatePaymentInput): Promise<TXCPayment> {
  const apiKey = appConfig.txcGateway.apiKey;

  if (!apiKey) {
    throw new TXCGatewayError("TXC Gateway API key is not configured");
  }

  const data = await graphqlRequest<{ createPayment: TXCPayment }>(
    CREATE_PAYMENT_MUTATION,
    { apiKey, data: input }
  );

  return data.createPayment;
}

/**
 * Get payment by external ID (order ID)
 */
export async function getTXCPaymentByExternalId(
  externalId: string
): Promise<TXCPayment | null> {
  const apiKey = appConfig.txcGateway.apiKey;

  if (!apiKey) {
    throw new TXCGatewayError("TXC Gateway API key is not configured");
  }

  const data = await graphqlRequest<{ paymentByExternalId: TXCPayment | null }>(
    GET_PAYMENT_BY_EXTERNAL_ID_QUERY,
    { apiKey, externalId }
  );

  return data.paymentByExternalId;
}

/**
 * Get payment by ID
 */
export async function getTXCPaymentById(id: string): Promise<TXCPayment | null> {
  const data = await graphqlRequest<{ payment: TXCPayment | null }>(GET_PAYMENT_QUERY, {
    data: { id }
  });

  return data.payment;
}

/**
 * Get supported payment methods
 */
export async function getTXCPaymentMethods(): Promise<PaymentMethodInfo[]> {
  const apiKey = appConfig.txcGateway.apiKey;

  const data = await graphqlRequest<{ paymentMethods: PaymentMethodInfo[] }>(
    GET_PAYMENT_METHODS_QUERY,
    { apiKey }
  );

  return data.paymentMethods;
}

/**
 * Cancel a pending payment
 */
export async function cancelTXCPayment(paymentId: string): Promise<TXCPayment> {
  const apiKey = appConfig.txcGateway.apiKey;

  if (!apiKey) {
    throw new TXCGatewayError("TXC Gateway API key is not configured");
  }

  const data = await graphqlRequest<{ cancelPayment: TXCPayment }>(
    CANCEL_PAYMENT_MUTATION,
    {
      apiKey,
      data: { id: paymentId }
    }
  );

  return data.cancelPayment;
}

/**
 * Generate the payment page URL for the TXC Payment Gateway UI
 */
export function getTXCPaymentUrl(paymentId: string): string {
  return `${appConfig.txcGateway.uiUrl}/pay/${paymentId}`;
}

/**
 * Verify webhook signature from TXC Payment Gateway
 */
export function verifyTXCWebhookSignature(payload: string, signature: string): boolean {
  const secret = appConfig.txcGateway.webhookSecret;

  if (!secret) {
    console.warn("TXC Gateway webhook secret is not configured");
    return false;
  }

  // Simple HMAC verification using Web Crypto API
  // In production, use a proper HMAC library
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const crypto = require("crypto");
  const expectedSignature = crypto
    .createHmac("sha256", secret)
    .update(payload)
    .digest("hex");

  return signature === expectedSignature;
}
