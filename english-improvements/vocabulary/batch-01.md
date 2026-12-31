# Batch 01: system design basics + reading words

Started: 2026-11-17 · New words per day: 7 · Status: 🟢 active

🔊 = open the word in Google Translate. Tap 🔊 there to listen, and tap it again to listen slowly.

Intervals: 1d → 3d → 7d → 21d → Known. You forget a word → back to 1d.
"Next review" = `new` means the word has not been introduced yet; it will be introduced on the "Intro" date.

## Day 1: words from our conversations

| # | Word / phrase | Meaning (simple English) | Українською | Example | Intro | Next review | Interval |
|---|---|---|---|---|---|---|---|
| 1 | trade-off [🔊](https://translate.google.com/?sl=en&tl=uk&op=translate&text=trade-off) | something you lose to get something else | компроміс | Caching gives speed, but the **trade-off** is stale data. | 11-17 | 12-27 | 1d |
| 2 | bottleneck [🔊](https://translate.google.com/?sl=en&tl=uk&op=translate&text=bottleneck) | the slowest part that limits the whole system | вузьке місце | The database became the **bottleneck** under high load. | 11-17 | 01-02 | 7d |
| 3 | to adjust [🔊](https://translate.google.com/?sl=en&tl=uk&op=translate&text=adjust) | to change something a little to make it better | скоригувати | We can **adjust** the plan later. | 11-17 | 01-02 | 7d |
| 4 | to mitigate (a risk) [🔊](https://translate.google.com/?sl=en&tl=uk&op=translate&text=mitigate%20a%20risk) | to make a risk or problem less serious | пом'якшити, зменшити (ризик) | We added retries to **mitigate** network failures. | 11-17 | 01-02 | 7d |
| 5 | to push back (on sth) [🔊](https://translate.google.com/?sl=en&tl=uk&op=translate&text=push%20back) | to disagree and resist a decision or request | заперечувати, чинити опір | The team **pushed back on** the tight deadline. | 11-17 | 12-27 | 1d |
| 6 | eventual consistency [🔊](https://translate.google.com/?sl=en&tl=uk&op=translate&text=eventual%20consistency) | data becomes the same everywhere, but not immediately | кінцева узгодженість | DynamoDB reads are **eventually consistent** by default. | 11-17 | 01-02 | 7d |
| 7 | habit [🔊](https://translate.google.com/?sl=en&tl=uk&op=translate&text=habit) | something you do regularly, often without thinking | звичка | Rereading your message should become a **habit**. | 11-17 | 12-27 | 1d |
| 8 | to proofread [🔊](https://translate.google.com/?sl=en&tl=uk&op=translate&text=proofread) | to read a text to find and fix mistakes | вичитувати (текст) | Always **proofread** your PR description before you publish it. | 11-17 | 01-02 | 7d |

## Day 2: system qualities

| # | Word / phrase | Meaning (simple English) | Українською | Example | Intro | Next review | Interval |
|---|---|---|---|---|---|---|---|
| 9 | scalability [🔊](https://translate.google.com/?sl=en&tl=uk&op=translate&text=scalability) | the ability to handle more load by adding resources | масштабованість | Stateless services improve **scalability**. | 11-30 | 01-02 | 7d |
| 10 | throughput [🔊](https://translate.google.com/?sl=en&tl=uk&op=translate&text=throughput) | how much work a system does per unit of time | пропускна здатність | The service has a **throughput** of 2,000 payments per second. | 11-30 | 01-02 | 7d |
| 11 | latency [🔊](https://translate.google.com/?sl=en&tl=uk&op=translate&text=latency) | the time between a request and its response | затримка | p99 **latency** went up after the release. | 11-30 | 12-27 | 1d |
| 12 | to decouple [🔊](https://translate.google.com/?sl=en&tl=uk&op=translate&text=decouple) | to make two parts depend on each other less | розв'язати, зменшити зв'язаність | Kafka **decouples** the producer from the consumer. | 11-30 | 01-02 | 7d |
| 13 | idempotent [🔊](https://translate.google.com/?sl=en&tl=uk&op=translate&text=idempotent) | gives the same result if you repeat it many times | ідемпотентний | The payment endpoint must be **idempotent**, so retries are safe. | 11-30 | 01-02 | 7d |
| 14 | redundancy [🔊](https://translate.google.com/?sl=en&tl=uk&op=translate&text=redundancy) | extra copies that exist in case one fails | надлишковість, резервування | We run three replicas for **redundancy**. | 11-30 | 12-27 | 1d |
| 15 | to deprecate [🔊](https://translate.google.com/?sl=en&tl=uk&op=translate&text=deprecate) | to mark something as old, so people stop using it | позначити як застарілий | The v1 API is **deprecated** and will be removed in June. | 11-30 | 01-02 | 7d |

## Day 3: requirements and planning

| # | Word / phrase | Meaning (simple English) | Українською | Example | Intro | Next review | Interval |
|---|---|---|---|---|---|---|---|
| 16 | constraint [🔊](https://translate.google.com/?sl=en&tl=uk&op=translate&text=constraint) | a limit you must work within | обмеження | Our main **constraint** is the 200 ms response time. | 12-02 | 12-29 | 3d |
| 17 | requirement [🔊](https://translate.google.com/?sl=en&tl=uk&op=translate&text=requirement) | something the system must do or have | вимога | Audit logging is a non-functional **requirement**. | 12-02 | 12-29 | 3d |
| 18 | assumption [🔊](https://translate.google.com/?sl=en&tl=uk&op=translate&text=assumption) | something you believe is true without proof | припущення | We made the **assumption** that traffic will double next year. | 12-02 | 12-27 | 1d |
| 19 | stakeholder [🔊](https://translate.google.com/?sl=en&tl=uk&op=translate&text=stakeholder) | a person or group affected by the project | зацікавлена сторона | We need sign-off from all **stakeholders**. | 12-02 | 12-29 | 3d |
| 20 | to clarify [🔊](https://translate.google.com/?sl=en&tl=uk&op=translate&text=clarify) | to make something clearer, usually by asking | уточнити, прояснити | Can you **clarify** what "real-time" means here? | 12-02 | 12-27 | 1d |
| 21 | scope [🔊](https://translate.google.com/?sl=en&tl=uk&op=translate&text=scope) | what is included in the work, and what is not | обсяг, межі (робіт) | Reporting is out of **scope** for this release. | 12-02 | 12-29 | 3d |
| 22 | to estimate [🔊](https://translate.google.com/?sl=en&tl=uk&op=translate&text=estimate) | to guess the size, time or cost of something | оцінити | We **estimate** the migration at three sprints. | 12-02 | 12-29 | 3d |

## Day 4: reliability

| # | Word / phrase | Meaning (simple English) | Українською | Example | Intro | Next review | Interval |
|---|---|---|---|---|---|---|---|
| 23 | to ensure [🔊](https://translate.google.com/?sl=en&tl=uk&op=translate&text=ensure) | to make certain that something happens | забезпечити, гарантувати | The outbox pattern **ensures** that no event is lost. | 12-27 | new | – |
| 24 | reliability [🔊](https://translate.google.com/?sl=en&tl=uk&op=translate&text=reliability) | how well a system keeps working correctly | надійність | **Reliability** matters more than speed for payments. | 12-27 | new | – |
| 25 | durability [🔊](https://translate.google.com/?sl=en&tl=uk&op=translate&text=durability) | saved data is not lost, even after a crash | довговічність (даних) | Kafka gives **durability** by writing to disk on several brokers. | 12-27 | new | – |
| 26 | fault tolerance [🔊](https://translate.google.com/?sl=en&tl=uk&op=translate&text=fault%20tolerance) | the ability to keep working when parts fail | стійкість до збоїв | The cluster has **fault tolerance** for one node failure. | 12-27 | new | – |
| 27 | failover [🔊](https://translate.google.com/?sl=en&tl=uk&op=translate&text=failover) | switching to a backup when the main part fails | автоматичне перемикання на резерв | **Failover** to the second region took 30 seconds. | 12-27 | new | – |
| 28 | to degrade gracefully [🔊](https://translate.google.com/?sl=en&tl=uk&op=translate&text=degrade%20gracefully) | to keep working with fewer features instead of crashing | плавно деградувати | If the FX service is down, we **degrade gracefully** and show cached rates. | 12-27 | new | – |
| 29 | resilience [🔊](https://translate.google.com/?sl=en&tl=uk&op=translate&text=resilience) | the ability to recover quickly from problems | стійкість, здатність відновлюватися | Circuit breakers improve **resilience**. | 12-27 | new | – |

## Day 5: making decisions

| # | Word / phrase | Meaning (simple English) | Українською | Example | Intro | Next review | Interval |
|---|---|---|---|---|---|---|---|
| 30 | to propose [🔊](https://translate.google.com/?sl=en&tl=uk&op=translate&text=propose) | to suggest an idea or plan | запропонувати | I **propose** that we split the service into two. | 12-28 | new | – |
| 31 | rationale [🔊](https://translate.google.com/?sl=en&tl=uk&op=translate&text=rationale) | the reasons for a decision | обґрунтування | The ADR explains the **rationale** for choosing Postgres. | 12-28 | new | – |
| 32 | drawback [🔊](https://translate.google.com/?sl=en&tl=uk&op=translate&text=drawback) | a disadvantage, a bad side | недолік | The main **drawback** of microservices is operational complexity. | 12-28 | new | – |
| 33 | to outweigh [🔊](https://translate.google.com/?sl=en&tl=uk&op=translate&text=outweigh) | to be more important than something else | переважати | The benefits **outweigh** the costs. | 12-28 | new | – |
| 34 | feasible [🔊](https://translate.google.com/?sl=en&tl=uk&op=translate&text=feasible) | possible to do in practice | здійсненний | A full rewrite is not **feasible** this quarter. | 12-28 | new | – |
| 35 | viable [🔊](https://translate.google.com/?sl=en&tl=uk&op=translate&text=viable) | able to work successfully | життєздатний | Batch processing is a **viable** alternative. | 12-28 | new | – |
| 36 | to address (a problem) [🔊](https://translate.google.com/?sl=en&tl=uk&op=translate&text=address%20a%20problem) | to start dealing with a problem | вирішувати, братися за | This change **addresses** the timeout issue. | 12-28 | new | – |

## Day 6: everyday work words

| # | Word / phrase | Meaning (simple English) | Українською | Example | Intro | Next review | Interval |
|---|---|---|---|---|---|---|---|
| 37 | to leverage [🔊](https://translate.google.com/?sl=en&tl=uk&op=translate&text=leverage) | to use something you already have, for an advantage | використати (з вигодою) | We can **leverage** the existing auth library. | 12-29 | new | – |
| 38 | straightforward [🔊](https://translate.google.com/?sl=en&tl=uk&op=translate&text=straightforward) | simple and easy to understand | простий, зрозумілий | The fix is **straightforward**. | 12-29 | new | – |
| 39 | cumbersome [🔊](https://translate.google.com/?sl=en&tl=uk&op=translate&text=cumbersome) | slow and difficult to use, because it is big or complex | громіздкий | The old deploy process is **cumbersome**. | 12-29 | new | – |
| 40 | overhead [🔊](https://translate.google.com/?sl=en&tl=uk&op=translate&text=overhead) | extra cost (time, memory, work) that is not the main job | накладні витрати | TLS adds a small **overhead** to each connection. | 12-29 | new | – |
| 41 | to tackle [🔊](https://translate.google.com/?sl=en&tl=uk&op=translate&text=tackle) | to start working hard on a difficult problem | взятися за (проблему) | Let's **tackle** the flaky tests first. | 12-29 | new | – |
| 42 | to roll out [🔊](https://translate.google.com/?sl=en&tl=uk&op=translate&text=roll%20out) | to release to users, often step by step | розгорнути (поступово) | We will **roll out** the feature to 10% of clients first. | 12-29 | new | – |
| 43 | to roll back [🔊](https://translate.google.com/?sl=en&tl=uk&op=translate&text=roll%20back) | to return to the previous version | відкотити | We **rolled back** the release after the errors started. | 12-29 | new | – |

## Day 7: linking words for reading

| # | Word / phrase | Meaning (simple English) | Українською | Example | Intro | Next review | Interval |
|---|---|---|---|---|---|---|---|
| 44 | consequently [🔊](https://translate.google.com/?sl=en&tl=uk&op=translate&text=consequently) | as a result | отже, внаслідок цього | The cache was cold; **consequently**, latency was high. | 12-30 | new | – |
| 45 | whereas [🔊](https://translate.google.com/?sl=en&tl=uk&op=translate&text=whereas) | used to compare two different facts | тоді як | SQL is strongly consistent, **whereas** this NoSQL store is eventually consistent. | 12-30 | new | – |
| 46 | albeit [🔊](https://translate.google.com/?sl=en&tl=uk&op=translate&text=albeit) | although (formal, before a short phrase) | хоча, хай і | It works, **albeit** slowly. | 12-30 | new | – |
| 47 | nevertheless [🔊](https://translate.google.com/?sl=en&tl=uk&op=translate&text=nevertheless) | despite this | проте, тим не менш | The design is complex; **nevertheless**, it meets all requirements. | 12-30 | new | – |
| 48 | to emphasize [🔊](https://translate.google.com/?sl=en&tl=uk&op=translate&text=emphasize) | to show that something is especially important | підкреслювати | The author **emphasizes** the cost of distributed transactions. | 12-30 | new | – |
| 49 | to be aware of [🔊](https://translate.google.com/?sl=en&tl=uk&op=translate&text=be%20aware%20of) | to know about something | усвідомлювати, знати про | Be **aware of** the rate limits of the bank's API. | 12-30 | new | – |
| 50 | to sustain [🔊](https://translate.google.com/?sl=en&tl=uk&op=translate&text=sustain) | to keep something going for a long time | витримувати, підтримувати | The system can **sustain** 5,000 requests per second. | 12-30 | new | – |
