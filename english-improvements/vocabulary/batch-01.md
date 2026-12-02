# Batch 01: system design basics + reading words

Started: 2026-11-17 · New words per day: 7 · Status: 🟢 active

Intervals: 1d → 3d → 7d → 21d → Known. You forget a word → back to 1d.
"Next review" = `new` means the word has not been introduced yet; it will be introduced on the "Intro" date.

## Day 1: words from our conversations

| # | Word / phrase | Meaning (simple English) | Українською | Example | Intro | Next review | Interval |
|---|---|---|---|---|---|---|---|
| 1 | trade-off | something you lose to get something else | компроміс | Caching gives speed, but the **trade-off** is stale data. | 11-17 | 12-03 | 3d |
| 2 | bottleneck | the slowest part that limits the whole system | вузьке місце | The database became the **bottleneck** under high load. | 11-17 | 12-03 | 3d |
| 3 | to adjust | to change something a little to make it better | скоригувати | We can **adjust** the plan later. | 11-17 | 12-03 | 3d |
| 4 | to mitigate (a risk) | to make a risk or problem less serious | пом'якшити, зменшити (ризик) | We added retries to **mitigate** network failures. | 11-17 | 12-03 | 3d |
| 5 | to push back (on sth) | to disagree and resist a decision or request | заперечувати, чинити опір | The team **pushed back on** the tight deadline. | 11-17 | 12-03 | 3d |
| 6 | eventual consistency | data becomes the same everywhere, but not immediately | кінцева узгодженість | DynamoDB reads are **eventually consistent** by default. | 11-17 | 12-04 | 3d |
| 7 | habit | something you do regularly, often without thinking | звичка | Rereading your message should become a **habit**. | 11-17 | 12-04 | 3d |
| 8 | to proofread | to read a text to find and fix mistakes | вичитувати (текст) | Always **proofread** your PR description before you publish it. | 11-17 | 12-03 | 3d |

## Day 2: system qualities

| # | Word / phrase | Meaning (simple English) | Українською | Example | Intro | Next review | Interval |
|---|---|---|---|---|---|---|---|
| 9 | scalability | the ability to handle more load by adding resources | масштабованість | Stateless services improve **scalability**. | 11-30 | 12-04 | 3d |
| 10 | throughput | how much work a system does per unit of time | пропускна здатність | The service has a **throughput** of 2,000 payments per second. | 11-30 | 12-04 | 3d |
| 11 | latency | the time between a request and its response | затримка | p99 **latency** went up after the release. | 11-30 | 12-04 | 3d |
| 12 | to decouple | to make two parts depend on each other less | розв'язати, зменшити зв'язаність | Kafka **decouples** the producer from the consumer. | 11-30 | 12-04 | 3d |
| 13 | idempotent | gives the same result if you repeat it many times | ідемпотентний | The payment endpoint must be **idempotent**, so retries are safe. | 11-30 | 12-05 | 3d |
| 14 | redundancy | extra copies that exist in case one fails | надлишковість, резервування | We run three replicas for **redundancy**. | 11-30 | 12-04 | 3d |
| 15 | to deprecate | to mark something as old, so people stop using it | позначити як застарілий | The v1 API is **deprecated** and will be removed in June. | 11-30 | 12-04 | 3d |

## Day 3: requirements and planning

| # | Word / phrase | Meaning (simple English) | Українською | Example | Intro | Next review | Interval |
|---|---|---|---|---|---|---|---|
| 16 | constraint | a limit you must work within | обмеження | Our main **constraint** is the 200 ms response time. | 12-02 | 12-03 | 1d |
| 17 | requirement | something the system must do or have | вимога | Audit logging is a non-functional **requirement**. | 12-02 | 12-03 | 1d |
| 18 | assumption | something you believe is true without proof | припущення | We made the **assumption** that traffic will double next year. | 12-02 | 12-03 | 1d |
| 19 | stakeholder | a person or group affected by the project | зацікавлена сторона | We need sign-off from all **stakeholders**. | 12-02 | 12-03 | 1d |
| 20 | to clarify | to make something clearer, usually by asking | уточнити, прояснити | Can you **clarify** what "real-time" means here? | 12-02 | 12-03 | 1d |
| 21 | scope | what is included in the work, and what is not | обсяг, межі (робіт) | Reporting is out of **scope** for this release. | 12-02 | 12-03 | 1d |
| 22 | to estimate | to guess the size, time or cost of something | оцінити | We **estimate** the migration at three sprints. | 12-02 | 12-03 | 1d |

## Day 4: reliability

