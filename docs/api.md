# API Documentation

## Authentication
All API endpoints require JWT authentication unless specified otherwise.

### Register User
```
POST /identity-access/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe",
  "roles": ["customer"]
}
```

### Login
```
POST /identity-access/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

Response:
```json
{
  "access_token": "jwt_token_here"
}
```

## Orders

### Create Order
```
POST /orders
Authorization: Bearer <token>
Content-Type: application/json

{
  "pickupAddress": "123 Main St",
  "deliveryAddress": "456 Oak Ave",
  "items": ["item1", "item2"],
  "totalAmount": 25.99
}
```

### Get Order Status
```
GET /orders/:id
Authorization: Bearer <token>
```

## Routing & Tracking

### Create Route
```
POST /routing-tracking/routes
Authorization: Bearer <token>
Content-Type: application/json

{
  "orderId": "order_id",
  "driverId": "driver_id",
  "waypoints": [
    { "lat": 40.7128, "lng": -74.0060 },
    { "lat": 40.7589, "lng": -73.9851 }
  ]
}
```

### Update Tracking
```
POST /routing-tracking/tracking
Authorization: Bearer <token>
Content-Type: application/json

{
  "orderId": "order_id",
  "driverId": "driver_id",
  "location": { "lat": 40.7128, "lng": -74.0060 }
}
```

## Payments

### Process Payment (Stripe)
```
POST /payments/stripe
Authorization: Bearer <token>
Content-Type: application/json

{
  "orderId": "order_id",
  "amount": 25.99,
  "currency": "usd",
  "source": "tok_visa"
}
```

### Process Payment (PayPal)
```
POST /payments/paypal
Authorization: Bearer <token>
Content-Type: application/json

{
  "orderId": "order_id",
  "amount": 25.99,
  "currency": "USD"
}
```

## Notifications

### Send Push Notification
```
POST /notifications/push
Authorization: Bearer <token>
Content-Type: application/json

{
  "userId": "user_id",
  "title": "Order Update",
  "body": "Your order is on the way!",
  "data": { "orderId": "order_123" }
}
```

### Send Email
```
POST /notifications/email
Authorization: Bearer <token>
Content-Type: application/json

{
  "to": "user@example.com",
  "subject": "Order Confirmation",
  "html": "<h1>Your order has been confirmed</h1>"
}
```

### Send SMS
```
POST /notifications/sms
Authorization: Bearer <token>
Content-Type: application/json

{
  "to": "+1234567890",
  "body": "Your order is out for delivery"
}
```

## Error Responses
All endpoints return standard HTTP status codes with error details:

```json
{
  "statusCode": 400,
  "message": "Validation failed",
  "error": "Bad Request"
}
```

## Rate Limiting
- 100 requests per minute per IP
- 1000 requests per hour per user

## CORS
Allowed origins: Configured via `CORS_ORIGIN` environment variable
