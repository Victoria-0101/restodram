# Supabase setup (RESTODRAM)

## Run the schema

1. Open Supabase dashboard → **SQL Editor**.
2. Paste + run:
   - `supabase/migrations/20260401_000001_init_restodram.sql`

## Make a user an admin

After you sign up in your app (so you get a `profiles` row), run:

```sql
update public.profiles
set role = 'admin'
where id = '<YOUR_AUTH_USER_UUID>';
```

## Storage buckets (media uploads)

Create buckets in Supabase → **Storage**:
- `films` (videos + thumbnails)
- `outreach` (gallery images)

If you keep buckets **public**, you can store public URLs in the DB.
If you keep them **private**, use signed URLs from your app.

