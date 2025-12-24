# External Integrations

## Google Maps API

### Setup
1. Get API key from [Google Cloud Console](https://console.cloud.google.com/)
2. Enable Maps JavaScript API and Directions API
3. Set `GOOGLE_MAPS_API_KEY` environment variable

### Usage
- Route optimization in `RoutingTrackingService`
- Real-time location tracking
- Distance and duration calculations

### Rate Limits
- 40,000 requests per month (free tier)
- Upgrade for higher limits

## Firebase Cloud Messaging

### Setup
1. Create Firebase project at [Firebase Console](https://console.firebase.google.com/)
2. Generate server key in Project Settings > Cloud Messaging
3. Set `FIREBASE_SERVER_KEY` environment variable

### Usage
- Push notifications for order updates
- Driver location alerts
- Customer notifications

### Implementation
```typescript
// Send push notification
await this.firebase.messaging().send({
  token: userDeviceToken,
  notification: {
    title: 'Order Update',
    body: 'Your order is on the way!'
  },
  data: {
    orderId: order.id
  }
});
```

## Email Service (Nodemailer)

### Setup
1. Configure SMTP settings or use services like Gmail, SendGrid
2. Set environment variables:
   - `EMAIL_USER`
   - `EMAIL_PASS`
   - `EMAIL_HOST` (optional)

### Usage
- Order confirmations
- Delivery notifications
- Password reset emails

### Implementation
```typescript
const transporter = nodemailer.createTransporter({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

await transporter.sendMail({
  from: process.env.EMAIL_USER,
  to: user.email,
  subject: 'Order Confirmation',
  html: emailTemplate
});
```

## SMS Service (Twilio)

### Setup
1. Create Twilio account at [Twilio Console](https://console.twilio.com/)
2. Get Account SID, Auth Token, and phone number
3. Set environment variables:
   - `TWILIO_ACCOUNT_SID`
   - `TWILIO_AUTH_TOKEN`
   - `TWILIO_PHONE_NUMBER`

### Usage
- SMS notifications for delivery updates
- Driver alerts
- OTP verification

### Implementation
```typescript
const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

await client.messages.create({
  body: 'Your order is out for delivery',
  from: process.env.TWILIO_PHONE_NUMBER,
  to: user.phoneNumber
});
```

## Payment Gateways

### Stripe

#### Setup
1. Create Stripe account at [Stripe Dashboard](https://dashboard.stripe.com/)
2. Get API keys from Developers > API keys
3. Set `STRIPE_SECRET_KEY` and `STRIPE_PUBLISHABLE_KEY`

#### Usage
- Credit card payments
- Payment intents
- Webhooks for payment confirmation

#### Implementation
```typescript
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

const paymentIntent = await stripe.paymentIntents.create({
  amount: order.totalAmount * 100, // Convert to cents
  currency: 'usd',
  payment_method_types: ['card'],
  metadata: { orderId: order.id }
});
```

### PayPal

#### Setup
1. Create PayPal Business account
2. Get API credentials from [PayPal Developer](https://developer.paypal.com/)
3. Set `PAYPAL_CLIENT_ID` and `PAYPAL_CLIENT_SECRET`

#### Usage
- PayPal payments
- Express checkout
- Recurring payments

#### Implementation
```typescript
const paypal = require('@paypal/checkout-server-sdk');

const environment = new paypal.core.SandboxEnvironment(
  process.env.PAYPAL_CLIENT_ID,
  process.env.PAYPAL_CLIENT_SECRET
);

const client = new paypal.core.PayPalHttpClient(environment);

const request = new paypal.orders.OrdersCreateRequest();
request.requestBody({
  intent: 'CAPTURE',
  purchase_units: [{
    amount: {
      currency_code: 'USD',
      value: order.totalAmount
    }
  }]
});
```

## Observability Stack

### Prometheus
- Scrapes metrics from backend `/metrics` endpoint
- Default metrics: HTTP requests, response times, error rates
- Custom metrics: Active users, order processing time

### Jaeger
- Distributed tracing across microservices
- Traces API calls, database queries, external API calls
- Performance monitoring and bottleneck identification

### Winston Logging
- Structured JSON logging
- Multiple transports: Console, File, External services
- Configurable log levels: error, warn, info, debug

## Security Integrations

### Helmet
- Security headers for HTTP responses
- XSS protection, content security policy
- Prevents common web vulnerabilities

### Rate Limiting
- ThrottlerGuard for API rate limiting
- Configurable limits per user/IP
- Prevents abuse and DoS attacks

### CORS
- Cross-origin resource sharing configuration
- Allows frontend to communicate with backend
- Configurable allowed origins

## Database

### MongoDB
- Document-based NoSQL database
- Schemas defined with Mongoose
- Connection pooling and replica sets for high availability

## Container Orchestration

### Docker
- Containerized services for consistent deployment
- Multi-stage builds for optimized images
- Docker Compose for local development

### Docker Compose Services
- Backend (NestJS)
- Frontend (React)
- MongoDB
- Prometheus
- Jaeger
- Redis (future event streaming)

## Future Integrations

### Redis
- Caching layer
- Session storage
- Event streaming with Redis Streams

### AWS Services
- S3 for file storage
- SES for email
- SNS for notifications
- Lambda for serverless functions

### Monitoring
- Grafana for dashboards
- AlertManager for notifications
- ELK stack for log aggregation

## Configuration Management

### Environment Variables
- Centralized configuration
- Different values for dev/staging/prod
- Secure storage with Docker secrets/Kubernetes secrets

### Feature Flags
- Runtime feature toggling
- A/B testing capabilities
- Gradual rollouts

## API Documentation

### Swagger/OpenAPI
- Auto-generated API documentation
- Interactive testing interface
- Client SDK generation

## Testing

### Unit Tests
- Jest for backend testing
- Component testing for frontend
- Mock external services

### Integration Tests
- API endpoint testing
- Database integration
- External service mocking

### E2E Tests
- Full user journey testing
- Cypress for frontend
- Postman/Newman for API testing
