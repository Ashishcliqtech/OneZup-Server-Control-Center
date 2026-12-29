# OneZup Server Control Backend

MongoDB-powered shared backend for the OneZup server controls. AWS credentials and API endpoints are used only by this backend.

## Setup

```bash
cd backend
npm install
cp .env.example .env
npm run create-admin
npm run dev
```

Set `MONGODB_URI`, `JWT_SECRET`, and `FRONTEND_URL` in `.env`. The START and STOP endpoints are private backend configuration.

The status is always based on the last recorded API operation. It is not independent EC2 verification.
