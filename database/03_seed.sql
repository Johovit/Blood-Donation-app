-- 03_seed.sql
-- Run this in Supabase SQL Editor AFTER creating users in Supabase Auth (since UUIDs are needed)
-- For demonstration, you could insert mock users here if you disable foreign key checks temporarily,
-- but standard procedure is to use the Auth API to sign up users, which triggers a function to create a profile.

-- Example function and trigger to automatically create a profile when a new user signs up:
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, role, full_name, phone)
  VALUES (
      new.id, 
      (new.raw_user_meta_data->>'role')::user_role, 
      new.raw_user_meta_data->>'full_name',
      new.raw_user_meta_data->>'phone'
  );

  -- Depending on role, insert into specific table
  IF (new.raw_user_meta_data->>'role' = 'donor') THEN
    INSERT INTO public.donors (id, blood_group, city) VALUES (new.id, new.raw_user_meta_data->>'blood_group', new.raw_user_meta_data->>'city');
  ELSIF (new.raw_user_meta_data->>'role' = 'hospital') THEN
    INSERT INTO public.hospitals (id, hospital_name, city) VALUES (new.id, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'city');
  ELSIF (new.raw_user_meta_data->>'role' = 'blood_bank') THEN
    INSERT INTO public.blood_banks (id, bank_name, city) VALUES (new.id, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'city');
  END IF;

  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger the function every time a user is created
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- We cannot insert mock rows directly into auth.users easily without setting encrypted passwords.
-- Please use the seed scripts in backend/ml/generate_data.py or an API script to populate real-like data.
