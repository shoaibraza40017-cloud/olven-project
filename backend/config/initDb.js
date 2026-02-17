import db from "./database.js";

db.exec(`
CREATE TABLE IF NOT EXISTS coupons (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  code TEXT UNIQUE NOT NULL,
  discount INTEGER NOT NULL,
  expiry DATETIME NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,

  user_id TEXT NOT NULL,

  amount REAL NOT NULL,                -- final amount after coupon
  address TEXT NOT NULL,               -- JSON string

  status TEXT CHECK (
    status IN (
      'OrderPlaced',
      'Packing',
      'Shipped',
      'OutForDelivery',
      'Delivered',
      'Cancelled'
    )
  ) DEFAULT 'OrderPlaced',

  payment_method TEXT NOT NULL,         -- COD / Razorpay / Stripe
  payment INTEGER DEFAULT 0,             -- 0 = unpaid, 1 = paid

  date INTEGER NOT NULL,                 -- order placed timestamp
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS order_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,

  order_id INTEGER NOT NULL,

  product_id TEXT NOT NULL,
  name TEXT NOT NULL,

  price REAL NOT NULL,
  quantity INTEGER NOT NULL,

  size TEXT NOT NULL,                    -- S / M / L / XL
  image TEXT NOT NULL,                   -- JSON string ["url1","url2"]

  status TEXT CHECK (
    status IN (
      'OrderPlaced',
      'Packing',
      'Shipped',
      'OutForDelivery',
      'Delivered',
      'Cancelled'
    )
  ) DEFAULT 'OrderPlaced',

  owner_type TEXT CHECK (
    owner_type IN ('admin','collaborator')
  ) NOT NULL,

  owner_id TEXT NOT NULL,

  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

  FOREIGN KEY (order_id)
    REFERENCES orders(id)
    ON DELETE CASCADE
);


CREATE TABLE IF NOT EXISTS products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,

  name TEXT NOT NULL,
  secondary_name TEXT NOT NULL,
  description TEXT NOT NULL,

  price REAL NOT NULL,
  old_price REAL,
  discount REAL,

  image TEXT NOT NULL,           -- JSON array
  viewsizeimage TEXT NOT NULL,   -- JSON array

  category TEXT,
  sub_category TEXT,

  organic_nonorganic TEXT,
  topwear_category TEXT,
  bottomwear_category TEXT,

  available_quantity INTEGER NOT NULL,

  accessories TEXT NOT NULL,
  accessories_category TEXT,
  accessories_sub_category TEXT,

  sizes TEXT NOT NULL,           -- JSON array

  bestseller INTEGER DEFAULT 0,  -- 0=false, 1=true
  color TEXT,

  status TEXT DEFAULT "",
  date INTEGER NOT NULL,

  -- collaborator logic
  owner_type TEXT CHECK (owner_type IN ('admin','collaborator')) DEFAULT 'admin',
  owner_id TEXT,
  is_collaborator_product INTEGER DEFAULT 0,

  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS reviews (
  id INTEGER PRIMARY KEY AUTOINCREMENT,

  product_id INTEGER NOT NULL,
  name TEXT NOT NULL,
  comment TEXT NOT NULL,
  rating INTEGER NOT NULL,

  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,

  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,

  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,

  role TEXT CHECK (
    role IN ('admin','collaborator','user')
  ) DEFAULT 'user',

  cart_data TEXT DEFAULT '{}',        -- JSON object
  wishlist TEXT DEFAULT '[]',         -- JSON array

  reset_password_token TEXT,
  reset_password_expires DATETIME,

  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

`);
