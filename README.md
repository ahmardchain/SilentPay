# SilentPay

**A conversation goes both ways.**

A Deaf customer and a point-of-sale (POS) agent can share one phone to agree on a withdrawal fee and ask what happened when cash doesn’t arrive.

**[Open SilentPay](https://silentpay-silk.vercel.app/)** · **[Watch the 92-second demo](https://silentpay-silk.vercel.app/demo/SilentPay-v2-demo.mp4)** · [Try it in 60 seconds](#try-it-in-60-seconds) · [Evidence](#evidence-from-nigeria) · [Judging criteria](#zura-hack-judging-criteria)

The demo has English narration and on-screen captions. [Download the video](https://raw.githubusercontent.com/ahmardchain/SilentPay/main/dist/demo/SilentPay-v2-demo.mp4) or [get the subtitles](dist/demo/SilentPay-v2.srt).

## The main problem

You need ₦10,000 in cash. You type the request into a text-to-speech app. The POS agent hears it and answers aloud.

**How do you know whether the agent said ₦200 or ₦300?**

Now imagine your bank sends a debit alert, but you’re still waiting for cash. You can show the alert. Only the agent can see what their terminal says. You need their answer in a form you can read, and a way to ask the next question.

## Evidence from Nigeria

| What the source documents | What we designed around it |
| --- | --- |
| [Deaf Nigerians interviewed by FIJ](https://fij.ng/article/digital-tools-open-doors-of-inclusion-for-nigerias-deaf-community-but-struggle-with-local-languages/) describe how overlapping speech, market noise and language switching can disrupt transcription. | Both people can select a written response without a microphone. |
| [A Deaf customer’s account of a bank visit](https://inclusivenews.com.ng/disability-friendly-bank-brand-cso-puts-first-bank-spotlight/) describes the importance of staff taking time to write back. | The agent gets a turn to reply on the same phone. |
| [New Telegraph](https://newtelegraphng.com/debited-no-cash-nigerians-battle-failed-pos-transactions-delayed-refunds/) reports cases of customers being debited without receiving cash. | The customer can open an incident directly, even if the withdrawal began outside SilentPay. |
| [Moniepoint’s cardholder guidance](https://support.moniepoint.com/topics/moniepoint-cards-223/i-was-debited-at-a-pos-but-the-transaction-failed-what-do-i-do-554) explains where to obtain a declined receipt. | When the agent reports a decline, the customer can request that receipt. Procedures vary by provider. |

These sources document communication barriers and withdrawal problems separately. We have yet to measure how often they overlap at POS counters or test SilentPay with Deaf customers and agents.

## Why existing tools can fall short

Text-to-speech can voice a request. Live transcription can capture a spoken reply when conditions allow. A notes app can handle both sides in writing, but each person has to compose the next message and keep track of the numbers.

## One shared screen

SilentPay gives each person a turn. The customer chooses the cash amount. The agent enters the fee. Either person can suggest a change, and the app recalculates the total. If payment stalls, the same screen carries a question back to the agent.

## Screenshots

| 1 · Request cash | 2 · Review the fee | 3 · Make a counteroffer |
| --- | --- | --- |
| ![Customer requests ₦10,000](docs/screens/request.png) | ![Customer sees a ₦300 fee and ₦10,300 total](docs/screens/review.png) | ![Agent reviews a ₦200 counteroffer](docs/screens/counter.png) |

| 4 · Agree on the total | 5 · Report a debit | 6 · Ask for a receipt |
| --- | --- | --- |
| ![The agreed total is ₦10,200](docs/screens/agreed.png) | ![Customer asks the agent to check the terminal after a debit without cash](docs/screens/issue.png) | ![Customer requests the declined receipt if available](docs/screens/receipt.png) |

## Try it in 60 seconds

[Open the app](https://silentpay-silk.vercel.app/) and play both roles. No account, bank details or payment needed. If you’re alone, turn off **Auto-rotate for agent** in Help or use **Flip**.

1. **Customer** — Choose ₦10,000 and tap **Show agent**.
2. **Agent** — Choose ₦300 and tap **Show customer**. Check that the total is ₦10,300.
3. **Customer** — Tap **Suggest another fee**, choose ₦200 and tap **Show offer**.
4. **Agent** — Tap **Accept offer**. The customer should now see **₦10,200**.
5. **Simulate a delay** — Skip the real payment. Tap **Ask agent for status** and choose **Still processing**. Use **Message** to type a reply.

## Three situations at the counter

| Situation | What to try |
| --- | --- |
| Routine withdrawal | Accept the fee, ask for status, then simulate the agent reporting receipt. Count the cash before marking the exchange complete. |
| Fee negotiation | Follow the walkthrough above. The agent sees the original fee and the counteroffer together before deciding. |
| Debited without cash | On the first screen, choose ₦10,000 → **Withdrawal problem?** → **Debited but no cash** → **Agent reply** → **Declined**. Ask for a declined receipt, record the reply and download a personal note. |

## Accessibility decisions

- **Across a counter** — Flip turns the screen 180°. Touch devices can rotate automatically when the speaker changes.
- **Without audio** — All five incident prompts work visually. Optional read-aloud depends on the browser’s available voices.
- **When the prompts don’t fit** — Either person can type a short message.
- **With patchy connectivity** — After the first successful online load and service worker installation, the conversation works offline. The video requires a connection unless downloaded.

## How it works

| Component | Responsibility |
| --- | --- |
| [Interface](dist/index.html) | Responsive layout, controls and visual styles |
| [Conversation logic](dist/app.js) | Tracks whose turn it is, calculates totals, shows incident prompts and generates a local text note |
| [Service worker](dist/sw.js) and [manifest](dist/app.webmanifest) | Cache the app files and support home screen installation in compatible browsers |

## What makes SilentPay different

The conversation keeps the agreed numbers visible as the phone changes hands. It also separates **what the customer saw** from **what the agent reported**. A debit alert and a declined terminal response can both appear in the same account of an incident without the app claiming to know which bank record is final.

## Why SilentPay fits Social Impact

At a Nigerian POS counter, the agent can hear a request read aloud. The Deaf customer still needs a way to understand the reply and challenge a fee before paying. SilentPay puts that decision in the customer’s hands. Both people can use the same phone without creating accounts, installing a second app or asking a bystander to interpret a financial conversation.

## Zura Hack judging criteria

[Zura Hack Beta Edition](https://zura.com.ng/hackathon/beta-edition) gives each criterion 25% of the score.

| Criterion | How SilentPay addresses it | What judges can check |
| --- | --- | --- |
| **Impact · 25%** | Customers can question a fee, explain a debit without cash and ask for a receipt in writing. | Read the [Nigerian accounts and reporting](#evidence-from-nigeria). The [validation plan](#whats-next) explains how we’ll test whether both people understand the outcome. |
| **Execution · 25%** | The app recalculates the total after a counteroffer and works offline after setup. Chromium tests passed at four screen sizes. | [Try the withdrawal](#try-it-in-60-seconds) and [reproduce the tests](#testing-and-verification). |
| **Design · 25%** | The screen turns 180° for the person across the counter. The agent can compare the original fee and counteroffer on one screen. Every incident prompt works without sound. | [See the six screens](#screenshots) or try **Flip** on your phone. |
| **Pitch · 25%** | One withdrawal shows why a spoken reply can leave a customer unsure of the fee or payment status, and how both people can respond. | [Watch the 92-second captioned demo](https://silentpay-silk.vercel.app/demo/SilentPay-v2-demo.mp4) and review [what comes next](#whats-next). |

## Why SilentPay deserves to win

**Try the demo with the sound off.** Request ₦10,000, have the agent quote ₦300, then offer ₦200. When the agent accepts, both people can see exactly why the total is ₦10,200.

Now imagine the account was debited but no cash arrived. The customer can ask for a terminal check, read the agent’s reply and request a declined receipt. SilentPay keeps the agent’s report separate from bank verification. That distinction matters when someone is deciding whether to pay again.

## Testing and verification

The [Playwright suite](test.py) passed in Chromium at 320 × 568, 390 × 844, 768 × 1024 and 1366 × 880. It checks input validation, screen rotation, fee changes, typed replies, cancellation, completion, offline reload, all five incident paths and the contents of a downloaded note.

To reproduce from the repository root with Python installed, run

```sh
python -m pip install playwright
python -m playwright install chromium
python test.py
```

Pass the live URL to test the deployment with `python test.py https://silentpay-silk.vercel.app/`. These browser checks cover functionality. Usability with Deaf customers remains untested.

## Privacy and safety

Never enter a PIN, card number or bank credentials. Both people can see the screen. Avoid reading sensitive details aloud. Conversation data stays in page memory and clears on reload or when the session ends. A downloaded note remains on your device and records when the note was created.

## Limitations

SilentPay handles whole-naira cash withdrawals in English. It cannot move money, verify a transfer, issue a receipt or file a dispute. Agent replies are self-reported. Check the actual terminal or bank record before acting on a payment.

## What's next

1. **Test with Deaf Nigerians and POS agents.** Ask pairs to negotiate a withdrawal fee and handle a debit without cash using both SilentPay and their preferred way of communicating. Check whether both people agree on the total, understand what the agent reported and know what to do next.
2. **Add Hausa, Yoruba and Igbo.** Work with Deaf users and local speakers to review the prompts, especially words for pending payments, declined transactions and receipts.
3. **Expand beyond withdrawals.** Ask participants which other everyday financial conversations are hardest to follow. Use their feedback to choose the next interaction to build and test.

## Run locally

```sh
git clone https://github.com/ahmardchain/SilentPay.git
cd SilentPay
python -m http.server 8000 --directory dist
```

Open [localhost:8000](http://localhost:8000/). No build step, API keys or runtime dependencies are required beyond a static server.

---

Built by [Ahmard](https://github.com/ahmardchain) for Zura Hack Beta Edition. ChatGPT/Codex assisted with design, implementation and testing. The demo uses synthetic narration. UI references include Cardzilla’s large-text communication approach and Apple’s button guidance. Original inline artwork.
