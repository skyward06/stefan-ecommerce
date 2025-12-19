export const appConfig = {
  appName: process.env.NEXT_PUBLIC_APP_NAME || "AppName",
  appDescription:
    "Bazaar is a Next.js E-commerce template. Build SEO friendly Online store, delivery app and Multi vendor store",

  domainUrl: process.env.NEXT_PUBLIC_BASE_URL,
  apiUrl: `${process.env.NEXT_PUBLIC_BASE_URL}/api`,

  // NextAuth configuration
  auth: {
    login: "/login",
    signUp: "/register",
    afterLogin: "/",
    afterLogout: "/login",
    newUser: "/dashboard/profile",
    error: "/error"
  },

  // Google configuration
  google: {
    clientId: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET
  },

  // AWS S3 configuration
  aws: {
    accessKey: process.env.AWS_S3_ACCESS_KEY,
    secretKey: process.env.AWS_S3_SECRET_KEY,
    region: process.env.AWS_S3_BUCKET_REGION,
    bucketName: process.env.AWS_S3_BUCKET_NAME,
    domain: process.env.AWS_S3_DOMAIN
  },

  // Stripe payment configuration
  stripe: {
    secretKey: process.env.STRIPE_SECRET_KEY,
    clientId: process.env.NEXT_PUBLIC_STRIPE_CLIENT_ID,
    webhookSecretKey: process.env.STRIPE_WEBHOOK_SECRET_KEY,
    publishableKey: process.env.NEXT_STRIPE_PUBLISHABLE_KEY,
    redirectUri: `${process.env.NEXT_PUBLIC_BASE_URL}/api/auth/stripe`
  },

  // TXC Payment Gateway configuration
  txcGateway: {
    apiUrl: process.env.TXC_GATEWAY_API_URL || "http://localhost:4000/graphql",
    uiUrl: process.env.TXC_GATEWAY_UI_URL || "http://localhost:8080",
    apiKey: process.env.TXC_GATEWAY_API_KEY || "",
    webhookSecret: process.env.TXC_GATEWAY_WEBHOOK_SECRET || ""
  },

  // Email configuration
  email: {
    from: process.env.EMAIL_FROM,
    host: process.env.EMAIL_SERVER_HOST,
    port: process.env.EMAIL_SERVER_PORT,
    // Use secure:true for port 465, false for port 587
    secure: Number(process.env.EMAIL_SERVER_PORT) === 465,
    auth: {
      user: process.env.EMAIL_SERVER_USER,
      pass: process.env.EMAIL_SERVER_PASSWORD
    }
  }
};
