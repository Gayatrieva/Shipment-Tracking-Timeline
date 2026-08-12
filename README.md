# JAXL Shipment Tracking Timeline

A responsive shipment tracking interface built with React, Vite, and Tailwind CSS.

This app normalizes shipment provider data into a unified timeline, enabling users to view a single shipment history across multiple providers.


##THe core problem is:

Three shipment providers give tracking data in different formats, but the application needs to display all of them using one consistent timeline.
Problem 1: Different data formats
                ↓
          Normalization

#I WOULD CREATE

Problem 2: Display normalized data
                ↓
          Shared Timeline UI

          Shopify data
      ↓
Shiprocket data → normalizeTracking()
      ↓
Nimbus data
      ↓
COMMON FORMAT
      ↓
Timeline.jsx

## Build the UI after the logic works

Then create the UI.

I'd build it in this order:

1. Header
      ↓
2. Provider selector
      ↓
3. Shipment summary
      ↓
4. Timeline
      ↓
5. Responsive behavior
      ↓
6. Empty/error states

## How to face the assignment when you're stuck

This is important.

Don't panic and start changing random files.

Use this process:

Error
 ↓
Read the exact error
 ↓
Identify which layer it belongs to
 ↓
Change only that layer
 ↓
Test
 ↓
Continue

For example, your Tailwind problem today:

Vite
 ↓
PostCSS error
 ↓
postcss.config.js
 ↓
module.exports + "type": "module"
 ↓
Change to export default

That is the correct debugging mindset.

Not:

CSS doesn't work
 ↓
Reinstall React
 ↓
Reinstall Vite
 ↓
Change App.jsx
 ↓
Change Timeline

## 
The main challenge I faced was configuring Tailwind CSS v3 correctly with Vite and PostCSS. Initially, the Tailwind utility classes were not being applied even though the package was installed. I checked the package versions, PostCSS configuration, Tailwind configuration, and CSS entry point. I found that the project was using ES modules because of type: module, while the PostCSS configuration was using CommonJS syntax with module.exports. I changed the configuration to ES module syntax using export default, verified the Tailwind content paths, and restarted the Vite development server. After that, the Tailwind utilities were compiled correctly.
 

## 🚀 Features

- Unified shipment tracking timeline for multiple shipment providers
- Provider-specific data normalization
- Current shipment status and latest event display
- Responsive layout for mobile, tablet, and desktop
- Hover interaction on cards and timeline events
- Empty-state handling for providers with no events
- Clean, reusable React components

## 🧩 Tech Stack

- React
- Vite
- Tailwind CSS
- Lucide React icons
- PostCSS + Autoprefixer

## 💻 Local Setup

```bash
npm install
npm run dev
```

Open the local URL shown by Vite in your browser.

## 📁 Project Structure

```text
my-app/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── screenshots/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── ProviderSelector.jsx
│   │   ├── ShipmentSummaey.jsx
│   │   ├── StatusIcon.jsx
│   │   └── Timeline.jsx
│   ├── data/
│   │   ├── providers.js
│   │   ├── sample-nimbuspost.json
│   │   ├── sample-shiprocket.json
│   │   └── sample-shopify.json
│   ├── utils/
│   │   └── normalizeTracking.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## 📌 Usage

- Select a provider from the dropdown
- View the normalized shipment timeline
- Check the current status and latest event
- Hover over cards for interactive feedback

## 📝 Notes

- Sample shipment data is stored locally in `src/data`
- No backend is required for the demo
- Timeline events are sorted chronologically and highlight the latest status

## 📸 Screenshots

Add screenshots to the `screenshots/` folder and update this section.

## 🤝 Contribution

Feel free to fork the repository and submit improvements or additional provider support.
