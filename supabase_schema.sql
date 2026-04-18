-- Supabase Schema Outline for Sedef Anatolia

-- Users table is managed by Supabase Auth (auth.users)
-- We'll create a table to store the wishlist items.

CREATE TABLE public.wishlist (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  product_id TEXT NOT NULL, -- The Shopify Product ID
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  UNIQUE(user_id, product_id) -- A user can only have one instance of a product in their wishlist
);

-- Enable RLS
ALTER TABLE public.wishlist ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Users can view their own wishlist items."
  ON public.wishlist FOR SELECT
  USING ( auth.uid() = user_id );

CREATE POLICY "Users can insert their own wishlist items."
  ON public.wishlist FOR INSERT
  WITH CHECK ( auth.uid() = user_id );

CREATE POLICY "Users can delete their own wishlist items."
  ON public.wishlist FOR DELETE
  USING ( auth.uid() = user_id );

-- Optional: Create a trigger to automatically add standard user profile upon signup if needed
