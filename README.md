## ENV VARIABLES

```txt
NEXT_PUBLIC_APP_NAME="Bazaar"
NEXT_PUBLIC_BASE_URL="http://localhost:3000"

# Database URI
DATABASE_URL="mongodb+srv://{{user}}:{{password}}@{{host}}/{{database}}?retryWrites=true&w=majority"

# Next auth
AUTH_URL="http://localhost:3000"
# You can use https://jwtsecrets.com/ to get a key
AUTH_SECRET=""

# Google login
GOOGLE_CLIENT_SECRET=""
GOOGLE_CLIENT_ID=""

# AWS s3 service
AWS_BUCKET_NAME="bazaar-vendor"
AWS_BUCKET_REGION="eu-north-1"
AWS_ACCESS_KEY=""
AWS_SECRET_KEY=""

# Stripe payment method service
NEXT_PUBLIC_STRIPE_CLIENT_ID=""
STRIPE_SECRET_KEY=""
NEXT_STRIPE_PUBLISHABLE_KEY=""
STRIPE_WEBHOOK_SECRET_KEY=""


# SMTP email service
EMAIL_SERVER_HOST=""
EMAIL_SERVER_PORT=""
EMAIL_SERVER_USER=""
EMAIL_SERVER_PASSWORD=""
EMAIL_FROM=""

```

## USER LOGIN INFO

```txt
//  CUSTOMER LOGIN
EMAIL: user@example.com
PASSWORD: User123

EMAIL: user.two@gmail.com
PASSWORD: User123

//  SELLER LOGIN
EMAIL: seller@example.com
PASSWORD: Seller123

EMAIL: john@example.com
PASSWORD: John123

EMAIL: seller_two@example.com
PASSWORD: Seller@123

//  ADMIN LOGIN
EMAIL: admin@example.com
PASSWORD: Admin123
```

## Google OAuth Setup

This application uses Google OAuth for user authentication. Follow these steps to configure Google OAuth for your project.

### Prerequisites

- A Google account
- Access to Google Cloud Console

### Step 1: Create a Google Cloud Project

1. Go to the [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Make sure the project is selected in the project dropdown

### Step 2: Enable Google+ API

1. In the Google Cloud Console, navigate to **APIs & Services** > **Library**
2. Search for "Google+ API" or "Google Identity"
3. Click on it and press **Enable**

### Step 3: Configure OAuth Consent Screen

1. Go to **APIs & Services** > **OAuth consent screen**
2. Choose **External** user type (unless you're using Google Workspace)
3. Fill in the required information:
   - App name: Your application name
   - User support email: Your email address
   - Developer contact information: Your email address
4. Add your domain to **Authorized domains** if deploying to production
5. Save and continue through the remaining steps

### Step 4: Create OAuth Credentials

1. Navigate to **APIs & Services** > **Credentials**
2. Click **Create Credentials** > **OAuth client ID**
3. Select **Web application** as the application type
4. Configure the following settings:
   - **Name**: Give your OAuth client a descriptive name
   - **Authorized JavaScript origins**:
     - Development: `http://localhost:3000`
     - Production: `https://yourdomain.com`
   - **Authorized redirect URIs**:
     - Development: `http://localhost:3000/api/auth/callback/google`
     - Production: `https://yourdomain.com/api/auth/callback/google`
5. Click **Create**

### Step 5: Configure Environment Variables

After creating the OAuth client, you'll receive a **Client ID** and **Client Secret**. Add these to your `.env` file:

```
GOOGLE_CLIENT_SECRET=""
GOOGLE_CLIENT_ID=""
```

## Stripe Payment Setup

This guide will walk you through setting up Stripe payments for your application.

### Prerequisites

- A Stripe account
- Access to Stripe Dashboard

### Step 1: Create a Stripe Account

1. Go to [Stripe](https://stripe.com) and create an account
2. Complete the account verification process
3. Access your Stripe Dashboard

### Step 2: Get Your API Keys

1. In the Stripe Dashboard, navigate to **Developers** > **API keys**
2. You'll find two types of keys:
   - **Publishable key**: Used on the client-side (safe to expose)
   - **Secret key**: Used on the server-side (keep private)
3. Copy both the **Test** keys for development

### Step 3: Configure Webhooks

Webhooks allow Stripe to notify your application about payment events. The setup differs between development and production environments:

#### Development Mode (Using Stripe CLI)

For local development, use the Stripe CLI to forward webhook events:

1. Install the [Stripe CLI](https://stripe.com/docs/stripe-cli)
2. Login to your Stripe account:
   ```bash
   stripe login
   ```
3. Forward events to your local server:
   ```bash
   stripe listen --forward-to localhost:3000/api/webhooks/stripe
   ```
4. The CLI will display a webhook signing secret (starts with `whsec_`). Copy this for your `.env` file
5. Keep the CLI running while developing to receive webhook events

**Benefits of using Stripe CLI for development:**

- No need to expose your local server to the internet
- Real-time event forwarding
- Easy testing and debugging

#### Production Mode (Dashboard Configuration)

For production, configure webhooks directly in the Stripe Dashboard:

1. Go to **Developers** > **Webhooks** in your Stripe Dashboard
2. Click **Add endpoint**
3. Configure the endpoint:
   - **Endpoint URL**: `https://yourdomain.com/api/webhooks/stripe`
   - **Events to send**: Select the events you want to listen for:
     - `checkout.session.completed`
     - `checkout.session.expired`

4. Click **Add endpoint**
5. Copy the **Signing secret** from the webhook details page

**Important Notes:**

- Use different webhook endpoints for test and live modes
- Ensure your production server can handle HTTPS requests
- Test your webhook endpoint using Stripe's webhook testing tool
- Consider implementing idempotency to handle duplicate events

### Step 4: Configure Environment Variables

Add your Stripe keys to your `.env` file:

```
NEXT_PUBLIC_STRIPE_CLIENT_ID=""
STRIPE_SECRET_KEY=""
NEXT_STRIPE_PUBLISHABLE_KEY=""
STRIPE_WEBHOOK_SECRET_KEY=""
```
