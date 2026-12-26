# Tenses: cheat sheet

> **Tense** = граматичний час. **Time** = час (годинник). Say "English **tenses**", not "times".

## 0. Three forms of a verb

Every verb has 3 forms. Most verbs add **-ed**. Irregular verbs have to be memorized (see the table at the end).

| 1. Base | 2. Past | 3. Past participle |
|---|---|---|
| work | work**ed** | work**ed** |
| deploy | deploy**ed** | deploy**ed** |
| write | **wrote** | **written** |

- Form 2 is used **alone**: *I **wrote** it.*
- Form 3 always comes **after a helper**: *I **have written** it.* · *It **was written**.*

---

## 1. The 6 tenses you need (90% of real use)

| Tense | When | ➕ | ➖ | ❓ | Signal words |
|---|---|---|---|---|---|
| **Present Simple** | facts, habits, how a system works | It **sends** | It **doesn't send** | **Does** it **send**? | always, usually, every day |
| **Present Continuous** | happening **now** / temporary | I **am testing** | I'**m not testing** | **Are** you **testing**? | now, at the moment, this week |
| **Past Simple** | finished, at a **known** time in the past | We **deployed** | We **didn't deploy** | **Did** you **deploy**? | yesterday, last week, in 2024, ago |
| **Present Perfect** | past action, but the **result matters now** / time not said | I **have fixed** | I **haven't fixed** | **Have** you **fixed**? | already, yet, just, ever, since, for |
| **Future (will)** | decisions now, predictions, promises | I **will check** | I **won't check** | **Will** you **check**? | tomorrow, next week, soon |
| **going to** | plans already made | We'**re going to migrate** | We'**re not going to** | **Are** you **going to**? | (plan) |

### Examples from work

- **Present Simple:** *The consumer **reads** events from Kafka.* (how it works)
- **Present Continuous:** *I **am reviewing** your PR right now.*
- **Past Simple:** *We **rolled back** the release **yesterday**.*
- **Present Perfect:** *I **have fixed** the bug. You can test it.* (the result is now)
- **will:** *OK, I **will update** the ticket.* (decided right now)
- **going to:** *We **are going to split** the service next quarter.* (a plan)

---

## 2. Past Simple vs Present Perfect

| Past Simple | Present Perfect |
|---|---|
| the **time** is said or clear | the time is **not** important, the **result** is |
| *I **fixed** it **yesterday**.* | *I **have fixed** it.* (it works now) |
| *The service **crashed** at 3 am.* | *The service **has crashed** 3 times this week.* |

> ❌ Never use Present Perfect with *yesterday / last week / ago / in 2024*.

## 3. No *will* after *when / if / after / before / until*

- ✅ *When I **finish**, I will send it.*
- ❌ *When I **will finish**…*
- ✅ *If the service **fails**, we retry.*

## 4. Present Simple vs Present Continuous

- *I **write** without rereading.* → this is a **habit** (Simple).
- *I'**m writing** a message.* → this is happening **now** (Continuous).

📖 The full explanation, with a quick test, state verbs and your typical mistakes: [Present Simple vs Present Continuous](03-present-simple-vs-continuous.md).

## 5. Passive voice (very common in tech docs)

**be** (in any tense) + **form 3**. Use it when the action matters more than who did it.

| Tense | Passive |
|---|---|
| Present | The event **is published** to Kafka. |
| Past | The API **was deprecated** last year. |
| Present Perfect | The bug **has been fixed**. |
| Future | The data **will be replicated**. |
| with a modal verb | The endpoint **must be** idempotent. |

---

## 6. Irregular verbs used in tech (learn these)

| Base | Past | Participle | | Base | Past | Participle |
|---|---|---|---|---|---|---|
| be | was / were | been | | make | made | made |
| have | had | had | | mean | meant | meant |
| do | did | done | | pay | paid | paid |
| go | went | gone | | put | put | put |
| get | got | got / gotten | | read | read* | read* |
| write | wrote | **written** | | run | ran | run |
| build | built | built | | send | sent | sent |
| break | broke | broken | | set | set | set |
| choose | chose | chosen | | take | took | taken |
| find | found | found | | throw | threw | thrown |
| give | gave | given | | lose | lost | lost |
| know | knew | known | | begin | began | begun |
| keep | kept | kept | | leave | left | left |

\* *read* is spelled the same in all 3 forms, but the past forms are pronounced "red".

---

## ✅ Quick decision

```
Is it a fact or a habit?                 → Present Simple       (it sends)
Is it happening right now?               → Present Continuous   (I'm sending)
Is it finished, and the time is known?   → Past Simple          (I sent it yesterday)
Does the result matter now (no time)?    → Present Perfect      (I've sent it)
Is it a decision or a prediction?        → will                 (I'll send it)
Is it a plan you already made?           → going to             (I'm going to send it)
```
