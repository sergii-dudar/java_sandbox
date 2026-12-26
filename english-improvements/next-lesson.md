# Before the next lesson

**Next lesson:** Lesson 4 · **Updated:** 2026-12-27

Time: about 20 minutes. This file is updated after each lesson.

---

## 1. New words: Day 4, reliability (10 min)

You saw all these words in the text "Design for failure".

1. Read the meaning, the translation and the examples.
2. Say the word aloud.
3. Optional: write one sentence about your own project.

### to ensure
- **Say:** in-SHOOR
- **Meaning:** to make certain that something happens
- **Українською:** забезпечити, гарантувати
- **Example:** The outbox pattern **ensures** that no event is lost.
- **In the text:** …a consensus mechanism to **ensure** that only one leader exists at any moment.

### reliability
- **Say:** ri-lai-uh-BIL-i-tee
- **Meaning:** how well a system keeps working correctly
- **Українською:** надійність
- **Example:** **Reliability** matters more than speed for payments.
- **In the text:** …its **reliability** can never exceed the reliability of the machine underneath it.

### durability
- **Say:** dyoo-ruh-BIL-i-tee
- **Meaning:** saved data is not lost, even after a crash
- **Українською:** довговічність (даних)
- **Example:** Kafka gives **durability** by writing to disk on several brokers.
- **In the text:** **Durability** comes from writing every record to several disks…

### fault tolerance
- **Say:** FAWLT TOL-uh-runs
- **Meaning:** the ability to keep working when parts fail
- **Українською:** стійкість до збоїв
- **Example:** The cluster has **fault tolerance** for one node failure.
- **In the text:** **Fault tolerance** also means deciding in advance what the system should do when a dependency is unavailable.

### failover
- **Say:** FAIL-oh-ver
- **Meaning:** switching to a backup when the main part fails
- **Українською:** автоматичне перемикання на резерв
- **Example:** **Failover** to the second region took 30 seconds.
- **In the text:** This process, **failover**, sounds simple, but it hides a nasty trap.

### to degrade gracefully
- **Say:** di-GRAYD GRAYS-fuh-lee
- **Meaning:** to keep working with fewer features instead of crashing
- **Українською:** плавно деградувати
- **Example:** If the FX service is down, we **degrade gracefully** and show cached rates.
- **In the text:** A well-designed system **degrades gracefully**: it hides the recommendations and keeps taking payments.

### resilience
- **Say:** ri-ZIL-yuns
- **Meaning:** the ability to recover quickly from problems
- **Українською:** стійкість, здатність відновлюватися
- **Example:** Circuit breakers improve **resilience**.
- **In the text:** A **resilient** system does not try to prevent every failure.

### 💡 Word families

Word forms are one of your patterns, so learn these pairs:

- **reliable** (adjective) → **reliability** (noun): *a reliable service* · *high reliability*
- **durable** (adjective) → **durability** (noun)
- **resilient** (adjective) → **resilience** (noun)
- **to tolerate** (verb) → **tolerance** (noun) → **fault-tolerant** (adjective)
- **graceful** (adjective) → **gracefully** (adverb): *it degrades gracefully*

---

## 2. New idioms (3 min)

### under the hood
- **Meaning:** in the internal parts; how something really works
- **Українською:** під капотом
- **Example:** **Under the hood**, the client uses a reactive WebClient.
- ⚠️ Not *under the cover*. Don't change the words of an idiom.

### (to be) on the same page
- **Meaning:** to have the same understanding of something
- **Українською:** однаково розуміти, бути на одній хвилі
- **Example:** Let's have a short call, so that we're all **on the same page** about the API contract.

---

## 3. Don't review the old words

⚠️ 7 words from earlier days are due in this lesson. **Don't look at them.** The lesson checks them from memory. When you try to remember a word, it goes into your long-term memory. If you read it just before the lesson, the check doesn't work.

---

## 4. Grammar focus for this week (5 min)

### *if*, not *in case* (5 mistakes)
- **if** = a condition: *If the bank doesn't answer, we retry.*
- **in case** = for preparation (на випадок): *We run three replicas **in case** one fails.*
- **in case of** + noun only: *in case of **a failure***.

### Negatives with *don't / doesn't* (3 mistakes)
- ✅ *The system **doesn't crash**.* ❌ *The system not crashing.*
- ✅ *They **don't know** about each other.* ❌ *They not know.*
- 📘 [Questions and negatives](rules/01-sentence-structure.md#7-questions-and-negatives)

### Present Simple for facts (5 mistakes)
- ✅ *We **use** Kafka.* (how the system works) ❌ *We are using Kafka.*
- Quick test: "Is this true in general, or only now?"
- 📘 [Present Simple vs Present Continuous](rules/03-present-simple-vs-continuous.md#1-the-quick-test)

---

## 5. Before you send any message (20 seconds)

1. Is there a capital letter at the start of each sentence?
2. Is there *a / an / the* before each singular noun?
3. Does each sentence have a verb?
4. Did you spell each word fully? (*help*, not *hepl*)
