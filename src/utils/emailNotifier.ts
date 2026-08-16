/**
 * Email Notification Dispatcher
 * Sends instant email alerts to careeradvisor.blr@gmail.com for all user form submissions
 */

const RECIPIENT_EMAIL = 'careeradvisor.blr@gmail.com';

export async function sendEmailNotification(formType: string, data: Record<string, any>): Promise<void> {
  try {
    const payload = {
      _subject: `🔔 New ${formType} Received - Career Advisor Consultancy`,
      _template: 'table',
      Form_Type: formType,
      Submitted_At: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
      ...data
    };

    // Dispatch via FormSubmit AJAX service directly to careeradvisor.blr@gmail.com
    await fetch(`https://formsubmit.co/ajax/${RECIPIENT_EMAIL}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(payload)
    });
  } catch (err) {
    console.warn(`Email notification dispatch error (${formType}):`, err);
  }
}
