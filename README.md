# Dexaz CRM

Enterprise-Grade Real-Time CRM Web Application

## Features

- OTP-based authentication (SMS/Email)
- User roles: Super Admin, Admin, Employee, Client
- Real-time dashboard with analytics
- Client management
- Lead management
- Live chat system
- Attendance tracking
- Data visualization with charts

## Tech Stack

- Frontend: Next.js, React, TypeScript, Tailwind CSS, shadcn/ui
- Backend: Next.js API Routes
- Database: MongoDB
- Real-time: Socket.io / Firebase
- Authentication: JWT
- OTP: Twilio (SMS), Nodemailer (Email)

## Getting Started

1. Clone the repository
2. Install dependencies: `npm install`
3. Set up environment variables in `.env.local`
4. Start MongoDB
5. Run the development server: `npm run dev`

## Environment Variables

Create a `.env.local` file with:

```
MONGODB_URI=mongodb://localhost:27017/dexaz-crm
JWT_SECRET=your-super-secret-jwt-key
TWILIO_ACCOUNT_SID=your-twilio-account-sid
TWILIO_AUTH_TOKEN=your-twilio-auth-token
TWILIO_PHONE_NUMBER=your-twilio-phone-number
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-email-password
```

## Usage

- Visit `/auth/login` to log in with OTP
- Dashboard at `/dashboard`
- Clients at `/clients`

## Deployment

Deploy on Vercel, AWS, or VPS. Ensure MongoDB is accessible.
