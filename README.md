# Dreamcatcher AI - Waitlist Landing Page

A beautiful, animated landing page to collect email signups for the Dreamcatcher AI waitlist.

## Features

- Modern, responsive design with gradient background
- Animated starfield with shooting stars
- Email validation and submission
- Netlify Functions for serverless backend
- Multiple options for viewing collected emails

## Quick Start

### Option 1: Deploy to Netlify (Recommended)

1. Push this folder to a GitHub repository
2. Connect your repo to Netlify
3. Set up email collection (see options below)
4. Deploy!

Your site will be live at `https://your-site.netlify.app`

### Option 2: Run Locally

```bash
npm install
npm start
```

Visit `http://localhost:3000` to see the site.

## Viewing Collected Emails

You have **three options** for viewing emails collected through the waitlist:

### 🏆 Option 1: Airtable (Recommended - Easy to View)

**Best for:** Non-technical users who want a spreadsheet-like interface

1. Create a free [Airtable](https://airtable.com) account
2. Create a new base called "Dreamcatcher Waitlist"
3. Create a table with these fields:
   - `Email` (Single line text)
   - `Signed Up` (Date)
   - `Status` (Single select: Pending, Contacted, Invited)
4. Get your API key: https://airtable.com/create/tokens
5. Get your Base ID from the URL: `https://airtable.com/app___________/...`
6. In Netlify, go to: **Site Settings → Environment Variables** and add:
   ```
   AIRTABLE_API_KEY=your_key_here
   AIRTABLE_BASE_ID=your_base_id_here
   ```

**Viewing emails:** Just open Airtable in your browser - you'll see all signups in a clean spreadsheet!

### 📧 Option 2: Email Notifications

**Best for:** Getting instant notifications for each signup

1. Sign up for [Resend](https://resend.com) (free tier: 100 emails/day) or [SendGrid](https://sendgrid.com)
2. Add to Netlify environment variables:
   ```
   NOTIFICATION_EMAIL=your@email.com
   ```
3. Each signup will trigger an email to you

To enable this, update the `sendEmailNotification` function in `netlify/functions/waitlist.js` with your email service API.

### 📊 Option 3: Netlify Function Logs

**Best for:** Quick checks without third-party services

1. Go to your Netlify dashboard
2. Navigate to: **Functions → waitlist → Logs**
3. You'll see entries like: `📧 NEW WAITLIST SIGNUP: user@example.com | 2024-01-15T10:30:00.000Z`

**To export all emails:**
```bash
# In Netlify CLI
netlify functions:log waitlist | grep "NEW WAITLIST SIGNUP" > emails.txt
```

## Environment Variables

Set these in Netlify: **Site Settings → Environment Variables**

### For Airtable (Option 1):
```
AIRTABLE_API_KEY=your_key_here
AIRTABLE_BASE_ID=your_base_id_here
```

### For Email Notifications (Option 2):
```
NOTIFICATION_EMAIL=your@email.com
RESEND_API_KEY=re_xxxxxxxxxx  # If using Resend
```

## Customization

### Update Colors
Edit `styles.css` to change the gradient or brand colors:
```css
background: linear-gradient(to bottom, #1a2332 0%, #2a4668 40%, #1a2848 100%);
```

### Update Copy
Edit the text in `index.html` directly.

### Add Analytics
Add your analytics code (Google Analytics, Plausible, etc.) to the `<head>` section of `index.html`.

## File Structure

```
waitlist/
├── index.html              # Landing page HTML
├── styles.css              # Styling and animations
├── script.js               # Form handling and interactions
├── server.js               # Local development server (optional)
├── package.json            # Dependencies
├── netlify.toml            # Netlify configuration
├── netlify/
│   └── functions/
│       └── waitlist.js     # Serverless function for email collection
└── README.md               # This file
```

## Testing

Before deploying, test the form locally:

1. Run `npm start` to start the local server
2. Open `http://localhost:3000`
3. Submit a test email
4. Check console logs for confirmation

## Deployment Checklist

- [ ] Update email collection method (Airtable recommended)
- [ ] Add environment variables in Netlify
- [ ] Test form submission on deployed site
- [ ] Set up custom domain (optional)
- [ ] Add SSL certificate (automatic with Netlify)
- [ ] Test on mobile devices
- [ ] Add to search console (optional)

## Cost

- Netlify: **Free** (100GB bandwidth/month, unlimited sites)
- Airtable: **Free** (1,200 records, perfect for waitlist)
- Resend: **Free** (100 emails/day)

**Total monthly cost: $0** ✨

## Support

For issues or questions, see the main Dreamcatcher AI documentation or create an issue in the repository.

## License

MIT License - feel free to use this for your own projects!

---

Built with ❤️ for Dreamcatcher AI
