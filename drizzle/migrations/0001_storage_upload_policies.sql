CREATE POLICY "Authenticated can upload site media"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id IN ('product-images','certificates'));

CREATE POLICY "Authenticated can update site media"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (bucket_id IN ('product-images','certificates'))
  WITH CHECK (bucket_id IN ('product-images','certificates'));

CREATE POLICY "Authenticated can delete site media"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id IN ('product-images','certificates'));

CREATE POLICY "Authenticated can read site media"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (bucket_id IN ('product-images','certificates'));