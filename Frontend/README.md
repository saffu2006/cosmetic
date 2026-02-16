# Cosmetic Store React App

## Project Structure
```
cosmetic-store-react/
├── public/
│   └── index.html
├── src/
│   ├── assets/
│   │   ├── css/
│   │   │   └── App.css
│   │   └── images/
│   │       (place your product images here)
│   ├── components/
│   │   ├── Navbar.js
│   │   ├── Header.js
│   │   ├── Footer.js
│   │   └── ProductCard.js
│   ├── pages/
│   │   ├── Home.js
│   │   ├── Login.js
│   │   ├── Register.js
│   │   └── AboutUs.js
│   ├── App.js
│   └── index.js
└── package.json
```

## Installation

1. Navigate to the project folder:
```bash
cd cosmetic-store-react
```

2. Install dependencies:
```bash
npm install
```

3. Copy your product images to the `public` folder:
   - perfume.png.jfif
   - moisterizer.png.jfif
   - hairwax.webp
   - lipstick.jfif
   - nailpolish.jfif
   - eyeliner.jpg

4. Start the development server:
```bash
npm start
```

5. Open your browser and visit: http://localhost:3000

## Features

- **Home Page**: Displays all products with navbar, header, content, and footer
- **Login Page**: User login with validation (username min 4 chars, password min 6 chars)
- **Register Page**: User registration with email and password validation
- **About Us Page**: Company information and contact details
- **Responsive Design**: Clean and simple UI matching your original design
- **React Router**: Navigation between pages
- **Form Validation**: JavaScript validation for login and registration

## Components

- **Navbar**: Top navigation bar with Home, Login, About Us links
- **Header**: Fixed header with company name
- **Footer**: Footer with copyright information
- **ProductCard**: Reusable component for displaying products

## Pages

- **Home**: Main page with men's and women's cosmetic products
- **Login**: Login form with validation
- **Register**: Registration form with email and password fields
- **AboutUs**: Company information and contact details
