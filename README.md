# Back Office Management System - Dashboard

A comprehensive React dashboard for AMC management, ticketing, reminders, and customer database.

## Quick Start

### 1. Install Dependencies
```bash
cd dashboard
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

### 3. Open in Browser
Navigate to http://localhost:5173

## Features

### Dashboard Overview
- Real-time statistics for AMCs, Tickets, Reminders, Customers
- AMC trends chart
- Ticket distribution pie chart
- Recent tickets table

### AMC Management
- View all AMC contracts
- Create new AMC contracts
- Track contract status (Active, Expiring, Expired)
- Contract value tracking

### Ticketing System
- Create support tickets
- Update ticket status
- Priority levels (Critical, High, Medium, Low)
- Assign tickets to staff
- SLA tracking

### Reminder System
- Create reminders for follow-ups
- Set notification channels (Email, WhatsApp, Both)
- Track reminder status
- Due date management

### Customer Database
- Add new customers
- View customer profiles
- Customer segmentation (VIP, Regular, New)

### Settings
- Profile management
- Notification preferences
- SLA configuration

## Tech Stack

- **React 18** - UI Framework
- **Ant Design 5** - UI Component Library
- **React Router 6** - Navigation
- **Recharts** - Charts and visualizations
- **Framer Motion** - Animations
- **Tailwind CSS** - Styling
- **Sonner** - Toast notifications

## Project Structure

```
dashboard/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── DashboardLayout.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   └── Header.jsx
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── AMCPage.jsx
│   │   ├── TicketsPage.jsx
│   │   ├── RemindersPage.jsx
│   │   ├── CustomersPage.jsx
│   │   ├── SettingsPage.jsx
│   │   └── NotFoundPage.jsx
│   ├── utils/
│   │   ├── api.js
│   │   └── cn.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Webhook Integration

The dashboard connects to Pucho AI Studio workflows via webhooks:

| Feature | Webhook URL |
|---------|-------------|
| Create Ticket | `VITE_WEBHOOK_TICKET_CREATE` |
| Update Ticket | `VITE_WEBHOOK_TICKET_UPDATE` |
| Create Customer | `VITE_WEBHOOK_CUSTOMER_CREATE` |
| Create AMC | `VITE_WEBHOOK_AMC_CREATE` |
| Create Reminder | `VITE_WEBHOOK_REMINDER_CREATE` |

## Customization

### Change Theme Colors
Edit `tailwind.config.js` to customize the color palette.

### Add New Pages
1. Create a new page in `src/pages/`
2. Add route in `src/App.jsx`
3. Add menu item in `src/components/layout/Sidebar.jsx`

### Integrate Google Sheets
Update `VITE_GOOGLE_SHEET_URL` in `.env` to fetch live data from your Google Sheet.

## Build for Production

```bash
npm run build
```

The build output will be in the `dist/` folder.

## License

MIT
