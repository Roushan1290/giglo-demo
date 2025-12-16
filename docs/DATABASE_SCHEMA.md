# Giglo Database Schema

## Overview
This document outlines the database schema for the Giglo platform using PostgreSQL.

---

## Tables

### users
Customer accounts.

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(20) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  avatar_url TEXT,
  location_lat DECIMAL(10, 8),
  location_lng DECIMAL(11, 8),
  location_address TEXT,
  location_city VARCHAR(100),
  location_state VARCHAR(100),
  location_pincode VARCHAR(10),
  email_verified BOOLEAN DEFAULT FALSE,
  phone_verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  last_login_at TIMESTAMP,
  saved_workers UUID[] DEFAULT ARRAY[]::UUID[],
  
  INDEX idx_users_email (email),
  INDEX idx_users_phone (phone),
  INDEX idx_users_location (location_lat, location_lng)
);
```

### workers
Worker profiles.

```sql
CREATE TABLE workers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(20) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  avatar_url TEXT,
  location_lat DECIMAL(10, 8) NOT NULL,
  location_lng DECIMAL(11, 8) NOT NULL,
  location_address TEXT NOT NULL,
  location_city VARCHAR(100) NOT NULL,
  location_state VARCHAR(100) NOT NULL,
  location_pincode VARCHAR(10) NOT NULL,
  bio TEXT,
  languages VARCHAR(50)[] DEFAULT ARRAY[]::VARCHAR[],
  hourly_rate INTEGER NOT NULL,
  availability VARCHAR(20) DEFAULT 'available' CHECK (availability IN ('available', 'busy', 'offline')),
  verified BOOLEAN DEFAULT FALSE,
  aadhaar_verified BOOLEAN DEFAULT FALSE,
  digilocker_verified BOOLEAN DEFAULT FALSE,
  rating DECIMAL(3, 2) DEFAULT 0.00,
  review_count INTEGER DEFAULT 0,
  completed_gigs INTEGER DEFAULT 0,
  joined_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  last_active_at TIMESTAMP,
  
  INDEX idx_workers_location (location_lat, location_lng),
  INDEX idx_workers_rating (rating),
  INDEX idx_workers_availability (availability),
  INDEX idx_workers_verified (verified)
);
```

### worker_skills
Worker skill badges.

```sql
CREATE TABLE worker_skills (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  worker_id UUID NOT NULL REFERENCES workers(id) ON DELETE CASCADE,
  category VARCHAR(50) NOT NULL,
  level VARCHAR(20) NOT NULL CHECK (level IN ('beginner', 'intermediate', 'advanced', 'expert')),
  years_of_experience INTEGER,
  verified_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  UNIQUE (worker_id, category),
  INDEX idx_worker_skills_worker (worker_id),
  INDEX idx_worker_skills_category (category),
  INDEX idx_worker_skills_level (level)
);
```

### gigs
Task/booking records.

```sql
CREATE TABLE gigs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  worker_id UUID REFERENCES workers(id) ON DELETE SET NULL,
  category VARCHAR(50) NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  location_lat DECIMAL(10, 8) NOT NULL,
  location_lng DECIMAL(11, 8) NOT NULL,
  location_address TEXT NOT NULL,
  location_city VARCHAR(100) NOT NULL,
  location_state VARCHAR(100) NOT NULL,
  location_pincode VARCHAR(10) NOT NULL,
  scheduled_date TIMESTAMP,
  is_emergency BOOLEAN DEFAULT FALSE,
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'matched', 'accepted', 'in-progress', 'completed', 'cancelled', 'disputed')),
  budget_min INTEGER NOT NULL,
  budget_max INTEGER NOT NULL,
  final_amount INTEGER,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  completed_at TIMESTAMP,
  cancelled_at TIMESTAMP,
  cancellation_reason TEXT,
  
  INDEX idx_gigs_customer (customer_id),
  INDEX idx_gigs_worker (worker_id),
  INDEX idx_gigs_status (status),
  INDEX idx_gigs_category (category),
  INDEX idx_gigs_created (created_at),
  INDEX idx_gigs_location (location_lat, location_lng)
);
```

### reviews
Ratings and reviews.

```sql
CREATE TABLE reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  gig_id UUID NOT NULL REFERENCES gigs(id) ON DELETE CASCADE,
  customer_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  worker_id UUID NOT NULL REFERENCES workers(id) ON DELETE CASCADE,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  helpful_count INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  UNIQUE (gig_id),
  INDEX idx_reviews_worker (worker_id),
  INDEX idx_reviews_rating (rating),
  INDEX idx_reviews_created (created_at)
);
```

### notifications
User notifications.

```sql
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  type VARCHAR(50) NOT NULL,
  title VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  read BOOLEAN DEFAULT FALSE,
  action_url TEXT,
  metadata JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  read_at TIMESTAMP,
  
  INDEX idx_notifications_user (user_id),
  INDEX idx_notifications_read (read),
  INDEX idx_notifications_created (created_at)
);
```

### messages
Chat messages between customers and workers.

```sql
CREATE TABLE messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  gig_id UUID NOT NULL REFERENCES gigs(id) ON DELETE CASCADE,
  sender_id UUID NOT NULL,
  receiver_id UUID NOT NULL,
  content TEXT NOT NULL,
  read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  read_at TIMESTAMP,
  
  INDEX idx_messages_gig (gig_id),
  INDEX idx_messages_sender (sender_id),
  INDEX idx_messages_receiver (receiver_id),
  INDEX idx_messages_created (created_at)
);
```

### transactions
Payment records.

```sql
CREATE TABLE transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  gig_id UUID NOT NULL REFERENCES gigs(id) ON DELETE CASCADE,
  customer_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  worker_id UUID NOT NULL REFERENCES workers(id) ON DELETE CASCADE,
  amount INTEGER NOT NULL,
  commission INTEGER NOT NULL,
  worker_payout INTEGER NOT NULL,
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'completed', 'failed', 'refunded')),
  payment_method VARCHAR(50),
  payment_gateway_id VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  completed_at TIMESTAMP,
  
  INDEX idx_transactions_gig (gig_id),
  INDEX idx_transactions_customer (customer_id),
  INDEX idx_transactions_worker (worker_id),
  INDEX idx_transactions_status (status)
);
```

---

## Relationships

```
users (1) ----< (N) gigs
workers (1) ----< (N) gigs
workers (1) ----< (N) worker_skills
gigs (1) ---- (1) reviews
users (1) ----< (N) notifications
gigs (1) ----< (N) messages
gigs (1) ----< (N) transactions
```

---

## Indexes

### Composite Indexes for Common Queries

```sql
-- Find nearby workers by category
CREATE INDEX idx_workers_category_location 
ON workers (location_lat, location_lng) 
WHERE verified = TRUE AND availability = 'available';