| # | Word / phrase | Meaning (simple English) | Українською | Example | Intro | Next review | Interval |
|---|---|---|---|---|---|---|---|
| 23 | to ensure | to make certain that something happens | забезпечити, гарантувати | The outbox pattern **ensures** that no event is lost. | 12-03 | new | – |
| 24 | reliability | how well a system keeps working correctly | надійність | **Reliability** matters more than speed for payments. | 12-03 | new | – |
| 25 | durability | saved data is not lost, even after a crash | довговічність (даних) | Kafka gives **durability** by writing to disk on several brokers. | 12-03 | new | – |
| 26 | fault tolerance | the ability to keep working when parts fail | стійкість до збоїв | The cluster has **fault tolerance** for one node failure. | 12-03 | new | – |
| 27 | failover | switching to a backup when the main part fails | автоматичне перемикання на резерв | **Failover** to the second region took 30 seconds. | 12-03 | new | – |
| 28 | to degrade gracefully | to keep working with fewer features instead of crashing | плавно деградувати | If the FX service is down, we **degrade gracefully** and show cached rates. | 12-03 | new | – |
| 29 | resilience | the ability to recover quickly from problems | стійкість, здатність відновлюватися | Circuit breakers improve **resilience**. | 12-03 | new | – |

## Day 5: making decisions

| # | Word / phrase | Meaning (simple English) | Українською | Example | Intro | Next review | Interval |
|---|---|---|---|---|---|---|---|
| 30 | to propose | to suggest an idea or plan | запропонувати | I **propose** that we split the service into two. | 12-04 | new | – |
| 31 | rationale | the reasons for a decision | обґрунтування | The ADR explains the **rationale** for choosing Postgres. | 12-04 | new | – |
| 32 | drawback | a disadvantage, a bad side | недолік | The main **drawback** of microservices is operational complexity. | 12-04 | new | – |
| 33 | to outweigh | to be more important than something else | переважати | The benefits **outweigh** the costs. | 12-04 | new | – |
| 34 | feasible | possible to do in practice | здійсненний | A full rewrite is not **feasible** this quarter. | 12-04 | new | – |
| 35 | viable | able to work successfully | життєздатний | Batch processing is a **viable** alternative. | 12-04 | new | – |
| 36 | to address (a problem) | to start dealing with a problem | вирішувати, братися за | This change **addresses** the timeout issue. | 12-04 | new | – |

## Day 6: everyday work words

| # | Word / phrase | Meaning (simple English) | Українською | Example | Intro | Next review | Interval |
|---|---|---|---|---|---|---|---|
| 37 | to leverage | to use something you already have, for an advantage | використати (з вигодою) | We can **leverage** the existing auth library. | 12-05 | new | – |
| 38 | straightforward | simple and easy to understand | простий, зрозумілий | The fix is **straightforward**. | 12-05 | new | – |
| 39 | cumbersome | slow and difficult to use, because it is big or complex | громіздкий | The old deploy process is **cumbersome**. | 12-05 | new | – |
| 40 | overhead | extra cost (time, memory, work) that is not the main job | накладні витрати | TLS adds a small **overhead** to each connection. | 12-05 | new | – |
| 41 | to tackle | to start working hard on a difficult problem | взятися за (проблему) | Let's **tackle** the flaky tests first. | 12-05 | new | – |
| 42 | to roll out | to release to users, often step by step | розгорнути (поступово) | We will **roll out** the feature to 10% of clients first. | 12-05 | new | – |
| 43 | to roll back | to return to the previous version | відкотити | We **rolled back** the release after the errors started. | 12-05 | new | – |

## Day 7: linking words for reading

| # | Word / phrase | Meaning (simple English) | Українською | Example | Intro | Next review | Interval |
|---|---|---|---|---|---|---|---|
| 44 | consequently | as a result | отже, внаслідок цього | The cache was cold; **consequently**, latency was high. | 12-06 | new | – |
| 45 | whereas | used to compare two different facts | тоді як | SQL is strongly consistent, **whereas** this NoSQL store is eventually consistent. | 12-06 | new | – |
| 46 | albeit | although (formal, before a short phrase) | хоча, хай і | It works, **albeit** slowly. | 12-06 | new | – |
| 47 | nevertheless | despite this | проте, тим не менш | The design is complex; **nevertheless**, it meets all requirements. | 12-06 | new | – |
| 48 | to emphasize | to show that something is especially important | підкреслювати | The author **emphasizes** the cost of distributed transactions. | 12-06 | new | – |
| 49 | to be aware of | to know about something | усвідомлювати, знати про | Be **aware of** the rate limits of the bank's API. | 12-06 | new | – |
| 50 | to sustain | to keep something going for a long time | витримувати, підтримувати | The system can **sustain** 5,000 requests per second. | 12-06 | new | – |
