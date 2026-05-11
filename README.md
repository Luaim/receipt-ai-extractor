# Receipt AI Extractor

AI-powered receipt extraction web application built for the TP Malaysia AI Intern assessment.

## Features

- Upload receipt image
- AI extracts receipt information
- Auto-filled editable form
- Editable extracted fields
- Local storage submission
- Responsive clean UI

## Extracted Fields

- Merchant Name
- Date
- Total Amount
- Currency

## Tech Stack

- HTML
- CSS
- JavaScript
- Node.js
- Express.js
- OpenAI GPT-4o-mini

## Installation

1. Clone repository

```bash
git clone https://github.com/Luaim/receipt-ai-extractor.git
```

2. Install dependencies

```bash
npm install
```

3. Create `.env`

```env
OPENAI_API_KEY=your_api_key
```

4. Run server

```bash
node server.js
```

5. Open browser

```text
http://localhost:3000
```

## AI Prompt Used

```text
Extract the following fields from this receipt:

- merchant_name
- date
- total_amount
- currency

Return ONLY valid JSON in this exact format:

{
  "merchant_name": "",
  "date": "",
  "total_amount": "",
  "currency": ""
}
```
