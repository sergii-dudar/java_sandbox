# Sentence structure: cheat sheet

## 1. Parts of speech (частини мови)

| Part | Answers | Українською | Example | How to spot it |
|---|---|---|---|---|
| **noun** | who? what? | іменник | service, **latency**, **scalability** | often ends in *-tion, -ity, -ment, -ness, -cy* |
| **verb** | what does it do? | дієслово | send, **deploy**, **decouple** | can take *to*: *to send* |
| **adjective** | what kind? | прикметник | **fast** service, **idempotent** endpoint | often ends in *-able, -ent, -al, -ive, -ful* |
| **adverb** | how? when? how often? | прислівник | runs **quickly**, **eventually**, **always** | often ends in *-ly* |
| **article** | which one? | артикль | **a** request, **the** request | only *a / an / the* |
| **preposition** | where? when? with what? | прийменник | **in** red, **on** Monday, **at** 5 pm | small words before a noun |
| **pronoun** | instead of a noun | займенник | **it**, **they**, **this** | – |
| **conjunction** | connects ideas | сполучник | **and**, **but**, **because**, **whereas** | – |

### One word, many forms

| Noun | Adjective | Adverb | Verb |
|---|---|---|---|
| idempotency | **idempotent** | – | – |
| consistency | **consistent** | consistently | – |
| reliability | **reliable** | reliably | rely (on) |
| scalability | **scalable** | – | scale |
| — | **eventual** | eventually | – |

> **Quick check:** *is* + describing word → **adjective**: *it **is idempotent***, not ~~*it is idempotency*~~.
> Adjective before a noun: ***eventual** consistency*. Adverb with a verb: *it **eventually** becomes consistent*.

### The verb *be*: the most important verb

*am / is / are / was / were / been / being* are all forms of **one verb: be**.

```
[ noun / pronoun ]  +  be  +  [ adjective | a/the + noun | verb-ing | verb form 3 ]
 Idempotency          is      important                      ← adjective
 Kafka                is      a message broker               ← noun
 The service          is      running                        ← -ing (Continuous)
 The API              was     deprecated                     ← form 3 (passive)
```

- **Before** *be* → the subject → a **noun** or a pronoun.
- **After** *be* → usually an **adjective** (or *a / the* + noun).
- **Between** a helper verb and the main verb → an **adverb**: *will **eventually** have*, *can **also** use*.

### All parts in one sentence

```
The    new   payment   service   usually     processes   requests   very     quickly.
art.   adj.  noun→adj  NOUN      adv.(freq)  VERB        NOUN       adv.     adv.
```

---

### 1a. Noun: a thing, a person, an idea

**Where it goes:**

| Position | Example |
|---|---|
| subject, **before** the verb | **The service** sends events. |
| object, **after** the verb | The service sends **events**. |
| **after** a preposition | We send it **to the bank**. |

**Formula:**

```
(article)  +  (adjective)  +  (noun used as adjective)  +  NOUN
 a             unique          payment                     ID
 the           core            banking                     system
```

- **The main noun is always last.** The words before it describe it: *payment **ID*** is a kind of ID. *ID payment* would be a kind of payment.
- A noun used as an adjective does **not** take *-s*: *a **payment** service*, not ~~*a payments service*~~ (some product names break this rule).
- Countable nouns (*a request → requests*) can be counted. Uncountable nouns (*data, information, time, traffic*) have no *a* and no *-s*.

### 1b. Verb: an action or a state

**Formula:**

```
SUBJECT  +  (helper)  +  VERB  +  (object)
It                       sends    a request.
It          does not     send     a request.
It          must         be       idempotent.
We          will         deploy   it.
```

- Every sentence needs **one main verb**. 📘 `§4`
- After **modal verbs** (*can, must, should, will, may*) use the **base form, without *to***: *can **process***, not ~~*can to process*~~.
- After *want / need / plan / try* use **to + base form**: *need **to improve***.

### 1c. Adjective: describes a noun

An adjective describes a **noun** or a pronoun. It answers *what kind?* or *which?*

⚠️ **In English, an adjective usually goes BEFORE the noun, not after it.**

| Position | Formula | Example |
|---|---|---|
| ① **before** the noun (most common) | adj. + **noun** | a **fast** database · an **idempotent** endpoint |
| ② **after** *be* and similar verbs | noun + **be / become / seem / stay / get** + adj. | The database **is fast**. · It **became slow**. · It **seems stable**. |

- An adjective **never** takes *-s*: *fast service**s***, not ~~*fasts services*~~.
- Several adjectives: general → specific → noun-adjective → **noun**: *a **reliable distributed payment** system*.
- Comparison:

| Short words (1 syllable) | Long words (2+ syllables) |
|---|---|
| fast → fast**er** → the fast**est** | reliable → **more** reliable → the **most** reliable |
| *Redis is fast**er than** Postgres.* | *This design is **more reliable than** the old one.* |

Irregular: good → **better** → the **best** · bad → **worse** → the **worst**.

### 1d. Adverb: describes a verb, an adjective or a whole sentence

An adverb answers *how? how often? when? how much?*

