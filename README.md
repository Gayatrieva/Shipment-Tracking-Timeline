# JAXL Shipment Tracking Timeline

A responsive shipment tracking interface built with React and Tailwind CSS.

The application provides a unified shipment timeline for multiple tracking providers with different data formats. Provider-specific data is normalized into a common structure before being displayed through a shared timeline component.

---


---

## 📸 Screenshots

Add screenshots of the application here.

### Desktop

![Desktop Screenshot](./screenshot/shot1.png)
![alt text](./screenshots/shot3.png)
(./screenshots/shot4.png)


### Tablet

![Tablet Screenshot](./screenshots/mobileresponsive.png)

### Mobile

![Mobile Screenshot](./screenshots/mobile.png)

---

## 🎥 Demo Video

Add your demo video link here:



---

## ✨ Features

- Unified shipment tracking timeline
- Support for multiple shipment providers
- Shopify tracking data
- Shiprocket tracking data
- NimbusPost tracking data
- Provider-specific data normalization
- Chronological event sorting
- Duplicate event removal
- Human-readable status labels
- Human-readable date and time
- Missing description fallback
- Unknown status fallback
- Visual status indicators
- Current/latest shipment status
- Responsive design for mobile, tablet and desktop
- Empty-state handling
- Clean and reusable React components

---

## 🧑‍💻 Tech Stack

### Frontend

- React
- JavaScript
- Vite
- Tailwind CSS v3
- Lucide React

### Styling

- Tailwind CSS 3.4.19
- PostCSS
- Autoprefixer

### Data

- Local JSON sample data
- No backend required

---

## 📁 Project Structure

```text
frontend/
│
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
│
└── src/
    │
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    │
    ├── components/
    │   ├── Header.jsx
    │   ├── ProviderSelector.jsx
    │   ├── ShipmentSummary.jsx
    │   ├── StatusIcon.jsx
    │   └── Timeline.jsx
    │
    ├── data/
    │   ├── providers.js
    │   ├── sample-shopify.json
    │   ├── sample-shiprocket.json
    │   └── sample-nimbuspost.json
    │
    └── utils/
        └── normalizeTracking.jsx