# SkyTrack - Premium Flight Lookup

A modern, real-time flight tracking application built with Next.js and the Aviation Stack API. SkyTrack provides detailed flight information including departure/arrival times, airport details, airline info, and direct flight paths in a beautiful, responsive interface.

## 🚀 Features

- **Real-time Flight Status**: Look up flights by IATA flight number (e.g., "NZ5479", "AA1004").
- **Detailed Flight Info**: View airline, departure/arrival airports, terminals, gates, and delays.
- **Smart Date Display**: Formatted dates and times adjusted for local timezones.
- **BYOK (Bring Your Own Key)**: Users can use their own Aviation Stack API key to avoid rate limits or quota issues.
- **Responsive Design**: optimized for both desktop and mobile devices.

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Styling**: CSS Modules with modern CSS variables and glassmorphism effects.
- **API**: [Aviation Stack API](https://aviationstack.com/)
- **Language**: TypeScript

## 🏁 Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, or pnpm

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/flight-tracker.git
cd flight-tracker
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
```

### 3. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🔑 API Key Setup

This application relies on the Aviation Stack API for flight data. To use it, you need a free API key.

### How to Get a Free API Key

1.  Go to the **[Aviation Stack Signup Page](https://aviationstack.com/signup/free)**.
2.  Choose the **Free Plan** (it provides 500 requests/month).
3.  Fill in your details to create an account.
4.  Once logged in, you will see your **API Access Key** on your dashboard.

### Using Your Key in SkyTrack

1.  Launch the SkyTrack application in your browser.
2.  You will be greeted by a **Welcome Screen**.
3.  Paste your **Access Key** into the input field.
4.  Click **Save & Continue**.

Your key is stored securely in your browser's Local Storage (`aviation_stack_key`). The application uses this key for all requests to the Aviation Stack API. You can change it at any time by clicking the "Settings" link on the home page.

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.
