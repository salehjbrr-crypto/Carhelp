AutoMine v10 — Customer Requests & Tracking

Files:
- index.html: updated customer website.
- admin.html: updated owner dashboard with customer request management.
- customer_requests.sql: one-time Supabase database setup for centralized requests and safe public status tracking.

IMPORTANT — ACTIVATE THE DATABASE FIRST:
1. Open the Supabase project SQL Editor:
   https://supabase.com/dashboard/project/abhobuulvrzsgvinvikx/sql/new
2. Open customer_requests.sql, copy its full contents, paste into SQL Editor, then click Run.
3. Confirm the script completes successfully.
4. Upload/replace BOTH index.html and admin.html in the GitHub Pages repository root.

How it works:
- A customer chooses a listed spare part or service, enters name and phone, and submits.
- The website inserts the request into public.customer_requests and generates an AutoMine request code.
- After successful registration, WhatsApp opens with the request code and submitted details.
- The customer can later open My Requests and check the status using request code + the same phone number.
- The owner signs in to admin.html and can view the latest 100 requests and change status: awaiting contact, contacted, in progress, completed, cancelled.

Security:
- Anonymous visitors can INSERT requests only; they cannot read the customer_requests table.
- The public tracking RPC returns only request code, status, date, item and car after matching request code and phone.
- Only authenticated owner emails listed in the SQL policy can read/update/delete requests.
- No service_role key is included in the website.

Note:
- Existing local requests stored on customer devices are preserved. They are not automatically migrated into the central database.
- The SQL script must be run once before central registration/tracking works.
