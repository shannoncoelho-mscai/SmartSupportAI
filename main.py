from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse

from pydantic import BaseModel

from dotenv import load_dotenv

from langchain_groq import ChatGroq

import json
import os


# ========================================
# LOAD ENVIRONMENT VARIABLES
# ========================================

load_dotenv()


# ========================================
# FASTAPI
# ========================================

app = FastAPI(
    title="SmartSupport AI",
    description="AI-powered customer support assistant",
    version="1.0"
)


# ========================================
# FRONTEND
# ========================================

app.mount(
    "/frontend",
    StaticFiles(directory="frontend"),
    name="frontend"
)


# ========================================
# AI MODEL
# ========================================

llm = ChatGroq(

    model="llama-3.3-70b-versatile",

    temperature=0.2,

    api_key=os.getenv("GROQ_API_KEY")

)


# ========================================
# REQUEST MODEL
# ========================================

class TicketRequest(BaseModel):

    text: str


# ========================================
# HOME PAGE
# ========================================

@app.get("/")
def home():

    return FileResponse(
        "frontend/index.html"
    )


# ========================================
# AI ANALYSIS
# ========================================

@app.post("/analyze")
def analyze_ticket(
    ticket: TicketRequest
):

    user_text = ticket.text.strip()


    # ------------------------------------
    # PROMPT
    # ------------------------------------

    prompt = f"""
You are SmartSupport AI, an intelligent
customer support assistant.

Analyze the following customer support
message.

CUSTOMER MESSAGE:
{user_text}

Determine:

1. Category
2. Priority
3. Sentiment
4. Recommended action
5. Suggested response

Use these rules:

CATEGORY:
- Delivery
- Product
- Payment
- Account
- Technical Support
- Other

PRIORITY:
- Low
- Medium
- High

SENTIMENT:
- Positive
- Neutral
- Negative

Return ONLY valid JSON.

The JSON must have exactly these fields:

{{
    "category": "...",
    "priority": "...",
    "sentiment": "...",
    "action": "...",
    "response": "..."
}}

Do not include markdown.
Do not include ```json.
Do not include any explanation outside the JSON.
"""


    # ------------------------------------
    # CALL AI
    # ------------------------------------

    response = llm.invoke(prompt)


    ai_text = response.content


    print("\nAI RESPONSE:")
    print(ai_text)


    # ------------------------------------
    # PARSE JSON
    # ------------------------------------

    try:

        result = json.loads(ai_text)


    except json.JSONDecodeError:

        # Sometimes models may return
        # extra text around the JSON.

        start = ai_text.find("{")

        end = ai_text.rfind("}") + 1


        if start != -1 and end != -1:

            result = json.loads(
                ai_text[start:end]
            )

        else:

            return {

                "category": "Other",

                "priority": "Medium",

                "sentiment": "Neutral",

                "action":
                    "Please review the customer request manually.",

                "response":
                    "Thank you for contacting support. Our team will review your request and get back to you shortly."

            }


    # ------------------------------------
    # RETURN RESULT
    # ------------------------------------

    return result