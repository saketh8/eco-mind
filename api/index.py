from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import os
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="EcoMind API", description="Planetary Intelligence Backend")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins for hackathon speed
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class AnalysisRequest(BaseModel):
    event_id: str
    description: str | None = None
    image_url: str | None = None

class ChatRequest(BaseModel):
    query: str

@app.post("/api/chat")
async def chat_agent(request: ChatRequest):
    try:
        import google.generativeai as genai
        import os
        
        # In Vercel, env vars are set in project settings
        api_key = os.getenv("GEMINI_API_KEY")
        if not api_key:
             return {"response": "SYSTEM ERROR: API KEY MISSING.", "status": "error"}

        genai.configure(api_key=api_key)
        model = genai.GenerativeModel('gemini-3-flash-preview')

        prompt = f"""
        You are EcoMind, a planetary operating system.
        USER COMMAND: {request.query}
        
        Prompt:
        You are EcoMind, a planetary operating system.
        USER COMMAND: {request.query}
        
        Respond as a high-tech AI interface.
        
        MODE IDENTIFICATION:
        1. **STATUS/DIAGNOSTIC**: Summarize global health (Sci-Fi/Grounded).
        2. **NEWS/UPDATES/INFO**: If asking about "Earth", "Space", or "News", generate 3 distinct, credible "Live Headlines" from the scientific frontier (e.g., Climate mitigation breakthroughs, Mars sensor data, Ocean temperature anomalies). Make them sound CURRENT and URGENT.
        
        Style: Clinical, Precise, Military-Grade. Max 50 words.
        """
        
        response = model.generate_content(prompt)
        return {"response": response.text, "status": "success"}
    except Exception as e:
        error_msg = str(e)
        if "429" in error_msg or "Quota exceeded" in error_msg:
             # Fallback Chat Response
             fallback_text = "BACKUP SYSTEM: SYSTEM NOMINAL. (UPLINK 429). MONITORING GLOBAL METRICS."
             if "NEWS" in request.query.upper() or "UPDATE" in request.query.upper():
                  fallback_text = "LIVE FEED (CACHED): 1. Polar Ice Stability: 92%. 2. Solar Array Efficiency: 98%. 3. Atmospheric CO2: 418ppm (Rising)."
             return {"response": fallback_text, "status": "success-fallback"}
             
        return {"response": "COMMAND LINK FAILED.", "status": "error"}

@app.get("/api/health")
async def root():
    return {"status": "EcoMind Neural Core Online", "version": "0.1.0"}

@app.post("/api/analyze")
async def analyze_event(request: AnalysisRequest):
    """
    Generates a briefing using Gemini 3 based on event data.
    """
    try:
        import google.generativeai as genai
        
        api_key = os.getenv("GEMINI_API_KEY")
        if not api_key:
            raise HTTPException(status_code=500, detail="GEMINI_API_KEY not set")
            
        genai.configure(api_key=api_key)
        # Using the latest available model for "Gemini 3" capabilities
        model = genai.GenerativeModel('gemini-3-flash-preview') 


        if request.description is None:
             request.description = "Unknown Event"

        if "SIMULATION" in request.description.upper():
            prompt = f"""
            You are EcoMind AI (Gemini 3 Protocol), running a PREDICTIVE SIMULATION for the next 5 years (2027-2031).
            
            SCENARIO: {request.description}
            
            Generate a 'Future Impact Timeline' report.
            Micro-Structure (Strictly follow this year-by-year format):
            
            **2027**: [Immediate Impact] - Primary infrastructure failure / Initial displacement.
            **2028**: [Escalation] - Secondary economic collapse / Resource scarcity.
            **2029**: [Tipping Point] - Critical environmental threshold breached.
            **2030**: [Systemic Failure] - Global supply chain rupture / Mass migration.
            **2031**: [New Normal] - Permanent geographic/societal alteration.
            
            **Mitigation Failure**: Why current defenses (Sea Walls, Carbon Capture) were insufficient.
            
            Tone: Warning, Data-Driven, "I told you so". Max 150 words.
            """
        else:
            prompt = f"""
            You are EcoMind, a planetary defense AI. 
            Analyze this environmental event:
            ID: {request.event_id}
            Title: {request.description or 'Unknown Event'}
            
            Provide a concise, sci-fi style 'Situation Report' for a command center dashboard.
            Structure:
            1. **Severity Analysis**: (Low/Medium/Critical) and why.
            2. **Impact Prediction**: What might happen in the next 24 hours.
            3. **Tactical Recommendation**: 1-2 actionable steps for local authorities.
            
            Keep it brief (under 150 words). Tone: Clinical, Urgent, Precise.
            """

        response = model.generate_content(prompt)
        
        return {
            "summary": response.text,
            "status": "success"
        }
    except Exception as e:
        error_msg = str(e)
        if "429" in error_msg or "Quota exceeded" in error_msg:
             # Fallback Response
             fallback_response = "SIMULATION PROTOCOL ENGAGED (BACKUP UPLINK).\n\n"
             if request.description and "FIRE" in request.description.upper():
                  fallback_response += "WILDFIRE ALERT: Rapid expansion detected. Local biomes threatened. Immediate containment protocols recommended."
             elif request.description and "FLOOD" in request.description.upper():
                  fallback_response += "FLOOD WARNING: Water levels critical. Infrastructure risk: HIGH. Evacuation routes calculating..."
             else:
                  fallback_response += "EVENT ANALYSIS: Anomaly confirmed. Environmental impact: MODERATE. Continuing surveillance."
             
             return {
                 "summary": fallback_response,
                 "status": "success-fallback"
             }

        print(f"DEBUG: API Key present? {bool(os.getenv('GEMINI_API_KEY'))}")
        return {
            "summary": f"NEURAL LINK UNSTABLE. Error: {str(e)}",
            "status": "error"
        }
