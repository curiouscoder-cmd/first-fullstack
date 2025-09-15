# Contacts Frontend - Next.js Application

A modern, responsive frontend for the contacts management system built with Next.js, React, and Tailwind CSS.

## Features

- 📱 Responsive design that works on all devices
- ➕ Add new contacts with validation
- ✏️ Edit existing contacts
- 🗑️ Delete contacts with confirmation
- 🔍 Clean, modern UI with Tailwind CSS
- 🚀 Fast performance with Next.js

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- Your backend server running on port 5000

### Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Backend Connection

The frontend is configured to proxy API requests to your backend server running on `http://localhost:5000`. Make sure your Express.js backend is running before starting the frontend.

## Project Structure

```
frontend/
├── pages/
│   ├── _app.js          # App wrapper with global styles
│   └── index.js         # Main contacts page
├── components/
│   ├── ContactForm.js   # Add/Edit contact form
│   └── ContactList.js   # Display contacts grid
├── styles/
│   └── globals.css      # Global styles with Tailwind
├── package.json
├── next.config.js       # Next.js configuration with API proxy
├── tailwind.config.js   # Tailwind CSS configuration
└── postcss.config.js    # PostCSS configuration
```

## API Integration

The frontend connects to your backend API endpoints:

- `GET /api/contacts` - Fetch all contacts
- `POST /api/contacts` - Add new contact
- `PATCH /api/contacts/:id` - Update contact
- `DELETE /api/contacts/:id` - Delete contact

## Validation

- Full name: Required, max 20 characters
- Phone number: Required, exactly 10 digits
- Email: Required, valid email format, max 50 characters

## Technologies Used

- **Next.js 14** - React framework
- **React 18** - UI library
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client for API requests
