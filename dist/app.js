const $ = (id) => document.getElementById(id),
  shell = $("shell"),
  panel = $("panel"),
  modal = $("modal");
const svg = (d) =>
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' +
  d +
  '"/></svg>';
const icons = {
  next: svg("M4 12h16m-7-7 7 7-7 7"),
  flip: svg("M3 11a9 9 0 1 1 2 7M3 5v6h6"),
  help: svg(
    "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4 3q-1 0-1 2M12 17h.01",
  ),
  del: svg("M9 5h12v14H9l-7-7zM12 9l6 6m0-6-6 6"),
  chat: svg("M4 4h16v13H9l-5 4zM8 9h8m-8 4h5"),
};
let phase = "cash",
  cash = 0,
  fee = 0,
  offer = 0,
  num = "",
  rotated = false,
  auto = matchMedia("(pointer:coarse)").matches,
  turn = false,
  report = "",
  note = "";
const money = (n) => "₦" + Number(n).toLocaleString("en-US");
const btn = (id, label, cls = "", aria = "") =>
  '<button type="button" data-act="' +
  id +
  '" class="' +
  cls +
  '" ' +
  (aria ? 'aria-label="' + aria + '"' : "") +
  ">" +
  label +
  "</button>";
const primary = (id, s) => btn(id, s + " " + icons.next, "primary"),
  sec = (id, s) => btn(id, s, "secondary");
const line = (s, n) =>
  '<div class="line"><span>' + s + "</span><b>" + money(n) + "</b></div>";
const terms = () =>
  "<div>" +
  line("Cash to receive", cash) +
  line("Agent fee", fee) +
  line("Total to pay", cash + fee) +
  "</div>";
