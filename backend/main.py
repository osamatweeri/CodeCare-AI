import sys
import os
import asyncio
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv

# Load API Keys
load_dotenv()

# Ensure the agents folder is visible
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from agents.security_agent import SecurityAgent
from agents.performance_agent import PerformanceAgent
from agents.reliability_agent import ReliabilityAgent
from agents.quality_agent import QualityAgent
from agents.doc_agent import DocumentationAgent

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize the Squad
agents = {
    "security": SecurityAgent(),
    "performance": PerformanceAgent(),
    "reliability": ReliabilityAgent(),
    "quality": QualityAgent(),
    "docs": DocumentationAgent()
}

class CodeRequest(BaseModel):
    code: str
    language: str

@app.post("/analyze")
async def analyze_code(request: CodeRequest):
    try:
        # Run all 5 agents in parallel
        results = await asyncio.gather(
            agents["security"].analyze(request.code),
            agents["performance"].analyze(request.code),
            agents["reliability"].analyze(request.code),
            agents["quality"].analyze(request.code),
            agents["docs"].analyze(request.code)
        )

        # DYNAMIC SCORING LOGIC:
        # We start at 100. For every 10 characters the agent writes, we deduct 2 points.
        # This makes the score drop realistically when the AI finds more issues.
        def calculate_score(report):
            return max(35, 100 - (len(report) // 5))

        return {
            "scores": {
                "Security": calculate_score(results[0]),
                "Reliability": calculate_score(results[2]),
                "Quality": calculate_score(results[3]),
                "Performance": calculate_score(results[1]),
                "Docs": calculate_score(results[4])
            },
            "reports": {
                "security": results[0],
                "performance": results[1],
                "reliability": results[2],
                "quality": results[3],
                "docs": results[4]
            }
        }
    except Exception as e:
        print(f"ERROR: {str(e)}")
        return {"error": "Analysis failed. Please try again."}, 500

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)