-- Find user's active gigs
CREATE INDEX idx_gigs_customer_active 
ON gigs (customer_id, status) 
WHERE status IN ('pending', 'matched', 'accepted', 'in-progress');

-- Worker's completed gigs
CREATE INDEX idx_gigs_worker_completed 
ON gigs (worker_id, status) 
WHERE status = 'completed';

-- Recent reviews for a worker
CREATE INDEX idx_reviews_worker_recent 
ON reviews (worker_id, created_at DESC);
```

---

## Triggers

### Update worker rating on new review

```sql
CREATE OR REPLACE FUNCTION update_worker_rating()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE workers
  SET 
    rating = (
      SELECT AVG(rating)::DECIMAL(3,2)
      FROM reviews
      WHERE worker_id = NEW.worker_id
    ),
    review_count = (
      SELECT COUNT(*)
      FROM reviews
      WHERE worker_id = NEW.worker_id
    ),
    updated_at = CURRENT_TIMESTAMP
  WHERE id = NEW.worker_id;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_worker_rating
AFTER INSERT ON reviews
FOR EACH ROW
EXECUTE FUNCTION update_worker_rating();
```

### Update timestamps

```sql
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_users_updated_at
BEFORE UPDATE ON users
FOR EACH ROW
EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER trigger_workers_updated_at
BEFORE UPDATE ON workers
FOR EACH ROW
EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER trigger_gigs_updated_at
BEFORE UPDATE ON gigs
FOR EACH ROW
EXECUTE FUNCTION update_updated_at();
```

---

## Sample Queries

### Find nearby workers

```sql
SELECT 
  w.*,
  ws.category,
  ws.level,
  (
    6371 * acos(
      cos(radians(?)) * cos(radians(w.location_lat)) *
      cos(radians(w.location_lng) - radians(?)) +
      sin(radians(?)) * sin(radians(w.location_lat))
    )
  ) AS distance
FROM workers w
JOIN worker_skills ws ON w.id = ws.worker_id
WHERE 
  w.verified = TRUE
  AND w.availability = 'available'
  AND ws.category = ?
  AND (
    6371 * acos(
      cos(radians(?)) * cos(radians(w.location_lat)) *
      cos(radians(w.location_lng) - radians(?)) +
      sin(radians(?)) * sin(radians(w.location_lat))
    )
  ) <= ?
ORDER BY distance ASC
LIMIT 20;
```

### Get user's gig history

```sql
SELECT 
  g.*,
  w.name AS worker_name,
  w.avatar_url AS worker_avatar,
  w.rating AS worker_rating,
  r.rating AS review_rating,
  r.comment AS review_comment
FROM gigs g
LEFT JOIN workers w ON g.worker_id = w.id
LEFT JOIN reviews r ON g.id = r.gig_id
WHERE g.customer_id = ?
ORDER BY g.created_at DESC;
```

---

## Backup Strategy

- Daily full backups at 2 AM IST
- Hourly incremental backups
- Point-in-time recovery enabled
- 30-day retention policy
- Geo-redundant storage

---

## Performance Optimization

1. **Partitioning**: Partition `gigs` and `messages` tables by created_at (monthly)
2. **Caching**: Redis cache for worker locations and availability
3. **Read Replicas**: For analytics and reporting queries
4. **Connection Pooling**: PgBouncer for connection management
