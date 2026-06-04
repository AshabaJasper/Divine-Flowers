# Quote Form Integration Guide

The current quote form is static and performs client-side validation only. It does not send email yet.

## Current Behavior

File: `contact.html`

JavaScript: `js/app.js`, function `initQuoteForm()`

Current behavior:

- Validates required fields.
- Validates email format.
- Requires consent checkbox.
- Includes a hidden honeypot field named `website`.
- Shows an on-page success/error message.

## Form Fields

- Name
- Email
- Phone
- Service of interest
- Preferred timeline
- Budget range
- Message
- Consent checkbox
- Honeypot field

## Hostinger-Compatible Options

### Option 1: Hostinger PHP Mail Handler

Create a `send-quote.php` endpoint and set:

```html
<form action="send-quote.php" method="post">
```

The PHP script should:

- Reject honeypot submissions.
- Validate required fields server-side.
- Sanitize all inputs.
- Send a notification email to Divine Flowers.
- Send an optional auto-reply to the visitor.
- Redirect to a thank-you page.

### Option 2: Third-Party Form Provider

Use a provider such as Formspree, Basin, Getform, or a CRM form embed.

Pros:

- Less custom server code.
- Spam protection options.
- Email routing and storage.

Cons:

- Monthly cost or submission limits.
- Branding/redirect limitations depending on plan.

### Option 3: Google Forms Or Sheet Automation

Good for early demos, but less premium. Use only if budget or speed matters more than the user experience.

## Recommended Production Path

For this brand, use either:

1. A clean PHP handler on Hostinger with a custom thank-you page.
2. A polished external form endpoint with hidden provider UI.

Do not leave the form as JavaScript-only for launch.

## Required Before Launch

- Add server-side validation.
- Add spam protection.
- Add real destination email.
- Add privacy/consent wording.
- Test delivery to inbox and spam folder.
- Add a thank-you page with next-step expectations.
