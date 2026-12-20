# SilentPay

A visual conversation for a Deaf customer and a POS agent sharing one phone at a Nigerian cash counter. Both people can see the exact cash amount, negotiate the fee and explain a payment delay in writing.

## Try it in one minute

No account, real money or banking details needed. Play both roles.

1. Choose ₦10,000 and tap **Show agent**. On a touch phone, read from the opposite side of the table. Use Flip or disable auto-rotation in Help if you are alone.
2. As the agent choose ₦300 and show the customer. Suggest ₦200 instead. Accept that offer as the agent. Check that the total is ₦10,200.
3. Skip making any actual payment for this demo. Ask for status, choose **Still processing**, then **I was debited**. Try typing a reply.
4. Return the phone and check again. Simulate receipt on the agent screen and count the cash on the customer screen. Start a new withdrawal to clear the session.

## Run locally

Serve the static app with Python 3 from the repository root:

    python -m http.server 8000 --directory dist

Open http://localhost:8000. For Vercel, select Other and serve the dist folder. No build, runtime libraries or keys are required. Load once online and wait for the service worker to install before testing offline. Install through a supported browser's home screen menu.

## Browser tests

    python -m pip install playwright
    python -m playwright install chromium
    python test.py

To test a deployed version, pass its HTTPS URL to test.py. The suite covers four screen sizes, validation, fee negotiation, manual messages, payment delays, completion, cancellation and offline reload.

## Scope and limitations

SilentPay supports cash withdrawals in whole naira. It never verifies bank activity or moves funds. Both parties enter their own reports. No screen is a receipt. Do not type PINs or bank details. The app keeps conversation data in page memory and caches static app files for offline use.

Next step: test the handoff with Deaf customers and POS agents, then refine the wording and add locally reviewed language options.

Built for Zura Hack Beta Edition, Social Impact. ChatGPT/Codex assisted with design, implementation and tests. Original inline artwork. UI references include Cardzilla's large-text communication approach and Apple's button guidance. Playwright and Chromium for testing, Prettier for formatting.

## Try the incident flow

Select ₦10,000 and tap **Withdrawal problem?** without starting a new payment. Pick **Debited but no cash**, show the card, and choose **Agent reply → Declined**. Ask for a declined receipt and record whether one was provided. Save a self-reported text note. The note does not initiate a dispute or confirm a payment. The recorded time is when you created the note. Files you save remain on your device.

Read aloud uses your browser's speech synthesis and depends on available voices. Avoid reading sensitive information aloud. All five guided issue flows work visually without audio.
