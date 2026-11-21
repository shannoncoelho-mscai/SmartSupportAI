# SmartSupportAI

An AI-powered customer support assistant built with FastAPI, LangChain, and Groq LLM.

## Overview

SmartSupportAI is an intelligent customer support application that analyzes customer messages using Large Language Models (LLMs). It automatically evaluates customer queries and generates structured insights to help support teams understand and respond to customer issues more efficiently.

The application uses the Groq API with the Llama 3.3 70B model to analyze customer messages and generate relevant support recommendations.

## Features

- **Automatic Ticket Classification** – Categorizes customer messages into Delivery, Product, Payment, Account, Technical Support, or Other.
- **Priority Detection** – Identifies whether a customer issue has Low, Medium, or High priority.
- **Sentiment Analysis** – Determines whether customer sentiment is Positive, Neutral, or Negative.
- **Recommended Actions** – Suggests appropriate actions based on the customer's message.
- **AI-Generated Responses** – Generates suggested replies to customer queries.
- **Web Interface** – Provides a frontend for interacting with the customer support assistant.
- **REST API** – Uses FastAPI to process customer support requests.

## Technologies Used

- Python
- FastAPI
- LangChain
- Groq API
- Llama 3.3 70B
- Pydantic
- HTML, CSS and JavaScript (frontend)
- Uvicorn
- Python-dotenv

## Project Structure

```text
SmartSupportAI/
│
├── frontend/
│   └── index.html
│
├── main.py
└── .gitignore
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/shannoncoelho-mscai/SmartSupportAI.git
```

### 2. Navigate to the Project Directory

```bash
cd SmartSupportAI
```

### 3. Create a Virtual Environment

```bash
python -m venv venv
```

Activate it:

**Windows:**
```bash
venv\Scripts\activate
```

**Linux / macOS:**
```bash
source venv/bin/activate
```

### 4. Install Dependencies

```bash
pip install fastapi uvicorn langchain-groq python-dotenv
```

### 5. Configure the Groq API Key

Create a `.env` file in the root directory:

```env
GROQ_API_KEY=your_groq_api_key
```

Replace `your_groq_api_key` with your actual Groq API key.

### 6. Run the Application

```bash
uvicorn main:app --reload
```

Open the application in your browser:

```text
http://127.0.0.1:8000
```

## API Endpoint

### Analyze Customer Support Message

**Endpoint:**
```http
POST /analyze
```

**Request Body:**

```json
{
  "text": "My order has not arrived yet. I have been waiting for two weeks."
}
```

**Response Example:**

```json
{
  "category": "Delivery",
  "priority": "High",
  "sentiment": "Negative",
  "action": "Investigate the delayed shipment and provide an update.",
  "response": "We apologize for the delay. Our team will investigate your shipment and provide an update shortly."
}
```

*The response above is an illustrative example.*

## API Documentation

FastAPI provides interactive API documentation at:

- Swagger UI: `http://127.0.0.1:8000/docs`
- ReDoc: `http://127.0.0.1:8000/redoc`

## Project Objective

The objective of SmartSupportAI is to demonstrate how Large Language Models and API-based AI integration can be used to automate customer support analysis, classify customer issues, identify sentiment, and generate helpful responses.

## Author

**Shannon Coelho**

GitHub: [@shannoncoelho-mscai](https://github.com/shannoncoelho-mscai)
