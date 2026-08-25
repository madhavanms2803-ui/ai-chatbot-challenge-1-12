# AI Chatbot

## What I Built

A minimal AI chatbot with a Node.js Express backend and a vanilla JavaScript frontend. The chatbot maintains conversation history so follow-up questions have context.

## API and Model

**API:** OpenRouter  
**Model:** openai/gpt-4o-mini

**Why backend only:** The API key must stay on the backend because exposing it in frontend JavaScript allows anyone to inspect the browser's DevTools or network requests and steal the key.

**Fallback provider:** Google Gemini API. Switching providers requires changing the API base URL and the model name.

## Live Deployment

**Frontend:** https://dazzling-palmier-04ef78.netlify.app/  
**Backend:** https://project-engineering-mh7d.onrender.com
