const express = require('express');
const fs = require('fs').promises;
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;
const EMAILS_FILE = path.join(__dirname, 'emails.json');

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// Initialize emails file if it doesn't exist
async function initializeEmailsFile() {
    try {
        await fs.access(EMAILS_FILE);
    } catch {
        await fs.writeFile(EMAILS_FILE, JSON.stringify({ emails: [] }, null, 2));
    }
}

// Read emails from file
async function readEmails() {
    try {
        const data = await fs.readFile(EMAILS_FILE, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        return { emails: [] };
    }
}

// Write emails to file
async function writeEmails(data) {
    await fs.writeFile(EMAILS_FILE, JSON.stringify(data, null, 2));
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// API endpoint to add email to waitlist
app.post('/api/waitlist', async (req, res) => {
    try {
        const { email } = req.body;

        // Validate email
        if (!email || !isValidEmail(email)) {
            return res.status(400).json({
                error: 'Please provide a valid email address.'
            });
        }

        // Read existing emails
        const data = await readEmails();

        // Check if email already exists
        const emailExists = data.emails.some(entry => entry.email.toLowerCase() === email.toLowerCase());

        if (emailExists) {
            return res.status(200).json({
                message: 'You\'re already on the waitlist!',
                alreadyExists: true
            });
        }

        // Add new email with timestamp
        data.emails.push({
            email: email.toLowerCase(),
            timestamp: new Date().toISOString(),
            ip: req.ip
        });

        // Save to file
        await writeEmails(data);

        console.log(`✅ New waitlist signup: ${email} (Total: ${data.emails.length})`);

        res.status(200).json({
            message: 'Successfully joined the waitlist!',
            totalSignups: data.emails.length
        });

    } catch (error) {
        console.error('Error adding email to waitlist:', error);
        res.status(500).json({
            error: 'An error occurred while processing your request. Please try again.'
        });
    }
});

// API endpoint to get waitlist count (optional - for admin)
app.get('/api/waitlist/count', async (req, res) => {
    try {
        const data = await readEmails();
        res.json({
            count: data.emails.length
        });
    } catch (error) {
        res.status(500).json({ error: 'Error retrieving count' });
    }
});

// API endpoint to export emails (optional - for admin, add authentication in production)
app.get('/api/waitlist/export', async (req, res) => {
    try {
        // In production, add proper authentication here
        const authHeader = req.headers.authorization;
        if (authHeader !== `Bearer ${process.env.ADMIN_SECRET || 'change-me-in-production'}`) {
            return res.status(401).json({ error: 'Unauthorized' });
        }

        const data = await readEmails();
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: 'Error exporting emails' });
    }
});

// Serve the landing page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Start server
async function startServer() {
    await initializeEmailsFile();

    app.listen(PORT, () => {
        console.log(`\n🌙 Dreamcatcher Waitlist Server`);
        console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
        console.log(`🚀 Server running at: http://localhost:${PORT}`);
        console.log(`📧 Emails stored in: ${EMAILS_FILE}`);
        console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`);
    });
}

startServer().catch(console.error);

// Graceful shutdown
process.on('SIGTERM', () => {
    console.log('\n👋 Shutting down gracefully...');
    process.exit(0);
});
