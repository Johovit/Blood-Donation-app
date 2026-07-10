-- 02_rls.sql
-- Run this in Supabase SQL Editor

-- Enable Row Level Security
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.donors ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hospitals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blood_banks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blood_inventory ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blood_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.donations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

-- Profiles Policies
CREATE POLICY "Users can view their own profile" ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update their own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);
-- Allow all authenticated users to view all profiles (needed for AI recommendations, but can be restricted if privacy requires)
-- For simplicity, let's allow read access to authenticated users for searching donors/hospitals
CREATE POLICY "Authenticated users can view all profiles" ON public.profiles FOR SELECT USING (auth.role() = 'authenticated');

-- Donors Policies
CREATE POLICY "Authenticated users can view donors" ON public.donors FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Donors can update their own data" ON public.donors FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Donors can insert their own data" ON public.donors FOR INSERT WITH CHECK (auth.uid() = id);

-- Hospitals Policies
CREATE POLICY "Authenticated users can view hospitals" ON public.hospitals FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Hospitals can update their own data" ON public.hospitals FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Hospitals can insert their own data" ON public.hospitals FOR INSERT WITH CHECK (auth.uid() = id);

-- Blood Banks Policies
CREATE POLICY "Authenticated users can view blood banks" ON public.blood_banks FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Blood banks can update their own data" ON public.blood_banks FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Blood banks can insert their own data" ON public.blood_banks FOR INSERT WITH CHECK (auth.uid() = id);

-- Blood Inventory Policies
CREATE POLICY "Authenticated users can view inventory" ON public.blood_inventory FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Blood banks can manage their own inventory" ON public.blood_inventory FOR ALL USING (auth.uid() = blood_bank_id);

-- Blood Requests Policies
CREATE POLICY "Authenticated users can view requests" ON public.blood_requests FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Hospitals can manage their own requests" ON public.blood_requests FOR ALL USING (auth.uid() = hospital_id);

-- Donations Policies
CREATE POLICY "Users can view donations they are involved in" ON public.donations FOR SELECT USING (auth.uid() = donor_id OR auth.uid() = blood_bank_id OR auth.uid() = hospital_id);
CREATE POLICY "Users can create donations" ON public.donations FOR INSERT WITH CHECK (auth.uid() = donor_id OR auth.uid() = hospital_id OR auth.uid() = blood_bank_id);
CREATE POLICY "Involved parties can update donations" ON public.donations FOR UPDATE USING (auth.uid() = donor_id OR auth.uid() = blood_bank_id OR auth.uid() = hospital_id);

-- Notifications Policies
CREATE POLICY "Users can view and update their own notifications" ON public.notifications FOR ALL USING (auth.uid() = user_id);
