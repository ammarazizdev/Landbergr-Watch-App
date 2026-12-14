-- Supabase PostgreSQL Schema for Crown & Co. Luxury Watch Store

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. PRODUCTS TABLE
create table if not exists products (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  tagline text,
  category text not null check (category in ('men', 'women')),
  style text not null default 'dress',
  price numeric(10, 2) not null,
  original_price numeric(10, 2),
  rating numeric(3, 2) default 5.0,
  reviews_count integer default 0,
  badge text,
  is_new boolean default false,
  is_bestseller boolean default false,
  is_sale boolean default false,
  main_image text not null,
  hover_image text,
  gallery text[] default '{}',
  description text,
  specifications jsonb default '{}'::jsonb,
  case_color text default 'Silver',
  strap_type text default 'Leather',
  in_stock boolean default true,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- 2. ORDERS TABLE
create table if not exists orders (
  id uuid default uuid_generate_v4() primary key,
  order_number text unique not null,
  customer_name text not null,
  email text not null,
  phone text not null,
  shipping_address jsonb not null,
  items jsonb not null,
  subtotal numeric(10, 2) not null,
  shipping_fee numeric(10, 2) default 0,
  estimated_tax numeric(10, 2) default 0,
  grand_total numeric(10, 2) not null,
  status text default 'pending' check (status in ('pending', 'processing', 'shipped', 'delivered', 'cancelled')),
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Indexing for performance
create index if not exists idx_products_category on products(category);
create index if not exists idx_products_price on products(price);
create index if not exists idx_orders_email on orders(email);

-- Sample Seed Insert Query for Crown Classic Silver
insert into products (
  name, tagline, category, style, price, original_price, rating, reviews_count, badge, is_bestseller, is_sale, main_image, hover_image, gallery, description, specifications, case_color, strap_type, in_stock
) values (
  'Crown Classic Silver',
  'Timeless minimalism crafted in polished 316L stainless steel.',
  'men',
  'dress',
  3450.00,
  3950.00,
  4.90,
  42,
  'Best Seller',
  true,
  true,
  'https://res.cloudinary.com/demo/image/upload/v1631234567/crown_co_watches/classic_silver_main.jpg',
  'https://res.cloudinary.com/demo/image/upload/v1631234567/crown_co_watches/classic_silver_hover.jpg',
  array['https://res.cloudinary.com/demo/image/upload/v1631234567/crown_co_watches/classic_silver_main.jpg'],
  'An homage to classic horology. The Crown Classic Silver pairs an ultra-thin 40mm silver sunray dial with polished steel indices.',
  '{"movement": "Swiss Ronda Quartz", "caseDiameter": "40mm", "glass": "Sapphire Crystal"}'::jsonb,
  'Silver',
  'Leather',
  true
) on conflict do nothing;
