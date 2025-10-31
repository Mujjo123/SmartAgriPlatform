# API Documentation

## Overview

The Smart Agriculture Platform backend provides RESTful APIs for handling contact forms and other agricultural data services.

## Base URL

```
http://localhost:3001
```

## Endpoints

### Contact Form

#### Submit Contact Form

- **URL**: `/contact`
- **Method**: `POST`
- **Description**: Submit a contact form and send email notification

##### Request Body

```json
{
  "fullname": "string",
  "emailaddress": "string",
  "mobileNumber": "string",
  "emailsubject": "string",
  "message": "string"
}
```

##### Response

**Success Response:**
- **Code**: 200 OK
- **Content**: `"Contact saved and email sent"`

**Error Response:**
- **Code**: 500 Internal Server Error
- **Content**: `"Error saving contact"` or `"Error sending email"`

##### Example

```bash
curl -X POST http://localhost:3001/contact \
  -H "Content-Type: application/json" \
  -d '{
    "fullname": "John Doe",
    "emailaddress": "john@example.com",
    "mobileNumber": "1234567890",
    "emailsubject": "Inquiry about services",
    "message": "I would like to know more about your services."
  }'
```

## Database Schema

### Contact Schema

```javascript
const contactSchema = new mongoose.Schema({
  fullname: String,
  emailaddress: String,
  mobileNumber: String,
  emailsubject: String,
  message: String,
  date: { type: Date, default: Date.now }
});
```

## Environment Variables

The application requires the following environment variables to be set in a `.env` file:

```env
DB_URI=mongodb://localhost:27017/smartagriculture
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
PORT=3001
```

## Error Handling

All API endpoints return appropriate HTTP status codes:
- `200`: Success
- `400`: Bad Request
- `500`: Internal Server Error

## Rate Limiting

Currently, there is no rate limiting implemented. For production use, consider implementing rate limiting to prevent abuse.

## Authentication

Currently, the APIs do not require authentication. For production use, consider implementing authentication for sensitive endpoints.