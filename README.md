
# Mercora – E-commerce & Shopping Platform

Mercora is a responsive e-commerce frontend application built with React, TypeScript, and Redux Toolkit. It provides a modern shopping experience with product discovery, cart management, wishlists, checkout, and order tracking.

## Features

- Responsive homepage and navigation
- Product listing and product details
- Product search, filtering, sorting, and pagination
- Shopping cart with quantity management
- Wishlist management
- Checkout and order confirmation
- User login and registration interfaces
- Account and order history pages
- Product reviews and ratings
- Notifications and error handling
- About Us and Contact pages
- Responsive layouts for desktop, tablet, and mobile
- SEO metadata and lazy-loaded routes

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Redux Toolkit
- React Redux
- React Router
- Axios
- React Hook Form
- Zod
- Lucide React
- Vitest
- React Testing Library

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/rasulshaikh-dev/mercora.git
```

Navigate into the project:

```bash
cd mercora
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run test -- --run` | Run all tests |
| `npm run lint` | Run lint checks, if configured |

## Testing

The project uses Vitest and React Testing Library.

Run the complete test suite:

```bash
npm run test -- --run
```

Current test status: **133 tests passing across 23 test files.**

## Production Build

Create a production build:

```bash
npm run build
```

The generated production files are placed in the `dist` directory.

## Project Structure

```text
src/
├── app/
├── assets/
├── components/
│   ├── common/
│   ├── layout/
│   └── ui/
├── features/
│   ├── auth/
│   ├── cart/
│   ├── notifications/
│   ├── orders/
│   ├── products/
│   ├── reviews/
│   └── wishlist/
├── hooks/
├── pages/
├── routes/
├── schemas/
├── services/
├── tests/
├── types/
└── utils/
```

## Important Notes

- Product data is retrieved through the DummyJSON API.
- Authentication, checkout, and contact form functionality are frontend demonstrations.
- A production backend and real payment integration are not included.
- Do not add private API keys or secrets to the repository.

## Future Improvements

- Backend integration
- Secure authentication
- Real payment gateway integration
- Persistent order management
- Deployment and continuous integration

## Author

Developed as a frontend portfolio project to demonstrate React and TypeScript skills.
