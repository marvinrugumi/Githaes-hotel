# StayBook — Hotel Reservation Web App

A lightweight, client-side hotel booking web application built with vanilla HTML, CSS, and JavaScript.

## Project Structure

- `index.html` — Main HTML layout, search bar, filter toolbar, and modals.
- `styles.css` — Responsive CSS Grid layout, theme variables, and card styling.
- `data.js` — Sample catalog of hotels, room types, pricing, amenities, and images.
- `script.js` — Availability engine, sorting/filtering logic, and `localStorage` booking persistence.

## Features

- **Search & Availability:** Filter stays by city, check-in/check-out dates, and guest count with automatic double-booking prevention.
- **Star Filters & Sorting:** Filter hotels by minimum star rating (3+, 4+, 5 stars) and sort by price or rating.
- **Room Amenity Tags:** Displays room-level perks (e.g., Free Wi-Fi, Private Onsen, Breakfast Included).
- **Booking Management:** Generates a unique reference code (`BKXXXXXX`) on confirmation, persists reservations in `localStorage`, and supports cancellation.

## How to Run

1. Place all five files (`index.html`, `styles.css`, `data.js`, `script.js`, `README.md`) in the same folder.
2. Open `index.html` in any modern web browser. No build tools or server required.

## Customizing Hotels

Edit the `HOTELS` array in `data.js` to add new properties, update nightly rates, adjust room quantities (`qty`), or point `image` URLs to local assets (e.g., `./images/suite.jpg`).
