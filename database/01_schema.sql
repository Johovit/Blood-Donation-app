-- 01_schema.sql
-- Run this in Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- User Roles Enum
CREATE TYPE user_role AS ENUM ('donor', 'hospital', 'blood_bank', 'admin');

-- Profiles Table (Extension of auth.users)
CREATE TABLE public.profiles (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    role user_role NOT NULL,
    full_name TEXT NOT NULL,
    phone TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Donors Table
CREATE TABLE public.donors (
    id UUID REFERENCES public.profiles(id) ON DELETE CASCADE PRIMARY KEY,
    age INTEGER,
    gender TEXT,
    blood_group TEXT,
    weight DECIMAL,
    address TEXT,
    city TEXT,
    state TEXT,
    latitude DECIMAL,
    longitude DECIMAL,
    medical_conditions TEXT,
    last_donation_date DATE,
    emergency_contact TEXT,
    availability BOOLEAN DEFAULT true
);

-- Hospitals Table
CREATE TABLE public.hospitals (
    id UUID REFERENCES public.profiles(id) ON DELETE CASCADE PRIMARY KEY,
    hospital_name TEXT NOT NULL,
    address TEXT,
    city TEXT,
    state TEXT,
    latitude DECIMAL,
    longitude DECIMAL
);

-- Blood Banks Table
CREATE TABLE public.blood_banks (
    id UUID REFERENCES public.profiles(id) ON DELETE CASCADE PRIMARY KEY,
    bank_name TEXT NOT NULL,
    address TEXT,
    city TEXT,
    state TEXT,
    latitude DECIMAL,
    longitude DECIMAL
);

-- Blood Inventory (managed by Blood Banks)
CREATE TABLE public.blood_inventory (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    blood_bank_id UUID REFERENCES public.blood_banks(id) ON DELETE CASCADE,
    blood_group TEXT NOT NULL,
    units INTEGER NOT NULL DEFAULT 0,
    expiry_date DATE,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Blood Requests (created by Hospitals)
CREATE TYPE request_status AS ENUM ('pending', 'fulfilled', 'cancelled');

CREATE TABLE public.blood_requests (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    hospital_id UUID REFERENCES public.hospitals(id) ON DELETE CASCADE,
    blood_group TEXT NOT NULL,
    units_required INTEGER NOT NULL,
    urgency TEXT, -- e.g., 'high', 'medium', 'low'
    status request_status DEFAULT 'pending',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    fulfilled_at TIMESTAMP WITH TIME ZONE
);

-- Donations (Records of donations)
CREATE TYPE donation_status AS ENUM ('scheduled', 'completed', 'cancelled');

CREATE TABLE public.donations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    donor_id UUID REFERENCES public.donors(id) ON DELETE CASCADE,
    blood_bank_id UUID REFERENCES public.blood_banks(id),
    hospital_id UUID REFERENCES public.hospitals(id),
    donation_date DATE NOT NULL,
    blood_group TEXT NOT NULL,
    units INTEGER NOT NULL DEFAULT 1,
    status donation_status DEFAULT 'scheduled',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Notifications
CREATE TABLE public.notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);