**Form:** usually adjective + **-ly**: *quick → quick**ly***, *eventual → eventual**ly***.
Irregular: *good → **well*** · *fast → **fast*** · *hard → **hard*** · *late → **late***.

**Where it goes depends on what it describes:**

| It describes… | Position | Example |
|---|---|---|
| ① a **verb** (*how?*) | **after** the verb + object | The service responds **quickly**. · Write it **carefully**. |
| ② an **adjective** (*how much?*) | **before** the adjective | **very** fast · **fully** idempotent · **eventually** consistent |
| ③ **frequency** (*always, usually, often, never, also, just, already*) | **before** the main verb, but **after** *be* | I **always** proofread. · It is **always** fast. · It will **eventually** have… |
| ④ the **whole sentence** | at the **start**, followed by a comma | **Eventually**, the data becomes consistent. · **However**, … |

- ⚠️ Never put an adverb between a verb and its object: *write **it** carefully*, not ~~*write carefully it*~~.
- ⚠️ After an action verb, use the adverb, not the adjective: *it works **perfectly***, not ~~*it works perfect*~~. *I write **well***, not ~~*I write good*~~.

### 1e. Adjective or adverb? A 3-second test

```
Does the word describe a THING (noun)?             → adjective   (a slow query)
Does it describe an ACTION, or an adjective?       → adverb      (it runs slowly, very slow)
Does it come right after is / are / was / become?  → adjective   (it is slow)
```

---

## 2. Word order: the main rule

English word order is **fixed**. In Ukrainian you can move words around, but in English you can't.

```
Subject  →  Verb  →  Object  →  Place  →  Time
The service  sends  a request  to the bank  every hour.
```

- ✅ *We will start the lessons tomorrow.*
- ❌ *Lessons we will start tomorrow.*

## 3. One subject only

In Ukrainian you can say *"X — це Y"*. In English, there is **one subject** and **one verb**.

- ✅ *Unknown words are a big problem for me.*
- ❌ *A big problem for me, it's unknown words.*

## 4. Every sentence needs a verb

- ✅ *Is that a problem?* · *My English **is** weak.*
- ❌ *Or it problem?* · *My English weak.*

## 5. Where adjectives and adverbs go

| Rule | Example |
|---|---|
| adjective **before** a noun | a **fast** database |
| adjective **after** *be* | the database **is fast** |
| adverb **after** the verb (+ object) | write **better**, it runs **slowly** |
| *always / often / never / also / just* go **before** the main verb | I **always** proofread · we **also** need · I **just** wrote |

## 6. Articles: a / an / the

| Use | When | Example |
|---|---|---|
| **a** | one thing, the first mention, before a consonant **sound** | **a** user, **a** database |
| **an** | the same, but before a vowel **sound** | **an** API, **an** hour, **an** adjective |
| **the** | a specific thing that we both know | **the** service we discussed |
| nothing | plurals / uncountable things in general | Microservices are complex. · Data is important. |

> A singular countable noun almost **never** stands alone: ~~*I'm realist*~~ → *I'm **a** realist*.
>
> But **no article** before numbers, *some*, *any*, *my*, *our*: *ten requests*, *some impact* (not ~~*the ten requests*~~, ~~*a some impact*~~).

## 7. Questions and negatives

Use a **helper verb** (*do / does / did / is / are / can / will*). In a question, it goes **before** the subject.

```
(Question word)  +  helper  +  subject  +  verb
What                do          you        recommend?
                    Is          that       a problem?
                    Does        it         work?
```

Negative: subject + **don't / doesn't / didn't** + base verb.
*It **doesn't work**.* · *We **didn't deploy** it.*

## 8. Small rules with big impact

| Rule | ✅ Correct | ❌ Wrong |
|---|---|---|
| *he / she / it* + **-s** (present) | the service **sends** | the service send |
| *want / need* + **to** | we need **to improve** | we need improve |
| want **someone to** do | I want **the mistakes to be** red | I want that mistakes be red |
| *one of the* + plural | one of the biggest **issues** | one of the biggest issue |
| capital letters | **I**, **E**nglish, **U**krainian, **M**onday, sentence start | english, monday |
| colors take *in* | **in** red | by red |
| things are always **it** (never *he / she*) | the service… **it** uses | the service… he uses |
| *much* + uncountable, *many* + countable | **much** data · **many** retries | much retries |
| *the same* always has **the** | **the same** payment | same payment |
| *be* + *worth* | it **is worth** the price | it worth the price |
| *be* + *sure* | I'**m not sure** | I don't sure |
| fixed prepositions | impact **on** · depend **on** · responsible **for** · interested **in** | impact to |
| *another* (= *an* + *other*) + **singular**; *other* + plural | **another file** · **other files** | another files |

---

## ✅ Before you send: a 20-second check

1. Is there a capital letter at the start?
2. Does it go **subject → verb → object**? Is there only one subject?
3. Is there *a / an / the* before each singular noun?
4. In a question, does the helper verb come first (*Is…? Do…?*)?
5. Is each word in the right form: noun, adjective or adverb?
