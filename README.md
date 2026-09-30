# Vendor Visit Tracker (Vercel + Neon Postgres)

1. Put this folder in a PRIVATE GitHub repo (data/vendors.json holds all vendor details).
2. Vercel > Add New > Project > import the repo > Deploy (no build settings).
3. Vercel project > Storage > Create Database > Neon (Postgres). Connect it to the project; this adds DATABASE_URL.
4. Settings > Environment Variables > add ACCESS_CODE = your secret code (use a long one). Redeploy.
5. Open the site, enter the code, click "Set up database" once.
6. Settings > Domains > add your domain.
