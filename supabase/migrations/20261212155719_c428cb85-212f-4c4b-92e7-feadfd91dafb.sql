ALTER POLICY "Anyone can view events" ON public.user_events TO anon, authenticated USING (is_published = true OR user_id = (SELECT auth.uid()));
DROP POLICY "Todos pueden ver eventos de usuarios" ON public.user_events;
ALTER POLICY "Anyone can view recurrence types" ON public.recurrence_types TO anon, authenticated USING (is_active = true);
ALTER POLICY "Authenticated users can upload event images" ON storage.objects TO authenticated WITH CHECK (bucket_id = 'event-images' AND owner_id = (SELECT auth.uid()::text));
ALTER POLICY "Authenticated users can upload event media" ON storage.objects TO authenticated WITH CHECK (bucket_id = 'event-media' AND owner_id = (SELECT auth.uid()::text));