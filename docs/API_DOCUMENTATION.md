# Giglo Backend API Documentation

## Overview
This document outlines the required backend API endpoints for integrating with the Giglo frontend application.

## Base URL
```
Production: https://api.giglo.in
Development: http://localhost:3001/api
```

## Authentication
All authenticated endpoints require a Bearer token in the Authorization header:
```
Authorization: Bearer <token>
```

---

## Authentication Endpoints

### POST /auth/signup
Create a new user account.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+919876543210",
  "password": "securepassword123"
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "user_123",
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "+919876543210",
      "createdAt": "2024-12-17T00:00:00Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### POST /auth/login
Authenticate user and get token.

**Request Body:**
```json
{
  "emailOrPhone": "john@example.com",
  "password": "securepassword123"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "user": { /* user object */ },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### POST /auth/logout
Invalidate user token.

**Headers:** `Authorization: Bearer <token>`

**Response (200):**
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

---

## Worker Endpoints

### GET /workers
Get list of workers with filtering and sorting.

**Query Parameters:**
- `lat` (number): User latitude
- `lng` (number): User longitude
- `category` (string): Service category filter
- `skillLevel` (string[]): Skill level filter (beginner, intermediate, advanced, expert)
- `minRating` (number): Minimum rating filter
- `maxRate` (number): Maximum hourly rate
- `maxDistance` (number): Maximum distance in km
- `verified` (boolean): Show only verified workers
- `sortBy` (string): Sort option (distance, rating, price-low, price-high, experience)
- `page` (number): Page number (default: 1)
- `limit` (number): Results per page (default: 20)

**Response (200):**
```json
{
  "success": true,
  "data": {
    "workers": [
      {
        "id": "worker_123",
        "name": "Rajesh Kumar",
        "email": "rajesh@example.com",
        "phone": "+919876543210",
        "avatar": "https://cdn.giglo.in/avatars/worker_123.jpg",
        "location": {
          "lat": 28.6139,
          "lng": 77.2090,
          "address": "Connaught Place",
          "city": "New Delhi",
          "state": "Delhi",
          "pincode": "110001"
        },
        "skills": [
          {
            "category": "plumbing",
            "level": "expert",
            "verifiedAt": "2023-01-15T00:00:00Z",
            "yearsOfExperience": 8
          }
        ],
        "rating": 4.8,
        "reviewCount": 156,
        "hourlyRate": 500,
        "availability": "available",
        "verified": true,
        "joinedDate": "2023-01-10T00:00:00Z",
        "completedGigs": 234,
        "bio": "Experienced plumber...",
        "languages": ["Hindi", "English"],
        "distance": 2.5
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 156,
      "pages": 8
    }
  }
}
```

### GET /workers/:id
Get detailed worker profile.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "worker": { /* full worker object */ },
    "reviews": [
      {
        "id": "review_123",
        "customerId": "user_456",
        "customerName": "John Doe",
        "rating": 5,
        "comment": "Excellent work!",
        "createdAt": "2024-12-10T00:00:00Z"
      }
    ]
  }
}
```

---

## Gig Endpoints

### POST /gigs
Create a new gig/task.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "category": "plumbing",
  "title": "Fix leaking kitchen sink",
  "description": "Kitchen sink has been leaking for 2 days...",
  "location": {
    "lat": 28.6139,
    "lng": 77.2090,
    "address": "A-123, Connaught Place",
    "city": "New Delhi",
    "state": "Delhi",
    "pincode": "110001"
  },
  "scheduledDate": "2024-12-20T10:00:00Z",
  "isEmergency": false,
  "budget": {
    "min": 500,
    "max": 800
  }
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "gig": {
      "id": "gig_123",
      "customerId": "user_456",
      "status": "pending",
      /* ...other gig fields */
    }
  }
}
```

### GET /gigs
Get user's gigs.

**Headers:** `Authorization: Bearer <token>`

**Query Parameters:**
- `status` (string): Filter by status
- `page` (number): Page number
- `limit` (number): Results per page

**Response (200):**
```json
{
  "success": true,
  "data": {
    "gigs": [ /* array of gig objects */ ],
    "pagination": { /* pagination info */ }
  }
}
```

### GET /gigs/:id
Get detailed gig information.

**Headers:** `Authorization: Bearer <token>`

**Response (200):**
```json
{
  "success": true,
  "data": {
    "gig": { /* full gig object */ },
    "worker": { /* worker object if assigned */ },
    "messages": [ /* chat messages */ ]
  }
}
```

### PATCH /gigs/:id
Update gig status or details.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "status": "cancelled",
  "cancellationReason": "Found alternative solution"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "gig": { /* updated gig object */ }
  }
}
```

---

## Review Endpoints

### POST /reviews
Submit a review for completed gig.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "gigId": "gig_123",
  "workerId": "worker_456",
  "rating": 5,
  "comment": "Excellent work! Very professional."
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "review": { /* review object */ }
  }
}
```

### GET /reviews
Get reviews for a worker.

**Query Parameters:**
- `workerId` (string): Worker ID
- `page` (number): Page number
- `limit` (number): Results per page

**Response (200):**
```json
{
  "success": true,
  "data": {
    "reviews": [ /* array of review objects */ ],
    "pagination": { /* pagination info */ }
  }
}
```

---

## Notification Endpoints

### GET /notifications
Get user notifications.

**Headers:** `Authorization: Bearer <token>`

**Query Parameters:**
- `unreadOnly` (boolean): Show only unread
- `page` (number): Page number
- `limit` (number): Results per page

**Response (200):**
```json
{
  "success": true,
  "data": {
    "notifications": [
      {
        "id": "notif_123",
        "type": "gig-matched",
        "title": "Worker Matched!",
        "message": "Rajesh Kumar has been matched to your task",
        "read": false,
        "createdAt": "2024-12-17T00:00:00Z",
        "actionUrl": "/gig/gig_123"
      }
    ],
    "unreadCount": 5
  }
}
```

### PATCH /notifications/:id/read
Mark notification as read.

**Headers:** `Authorization: Bearer <token>`

**Response (200):**
```json
{
  "success": true
}
```

---

## Error Responses

All endpoints may return error responses:

**400 Bad Request:**
```json
{
  "success": false,
  "error": "Validation error",
  "details": {
    "email": "Invalid email format"
  }
}
```

**401 Unauthorized:**
```json
{
  "success": false,
  "error": "Unauthorized",
  "message": "Invalid or expired token"
}
```

**404 Not Found:**
```json
{
  "success": false,
  "error": "Not found",
  "message": "Worker not found"
}
```

**500 Internal Server Error:**
```json
{
  "success": false,
  "error": "Internal server error",
  "message": "An unexpected error occurred"
}
```

---

## WebSocket Events (Real-time Features)

### Connection
```javascript
const socket = io('wss://api.giglo.in', {
  auth: {
    token: 'Bearer <token>'
  }
});
```

### Events

**gig:matched**
```json
{
  "gigId": "gig_123",
  "worker": { /* worker object */ }
}
```

**gig:status-updated**
```json
{
  "gigId": "gig_123",
  "status": "in-progress"
}
```

**message:received**
```json
{
  "gigId": "gig_123",
  "message": { /* message object */ }
}
```

---

## Rate Limiting
- 100 requests per minute per IP
- 1000 requests per hour per user

## Pagination
Default: 20 items per page
Maximum: 100 items per page

## Data Retention
- User data: Indefinite (until account deletion)
- Gig data: 2 years
- Messages: 6 months
- Notifications: 30 days
