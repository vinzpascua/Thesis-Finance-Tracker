# Thesis Finance Tracker

This project is a React-based web application built with **Vite** for tracking thesis-related finances, member contributions, and expenses using **Google Sheets** as a live data source.

The system provides real-time computation of total contributions, phase-based breakdowns, and expense monitoring with a structured dashboard interface.

---

## Features

- Member contribution tracking per phase  
- Automatic computation of total contributions, expenses, and balance  
- Phase breakdown:
  - Paper and Title  
  - Proposal  
  - Final Defense  
- Expense logging and monitoring  
- Clickable member cards with detailed progress view  
- Live data fetching from Google Sheets  
- Dashboard-based UI for financial overview  

---

## Data Source

The application uses **Google Sheets** as its primary data source.

### Contribution Sheets
- `Ream&TitleDef`
- `Proposal`
- `FinalDefense`

### Expenses Sheet
- `Expenses`

#### Expected format:
DATE | DESCRIPTION | AMOUNT

---

## Setup

### Install dependencies
```bash
npm install

### Run development server
npm run dev