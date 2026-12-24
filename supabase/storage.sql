-- Storage buckets and policies for EV Event Planning
-- Run this in Supabase SQL Editor after creating buckets in Dashboard

INSERT INTO storage.buckets (id, name, public)
VALUES
  ('site-images', 'site-images', true),
  ('blog-images', 'blog-images', true),
  ('gallery-images', 'gallery-images', true)
ON CONFLICT (id) DO NOTHING;

-- Public read access
CREATE POLICY "Public read site-images"
ON storage.objects FOR SELECT
USING (bucket_id = 'site-images');

CREATE POLICY "Public read blog-images"
ON storage.objects FOR SELECT
USING (bucket_id = 'blog-images');

CREATE POLICY "Public read gallery-images"
ON storage.objects FOR SELECT
USING (bucket_id = 'gallery-images');

-- Authenticated upload/update/delete
CREATE POLICY "Admin upload site-images"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'site-images');

CREATE POLICY "Admin update site-images"
ON storage.objects FOR UPDATE
TO authenticated
USING (bucket_id = 'site-images');

CREATE POLICY "Admin delete site-images"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'site-images');

CREATE POLICY "Admin upload blog-images"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'blog-images');

CREATE POLICY "Admin update blog-images"
ON storage.objects FOR UPDATE
TO authenticated
USING (bucket_id = 'blog-images');

CREATE POLICY "Admin delete blog-images"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'blog-images');

CREATE POLICY "Admin upload gallery-images"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'gallery-images');

CREATE POLICY "Admin update gallery-images"
ON storage.objects FOR UPDATE
TO authenticated
USING (bucket_id = 'gallery-images');

CREATE POLICY "Admin delete gallery-images"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'gallery-images');
