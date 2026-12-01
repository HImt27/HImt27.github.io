-- Reference SQL Schema for Fragrant Vagrants (if migrating from IndexedDB to Supabase/PostgreSQL)

CREATE TABLE products (
  id VARCHAR(20) PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  category VARCHAR(60) NOT NULL,
  family VARCHAR(40) NOT NULL,
  price NUMERIC(10, 2) NOT NULL,
  sample_included BOOLEAN DEFAULT FALSE,
  size VARCHAR(80),
  rating NUMERIC(2, 1),
  review_count INT DEFAULT 0,
  description TEXT
);

CREATE TABLE customers (
  id VARCHAR(40) PRIMARY KEY,
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(160) UNIQUE NOT NULL,
  address VARCHAR(255),
  preferred_family VARCHAR(40),
  age_verified BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE orders (
  id VARCHAR(40) PRIMARY KEY,
  customer_email VARCHAR(160) REFERENCES customers(email),
  payment_method VARCHAR(40) NOT NULL,
  card_last4 VARCHAR(4),
  subtotal NUMERIC(10, 2) NOT NULL,
  tax NUMERIC(10, 2) NOT NULL,
  total NUMERIC(10, 2) NOT NULL,
  items_json TEXT NOT NULL,
  status VARCHAR(30) DEFAULT 'PAID',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
