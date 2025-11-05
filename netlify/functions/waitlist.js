// Netlify Function for handling waitlist signups
// Emails will be stored in Netlify's Key-Value store or sent to a service

const AIRTABLE_API_KEY = process.env.AIRTABLE_API_KEY;
const AIRTABLE_BASE_ID = process.env.AIRTABLE_BASE_ID;
const AIRTABLE_TABLE_NAME = 'Waitlist';

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Send email to Airtable (recommended for easy viewing)
async function saveToAirtable(email) {
    if (!AIRTABLE_API_KEY || !AIRTABLE_BASE_ID) {
        throw new Error('Airtable not configured');
    }

    const response = await fetch(
        `https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/${AIRTABLE_TABLE_NAME}`,
        {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${AIRTABLE_API_KEY}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                fields: {
                    Email: email,
                    'Signed Up': new Date().toISOString(),
                    Status: 'Pending'
                }
            })
        }
    );

    if (!response.ok) {
        const error = await response.text();
        throw new Error(`Airtable error: ${error}`);
    }

    return await response.json();
}

// Send email notification (alternative/additional option)
async function sendEmailNotification(email) {
    const NOTIFICATION_EMAIL = process.env.NOTIFICATION_EMAIL;

    if (!NOTIFICATION_EMAIL) {
        return; // Skip if not configured
    }

    // You can integrate with SendGrid, Mailgun, or Resend here
    console.log(`New signup: ${email} - Would send notification to ${NOTIFICATION_EMAIL}`);
}

exports.handler = async (event, context) => {
    // Only allow POST requests
    if (event.httpMethod !== 'POST') {
        return {
            statusCode: 405,
            body: JSON.stringify({ error: 'Method not allowed' })
        };
    }

    try {
        // Parse request body
        const { email } = JSON.parse(event.body);

        // Validate email
        if (!email || !isValidEmail(email)) {
            return {
                statusCode: 400,
                body: JSON.stringify({
                    error: 'Please provide a valid email address.'
                })
            };
        }

        const normalizedEmail = email.toLowerCase().trim();

        // Try to save to Airtable
        if (AIRTABLE_API_KEY && AIRTABLE_BASE_ID) {
            try {
                await saveToAirtable(normalizedEmail);
                console.log(`✅ Saved to Airtable: ${normalizedEmail}`);
            } catch (error) {
                console.error('Airtable error:', error);
                // Continue anyway - we'll still log it
            }
        }

        // Send notification email (optional)
        await sendEmailNotification(normalizedEmail);

        // Log to Netlify console (viewable in Netlify dashboard > Functions > Logs)
        console.log(`📧 NEW WAITLIST SIGNUP: ${normalizedEmail} | ${new Date().toISOString()}`);

        return {
            statusCode: 200,
            headers: {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*'
            },
            body: JSON.stringify({
                message: 'Successfully joined the waitlist!',
                email: normalizedEmail
            })
        };

    } catch (error) {
        console.error('Error processing waitlist signup:', error);

        return {
            statusCode: 500,
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                error: 'An error occurred while processing your request. Please try again.'
            })
        };
    }
};
