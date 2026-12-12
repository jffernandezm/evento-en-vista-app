-- Read-only regression assertions against the installed policy expressions.
-- Run through the Supabase migration tool; no application records are changed.
DO $$
DECLARE predicate text; allowed integer;
BEGIN
  SELECT qual INTO STRICT predicate FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'user_events'
      AND policyname = 'Anyone can view events';
  PERFORM set_config('request.jwt.claim.sub', '', true);
  PERFORM set_config('request.jwt.claims', '{}', true);
  EXECUTE 'SELECT count(*) FROM (VALUES
    (''11111111-1111-4111-8111-111111111111''::uuid, true),
    (''11111111-1111-4111-8111-111111111111''::uuid, false),
    (''22222222-2222-4222-8222-222222222222''::uuid, false)
  ) AS user_events(user_id, is_published) WHERE ' || predicate INTO allowed;
  IF allowed <> 1 THEN RAISE EXCEPTION 'Visitors must see only published events'; END IF;
  PERFORM set_config('request.jwt.claim.sub', '11111111-1111-4111-8111-111111111111', true);
  EXECUTE 'SELECT count(*) FROM (VALUES
    (''11111111-1111-4111-8111-111111111111''::uuid, true),
    (''11111111-1111-4111-8111-111111111111''::uuid, false),
    (''22222222-2222-4222-8222-222222222222''::uuid, false)
  ) AS user_events(user_id, is_published) WHERE ' || predicate INTO allowed;
  IF allowed <> 2 THEN RAISE EXCEPTION 'Authors must see their own hidden events, not others'; END IF;
  IF (SELECT count(*) FROM pg_policies WHERE schemaname = 'public'
      AND tablename = 'user_events' AND cmd IN ('SELECT', 'ALL')) <> 1
  THEN RAISE EXCEPTION 'An additional read policy could bypass visibility'; END IF;
END $$;

DO $$
DECLARE predicate text; allowed integer;
BEGIN
  SELECT qual INTO STRICT predicate FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'recurrence_types'
      AND policyname = 'Anyone can view recurrence types';
  EXECUTE 'SELECT count(*) FROM (VALUES (true), (false))
    AS recurrence_types(is_active) WHERE ' || predicate INTO allowed;
  IF allowed <> 1 THEN RAISE EXCEPTION 'Only active recurrence types must be visible'; END IF;
END $$;

DO $$
DECLARE predicate text; allowed integer;
BEGIN
  SELECT with_check INTO STRICT predicate FROM pg_policies
    WHERE schemaname = 'storage' AND tablename = 'objects'
      AND policyname = 'Authenticated users can upload event images';
  PERFORM set_config('request.jwt.claim.sub', '11111111-1111-4111-8111-111111111111', true);
  EXECUTE 'SELECT count(*) FROM (VALUES
    (''event-images'', ''11111111-1111-4111-8111-111111111111''),
    (''event-images'', ''22222222-2222-4222-8222-222222222222''),
    (''event-images'', NULL),
    (''other-bucket'', ''11111111-1111-4111-8111-111111111111'')
  ) AS objects(bucket_id, owner_id) WHERE ' || predicate INTO allowed;
  IF allowed <> 1 THEN RAISE EXCEPTION 'Image uploads must belong to the caller and correct bucket'; END IF;
END $$;

DO $$
DECLARE predicate text; allowed integer;
BEGIN
  SELECT with_check INTO STRICT predicate FROM pg_policies
    WHERE schemaname = 'storage' AND tablename = 'objects'
      AND policyname = 'Authenticated users can upload event media';
  PERFORM set_config('request.jwt.claim.sub', '11111111-1111-4111-8111-111111111111', true);
  EXECUTE 'SELECT count(*) FROM (VALUES
    (''event-media'', ''11111111-1111-4111-8111-111111111111''),
    (''event-media'', ''22222222-2222-4222-8222-222222222222''),
    (''event-media'', NULL),
    (''other-bucket'', ''11111111-1111-4111-8111-111111111111'')
  ) AS objects(bucket_id, owner_id) WHERE ' || predicate INTO allowed;
  IF allowed <> 1 THEN RAISE EXCEPTION 'Media uploads must belong to the caller and correct bucket'; END IF;
END $$;