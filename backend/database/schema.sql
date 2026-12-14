
create extension if not exists "uuid-ossp";

-- 1. ADMINS TABLE (Role-Based Access)
create table if not exists admins (
  id uuid default uuid_generate_v4() primary key,
  username text unique not null,
  password text not null,
  full_name text not null default 'Muhammad Ammar Aziz',
  role text default 'admin',
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Initial Seed Admin Credential (Username: Ammar, Password: Ammar 786)
insert into admins (username, password, full_name, role)
values ('Ammar', 'Ammar 786', 'Muhammad Ammar Aziz', 'admin')
on conflict (username) do nothing;

-- 2. PRODUCTS TABLE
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

-- 3. ORDERS TABLE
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
