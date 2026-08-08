CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  price NUMERIC(10,2) NOT NULL,
  category VARCHAR(50) NOT NULL,
  image TEXT,
  description TEXT
);

INSERT INTO products (name, price, category, image, description) VALUES
('Wireless Headphones',1999,'Electronics','https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80','Comfortable wireless headphones with clear sound and long battery life.'),
('Smart Watch',2999,'Electronics','https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80','A stylish smartwatch for everyday fitness and notifications.'),
('Running Shoes',2499,'Fashion','https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80','Lightweight running shoes designed for comfort.'),
('Backpack',1499,'Fashion','https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80','Durable backpack suitable for college, travel and daily use.'),
('Laptop',55999,'Electronics','https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=600&q=80','Powerful laptop suitable for study, coding and everyday work.'),
('Mechanical Keyboard',2499,'Electronics','https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80','Mechanical keyboard with a comfortable typing experience.'),
('Wireless Mouse',899,'Electronics','https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=600&q=80','Compact wireless mouse for work and study.'),
('Cotton T-Shirt',799,'Fashion','https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80','Comfortable cotton T-shirt for everyday wear.'),
('Denim Jacket',2299,'Fashion','https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80','Classic denim jacket with a versatile casual style.'),
('Coffee Mug',499,'Home','https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=600&q=80','Simple ceramic mug for coffee and tea.'),
('Desk Lamp',999,'Home','https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80','Minimal desk lamp for study and work spaces.'),
('Water Bottle',699,'Home','https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80','Reusable water bottle for everyday use.')
ON CONFLICT DO NOTHING;
