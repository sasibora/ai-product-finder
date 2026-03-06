import os
import json
import asyncio
from datetime import datetime, timedelta
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from openai import AsyncOpenAI
import httpx

app = FastAPI()

# Add CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- CONFIGURATION (from Environment Variables) ---
SUPABASE_URL = os.getenv("SUPABASE_URL", "https://jteovvrlovyvjjeqqoig.supabase.co")
SUPABASE_KEY = os.getenv("SUPABASE_KEY", "")
DEEPSEEK_API_KEY = os.getenv("DEEPSEEK_API_KEY", "")
SERPER_API_KEY = os.getenv("SERPER_API_KEY", "")

# Proxy Settings
PROXY_SERVER = os.getenv("PROXY_SERVER", "http://us2.cliproxy.io:3010")
PROXY_USER = os.getenv("PROXY_USER", "")
PROXY_PASS = os.getenv("PROXY_PASS", "")

class MockSupabase:
    def table(self, name): return self
    def select(self, *args): return self
    def eq(self, *args): return self
    def gt(self, *args): return self
    def execute(self):
        class Result: data = []
        return Result()
    def upsert(self, *args): return self

supabase = MockSupabase()
# Future: Initialize real Supabase if key is provided
# if SUPABASE_KEY:
#     from supabase import create_client, Client
#     supabase = create_client(SUPABASE_URL, SUPABASE_KEY)

ai_client = AsyncOpenAI(api_key=DEEPSEEK_API_KEY, base_url="https://api.deepseek.com/v1") if DEEPSEEK_API_KEY else None

class SearchRequest(BaseModel):
    query: str

@app.get("/api/health")
def health_check():
    return {
        "status": "SmartCart AI Backend Live on Vercel", 
        "serper_enabled": bool(SERPER_API_KEY),
        "ai_enabled": bool(DEEPSEEK_API_KEY),
        "timestamp": datetime.now().isoformat()
    }

@app.post("/api/smart-search")
async def smart_search(request: SearchRequest):
    if not SERPER_API_KEY or not DEEPSEEK_API_KEY:
        raise HTTPException(status_code=500, detail="API keys not configured on server.")

    clean_query = request.query.strip().lower()
    query_slug = clean_query.replace(" ", "-")
    yesterday = (datetime.now() - timedelta(hours=24)).isoformat()
    
    # 1. Cache Check (Simplified)
    # ... (Keeping the logic from app.py but simplified for serverless if needed)

    # 2. Fresh Scrape via Serper
    try:
        async with httpx.AsyncClient() as client:
            search_task = client.post(
                "https://google.serper.dev/search",
                headers={'X-API-KEY': SERPER_API_KEY, 'Content-Type': 'application/json'},
                json={"q": f"{clean_query} prix maroc", "gl": "ma", "hl": "fr", "autocorrect": True},
                timeout=15.0
            )
            images_task = client.post(
                "https://google.serper.dev/images",
                headers={'X-API-KEY': SERPER_API_KEY, 'Content-Type': 'application/json'},
                json={"q": f"{clean_query} produit maroc", "gl": "ma", "hl": "fr"},
                timeout=15.0
            )
            
            search_resp, images_resp = await asyncio.gather(search_task, images_task)
            serper_data = {
                "organic": search_resp.json().get("organic", []),
                "images": images_resp.json().get("images", [])
            }

        raw_text = json.dumps(serper_data)

        # 3. AI Extraction
        ai_resp = await ai_client.chat.completions.create(
            model="deepseek-chat",
            messages=[{
                "role": "system", 
                "content": f"Extract the top 10 products specifically matching the user's intent for '{clean_query}'. Output strictly in this JSON format: {{ \"products\": [ {{\"name\": \"...\", \"price_mad\": 100, \"link\": \"...\", \"rating\": \"...\", \"image_url\": \"...\"}} ] }}"
            }, {
                "role": "user",
                "content": raw_text[:4000]
            }],
            response_format={"type": "json_object"}
        )
        extracted = json.loads(ai_resp.choices[0].message.content)

        return {"status": "fresh", "data": extracted}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