const agent = () => ["fee", "counter", "payment"].includes(phase);
function orient() {
  shell.classList.toggle("flip", rotated);
  modal.classList.toggle("flip", rotated);
  requestAnimationFrame(() =>
    window.scrollTo(0, rotated ? document.body.scrollHeight : 0),
  );
}
function go(p, value = "") {
  modal.replaceChildren();
  phase = p;
  num = String(value);
  turn = agent();
  rotated = auto && turn;
  render();
}
function reset() {
  incident = null;
  cash = fee = offer = 0;
  report = note = "";
  go("cash");
}
function keypad(title, choices, action) {
  return (
    "<div class=hint>" +
    title +
    "</div><div id=amount class=amount aria-live=polite></div><div class=presets>" +
    choices.map((n) => btn("set" + n, money(n))).join("") +
    "</div><div class=keys>" +
    [1, 2, 3, 4, 5, 6, 7, 8, 9, "clear", 0, "del"]
      .map((n) =>
        btn(
          n,
          n === "del" ? icons.del : n === "clear" ? "Clear" : n,
          n === "clear" ? "clear" : "",
          n === "del" ? "Delete last digit" : "",
        ),
      )
      .join("") +
    "</div>" +
    primary("enter", action) +
    "<div id=error role=alert class=error hidden></div>"
  );
}
function update() {
  let el = $("amount");
  if (!el) return;
  el.innerHTML = num === "" ? "₦<span class=zero>0</span>" : money(num);
  el.classList.toggle("small", num.length > 6);
  $("error").hidden = true;
}
function render() {
  shell.classList.toggle("focus", phase !== "cash");
  $("tools").innerHTML =
    btn("flip", icons.flip + " Flip", "tool", "Flip screen") +
    btn("help", icons.help, "tool", "Help and settings");
  let body = "";
  switch (phase) {
    case "cash":
      body = keypad("Withdrawal amount", [2000, 5000, 10000], "Show agent");
      break;
    case "fee":
      body =
        "<h2>I need " +
        money(cash) +
        " in cash</h2>" +
        keypad("Agent, enter your fee", [100, 200, 300], "Show customer") +
        btn("back", "Change amount");
      break;
    case "review":
      body =
        "<h2>Review the fee</h2>" +
        terms() +
        primary("accept", "Accept fee") +
        sec("negotiate", "Suggest another fee") +
        btn("edit", "Ask agent to edit fee");
      break;
    case "offer":
      body =
        "<h2>Agent asked for " +
        money(fee) +
        "</h2>" +
        keypad("Your suggested fee", [50, 100, 200], "Show offer") +
        btn("review", "Back");
      break;
    case "counter":
      body =
        "<h2>Customer offers " +
        money(offer) +
        "</h2>" +
        line("Cash requested", cash) +
        line("Your original fee", fee) +
        line("New total", cash + offer) +
        primary("agree", "Accept offer") +
        sec("edit", "Suggest another fee") +
        btn("review", "Keep original fee");
      break;
    case "pay":
      body =
        "<h2>Fee agreed</h2>" +
        terms() +
        "<p>Pay the agent using their POS terminal or your bank app. Never enter a PIN here.</p>" +
        primary("payment", "Ask agent for status") +
        sec("review", "Review fee again");
      break;
    case "payment":
      body =
        "<h2>Has payment arrived?</h2>" +
        line("Expected payment", cash + fee) +
        "<p>Check your own bank or POS terminal. SilentPay cannot verify a payment.</p>" +
        primary("received", "Yes, I received it") +
        sec("pending", "Still processing") +
        sec("missing", "Not received");
      break;
    case "waiting":
      body =
        "<h2>Agent says<br>" +
        report +
        "</h2><p>Check your bank before trying again.</p>" +
        sec("debit", "I was debited") +
        sec("wait", "I’ll wait") +
        primary("payment", "Ask agent to check again");
      break;
    case "collect":
      body =
        "<h2>Agent says payment arrived</h2>" +
        terms() +
        "<p>Self-reported only. Count your cash. Did you receive " +
        money(cash) +
        "?</p>" +
        primary("done", "Yes, I have my cash") +
        sec("count", "Please count again") +
        btn("payment", "Check payment status");
      break;
    case "done":
      body =
        "<h2>Exchange finished</h2>" +
        terms() +
        "<p>Both people reported completion. This is not a receipt or proof of payment.</p>" +
        primary("reset", "New withdrawal");
      break;
  }
  panel.innerHTML =
    (phase === "cash"
      ? ""
      : "<div class=role>" + (turn ? "Agent" : "Customer") + "</div>") +
    body +
    (["cash", "waiting", "collect", "pay"].includes(phase)
      ? btn("trouble", icons.chat + " Withdrawal problem?", "text")
      : "") +
    (["cash", "done"].includes(phase)
      ? ""
      : "<div class=row>" +
        btn("chat", icons.chat + " Message", "text") +
        btn("cancel", "End session", "text") +
        "</div>");
  update();
  panel.focus({ preventScroll: true });
  orient();
}
function dialog(html) {
  modal.innerHTML = html;
  modal.showModal();
  orient();
}
function message(s) {
  note = s;
  rotated = auto && !turn;
  dialog(
    "<div class=role>" +
      (turn ? "Agent" : "Customer") +
      " says</div><div class=message id=msg></div>" +
      voiceControls() +
      primary("return", "Return phone") +
      sec("reply", "Reply"),
  );
  $("msg").textContent = s;
}
function compose() {
  rotated = false;
  dialog(
    "<div class=role>" +
      (turn ? "Agent" : "Customer") +
      '</div><h2>Write a message</h2><p>Keep PINs and account details private.</p><textarea autocomplete=off maxlength=140 rows=4 aria-label="Message"></textarea>' +
      primary("send", "Show message") +
      btn("return", "Cancel"),
  );
  modal.querySelector("textarea").focus();
}
const issues = [
  [
    "Debited but no cash",
    "My account was debited, but I got no cash. Please check the terminal status with me.",
  ],
  [
    "Still waiting",
    "I’m still waiting. Please check the status before we try again.",
  ],
  [
    "Less cash than expected",
    "I received less cash than expected. Please count it again with me.",
  ],
  [
    "Unexpected charge",
    "This charge looks different. Please show me the cash amount and fee separately.",
  ],
  [
    "Wrong amount",
    "The amount looks wrong. Please check the transaction amount with me.",
  ],
];
const answers = ["Approved", "Declined", "Pending", "Unknown"];
let incident = null;
function voiceControls() {
  return (
    btn(
      "say",
      svg("M3 9h4l5-4v14l-5-4H3zM16 9q3 3 0 6m3-9q6 6 0 12") + " Read aloud",
      "secondary",
    ) + '<small id="voice" role="status"></small>'
  );
}
function say() {
  const state = $("voice");
  const fallback = () =>
    (state.textContent = "Audio unavailable. Show the text instead.");
  if (!window.speechSynthesis || !window.SpeechSynthesisUtterance)
    return fallback();
  if (speechSynthesis.speaking) {
    speechSynthesis.cancel();
    state.textContent = "Stopped";
    return;
  }
  const speech = new SpeechSynthesisUtterance(
    $("msg").innerText.replace(/₦([0-9,]+)/g, "$1 naira"),
  );
  speech.lang = "en-NG";
  speech.onerror = fallback;
  speech.onend = () => (state.textContent = "");
  state.textContent = "Reading aloud · Tap again to stop";
  speechSynthesis.speak(speech);
}
function summary() {
  return [
    "SilentPay · Personal incident note",
    "Self-reported. Not proof of payment.",
    "Note created: " + incident.time,
    "Customer report: " + issues[incident.index][0],
    "Cash requested: " + incident.amount,
    "Agreed fee: " + incident.fee,
    "Terminal status reported by agent: " + incident.status,
    "Receipt or reference: " + incident.receipt,
  ].join("\n");
}
function incidentAction(a) {
  if (a === "trouble") {
    rotated = false;
    dialog(
      "<h2>What happened?</h2><p>Choose a message to show the agent. No payment is made here.</p><div>" +
        issues
          .map(([label], i) => btn("issue" + i, label + icons.next, "pick"))
          .join("") +
        "</div>" +
        sec("return", "Back"),
    );
  } else if (/^issue[0-4]$/.test(a)) {
    const amount = phase === "cash" ? Number(num) : cash;
    incident = {
      index: Number(a.slice(-1)),
      amount: amount ? money(amount) : "Not entered",
      fee: phase === "cash" ? "Not entered" : money(fee),
      time: new Date().toLocaleString("en-GB"),
      status: "Not reported",
      receipt: "Not requested",
    };
    incidentAction("showIssue");
  } else if (a === "showIssue" || a === "askReceipt") {
    rotated = auto;
    const asking = a === "askReceipt";
    const question = asking
      ? incident.status === "Declined"
        ? "Please give me the declined receipt, if available."
        : "Please show me the receipt or transaction reference, if available."
      : issues[incident.index][1];
    dialog(
      "<div class=role>Customer asks</div><div class=message id=msg>" +
        question +
        "</div>" +
        voiceControls() +
        primary(asking ? "receiptOptions" : "statusOptions", "Agent reply") +
        btn("return", "Close", "text"),
    );
  } else if (a === "statusOptions" || a === "receiptOptions") {
    const status = a === "statusOptions";
    dialog(
      "<h2>" +
        (status ? "What does the terminal show?" : "Can you provide it?") +
        "</h2><p>Your reply is a personal report. SilentPay cannot verify it.</p><div>" +
        (status ? answers : ["Provided", "Unavailable"])
          .map((s, i) => btn((status ? "status" : "receipt") + i, s, "pick"))
          .join("") +
        "</div>" +
        sec(status ? "showIssue" : "askReceipt", "Back"),
    );
  } else if (/^status[0-3]$|^receipt[01]$/.test(a)) {
    if (a.startsWith("status")) incident.status = answers[Number(a.slice(-1))];
    else incident.receipt = ["Provided", "Unavailable"][Number(a.slice(-1))];
    rotated = false;
    dialog(
      "<div class=role>Customer view</div><h2>Agent says<br>" +
        incident.status +
        "</h2><p>Check the original terminal or bank record. This reply is unverified.</p>" +
        (incident.receipt === "Not requested"
          ? primary(
              "askReceipt",
              incident.status === "Declined"
                ? "Ask for declined receipt"
                : "Ask for receipt or reference",
            )
          : "<p>Receipt or reference: " + incident.receipt + "</p>") +
        sec("summary", "Review personal note") +
        btn("return", "Close", "text"),
    );
  } else if (a === "summary") {
    dialog(
      "<h2>Your incident note</h2><div id=details></div><p>Save only on your own device. The file stays in Downloads after you clear this session.</p>" +
        primary("download", "Save text file") +
        sec("return", "Close"),
    );
    $("details").textContent = summary();
  } else if (a === "download") {
    const link = document.createElement("a");
    link.href = URL.createObjectURL(
      new Blob([summary()], { type: "text/plain;charset=utf-8" }),
    );
    link.download = "SilentPay-note.txt";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 30000);
    return;
  } else return false;
  return true;
}

