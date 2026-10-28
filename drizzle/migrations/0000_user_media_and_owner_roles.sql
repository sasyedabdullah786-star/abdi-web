CREATE TABLE public.user_media (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  title text not null default 'Untitled',
  description text,
  media_type text not null default 'photo' check (media_type in ('photo','video')),
  url text not null,
  file_size integer,
  mime_type text,
  created_at timestamp with time zone not null default now()
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.user_media TO authenticated;
GRANT ALL ON public.user_media TO service_role;

ALTER TABLE public.user_media ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users manage own media"
  ON public.user_media FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

INSERT INTO public.user_roles (user_id, role)
VALUES ('3e9f9853-c594-47f2-b566-5e4ca8358899', 'admin'),
       ('3e9f9853-c594-47f2-b566-5e4ca8358899', 'manager')
ON CONFLICT DO NOTHING;