# Unianest API

Unianest API is a medical backend application built with NestJS, designed to manage patient data, medical scales, user authentication, and PDF generation for medical proposals. The project is structured for scalability and security, using MongoDB as its database.

## Features
- User authentication and authorization (JWT, roles)
- Patient management (CRUD, discharge, medical records)
- Medical scales and dropdowns (Aldrete, Bromage, Positions, Yes/No)
- PDF generation for medical proposals
- Email notifications (password recovery)
- Secure environment variable handling

## Technologies
- Node.js / NestJS
- TypeScript
- MongoDB (Mongoose)
- JWT & Passport
- Nodemailer / Mailer

## Getting Started

### Prerequisites
- Node.js >= 14
- MongoDB instance

### Installation
1. Clone the repository:
   ```bash
   git clone <repo-url>
   cd unianest-api
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure environment variables:
   - Copy `.env.example` to `.env` and fill in your MongoDB URI and other secrets.

### Running the Application
- Development:
  ```bash
  npm run start:dev
  ```
- Production:
  ```bash
  npm run build
  npm run start:prod
  ```

## API Endpoints
- `/auth` - Authentication routes
- `/users` - User management
- `/patients` - Patient records
- `/general` - Medical dropdowns and scales
- `/pdf` - PDF generation

## Project Structure
- `src/` - Main source code
  - `auth/` - Authentication logic
  - `patients/` - Patient management
  - `general/` - Medical scales and dropdowns
  - `mail/` - Email service
  - `pdf/` - PDF generation
  - `users/` - User management
  - `utils/` - Helpers

## License
This project is UNLICENSED and intended for medical proposal applications.

---

For questions or hiring proposals, please contact the author.
