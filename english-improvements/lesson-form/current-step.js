// Written by Claude for each lesson step. local.html loads this file.
window.STEP = {
  "lesson": "Lesson 3: review and reliability",
  "stepId": "l3-s4b",
  "title": "Write (second try)",
  "n": 4,
  "total": 4,
  "updatedAt": "2026-12-26T11:30:00Z",
  "intro": "Write **full sentences**, not single words. Use at least two of these words: *timeout, retry, idempotent, fault tolerance, degrade gracefully, latency*.\nExample of a full sentence (a different topic): *We set a timeout of 3 seconds for the exchange-rate call, because the rates service usually answers in 200 ms.*\nIf you have no time, write **skip** in the terminal.",
  "groups": [
    {
      "heading": "Your answers",
      "note": "Write 1–2 sentences for each question.",
      "items": [
        {
          "id": "w1",
          "label": "1.",
          "prompt": "What timeout do you set for the bank call? Why?",
          "kind": "long"
        },
        {
          "id": "w2",
          "label": "2.",
          "prompt": "What does your service do if the bank doesn't answer? What does the user see?",
          "kind": "long"
        },
        {
          "id": "w3",
          "label": "3.",
          "prompt": "How do you make sure that a retry doesn't send the payment twice?",
          "kind": "long"
        }
      ]
    }
  ],
  "text": {
    "title": "The situation",
    "paragraphs": [
      "Your payment service calls an external **bank API** to send a payment. Usually, the bank answers in 300 ms. Sometimes it takes 40 seconds, and sometimes it does not answer at all."
    ]
  }
};