function act(a) {
  if (a === "say") return say();
  window.speechSynthesis?.cancel();
  if (a === "download") return incidentAction(a);
  if (!a) return;
  if (a === "send") {
    let s = modal.querySelector("textarea").value.trim();
    if (!s) return;
    modal.close();
    message(s);
    return;
  }
  if (modal.open) {
    modal.close();
    modal.replaceChildren();
  }
  if (incidentAction(a)) return;
  if (a === "flip") {
    rotated = !rotated;
    orient();
    return;
  }
  if (a === "help")
    return dialog(
      "<h2>Using SilentPay</h2><p>This is a visual conversation for a customer and POS agent sharing one phone. Enter the cash you want. Show the agent your screen to agree on a fee. Use Message to talk by typing. Flip turns the display 180° for someone across the counter.</p><p>SilentPay does not move money or check payments. Session details clear when you end or reload.</p>" +
        sec("auto", "Auto-rotate for agent: " + (auto ? "On" : "Off")) +
        primary("return", "Got it"),
    );
  if (a === "auto") {
    auto = !auto;
    rotated = auto && turn;
    orient();
    return;
  }
  if (a === "return") {
    incident = null;
    note = "";
    turn = agent();
    rotated = auto && turn;
    orient();
    return;
  }
  if (a === "reply") {
    turn = !turn;
    rotated = false;
    compose();
    return;
  }
  if (a === "chat") return compose();
  if (a === "cancel")
    return dialog(
      "<h2>End this session?</h2><p>This clears the conversation. It can’t cancel a bank transaction.</p>" +
        primary("reset", "End and clear") +
        sec("return", "Continue"),
    );
  if (a === "reset") return reset();
  if (a === "debit" || a === "count" || a === "wait")
    return message(
      {
        debit: "My account was debited. Please check again.",
        count: "Please count the cash again.",
        wait: "I’ll wait. Please let me know when it arrives.",
      }[a],
    );
  if (a === "enter") {
    if (!num || (phase === "cash" && !+num)) {
      let e = $("error");
      e.hidden = false;
      e.textContent =
        phase === "cash"
          ? "Enter a cash amount above zero."
          : "Enter a fee, or tap 0 for no fee.";
      return;
    }
    if (phase === "cash") {
      cash = +num;
      go("fee");
    } else if (phase === "fee") {
      fee = +num;
      go("review");
    } else {
      offer = +num;
      go("counter");
    }
    return;
  }
  if (a === "agree") {
    fee = offer;
    go("pay");
    return;
  }
  if (a === "pending" || a === "missing") {
    report = a === "pending" ? "still processing" : "payment hasn’t arrived";
    go("waiting");
    return;
  }
  if (a === "edit") return go("fee", fee);
  if (a === "back") return go("cash", cash);
  if (
    ["accept", "negotiate", "review", "payment", "received", "done"].includes(a)
  )
    return go(
      { accept: "pay", negotiate: "offer", received: "collect" }[a] || a,
    );
  if (!$("amount")) return;
  if (a.startsWith("set")) num = a.slice(3);
  else if (a === "del") num = num.slice(0, -1);
  else if (a === "clear") num = "";
  else if (/^\d$/.test(a)) {
    if (num.length >= 8) {
      $("error").hidden = false;
      $("error").textContent = "Maximum 8 digits.";
      return;
    }
    num = String(Number(num + a));
  }
  update();
}
document.addEventListener("click", (e) =>
  act(e.target.closest("button")?.dataset.act),
);
document.addEventListener("keydown", (e) => {
  if (modal.open || !$("amount") || e.ctrlKey || e.altKey || e.metaKey) return;
  if (
    /^\d$/.test(e.key) ||
    e.key === "Backspace" ||
    (e.key === "Enter" && e.target.tagName !== "BUTTON")
  ) {
    e.preventDefault();
    act({ Backspace: "del", Enter: "enter" }[e.key] || e.key);
  }
});
modal.oncancel = () => {
  window.speechSynthesis?.cancel();
  incident = null;
  note = "";
  modal.replaceChildren();
  turn = agent();
  rotated = auto && turn;
  orient();
};
render();
if ("serviceWorker" in navigator && window.isSecureContext)
  navigator.serviceWorker.register("./sw.js").catch(() => {});
