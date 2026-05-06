# Merch Website

## Overview
This project is an e-commerce website designed to showcase and sell merchandise. It features a clean and modern layout, responsive design, and a user-friendly interface. The website allows users to browse products, add items to their cart, and complete purchases through a secure checkout process.

## Project Structure
```
merch-website
├── public
│   ├── index.html        # Landing page with links to various sections
│   ├── landing.html      # Introductory page showcasing the brand
│   ├── product.html      # Individual product details page
│   ├── cart.html         # Cart page for viewing selected products
│   └── checkout.html      # Checkout process page
├── src
│   ├── styles
│   │   ├── main.css      # Main styles for typography and layout
│   │   ├── layout.css     # Layout styles using CSS Grid and Flexbox
│   │   └── components.css  # Styles for buttons, product cards, and navbar
│   ├── js
│   │   ├── main.js       # Main JavaScript file for initialization and animations
│   │   ├── store.js      # Manages product data and filtering
│   │   ├── cart.js       # Logic for shopping cart functionality
│   │   └── ui.js         # Handles UI interactions and notifications
│   └── data
│       └── products.json  # Contains product data in JSON format
├── package.json           # npm configuration file
├── .gitignore             # Specifies files to ignore in version control
└── README.md              # Project documentation
```

## Features
- **Responsive Design**: The website is designed to work seamlessly on mobile, tablet, and desktop devices.
- **Product Browsing**: Users can view a list of products, filter by categories, and search for specific items.
- **Product Details**: Each product has its own page with images, descriptions, and an "Add to Cart" button.
- **Shopping Cart**: Users can view their selected products, adjust quantities, and remove items from the cart.
- **Checkout Process**: A secure checkout page allows users to finalize their purchases.
- **LocalStorage Support**: The shopping cart persists data using LocalStorage, ensuring a smooth user experience.

## Setup Instructions
1. Clone the repository to your local machine.
2. Navigate to the project directory.
3. Install dependencies using npm:
   ```
   npm install
   ```
4. Open the `public/index.html` file in your web browser to view the website.

## Technologies Used
- HTML5
- CSS3
- Vanilla JavaScript
- JSON for product data

## Contribution
Feel free to fork the repository and submit pull requests for any improvements or features you would like to add.