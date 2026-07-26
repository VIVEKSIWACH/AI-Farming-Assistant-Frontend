# 🌾 AI Farming Assistant — Frontend

A responsive web application that helps farmers get intelligent crop recommendations based on soil and environmental parameters. This repository contains the **frontend** of the platform, built with **React** and **Tailwind CSS**.

## 🚀 Features

- Clean, responsive UI for entering soil and environmental parameters (N, P, K, temperature, humidity, pH, rainfall)
- Displays AI-predicted crop recommendations in a simple, farmer-friendly interface
- Mobile-first design built with Tailwind CSS
- Integrates with a crop-recommendation prediction API to fetch real-time results
- Smooth navigation and form validation for a better user experience

## 🛠️ Tech Stack

- **React.js** — component-based UI
- **Tailwind CSS** — utility-first styling
- **Axios / Fetch API** — for communicating with the backend prediction API
- **React Router** — client-side routing

## 📂 Project Structure

```
src/
├── components/       # Reusable UI components
├── pages/            # Page-level components (Home, Predict, Results)
├── assets/           # Images, icons
├── App.jsx
└── main.jsx
```

## ⚙️ Getting Started

### Prerequisites
- Node.js (v16 or above)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/VIVEKSIWACH/<your-repo-name>.git

# Navigate into the project
cd <your-repo-name>

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173` (or the port shown in your terminal).

### Environment Variables

Create a `.env` file in the root directory and add your API endpoint:

```
VITE_API_BASE_URL=<your-api-endpoint>
```

## 🧠 How It Works

1. User enters soil parameters (Nitrogen, Phosphorous, Potassium), temperature, humidity, pH, and rainfall through the input form.
2. On submission, the frontend sends this data to a crop-prediction API.
3. The predicted crop is returned and displayed to the user in an easy-to-read result card.

## 📸 Screenshots

> _![alt text](image.png)

## 🔮 Future Improvements

- Add multi-language support for farmers
- Integrate real-time weather data based on user location
- Add a history/dashboard view for past predictions

## 👤 Author

**Vivek Siwach**
B.Tech CSE (AI & ML), Meerut Institute of Engineering & Technology
[GitHub](https://github.com/VIVEKSIWACH)
