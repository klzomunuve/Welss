EVENT TICKET PAYMENT PAGE

Files:
- index.html: page structure
- style.css: responsive page styling
- script.js: Paystack test-mode checkout button

HOW TO RUN
1. Extract this ZIP file.
2. Open the event-ticket-payment folder.
3. Open index.html in a browser, or use VS Code Live Server.
4. Ensure you have an internet connection so the Paystack library can load.

IMPORTANT
- The included key is a Paystack TEST public key.
- Replace customer@example.com in script.js with the customer's real email before testing.
- The displayed amount is KES 10 (1000 kobo).
- PayPal and Stripe are display-only buttons and are disabled.
- A frontend callback does NOT prove payment. Before issuing tickets or accepting real payments,
  build a backend that initializes and verifies transactions using your Paystack SECRET key.
- Never put a Paystack secret key in HTML or browser JavaScript.
- This is Paystack integration, not direct Safaricom Daraja STK Push.
