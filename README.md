# EcoMind: Planetary Intelligence System (Gemini 3 Hackathon)

EcoMind is a futuristic "Planetary Operating System" designed to monitor Earth's vital signs and simulate future climate scenarios using Generative AI.

## 🚀 Key Features

### 1. 🌍 Interactive 3D Globe
*   **Real-Time Data:** Visualizes live environmental events (wildfires, storms, ice melt) from the **NASA EONET API**.
*   **Tactical Intel:** Click any event to receive an instant, AI-generated situation report (Severity, Impact, Tactics).

### 2. 🔮 Predictive Simulation Mode
*   **What It Is:** A "Future Scenario" generator powered by **Gemini**.
*   **Visuals:** Run simulations like "Sea Level Rise +2M" to see potential flood zones (Blue Rings) on major coastal cities.
*   **Data Source:** **AI-Generated / Scientific Fiction**. While based on real climate models, the specific "2050 Scenarios" are hallucinatory projections created by Gemini for demonstration purposes.

### 3. 📰 NASA Live Feed
*   **What It Is:** A real-time stream of space imagery and news.
*   **Data Source:** **LIVE API**. Connects directly to **NASA's Astronomy Picture of the Day (APOD)**.
*   **Status:** Verifiable real-world data.

## 🛠️ Tech Stack
*   **Frontend:** Next.js 14, Tailwind CSS, React Globe GL
*   **Backend:** Python FastAPI
*   **AI Core:** Google Gemini 3 (Flash Model)
*   **Data:** NASA EONET, NASA APOD

## ⚡ Getting Started

1.  **Backend:**
    ```bash
    cd backend
    source venv/bin/activate
    uvicorn main:app --reload
    ```

2.  **Frontend:**
    ```bash
    cd eco-mind
    npm run dev
    ```

3.  **Command Interface:**
    *   Try commands like `STATUS REPORT`, `LATEST NEWS`, or `SIMULATE SEA LEVEL RISE +2M`.
