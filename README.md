# SilentPay

[Open the live demo](https://silentpay-silk.vercel.app/) · No account required

## The main problem

**A Deaf customer can use text-to-speech to ask for cash. But when a POS agent answers out loud, how does the customer know what the agent said?**

At a Nigerian POS counter, that reply might be “The fee is ₦300” or “The terminal says pending.” If the customer misses it, they may struggle to agree on the total before paying or find out why their account was debited but they received no cash. Live transcription can help, but noise and language switching can make it unreliable. [See the evidence and its limits below](#problems-and-evidence).

## How SilentPay helps

Both people can ask and answer in writing on one phone. The agent enters the fee, the customer accepts or counters, and both see the total. If cash doesn't arrive, the customer can ask the agent to check the terminal and show the response on screen. SilentPay displays the agent’s report. It cannot verify a bank transaction.

## Try it in one minute

No account, real money or banking details needed. Play both roles.

1. Choose ₦10,000 and tap **Show agent**. On a touch phone, read from the opposite side of the table. Use Flip or disable auto-rotation in Help if you are alone.
2. As the agent choose ₦300 and show the customer. Suggest ₦200 instead. Accept that offer as the agent. Check that the total is ₦10,200.
3. Skip making any actual payment for this demo. Ask for status, choose **Still processing**, then **I was debited**. Try typing a reply.
4. Return the phone and check again. Simulate receipt on the agent screen and count the cash on the customer screen. Start a new withdrawal to clear the session.

## Problems and evidence

### 1. Speech can be hard to follow at a noisy counter

Deaf Nigerians interviewed by the [Foundation for Investigative Journalism, April 2026](https://fij.ng/article/digital-tools-open-doors-of-inclusion-for-nigerias-deaf-community-but-struggle-with-local-languages/) described using transcription successfully, but also losing information when people switch languages, speak over one another or talk in noisy markets. A [Deaf customer's account of a First Bank visit](https://inclusivenews.com.ng/disability-friendly-bank-brand-cso-puts-first-bank-spotlight/) describes how much a complicated conversation depended on staff taking time to communicate in writing.

SilentPay shows the requested cash, fee and total together. Both people can use the visual prompts, negotiate a different fee or type a message. Read-aloud is optional.

### 2. A debit alert and a failed withdrawal can happen together

[New Telegraph, October 2026](https://newtelegraphng.com/debited-no-cash-nigerians-battle-failed-pos-transactions-delayed-refunds/) reported Nigerian customers being debited without receiving cash. In that moment the two people may be looking at different information.

Choose **Withdrawal problem? → Debited but no cash**. The customer can ask the agent to check the terminal. The agent can report Approved, Declined, Pending or Unknown. SilentPay labels the reply as unverified.

### 3. The customer may need a receipt only the agent can provide

[Moniepoint's guidance for its cardholders](https://support.moniepoint.com/topics/moniepoint-cards-223/i-was-debited-at-a-pos-but-the-transaction-failed-what-do-i-do-554) explains that the declined receipt comes from the merchant's terminal or app. The customer cannot retrieve it from their own Moniepoint app.

When the agent selects **Declined**, SilentPay gives the customer a ready-to-show request for that receipt. The optional personal note records what each person reported. It cannot replace a terminal receipt or open a bank dispute. Other providers may have different procedures.

### What still needs testing

These sources document communication barriers and withdrawal problems separately. They do not establish how often Deaf customers face these issues at POS counters or whether they prefer SilentPay. Our next test is to compare the same simulated withdrawal with each participant's usual method. Can both people identify the final fee, explain the terminal status and request the right document without help? Would they feel comfortable sharing a phone?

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
