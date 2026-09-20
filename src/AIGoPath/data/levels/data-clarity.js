/* ============================================================
   AlgoPath level data — Concept Clarity (Data)
   ------------------------------------------------------------
   Concept Clarity for Data Analysis: a concept library, not a course.
   Every level is a short, SELF-CONTAINED example of exactly one
   idea, with nothing carried over from the level before it and
   nothing left dangling for the level after it. A learner who
   does not understand one concept can open that concept alone
   and read it, without working through anything numbered below.

   These levels are never locked (data/lesson-order.js lists this
   track in CLARITY_TRACKS). There is no `newLines` field on
   purpose: the UI's "new vs. old code" highlighting does not
   apply when nothing is ever old.

   48 levels, ids 3401-3448. Every codeExample runs on its
   own, top to bottom, on the standard library alone; `output` is
   the real, verified stdout of running that exact code.
   ============================================================ */

export default [

{
  id: 3401,
  title: "Rows and Columns",
  category: "data-clarity",
  tag: "Clarity 1 • Rows and Columns",
  description: "A table is one row per thing observed and one column per thing recorded — deciding what a row is comes first.",
  concepts: ["observation", "field", "shape"],
  codeExample: `orders = [
    {"order_id": 1, "customer": "omar", "item": "mug",  "qty": 2},
    {"order_id": 2, "customer": "sara", "item": "book", "qty": 1},
    {"order_id": 3, "customer": "omar", "item": "pen",  "qty": 5},
]

print("rows:", len(orders), " columns:", list(orders[0]))
print("one row  :", orders[0])
print("one column:", [row["qty"] for row in orders])

print("\\na row here is one order line, not one customer")
print("customers appearing:", sorted({row['customer'] for row in orders}))`,
  output: `rows: 3  columns: ['order_id', 'customer', 'item', 'qty']
one row  : {'order_id': 1, 'customer': 'omar', 'item': 'mug', 'qty': 2}
one column: [2, 1, 5]

a row here is one order line, not one customer
customers appearing: ['omar', 'sara']`,
  algorithmExplanation: "Before any analysis, one question has to be answered: what does a single row represent? Here it is one order line, so Omar appears twice and counting rows counts lines rather than customers. Most wrong numbers in reporting come from this — a total that counts rows when it meant to count people, or an average taken over the wrong unit. Write down what a row is, and half the errors never happen.",
  steps: [
    { line: 1, text: "Three rows, four columns." },
    { line: 8, text: "One row is one complete observation." },
    { line: 9, text: "One column, read across every row." },
    { line: 12, text: "Three rows, two customers — the row is not the customer." },
  ],
  challenge: {
    title: "Two Questions",
    difficulty: "Beginner",
    description: "'How many orders?' and 'how many customers ordered?' give different numbers here. Compute both.",
    hint: "One is a row count; the other is a count of distinct values."
  }
},

{
  id: 3402,
  title: "Variable Types",
  category: "data-clarity",
  tag: "Clarity 2 • Variable Types",
  description: "Categorical, ordinal and numeric columns support different operations — averaging a category is meaningless.",
  concepts: ["categorical", "ordinal", "numeric"],
  codeExample: `columns = {
    "country":    ("categorical", ["IQ", "TR", "IQ", "GB"]),
    "size":       ("ordinal",     ["small", "large", "medium", "large"]),
    "price":      ("numeric",     [9.99, 24.00, 15.50, 24.00]),
}

for name, (kind, values) in columns.items():
    if kind == "numeric":
        summary = f"mean {sum(values) / len(values):.2f}"
    elif kind == "ordinal":
        order = {"small": 1, "medium": 2, "large": 3}
        summary = f"median {sorted(values, key=order.get)[len(values) // 2]}"
    else:
        summary = f"most common {max(set(values), key=values.count)}"
    print(f"{name:<10} {kind:<12} {summary}")`,
  output: `country    categorical  most common IQ
size       ordinal      median large
price      numeric      mean 18.37`,
  algorithmExplanation: "A column's type decides which summaries are meaningful. Numeric columns can be averaged; ordinal ones have an order but no arithmetic, so a median makes sense and a mean does not; categorical ones have neither, leaving counts and modes. Storing a category as a number invites the mistake — country codes numbered 1, 2 and 3 will eventually be averaged by someone, and the result will mean nothing.",
  steps: [
    { line: 8, text: "Numbers support arithmetic, so a mean is meaningful." },
    { line: 11, text: "Ordinal values have an order but no distance between them." },
    { line: 14, text: "Categories only support counting." },
    { line: 7, text: "Three columns, three different legitimate summaries." },
  ],
  challenge: {
    title: "Classify Five",
    difficulty: "Beginner",
    description: "Postcode, star rating, temperature in Celsius, shirt size, order id. Which are which, and which look numeric but are not?",
    hint: "Two of them are stored as numbers and should never be averaged."
  }
},

{
  id: 3403,
  title: "Tidy Data",
  category: "data-clarity",
  tag: "Clarity 3 • Tidy Data",
  description: "One variable per column, one observation per row — the shape that makes every later step easy.",
  concepts: ["one variable per column", "reshaping", "long form"],
  codeExample: `messy = [
    {"city": "Erbil", "2024": 310, "2025": 355},
    {"city": "Basra", "2024": 280, "2025": 265},
]
print("messy: the year is hidden in the column names")
for row in messy:
    print(" ", row)

tidy = [{"city": row["city"], "year": int(year), "sales": value}
        for row in messy for year, value in row.items() if year != "city"]
print("\\ntidy: year is a column like any other")
for row in tidy:
    print(" ", row)

print("\\nnow this works without changing the code when 2026 arrives:")
print("  total 2025:", sum(r["sales"] for r in tidy if r["year"] == 2025))`,
  output: `messy: the year is hidden in the column names
  {'city': 'Erbil', '2024': 310, '2025': 355}
  {'city': 'Basra', '2024': 280, '2025': 265}

tidy: year is a column like any other
  {'city': 'Erbil', 'year': 2024, 'sales': 310}
  {'city': 'Erbil', 'year': 2025, 'sales': 355}
  {'city': 'Basra', 'year': 2024, 'sales': 280}
  {'city': 'Basra', 'year': 2025, 'sales': 265}

now this works without changing the code when 2026 arrives:
  total 2025: 620`,
  algorithmExplanation: "Untidy data hides a variable in the column names, so every operation has to know which columns are years and be edited when a new one appears. Tidy data puts each variable in its own column and each observation in its own row: filtering, grouping and plotting then all work the same way, and adding a year adds rows rather than breaking code. Wide layouts are for reading; long layouts are for computing.",
  steps: [
    { line: 1, text: "The years are column names, which makes them invisible to code." },
    { line: 9, text: "Each variable becomes a column." },
    { line: 12, text: "Four rows now, one observation each." },
    { line: 16, text: "Filtering by year needs no knowledge of the columns." },
  ],
  challenge: {
    title: "Add a Year",
    difficulty: "Intermediate",
    description: "Add 2026 figures to both forms. How much code changes in each case?",
    hint: "One is a data change; the other is a code change."
  }
},

{
  id: 3404,
  title: "Primary Key",
  category: "data-clarity",
  tag: "Clarity 4 • Primary Key",
  description: "The column whose value identifies a row uniquely — and the check that it really does.",
  concepts: ["uniqueness", "identity", "integrity"],
  codeExample: `rows = [
    {"email": "omar@example.com", "order_id": 1},
    {"email": "sara@example.com", "order_id": 2},
    {"email": "omar@example.com", "order_id": 3},
]

for candidate in ("order_id", "email"):
    values = [row[candidate] for row in rows]
    unique = len(set(values)) == len(values)
    print(f"{candidate:<9} {len(set(values))} distinct of {len(values)} rows  unique key: {unique}")

print("\\nemail is not a key here, because a customer can place several orders")`,
  output: `order_id  3 distinct of 3 rows  unique key: True
email     2 distinct of 3 rows  unique key: False

email is not a key here, because a customer can place several orders`,
  algorithmExplanation: "A primary key identifies exactly one row. Getting it wrong is the root of a whole family of bugs: joins that multiply rows, updates that touch more than intended, counts that double. The check is one line — compare the number of distinct values with the number of rows — and it is worth running on any column you are about to join on, because a key that is unique today may not stay that way.",
  steps: [
    { line: 7, text: "Test each candidate against the actual data." },
    { line: 9, text: "Distinct values equal to row count means it is a key." },
    { line: 10, text: "One passes, one fails." },
    { line: 12, text: "The reason is in the meaning of the data, not the data alone." },
  ],
  challenge: {
    title: "Composite Key",
    difficulty: "Beginner",
    description: "In a table of daily city sales, no single column is unique. Which pair of columns is the key, and how would you check?",
    hint: "Count distinct combinations, not distinct values."
  }
},

{
  id: 3405,
  title: "Granularity",
  category: "data-clarity",
  tag: "Clarity 5 • Granularity",
  description: "How fine the rows are, and the fact that you can always go coarser and never finer.",
  concepts: ["level of detail", "aggregation", "irreversibility"],
  codeExample: `daily = [("2026-03-01", 12), ("2026-03-02", 15), ("2026-03-03", 9),
         ("2026-03-04", 20), ("2026-03-05", 11)]

weekly_total = sum(value for _, value in daily)
print("daily rows:", len(daily))
print("rolled up to one week:", weekly_total)

print("\\nfrom the weekly total, can you recover Tuesday?")
print("  known: the week totalled", weekly_total)
print("  Tuesday could have been any value that fits -- the detail is gone")`,
  output: `daily rows: 5
rolled up to one week: 67

from the weekly total, can you recover Tuesday?
  known: the week totalled 67
  Tuesday could have been any value that fits -- the detail is gone`,
  algorithmExplanation: "Granularity is the level of detail a row represents: a transaction, a day, a month, a region. Aggregating is a one-way operation — once five daily numbers become one weekly number, the days cannot be recovered. That makes the choice of what to store different from the choice of what to report: store at the finest level you can afford, and aggregate when you present, because the reverse is impossible.",
  steps: [
    { line: 1, text: "Five rows at daily granularity." },
    { line: 4, text: "Rolling up is easy and always available." },
    { line: 8, text: "The reverse question has no answer." },
    { line: 10, text: "Aggregation destroys information permanently." },
  ],
  challenge: {
    title: "What to Keep",
    difficulty: "Intermediate",
    description: "Storage costs money and fine data is bulky. Name a question you could answer from daily rows but not from monthly ones.",
    hint: "Anything about within-month variation — weekends, spikes, a single bad day."
  }
},

{
  id: 3406,
  title: "Population and Sample",
  category: "data-clarity",
  tag: "Clarity 6 • Population and Sample",
  description: "Who you want to know about, versus who you actually measured.",
  concepts: ["population", "sample", "inference"],
  codeExample: `population = list(range(1, 1001))          # every customer, ids 1..1000
sample = population[::50]                  # every fiftieth one

print("population size:", len(population))
print("sample size:    ", len(sample))
print("sample mean id: ", sum(sample) / len(sample))
print("population mean:", sum(population) / len(population))

print("\\nthe sample is a stand-in; how good a stand-in depends on how it was chosen")`,
  output: `population size: 1000
sample size:     20
sample mean id:  476.0
population mean: 500.5

the sample is a stand-in; how good a stand-in depends on how it was chosen`,
  algorithmExplanation: "Almost every figure in analysis is computed from a sample and quoted about a population. The whole discipline of statistics exists to say how far the first can be trusted as an estimate of the second. The number that matters is not the sample size but the selection: a hundred people chosen at random say more about a population than ten thousand who happened to answer a survey.",
  steps: [
    { line: 1, text: "Who the question is actually about." },
    { line: 2, text: "Who was measured." },
    { line: 6, text: "The estimate, computed from the sample." },
    { line: 7, text: "The truth, which you usually cannot see." },
  ],
  challenge: {
    title: "Name the Population",
    difficulty: "Beginner",
    description: "A report says 'our users prefer dark mode'. Whose preference was measured, and whose is being claimed?",
    hint: "Those two groups are rarely the same, and the gap is the finding."
  }
},

{
  id: 3407,
  title: "Missing Values",
  category: "data-clarity",
  tag: "Clarity 7 • Missing Values",
  description: "Absent is not zero — and treating it as zero quietly changes every number downstream.",
  concepts: ["null", "absence", "propagation"],
  codeExample: `readings = [4.0, None, 6.0, None, 8.0]

present = [r for r in readings if r is not None]
as_zero = [0.0 if r is None else r for r in readings]

print("values recorded :", len(present), "of", len(readings))
print("mean, skipping  :", sum(present) / len(present))
print("mean, zero-filled:", sum(as_zero) / len(as_zero))

print("\\nsame data, two answers -- and only one of them was a decision")`,
  output: `values recorded : 3 of 5
mean, skipping  : 6.0
mean, zero-filled: 3.6

same data, two answers -- and only one of them was a decision`,
  algorithmExplanation: "A missing value means something was not recorded, which is different from a recorded zero. Filling with zero silently pulls averages down and makes gaps invisible; dropping rows silently changes which group you are describing. Neither is wrong in every case, and both are wrong when nobody decided. The first question is always why the value is missing — a sensor that failed, a question nobody answered, or a field that does not apply.",
  steps: [
    { line: 1, text: "Two of five readings were never recorded." },
    { line: 3, text: "One option: describe only what was measured." },
    { line: 4, text: "The other: assume absence means zero." },
    { line: 10, text: "The choice changes the number, so it has to be made deliberately." },
  ],
  challenge: {
    title: "Three Reasons",
    difficulty: "Beginner",
    description: "Give a case where zero-filling is right, one where dropping is right, and one where neither is.",
    hint: "Ask what the missingness itself is telling you."
  }
},

{
  id: 3408,
  title: "Duplicates",
  category: "data-clarity",
  tag: "Clarity 8 • Duplicates",
  description: "Repeated rows that inflate every total, and the difference between an exact copy and a real repeat.",
  concepts: ["deduplication", "keys", "double counting"],
  codeExample: `rows = [
    {"order_id": 1, "amount": 20},
    {"order_id": 2, "amount": 35},
    {"order_id": 1, "amount": 20},      # an exact copy: the import ran twice
    {"order_id": 3, "amount": 20},      # same amount, different order: genuine
]

print("raw total:", sum(r["amount"] for r in rows), "from", len(rows), "rows")

seen, unique = set(), []
for row in rows:
    if row["order_id"] not in seen:
        seen.add(row["order_id"])
        unique.append(row)

print("after deduplicating on order_id:", sum(r["amount"] for r in unique),
      "from", len(unique), "rows")`,
  output: `raw total: 95 from 4 rows
after deduplicating on order_id: 75 from 3 rows`,
  algorithmExplanation: "Duplicates usually arrive from a retried import, a join that fanned out, or an export run twice. Deduplicating on the whole row misses cases where one field differs, and deduplicating on the wrong column deletes genuine records — two orders of the same amount are not a duplicate. The right key is the one that identifies the thing, which is why this concept depends on knowing the primary key first.",
  steps: [
    { line: 4, text: "A real duplicate: the same order recorded twice." },
    { line: 5, text: "A different order that happens to match on amount." },
    { line: 12, text: "Deduplicate on the key, not on the values." },
    { line: 16, text: "The total falls by exactly the duplicated order." },
  ],
  challenge: {
    title: "Which Copy?",
    difficulty: "Beginner",
    description: "Two rows share a key but differ in one field. Which do you keep, and what would you need in the data to decide?",
    hint: "A timestamp usually decides it; without one, you cannot."
  }
},

{
  id: 3409,
  title: "Outliers",
  category: "data-clarity",
  tag: "Clarity 9 • Outliers",
  description: "Values far from the rest, which may be errors, may be the most important rows in the table, and are never both by default.",
  concepts: ["extremes", "robustness", "judgement"],
  codeExample: `import statistics

values = [21, 24, 22, 25, 23, 2400, 22]     # 2400: a typo, or a real bulk order?

mean = statistics.mean(values)
median = statistics.median(values)
print(f"mean   {mean:.1f}   median {median}")

without = [v for v in values if v < 1000]
print(f"without it, mean {statistics.mean(without):.1f}   median {statistics.median(without)}")

print("\\nremoving one row moved the mean by 340 and the median by 0.5")
print("which is the right answer depends on whether 2400 is real")`,
  output: `mean   362.4   median 23
without it, mean 22.8   median 22.5

removing one row moved the mean by 340 and the median by 0.5
which is the right answer depends on whether 2400 is real`,
  algorithmExplanation: "An outlier is a value far from the rest of the distribution. It might be a decimal point in the wrong place, or it might be the single largest customer you have — and the statistics cannot tell you which. What they can tell you is how much the answer depends on it: if removing one row moves the headline, that row deserves an explanation rather than a filter. Medians and trimmed means are robust to extremes; means are not.",
  steps: [
    { line: 3, text: "One value is a hundred times the others." },
    { line: 5, text: "The mean is dragged a long way by a single row." },
    { line: 9, text: "Removing it changes the mean substantially and the median barely at all." },
    { line: 13, text: "That is a question about the world, not about the numbers." },
  ],
  challenge: {
    title: "Investigate First",
    difficulty: "Intermediate",
    description: "Before removing an outlier, what two things would you check in the source data?",
    hint: "Whether it is plausible, and whether it is the only one of its kind."
  }
},

{
  id: 3410,
  title: "Type Coercion",
  category: "data-clarity",
  tag: "Clarity 10 • Type Coercion",
  description: "Numbers that arrived as text, and the quiet failures that follow when they are sorted or summed.",
  concepts: ["parsing", "text versus number", "validation"],
  codeExample: `raw = ["10", "9", "100", "7"]

print("sorted as text  :", sorted(raw))
print("sorted as number:", sorted(int(v) for v in raw))

messy = ["10", "1,200", "9.5", "n/a", ""]
def to_number(value):
    cleaned = value.replace(",", "").strip()
    try:
        return float(cleaned)
    except ValueError:
        return None

parsed = [to_number(v) for v in messy]
print("\\nparsed:", parsed)
print("usable values:", [p for p in parsed if p is not None])`,
  output: `sorted as text  : ['10', '100', '7', '9']
sorted as number: [7, 9, 10, 100]

parsed: [10.0, 1200.0, 9.5, None, None]
usable values: [10.0, 1200.0, 9.5]`,
  algorithmExplanation: "Data arriving from CSV, JSON or a form is text until something converts it. Left as text, 100 sorts before 9 and sums concatenate instead of adding — failures that produce plausible-looking wrong answers rather than errors. Conversion must also decide what to do with the values that will not convert: thousands separators, blank cells, 'n/a'. Returning None for those makes the problem visible instead of crashing or silently guessing.",
  steps: [
    { line: 3, text: "Text ordering puts 100 before 9." },
    { line: 4, text: "The same values, converted, sort correctly." },
    { line: 8, text: "Real data carries separators and whitespace." },
    { line: 16, text: "What could not be parsed is visible rather than guessed." },
  ],
  challenge: {
    title: "Silent Sum",
    difficulty: "Intermediate",
    description: "What does summing the text values give if the language concatenates instead of adding? Why is an exception better?",
    hint: "A crash is found in testing; a wrong total is found in a board meeting."
  }
},

{
  id: 3411,
  title: "Normalising Categories",
  category: "data-clarity",
  tag: "Clarity 11 • Normalising Categories",
  description: "The same category spelled five ways counts as five categories until you fix it.",
  concepts: ["canonical form", "grouping", "case and spacing"],
  codeExample: `raw = ["Erbil", "erbil", " Erbil ", "ERBIL", "Basra", "basra ", "Duhok"]

counts = {}
for city in raw:
    counts[city] = counts.get(city, 0) + 1
print("raw distinct values:", len(counts))

def canonical(value):
    return value.strip().title()

clean = {}
for city in raw:
    key = canonical(city)
    clean[key] = clean.get(key, 0) + 1
print("after normalising:  ", len(clean), "->", clean)`,
  output: `raw distinct values: 7
after normalising:   3 -> {'Erbil': 4, 'Basra': 2, 'Duhok': 1}`,
  algorithmExplanation: "Grouping compares values exactly, so trailing spaces and inconsistent capitalisation split one real category into several. The fix is a canonical form applied everywhere a category is read: trim, case-fold, and map known variants onto one spelling. Do it once at the point of ingest rather than in every query, and keep the mapping in the data rather than in a chain of replace calls nobody can audit.",
  steps: [
    { line: 1, text: "Three real cities, spelled seven ways." },
    { line: 6, text: "Grouping sees seven categories, not three." },
    { line: 8, text: "One canonical form, applied everywhere." },
    { line: 15, text: "Three categories, with the counts finally correct." },
  ],
  challenge: {
    title: "Beyond Case",
    difficulty: "Intermediate",
    description: "Add 'Hewlêr', the Kurdish name for Erbil. Why can case folding never solve that, and what will?",
    hint: "A mapping table of known aliases, maintained as data."
  }
},

{
  id: 3412,
  title: "Parsing Dates",
  category: "data-clarity",
  tag: "Clarity 12 • Parsing Dates",
  description: "A date as text cannot be compared or sorted correctly, and the ambiguous formats are the dangerous ones.",
  concepts: ["format", "ambiguity", "ISO 8601"],
  codeExample: `from datetime import date, datetime

texts = ["2026-03-09", "09/03/2026", "03/09/2026"]
print("as text, sorted:", sorted(texts))

iso = datetime.strptime(texts[0], "%Y-%m-%d").date()
day_first = datetime.strptime(texts[1], "%d/%m/%Y").date()
month_first = datetime.strptime(texts[2], "%m/%d/%Y").date()
print("\\nall three parse to:", iso, day_first, month_first)

print("but 03/09/2026 alone is ambiguous:")
print("  day-first  ->", datetime.strptime("03/09/2026", "%d/%m/%Y").date())
print("  month-first->", datetime.strptime("03/09/2026", "%m/%d/%Y").date())
print("difference in days:", (date(2026, 9, 3) - date(2026, 3, 9)).days)`,
  output: `as text, sorted: ['03/09/2026', '09/03/2026', '2026-03-09']

all three parse to: 2026-03-09 2026-03-09 2026-03-09
but 03/09/2026 alone is ambiguous:
  day-first  -> 2026-09-03
  month-first-> 2026-03-09
difference in days: 178`,
  algorithmExplanation: "Dates stored as text sort alphabetically, which only happens to be correct for the ISO format. Worse, slash-separated dates are genuinely ambiguous: 03/09/2026 is two different days depending on where the file came from, and no amount of inspection resolves it without knowing the source. Parse dates at the boundary, store them as dates, and write them as ISO 8601 whenever they have to become text again.",
  steps: [
    { line: 4, text: "Text sorting is only correct by accident." },
    { line: 6, text: "Parsing needs to be told the format." },
    { line: 11, text: "The same string, two valid readings." },
    { line: 14, text: "Nearly six months apart, from one ambiguous field." },
  ],
  challenge: {
    title: "Which Format?",
    difficulty: "Intermediate",
    description: "You receive a CSV of dates like 01/02/2026 from an unknown system. What would you look for in the file to decide?",
    hint: "Any value above 12 in one position settles it — and if there is none, you must ask."
  }
},

{
  id: 3413,
  title: "Validation Rules",
  category: "data-clarity",
  tag: "Clarity 13 • Validation Rules",
  description: "Checks a row must pass to be believed, run on arrival rather than discovered in a report.",
  concepts: ["constraints", "rejection", "early detection"],
  codeExample: `RULES = {
    "age between 0 and 120":       lambda r: 0 <= r["age"] <= 120,
    "signup before today":         lambda r: r["signup"] <= "2026-09-20",
    "email contains @":            lambda r: "@" in r["email"],
    "amount not negative":         lambda r: r["amount"] >= 0,
}
rows = [
    {"age": 34, "signup": "2025-01-04", "email": "omar@example.com", "amount": 20},
    {"age": 340, "signup": "2027-01-04", "email": "sara.example.com", "amount": -5},
]

for index, row in enumerate(rows):
    failed = [name for name, check in RULES.items() if not check(row)]
    print(f"row {index}: {'ok' if not failed else 'REJECTED'}")
    for name in failed:
        print("   failed:", name)`,
  output: `row 0: ok
row 1: REJECTED
   failed: age between 0 and 120
   failed: signup before today
   failed: email contains @
   failed: amount not negative`,
  algorithmExplanation: "A validation rule is a statement about what the data must be true of, written once and checked on every row as it arrives. Its value is timing: a rejected row is a ticket for whoever produced it, while the same bad row discovered three months later is a corrupted report and an unpleasant conversation. Rules also serve as documentation — they are the only place the implicit assumptions about a dataset get written down.",
  steps: [
    { line: 1, text: "Each rule is one statement that must hold for every row." },
    { line: 9, text: "One row breaking four rules at once." },
    { line: 13, text: "Collect every failure, not just the first." },
    { line: 16, text: "The report names the rule, so the fix is obvious." },
  ],
  challenge: {
    title: "Reject or Flag?",
    difficulty: "Intermediate",
    description: "Should a failing row be rejected outright or loaded with a flag? Give a case for each.",
    hint: "It depends on whether a partial dataset or a suspect one is worse for the decision it feeds."
  }
},

{
  id: 3414,
  title: "Data Dictionary",
  category: "data-clarity",
  tag: "Clarity 14 • Data Dictionary",
  description: "A written definition of every column, because a column name is not a definition.",
  concepts: ["documentation", "definitions", "ambiguity"],
  codeExample: `dictionary = {
    "active_users": "distinct users with at least one session in the last 28 days",
    "revenue":      "gross, before refunds, in USD, excluding tax",
    "signup_date":  "UTC date the account was created, not the first purchase",
}
for column, meaning in dictionary.items():
    print(f"{column:<14} {meaning}")

print("\\nwithout the definition, 'revenue' could be four different numbers:")
for variant in ("gross", "net of refunds", "net of tax", "net of both"):
    print("  -", variant)`,
  output: `active_users   distinct users with at least one session in the last 28 days
revenue        gross, before refunds, in USD, excluding tax
signup_date    UTC date the account was created, not the first purchase

without the definition, 'revenue' could be four different numbers:
  - gross
  - net of refunds
  - net of tax
  - net of both`,
  algorithmExplanation: "Two teams reporting revenue will produce two numbers, and the argument that follows is never about arithmetic. A data dictionary states, for each column, exactly what is counted, what is excluded, in what units and in which timezone. It costs an afternoon and settles the same question permanently — and the columns most worth defining are the ones whose names sound self-explanatory.",
  steps: [
    { line: 1, text: "One line per column, stating what it actually contains." },
    { line: 3, text: "Units, timezone and exclusions all belong in the definition." },
    { line: 9, text: "The ambiguity is not hypothetical." },
    { line: 10, text: "Four defensible numbers from one column name." },
  ],
  challenge: {
    title: "Define Three",
    difficulty: "Beginner",
    description: "Write dictionary entries for 'churn', 'session' and 'order_date'. Which was hardest, and why?",
    hint: "The ones with an implicit time window are always the hardest."
  }
},

{
  id: 3415,
  title: "Reproducibility",
  category: "data-clarity",
  tag: "Clarity 15 • Reproducibility",
  description: "Getting the same answer twice, which requires pinning the inputs as well as the code.",
  concepts: ["determinism", "snapshots", "seeds"],
  codeExample: `import random

def unreproducible(data):
    sample = random.sample(data, 3)          # a different sample each run
    return sum(sample) / len(sample)

def reproducible(data, seed):
    rng = random.Random(seed)
    sample = rng.sample(data, 3)
    return round(sum(sample) / len(sample), 2)

data = list(range(1, 21))
print("with a fixed seed, run 1:", reproducible(data, 7))
print("with a fixed seed, run 2:", reproducible(data, 7))
print("\\nthe other two things to pin:")
print("  - which version of the data was read")
print("  - what 'today' meant when the report ran")`,
  output: `with a fixed seed, run 1: 9.67
with a fixed seed, run 2: 9.67

the other two things to pin:
  - which version of the data was read
  - what 'today' meant when the report ran`,
  algorithmExplanation: "An analysis that cannot be rerun to the same number cannot be checked, and an unchecked number tends to be defended rather than verified. Three things drift: random choices, the data underneath, and the current date. Fix the first with a seed, the second by reading a dated snapshot rather than a live table, and the third by passing the reporting date in as a parameter instead of calling today().",
  steps: [
    { line: 3, text: "An unseeded sample differs on every run." },
    { line: 7, text: "A seeded generator gives the same sample every time." },
    { line: 14, text: "Identical to run 1, which is the point." },
    { line: 17, text: "A hidden call to today() quietly breaks reproducibility." },
  ],
  challenge: {
    title: "Rerun Last Quarter",
    difficulty: "Intermediate",
    description: "Someone asks you to reproduce a report from March. Which of the three would defeat you, and what would you change now?",
    hint: "The data is usually the one that has moved."
  }
},

{
  id: 3416,
  title: "SELECT and WHERE",
  category: "data-clarity",
  tag: "Clarity 16 • SELECT and WHERE",
  description: "Choosing which columns you want and which rows qualify — the two halves of every query.",
  concepts: ["projection", "filtering", "query"],
  codeExample: `import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE sales (city TEXT, month TEXT, amount INTEGER)")
db.executemany("INSERT INTO sales VALUES (?, ?, ?)", [
    ("Erbil", "2026-01", 310), ("Erbil", "2026-02", 355),
    ("Basra", "2026-01", 280), ("Basra", "2026-02", 265),
])

print("all columns, all rows :", db.execute("SELECT * FROM sales").fetchall())
print("two columns, all rows :", db.execute("SELECT city, amount FROM sales").fetchall())
print("two columns, some rows:",
      db.execute("SELECT city, amount FROM sales WHERE amount > 300").fetchall())`,
  output: `all columns, all rows : [('Erbil', '2026-01', 310), ('Erbil', '2026-02', 355), ('Basra', '2026-01', 280), ('Basra', '2026-02', 265)]
two columns, all rows : [('Erbil', 310), ('Erbil', 355), ('Basra', 280), ('Basra', 265)]
two columns, some rows: [('Erbil', 310), ('Erbil', 355)]`,
  algorithmExplanation: "A query answers two separate questions: which columns do you want to see, and which rows qualify. SELECT does the first and WHERE does the second, and confusing them is the source of a lot of confusion about why a result has the wrong shape. WHERE runs before any grouping or aggregation, which is why it can only refer to values that exist in a single row.",
  steps: [
    { line: 10, text: "No filter and no projection: everything." },
    { line: 11, text: "SELECT narrows the columns." },
    { line: 12, text: "WHERE narrows the rows." },
    { line: 13, text: "Two of four rows qualify." },
  ],
  challenge: {
    title: "Both at Once",
    difficulty: "Beginner",
    description: "Write a query returning only the month column, for Basra only. Which clause does each part of that sentence become?",
    hint: "One sentence, two clauses."
  }
},

{
  id: 3417,
  title: "GROUP BY",
  category: "data-clarity",
  tag: "Clarity 17 • GROUP BY",
  description: "Collapsing many rows into one per group, with an aggregate describing each group.",
  concepts: ["grouping", "aggregate", "collapsing"],
  codeExample: `import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE sales (city TEXT, month TEXT, amount INTEGER)")
db.executemany("INSERT INTO sales VALUES (?, ?, ?)", [
    ("Erbil", "2026-01", 310), ("Erbil", "2026-02", 355),
    ("Basra", "2026-01", 280), ("Basra", "2026-02", 265),
])

print("rows before:", len(db.execute("SELECT * FROM sales").fetchall()))
grouped = db.execute(
    "SELECT city, COUNT(*), SUM(amount), AVG(amount) FROM sales GROUP BY city").fetchall()
for city, count, total, average in grouped:
    print(f"{city:<6} rows {count}  total {total}  average {average:.1f}")`,
  output: `rows before: 4
Basra  rows 2  total 545  average 272.5
Erbil  rows 2  total 665  average 332.5`,
  algorithmExplanation: "GROUP BY turns many rows into one row per distinct value of the grouping column, and every other column in the SELECT must then be an aggregate — because there is no single answer for a column that varied within the group. This is the operation behind nearly every report: a table of transactions becomes a table of customers, or of days, or of regions, and the choice of grouping column is the choice of what the report is about.",
  steps: [
    { line: 10, text: "Four rows go in." },
    { line: 12, text: "One row per distinct city comes out." },
    { line: 13, text: "Each aggregate describes the whole group." },
    { line: 14, text: "The month column is gone, because it varied within each group." },
  ],
  challenge: {
    title: "Group the Other Way",
    difficulty: "Intermediate",
    description: "Group by month instead of city. Same data, different report — what question does each one answer?",
    hint: "The grouping column is the subject of the report."
  }
},

{
  id: 3418,
  title: "Inner Join",
  category: "data-clarity",
  tag: "Clarity 18 • Inner Join",
  description: "Combining two tables on a shared key, keeping only the rows that matched.",
  concepts: ["key", "matching", "exclusion"],
  codeExample: `import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE customers (id INTEGER, name TEXT)")
db.execute("CREATE TABLE orders (customer_id INTEGER, amount INTEGER)")
db.executemany("INSERT INTO customers VALUES (?, ?)", [(1, "omar"), (2, "sara"), (3, "dilan")])
db.executemany("INSERT INTO orders VALUES (?, ?)", [(1, 20), (1, 35), (2, 15), (9, 99)])

join_clause = "JOIN orders o ON o.customer_id = c.id"
joined = db.execute("SELECT c.name, o.amount FROM customers c " + join_clause).fetchall()
print("joined rows:", joined)
print("\\ncustomers: 3, orders: 4, joined: %d" % len(joined))
print("dilan has no orders and order 9 has no customer -- both disappear")`,
  output: `joined rows: [('omar', 20), ('omar', 35), ('sara', 15)]

customers: 3, orders: 4, joined: 3
dilan has no orders and order 9 has no customer -- both disappear`,
  algorithmExplanation: "An inner join keeps a row only when the key matches on both sides. That is often what you want and is also the most common silent data loss in analysis: customers with no orders vanish, and orders whose customer record is missing vanish too, so a count taken after the join is smaller than either table and nothing says so. Always compare the row count before and after.",
  steps: [
    { line: 7, text: "One order references a customer that does not exist." },
    { line: 9, text: "Rows are kept only where the key matches on both sides." },
    { line: 11, text: "Three rows survive out of four orders." },
    { line: 13, text: "Two kinds of row are dropped, and neither is reported." },
  ],
  challenge: {
    title: "Count Before and After",
    difficulty: "Intermediate",
    description: "Write the check you would run after any join to detect silent loss. What two numbers do you compare?",
    hint: "Rows in the left table, and rows in the result."
  }
},

{
  id: 3419,
  title: "Left Join",
  category: "data-clarity",
  tag: "Clarity 19 • Left Join",
  description: "Keeping every row from the left table, with nulls where the right side had no match.",
  concepts: ["preservation", "null", "missing match"],
  codeExample: `import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE customers (id INTEGER, name TEXT)")
db.execute("CREATE TABLE orders (customer_id INTEGER, amount INTEGER)")
db.executemany("INSERT INTO customers VALUES (?, ?)", [(1, "omar"), (2, "sara"), (3, "dilan")])
db.executemany("INSERT INTO orders VALUES (?, ?)", [(1, 20), (1, 35), (2, 15)])

join_clause = "LEFT JOIN orders o ON o.customer_id = c.id"
rows = db.execute("SELECT c.name, o.amount FROM customers c " + join_clause).fetchall()
for name, amount in rows:
    print(f"{name:<6} {amount if amount is not None else 'no orders'}")

print("\\ncustomers with no orders are exactly what a retention question needs")`,
  output: `omar   20
omar   35
sara   15
dilan  no orders

customers with no orders are exactly what a retention question needs`,
  algorithmExplanation: "A left join keeps every row from the left table whether or not the right side matched, filling the missing columns with null. That matters because the unmatched rows are often the interesting ones: customers who never ordered, products never sold, users who never returned. Beware of filtering on a right-side column afterwards — a WHERE on the right table silently turns a left join back into an inner one.",
  steps: [
    { line: 9, text: "Every customer survives, matched or not." },
    { line: 11, text: "Dilan appears with a null amount." },
    { line: 12, text: "Null means no matching row, not zero." },
    { line: 14, text: "The unmatched rows are often the point of the query." },
  ],
  challenge: {
    title: "Undo It By Accident",
    difficulty: "Intermediate",
    description: "Add `WHERE o.amount > 0` to the left join. What happens to Dilan, and why is that surprising?",
    hint: "A null fails every comparison, so the row is filtered out."
  }
},

{
  id: 3420,
  title: "Join Fan-Out",
  category: "data-clarity",
  tag: "Clarity 20 • Join Fan-Out",
  description: "Joining on a non-unique key multiplies rows, and every sum taken afterwards is wrong.",
  concepts: ["cardinality", "duplication", "double counting"],
  codeExample: `import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE orders (id INTEGER, customer TEXT, total INTEGER)")
db.execute("CREATE TABLE items (order_id INTEGER, product TEXT)")
db.executemany("INSERT INTO orders VALUES (?, ?, ?)", [(1, "omar", 100), (2, "sara", 50)])
db.executemany("INSERT INTO items VALUES (?, ?)",
               [(1, "mug"), (1, "pen"), (1, "book"), (2, "lamp")])

print("true total:", db.execute("SELECT SUM(total) FROM orders").fetchone()[0])
join_clause = "JOIN items i ON i.order_id = o.id"
inflated = db.execute("SELECT SUM(o.total) FROM orders o " + join_clause).fetchone()[0]
print("after joining items:", inflated)
print("\\norder 1 has three items, so its 100 was counted three times")`,
  output: `true total: 150
after joining items: 350

order 1 has three items, so its 100 was counted three times`,
  algorithmExplanation: "A join on a one-to-many relationship repeats the one side once per match. That is correct behaviour and it is a trap: any sum of a left-side column after such a join counts it once per matching row. The fix is to aggregate before joining, or to sum a column that belongs to the many side. The warning sign is a total that grew after a join, which should never happen without an explanation.",
  steps: [
    { line: 7, text: "Order 1 has three items; order 2 has one." },
    { line: 10, text: "The correct answer, before any join." },
    { line: 11, text: "The join repeats each order once per item." },
    { line: 14, text: "The total is inflated by exactly the fan-out." },
  ],
  challenge: {
    title: "Two Fixes",
    difficulty: "Advanced",
    description: "Aggregate the items first, or sum a different column. Write both, and say which you would prefer in a report.",
    hint: "One changes the query shape; the other changes what you are measuring."
  }
},

{
  id: 3421,
  title: "Long and Wide",
  category: "data-clarity",
  tag: "Clarity 21 • Long and Wide",
  description: "The same data laid out two ways: one row per observation, or one column per category.",
  concepts: ["pivot", "layout", "readability"],
  codeExample: `long = [("Erbil", "2026-01", 310), ("Erbil", "2026-02", 355),
        ("Basra", "2026-01", 280), ("Basra", "2026-02", 265)]

months = sorted({month for _, month, _ in long})
cities = sorted({city for city, _, _ in long})
lookup = {(city, month): value for city, month, value in long}

print("long form:", len(long), "rows")
print(f"{'city':<8}" + "".join(f"{m:>9}" for m in months))
for city in cities:
    print(f"{city:<8}" + "".join(f"{lookup[(city, m)]:>9}" for m in months))
print("\\nwide form:", len(cities), "rows, one column per month")`,
  output: `long form: 4 rows
city      2026-01  2026-02
Basra         280      265
Erbil         310      355

wide form: 2 rows, one column per month`,
  algorithmExplanation: "Long form has one row per observation and is what code wants: filtering, grouping and joining all work without knowing what the categories are. Wide form has one column per category and is what people want to read, because a table of cities against months is legible at a glance. Convert at the last moment, for display, and keep the stored data long — adding a month should add rows, not columns.",
  steps: [
    { line: 1, text: "Four rows, one per observation." },
    { line: 6, text: "Pivoting is a lookup by the two category values." },
    { line: 10, text: "Two rows out, one per city." },
    { line: 12, text: "The same numbers, arranged for a reader instead of for code." },
  ],
  challenge: {
    title: "Pivot the Other Way",
    difficulty: "Intermediate",
    description: "Produce the table with months as rows and cities as columns. What stays the same, and what does the reader notice differently?",
    hint: "The numbers are identical; the comparison the eye makes is not."
  }
},

{
  id: 3422,
  title: "Mean",
  category: "data-clarity",
  tag: "Clarity 22 • Mean",
  description: "The balance point of a set of numbers, which every value influences and extremes influence most.",
  concepts: ["average", "sensitivity", "total over count"],
  codeExample: `import statistics

salaries = [28_000, 31_000, 33_000, 35_000, 36_000]
print("mean:", statistics.mean(salaries))

with_founder = salaries + [900_000]
print("mean with one more person:", round(statistics.mean(with_founder)))

print("\\nnobody in the second group earns anything near that mean:")
print(" ", sorted(with_founder))`,
  output: `mean: 32600
mean with one more person: 177167

nobody in the second group earns anything near that mean:
  [28000, 31000, 33000, 35000, 36000, 900000]`,
  algorithmExplanation: "The mean is the total divided by the count, which makes it the right summary when you care about totals — budgets, capacity, revenue per user. Its weakness is that every value pulls on it in proportion to its size, so one extreme value moves it a long way and the result can describe nobody in the data. That is not a flaw to be corrected; it is a reason to check the shape of the distribution before quoting one number.",
  steps: [
    { line: 3, text: "Five similar values." },
    { line: 4, text: "A mean that describes the group well." },
    { line: 6, text: "One value far outside the rest." },
    { line: 7, text: "The mean is now higher than five of the six values." },
  ],
  challenge: {
    title: "When Is It Right?",
    difficulty: "Beginner",
    description: "Give a question where the mean is clearly the right summary despite an extreme value.",
    hint: "Anything where the total is what matters — payroll, for instance."
  }
},

{
  id: 3423,
  title: "Median",
  category: "data-clarity",
  tag: "Clarity 23 • Median",
  description: "The middle value when sorted, which ignores how extreme the extremes are.",
  concepts: ["middle", "robustness", "typical value"],
  codeExample: `import statistics

salaries = [28_000, 31_000, 33_000, 35_000, 36_000, 900_000]

print("sorted:", sorted(salaries))
print("mean  :", round(statistics.mean(salaries)))
print("median:", round(statistics.median(salaries)))

print("\\nchange the top value to 9,000,000 and see what moves:")
extreme = salaries[:-1] + [9_000_000]
print("mean  :", round(statistics.mean(extreme)))
print("median:", round(statistics.median(extreme)))`,
  output: `sorted: [28000, 31000, 33000, 35000, 36000, 900000]
mean  : 177167
median: 34000

change the top value to 9,000,000 and see what moves:
mean  : 1527167
median: 34000`,
  algorithmExplanation: "The median is the value with half the data below it and half above. Because it depends only on the order, not on the magnitudes, an extreme value can be made ten times larger without moving it at all. That makes it the honest summary for skewed quantities — incomes, house prices, response times — where the mean says more about the tail than about a typical case.",
  steps: [
    { line: 5, text: "The median is a position, so sorting is the whole computation." },
    { line: 7, text: "Half above, half below." },
    { line: 10, text: "Multiply the largest value tenfold." },
    { line: 12, text: "The median does not move at all." },
  ],
  challenge: {
    title: "Report Both",
    difficulty: "Beginner",
    description: "A dashboard has room for one number about response times. Which do you show, and what do you lose?",
    hint: "The median describes the typical request; the mean is the one that notices the slow tail."
  }
},

{
  id: 3424,
  title: "Skew",
  category: "data-clarity",
  tag: "Clarity 24 • Skew",
  description: "A distribution with a long tail on one side, where the mean and median separate and the gap tells you which.",
  concepts: ["tail", "asymmetry", "diagnosis"],
  codeExample: `import statistics

symmetric = [10, 11, 12, 13, 14, 15, 16]
right_tail = [10, 11, 12, 13, 14, 15, 90]

for name, values in [("symmetric", symmetric), ("right tail", right_tail)]:
    mean = statistics.mean(values)
    median = statistics.median(values)
    direction = "mean above median" if mean > median else "mean at or below median"
    print(f"{name:<11} mean {mean:6.1f}  median {median:5.1f}  -> {direction}")

print("\\nthe gap between them is the quickest test for skew there is")`,
  output: `symmetric   mean   13.0  median  13.0  -> mean at or below median
right tail  mean   23.6  median  13.0  -> mean above median

the gap between them is the quickest test for skew there is`,
  algorithmExplanation: "In a symmetric distribution the mean and the median coincide. When a long tail stretches to the right — as it does for income, session length, basket size and most counts — the mean is pulled towards the tail and the median is not, so the mean ends up larger. Comparing the two is a one-line diagnosis, and it tells you immediately whether a single average is safe to quote.",
  steps: [
    { line: 3, text: "No tail: the two summaries agree." },
    { line: 4, text: "One long tail to the right." },
    { line: 9, text: "The direction of the gap names the skew." },
    { line: 12, text: "Two numbers you already have." },
  ],
  challenge: {
    title: "Name Three",
    difficulty: "Intermediate",
    description: "Give three real quantities that are skewed right, and one that is skewed left.",
    hint: "Anything bounded below at zero with no ceiling tends to skew right."
  }
},

{
  id: 3425,
  title: "Standard Deviation",
  category: "data-clarity",
  tag: "Clarity 25 • Standard Deviation",
  description: "How spread out the values are, in the same units as the data itself.",
  concepts: ["spread", "variance", "same units"],
  codeExample: `import statistics

steady = [50, 51, 49, 50, 50]
erratic = [10, 90, 50, 20, 80]

for name, values in [("steady", steady), ("erratic", erratic)]:
    print(f"{name:<8} mean {statistics.mean(values):5.1f}  "
          f"stdev {statistics.stdev(values):6.2f}  range {min(values)}-{max(values)}")

print("\\nidentical means, completely different experiences")
print("a delivery time of 50 minutes means one thing in the first case")`,
  output: `steady   mean  50.0  stdev   0.71  range 49-51
erratic  mean  50.0  stdev  35.36  range 10-90

identical means, completely different experiences
a delivery time of 50 minutes means one thing in the first case`,
  algorithmExplanation: "Two datasets can share a mean and be nothing alike. The standard deviation measures the typical distance from the mean, in the original units, so a delivery time with a mean of 50 and a deviation of 1 is a promise while the same mean with a deviation of 30 is a lottery. It is the square root of the variance precisely so the number can be read in minutes rather than minutes squared.",
  steps: [
    { line: 3, text: "Values clustered tightly around the mean." },
    { line: 4, text: "The same mean, spread across the whole range." },
    { line: 8, text: "One number for how far values typically sit from the mean." },
    { line: 10, text: "The mean alone would have hidden this entirely." },
  ],
  challenge: {
    title: "Which Do You Promise?",
    difficulty: "Intermediate",
    description: "You must publish a delivery promise. Would you rather reduce the mean by 5 minutes or the deviation by 5 minutes?",
    hint: "Think about which one customers actually complain about."
  }
},

{
  id: 3426,
  title: "Percentiles",
  category: "data-clarity",
  tag: "Clarity 26 • Percentiles",
  description: "The value below which a given share of the data falls — which is how tail behaviour gets measured.",
  concepts: ["quantile", "p95", "tail"],
  codeExample: `import statistics

latencies = [90, 95, 100, 105, 110, 115, 120, 130, 145, 900]   # milliseconds

cuts = statistics.quantiles(latencies, n=100, method="inclusive")
print("mean  :", round(statistics.mean(latencies), 1))
print("median:", round(statistics.median(latencies), 1))
print("p90   :", round(cuts[89], 1))
print("p99   :", round(cuts[98], 1))

print("\\nhalf of requests are under 112ms and one in ten is far worse")`,
  output: `mean  : 191
median: 112.5
p90   : 220.5
p99   : 832.0

half of requests are under 112ms and one in ten is far worse`,
  algorithmExplanation: "A percentile answers the question a user actually experiences: how bad is it for the unlucky ones? The median is the fiftieth percentile and describes a typical request; the ninety-fifth and ninety-ninth describe the requests that generate complaints. Service targets are written in percentiles rather than averages for exactly this reason — an average hides the tail, and the tail is the part people remember.",
  steps: [
    { line: 3, text: "Nine ordinary requests and one very slow one." },
    { line: 5, text: "Cut points at every percent of the distribution." },
    { line: 8, text: "Ninety percent of requests are faster than this." },
    { line: 9, text: "The tail, which the mean and median both understate." },
  ],
  challenge: {
    title: "Write a Target",
    difficulty: "Intermediate",
    description: "Turn 'the site should feel fast' into a measurable target using a percentile. Why not use the mean?",
    hint: "A mean can be met while one request in twenty times out."
  }
},

{
  id: 3427,
  title: "Distribution",
  category: "data-clarity",
  tag: "Clarity 27 • Distribution",
  description: "The shape of the whole column, which summaries compress and sometimes hide entirely.",
  concepts: ["shape", "histogram", "summary loss"],
  codeExample: `import statistics

values = [1, 1, 1, 1, 2, 9, 10, 10, 10, 10]

print("mean:", statistics.mean(values), " median:", statistics.median(values))

buckets = {}
for value in values:
    key = (value - 1) // 3
    buckets[key] = buckets.get(key, 0) + 1
for key in range(max(buckets) + 1):
    low, high = key * 3 + 1, key * 3 + 3
    print(f"{low:>3}-{high:<3} {'#' * buckets.get(key, 0)}")

print("\\nthe mean of 5.5 describes none of these rows")`,
  output: `mean: 5.5  median: 5.5
  1-3   #####
  4-6   
  7-9   #
 10-12  ####

the mean of 5.5 describes none of these rows`,
  algorithmExplanation: "Every summary throws information away, and the mean throws away the most. A column with two clusters and nothing in the middle has a mean sitting in the empty space between them — a number that describes no observation at all. Looking at the shape first, even as a ten-line text histogram, reveals bimodality, boundaries and clipping that no pair of summary statistics would show.",
  steps: [
    { line: 3, text: "Two clusters, and a gap between them." },
    { line: 5, text: "Both summaries land in the gap." },
    { line: 11, text: "The shape, including the empty band in the middle." },
    { line: 15, text: "Which is exactly what the histogram shows and the mean hides." },
  ],
  challenge: {
    title: "Find the Cause",
    difficulty: "Intermediate",
    description: "Two clusters usually mean two populations mixed together. What column would you group by to separate them?",
    hint: "Something about the rows differs systematically — find it and the bimodality disappears."
  }
},

{
  id: 3428,
  title: "Correlation",
  category: "data-clarity",
  tag: "Clarity 28 • Correlation",
  description: "A number between -1 and 1 saying how closely two columns move together in a straight line.",
  concepts: ["association", "direction", "strength"],
  codeExample: `import statistics

hours = [1, 2, 3, 4, 5, 6]
score = [52, 58, 66, 71, 78, 85]
temp = [30, 28, 28, 29, 31, 28]
reverse = [85, 78, 71, 66, 58, 52]

for name, other in [("score", score), ("temperature", temp), ("reversed score", reverse)]:
    r = statistics.correlation(hours, other)
    print(f"hours vs {name:<15} r = {r:+.3f}")

print("\\n+1 is a perfect rise, -1 a perfect fall, 0 no straight-line relationship")`,
  output: `hours vs score           r = +0.999
hours vs temperature     r = +0.000
hours vs reversed score  r = -0.999

+1 is a perfect rise, -1 a perfect fall, 0 no straight-line relationship`,
  algorithmExplanation: "Correlation measures how well two columns track each other along a straight line: the sign gives the direction and the magnitude gives the strength. It is scale-free, so it can compare relationships measured in different units. Two limits are worth remembering — it sees only straight lines, so a strong curved relationship can score near zero, and it is badly distorted by a single outlier.",
  steps: [
    { line: 3, text: "One column to compare everything against." },
    { line: 9, text: "One number for each pairing." },
    { line: 8, text: "Strong positive, near zero, strong negative." },
    { line: 12, text: "The scale is fixed regardless of the units." },
  ],
  challenge: {
    title: "Break It",
    difficulty: "Intermediate",
    description: "Compute the correlation of x with x squared over the range -5 to 5. Why is it near zero despite a perfect relationship?",
    hint: "Correlation only sees straight lines."
  }
},

{
  id: 3429,
  title: "Correlation Is Not Causation",
  category: "data-clarity",
  tag: "Clarity 29 • Correlation Is Not Causation",
  description: "Two columns moving together permits at least four explanations, and only one of them is cause.",
  concepts: ["confounding", "reverse causation", "coincidence"],
  codeExample: `import statistics

month = [1, 2, 3, 4, 5, 6, 7, 8]
ice_cream = [10, 14, 22, 35, 48, 62, 70, 66]
drownings = [1, 1, 2, 3, 5, 7, 8, 7]

print("correlation:", round(statistics.correlation(ice_cream, drownings), 3))

explanations = [
    "ice cream causes drowning",
    "drowning causes ice cream sales",
    "both are driven by summer temperature (a confounder)",
    "coincidence in a short series",
]
confounded = explanations[2]
for explanation in explanations:
    print(" possible:", explanation)
print("\\nthe correlation is consistent with all four")
print("the one that actually applies here:", confounded)`,
  output: `correlation: 0.994
 possible: ice cream causes drowning
 possible: drowning causes ice cream sales
 possible: both are driven by summer temperature (a confounder)
 possible: coincidence in a short series

the correlation is consistent with all four
the one that actually applies here: both are driven by summer temperature (a confounder)`,
  algorithmExplanation: "A correlation constrains almost nothing about causation. Either variable could cause the other, a third variable could cause both, or the pattern could be chance — and the data alone cannot distinguish them. Establishing cause needs either an experiment, where the supposed cause is assigned rather than observed, or an argument that rules the alternatives out. Naming the confounder explicitly is usually the fastest way to see which explanation is really in play.",
  steps: [
    { line: 4, text: "One column rising through the year." },
    { line: 5, text: "Another column rising alongside it." },
    { line: 7, text: "A strong correlation, honestly computed." },
    { line: 15, text: "The explanation that actually applies here -- and the data cannot tell you that." },
  ],
  challenge: {
    title: "Find the Confounder",
    difficulty: "Intermediate",
    description: "Users of a premium feature retain better than others. Name the confounder before concluding the feature causes retention.",
    hint: "Who chooses to use a premium feature in the first place?"
  }
},

{
  id: 3430,
  title: "Sampling",
  category: "data-clarity",
  tag: "Clarity 30 • Sampling",
  description: "Measuring a part to describe the whole, which works only if every member could have been chosen.",
  concepts: ["random selection", "estimate", "coverage"],
  codeExample: `import random, statistics

population = [10] * 900 + [100] * 100          # mean is 19
truth = statistics.mean(population)
rng = random.Random(16)

for size in (10, 50, 250):
    estimate = statistics.mean(rng.sample(population, size))
    print(f"sample of {size:>3}: mean {estimate:6.2f}   off by {abs(estimate - truth):5.2f}")

print("\\ntrue population mean:", truth)
print("the error shrinks as the sample grows, and never reaches zero")`,
  output: `sample of  10: mean  10.00   off by  9.00
sample of  50: mean  17.20   off by  1.80
sample of 250: mean  18.64   off by  0.36

true population mean: 19
the error shrinks as the sample grows, and never reaches zero`,
  algorithmExplanation: "A random sample is an estimate, and its error shrinks as the sample grows — roughly with the square root, so four times the data halves the error. What matters more than size is that the selection was random with respect to what you are measuring. A biased sample does not improve with size at all: a million responses from people who chose to respond still describe only the people who chose to respond.",
  steps: [
    { line: 3, text: "A known population, so the truth is visible." },
    { line: 8, text: "Every member had an equal chance of selection." },
    { line: 7, text: "Three sample sizes, three estimates." },
    { line: 12, text: "Error shrinks with size but never reaches zero." },
  ],
  challenge: {
    title: "Four Times the Data",
    difficulty: "Intermediate",
    description: "Error falls with the square root of the sample size. How much data do you need to halve your error?",
    hint: "Work out what happens to the square root when you multiply n by four."
  }
},

{
  id: 3431,
  title: "Sampling Bias",
  category: "data-clarity",
  tag: "Clarity 31 • Sampling Bias",
  description: "A sample that systematically misses part of the population, which more data cannot fix.",
  concepts: ["self-selection", "coverage", "irreducible error"],
  codeExample: `import statistics

# Satisfaction 1-10. Angry customers answer surveys; quiet ones rarely do.
GROUPS = [("happy", 9, 100, 0.10), ("quiet", 7, 800, 0.02), ("angry", 1, 100, 0.80)]

def population(scale):
    return [score for _, score, count, _ in GROUPS for _ in range(count * scale)]

def responses(scale):
    return [score for _, score, count, rate in GROUPS
            for _ in range(int(count * scale * rate))]

for scale in (1, 10, 100):
    got = responses(scale)
    print(f"{len(got):>5} responses -> survey mean {statistics.mean(got):.2f}")

print("\\ntrue population mean:", round(statistics.mean(population(1)), 2))
print("a hundred times the responses, and exactly the same wrong answer")`,
  output: `  106 responses -> survey mean 2.66
 1060 responses -> survey mean 2.66
10600 responses -> survey mean 2.66

true population mean: 6.6
a hundred times the responses, and exactly the same wrong answer`,
  algorithmExplanation: "Bias is a systematic gap between who you measured and who you meant to measure, and it does not shrink with sample size — only the noise does. Here the people with strong opinions answer and the majority does not, so the survey mean sits far from the truth no matter how many responses arrive. The only fixes are to change how the sample is drawn, or to weight the responses by how under-represented each group is.",
  steps: [
    { line: 4, text: "The quiet group is most of the population and answers least." },
    { line: 9, text: "Each group answers at its own fixed rate, whatever the population size." },
    { line: 13, text: "Ten and a hundred times the responses." },
    { line: 18, text: "The gap is bias, not noise, so sample size does not close it." },
  ],
  challenge: {
    title: "Weight It",
    difficulty: "Advanced",
    description: "You know the quiet group is 80% of customers. How would you reweight the responses, and what does that assume?",
    hint: "It assumes the quiet people who did answer resemble the ones who did not."
  }
},

{
  id: 3432,
  title: "Rate versus Count",
  category: "data-clarity",
  tag: "Clarity 32 • Rate versus Count",
  description: "A raw count answers a different question from a rate, and the denominator is where the meaning lives.",
  concepts: ["denominator", "comparison", "normalisation"],
  codeExample: `regions = [("Erbil", 240, 1_200), ("Basra", 180, 600), ("Duhok", 90, 300)]

print(f"{'region':<8}{'complaints':>11}{'orders':>8}{'rate':>8}")
for name, complaints, orders in regions:
    print(f"{name:<8}{complaints:>11}{orders:>8}{complaints / orders:>8.1%}")

print("\\nby count, Erbil looks worst")
print("by rate,  Erbil is the best of the three")`,
  output: `region   complaints  orders    rate
Erbil           240    1200   20.0%
Basra           180     600   30.0%
Duhok            90     300   30.0%

by count, Erbil looks worst
by rate,  Erbil is the best of the three`,
  algorithmExplanation: "Counts measure volume and rates measure intensity, and comparing groups of different sizes with counts alone reliably points at the largest group. The denominator is the whole argument: complaints per order, incidents per thousand hours, deaths per capita. Whenever a comparison surprises you, the first question is what the numbers were divided by — and the second is whether they were divided at all.",
  steps: [
    { line: 1, text: "Three regions of very different sizes." },
    { line: 5, text: "The rate divides the count by the size of the group." },
    { line: 7, text: "Erbil has the most complaints because it has the most orders." },
    { line: 8, text: "The same data, and the ranking reverses." },
  ],
  challenge: {
    title: "Pick the Denominator",
    difficulty: "Beginner",
    description: "For 'which shift has the most accidents?', name two possible denominators that would give different answers.",
    hint: "Hours worked and people on shift are not the same thing."
  }
},

{
  id: 3433,
  title: "Baseline",
  category: "data-clarity",
  tag: "Clarity 33 • Baseline",
  description: "The number you compare against, without which a figure means nothing at all.",
  concepts: ["comparison", "context", "reference"],
  codeExample: `this_month = 3_400

contexts = {
    "last month":            3_250,
    "same month last year":  4_100,
    "the monthly average":   3_380,
    "the target":            3_800,
}
for name, value in contexts.items():
    change = (this_month - value) / value
    verdict = "up" if change > 0 else "down"
    print(f"vs {name:<22} {value:>6}  {verdict} {abs(change):.1%}")

print("\\none number, four honest headlines -- the baseline chooses the story")`,
  output: `vs last month               3250  up 4.6%
vs same month last year     4100  down 17.1%
vs the monthly average      3380  up 0.6%
vs the target               3800  down 10.5%

one number, four honest headlines -- the baseline chooses the story`,
  algorithmExplanation: "A figure on its own carries no information: 3,400 is good or bad only next to something. Choosing the baseline is therefore the most consequential editorial decision in any report, and choosing it after seeing the data is how honest numbers become misleading ones. Fix the baseline in advance, state it beside the figure, and prefer several comparisons to one flattering choice.",
  steps: [
    { line: 1, text: "One figure, with no context attached." },
    { line: 3, text: "Four legitimate things to compare it against." },
    { line: 10, text: "The same figure, measured four different ways." },
    { line: 14, text: "Each comparison is true; only one gets printed." },
  ],
  challenge: {
    title: "Write the Headline",
    difficulty: "Beginner",
    description: "You want to report growth. Which baseline do you pick, and what would an honest report show alongside it?",
    hint: "Showing every comparison is what stops the choice from being a decision."
  }
},

{
  id: 3434,
  title: "Cohort",
  category: "data-clarity",
  tag: "Clarity 34 • Cohort",
  description: "Grouping people by when they joined, so that groups of different ages are never compared at the same point.",
  concepts: ["joined-when", "like for like", "age"],
  codeExample: `signups = {"2026-01": 100, "2026-02": 100, "2026-03": 100}
still_active = {"2026-01": 42, "2026-02": 61, "2026-03": 88}

print("naive: active users as a share of all signups")
total_active = sum(still_active.values())
print(f"  {total_active} of {sum(signups.values())} = {total_active / sum(signups.values()):.0%}")

print("\\nby cohort, with each cohort's age:")
for age, month in enumerate(sorted(signups), start=1):
    months_old = 4 - age
    print(f"  {month}: {still_active[month]:>3}% still active after {months_old} month(s)")`,
  output: `naive: active users as a share of all signups
  191 of 300 = 64%

by cohort, with each cohort's age:
  2026-01:  42% still active after 3 month(s)
  2026-02:  61% still active after 2 month(s)
  2026-03:  88% still active after 1 month(s)`,
  algorithmExplanation: "A blended figure mixes people who joined last week with people who joined two years ago, so it moves whenever the mix of new and old changes — even if nothing about behaviour changed. A cohort is a group defined by when it started, and comparing cohorts at the same age removes that confusion. Every retention, churn and lifetime-value question is a cohort question underneath.",
  steps: [
    { line: 1, text: "Three groups, each defined by when it joined." },
    { line: 5, text: "The blended number averages across three different ages." },
    { line: 9, text: "Each cohort is a different age today." },
    { line: 11, text: "Now the decline with age is visible, and comparable." },
  ],
  challenge: {
    title: "The Growing Company",
    difficulty: "Intermediate",
    description: "Signups double every month and the blended active share rises. Has retention improved?",
    hint: "A rising share of new users lifts the blend on its own."
  }
},

{
  id: 3435,
  title: "Retention",
  category: "data-clarity",
  tag: "Clarity 35 • Retention",
  description: "The share of a cohort still doing the thing after a given time, which needs a definition before a number.",
  concepts: ["cohort", "window", "definition"],
  codeExample: `cohort = ["u1", "u2", "u3", "u4", "u5", "u6", "u7", "u8", "u9", "u10"]
active_in = {
    1: {"u1", "u2", "u3", "u4", "u5", "u6", "u7"},
    2: {"u1", "u2", "u3", "u5"},
    3: {"u1", "u2", "u3", "u4"},
}
for month, users in active_in.items():
    print(f"month {month}: {len(users):>2}/{len(cohort)} = {len(users) / len(cohort):.0%}")

returned = active_in[3] - active_in[2]
print("\\ndefinition matters: 'active in month 3' is not 'active every month'")
print("active in month 3 but absent in month 2:", sorted(returned) or "none")
print("months 2 and 3 are both 40%, and they are not the same four people")`,
  output: `month 1:  7/10 = 70%
month 2:  4/10 = 40%
month 3:  4/10 = 40%

definition matters: 'active in month 3' is not 'active every month'
active in month 3 but absent in month 2: ['u4']
months 2 and 3 are both 40%, and they are not the same four people`,
  algorithmExplanation: "Retention is a cohort's survival curve, and the number is meaningless without three decisions written down: which cohort, what counts as active, and over what window. 'Active in month three' and 'active in every month so far' give different curves from the same data. The shape matters more than any single point — a curve that flattens has found its audience, and one that keeps falling has not.",
  steps: [
    { line: 1, text: "One cohort, fixed at the start." },
    { line: 7, text: "The denominator stays the original cohort size, always." },
    { line: 10, text: "Someone absent one month may return the next." },
    { line: 11, text: "Two defensible definitions, two different curves." },
  ],
  challenge: {
    title: "Flat or Falling",
    difficulty: "Intermediate",
    description: "Months 2 and 3 are both 40%. What does a curve that flattens tell you that a falling one does not?",
    hint: "A flat tail means a core of users who keep coming back."
  }
},

{
  id: 3436,
  title: "Survivorship Bias",
  category: "data-clarity",
  tag: "Clarity 36 • Survivorship Bias",
  description: "Studying only what is still here, and drawing a conclusion the missing cases would have reversed.",
  concepts: ["missing cases", "selection", "conclusion"],
  codeExample: `# Every company that tried the strategy, including the ones that closed.
all_firms = [("bold", True), ("bold", False), ("bold", False), ("bold", False),
             ("cautious", True), ("cautious", True), ("cautious", False)]

survivors = [(style, ok) for style, ok in all_firms if ok]
def share(rows, style):
    same = [r for r in rows if r[0] == style]
    return f"{len(same)}/{len(rows)}"

print("looking only at survivors:")
for style in ("bold", "cautious"):
    print(f"  {style:<9} {share(survivors, style)} of the survivors")

print("\\nlooking at everyone who tried:")
for style in ("bold", "cautious"):
    tried = [r for r in all_firms if r[0] == style]
    lived = sum(1 for _, ok in tried if ok)
    print(f"  {style:<9} survived {lived}/{len(tried)}")`,
  output: `looking only at survivors:
  bold      1/3 of the survivors
  cautious  2/3 of the survivors

looking at everyone who tried:
  bold      survived 1/4
  cautious  survived 2/3`,
  algorithmExplanation: "The cases that disappeared are usually the ones that would have changed the answer, and they are missing from the data precisely because of what happened to them. Studying successful companies, recovered patients or returning aircraft tells you what survivors have in common, not what caused survival. The correction is always the same: find the denominator — everyone who tried, not everyone who is still here.",
  steps: [
    { line: 2, text: "Four bold firms, one of which survived." },
    { line: 5, text: "The data you would normally be able to collect." },
    { line: 10, text: "Among survivors, bold and cautious look comparable." },
    { line: 18, text: "Against everyone who tried, the bold strategy fails three times in four." },
  ],
  challenge: {
    title: "Find the Missing",
    difficulty: "Advanced",
    description: "A study of long-lived customers finds they all use a certain feature. What group is missing, and how would you get it?",
    hint: "The customers who left, and whether they used it too."
  }
},

{
  id: 3437,
  title: "Simpson's Paradox",
  category: "data-clarity",
  tag: "Clarity 37 • Simpson's Paradox",
  description: "A trend that holds in every subgroup and reverses when the groups are combined.",
  concepts: ["aggregation", "confounding", "reversal"],
  codeExample: `data = {                       # (applicants, accepted)
    "easy course":  {"A": (100, 90),  "B": (400, 340)},
    "hard course":  {"A": (400, 80),  "B": (100, 15)},
}
for course, schools in data.items():
    line = "  ".join(f"{s}: {a / n:.0%}" for s, (n, a) in schools.items())
    print(f"{course:<12} {line}")

totals = {}
for schools in data.values():
    for school, (n, a) in schools.items():
        prev_n, prev_a = totals.get(school, (0, 0))
        totals[school] = (prev_n + n, prev_a + a)

print("\\ncombined:")
for school, (n, a) in totals.items():
    print(f"  {school}: {a}/{n} = {a / n:.0%}")`,
  output: `easy course  A: 90%  B: 85%
hard course  A: 20%  B: 15%

combined:
  A: 170/500 = 34%
  B: 355/500 = 71%`,
  algorithmExplanation: "School A beats B on the easy course and on the hard course, and loses overall — because most of A's applicants took the easy one and most of B's took the hard one. Nothing is miscalculated; the combined figure simply averages over a variable that differs between the groups. The lesson is that an aggregate comparison is only safe when the mix is comparable, which is why segmented tables sit beside headline numbers.",
  steps: [
    { line: 5, text: "Within each course, A has the higher acceptance rate." },
    { line: 13, text: "Combining pools applicants across very different courses." },
    { line: 16, text: "Combined, B comes out ahead." },
    { line: 17, text: "The reversal comes from the mix, not from the rates." },
  ],
  challenge: {
    title: "Which Do You Report?",
    difficulty: "Advanced",
    description: "The segments and the total disagree. Which figure do you publish, and what has to go beside it?",
    hint: "Name the variable that differs between the groups, and both numbers become explainable."
  }
},

{
  id: 3438,
  title: "Confidence Interval",
  category: "data-clarity",
  tag: "Clarity 38 • Confidence Interval",
  description: "A range around an estimate, wide enough to say how much the sample size actually bought you.",
  concepts: ["uncertainty", "margin of error", "sample size"],
  codeExample: `from statistics import NormalDist

def interval(successes, trials, level=0.95):
    p = successes / trials
    z = NormalDist().inv_cdf(0.5 + level / 2)
    margin = z * (p * (1 - p) / trials) ** 0.5
    return p, max(0.0, p - margin), min(1.0, p + margin)

for successes, trials in [(6, 10), (60, 100), (600, 1000)]:
    p, low, high = interval(successes, trials)
    print(f"{successes:>3}/{trials:<5} {p:.0%}  95% interval {low:.1%} to {high:.1%}"
          f"  (width {high - low:.1%})")`,
  output: `  6/10    60%  95% interval 29.6% to 90.4%  (width 60.7%)
 60/100   60%  95% interval 50.4% to 69.6%  (width 19.2%)
600/1000  60%  95% interval 57.0% to 63.0%  (width 6.1%)`,
  algorithmExplanation: "A point estimate hides how much data it rests on: 60% from ten trials and 60% from a thousand are the same number and not the same claim. The interval makes that visible, and it narrows with the square root of the sample size — a hundred times the data makes the interval ten times tighter. Reporting the interval rather than the point is what stops a conclusion being drawn from noise.",
  steps: [
    { line: 3, text: "The margin depends on the proportion and the sample size." },
    { line: 6, text: "Trials sit under a square root, so quadrupling data halves the margin." },
    { line: 9, text: "The same 60%, from three sample sizes." },
    { line: 11, text: "The first interval covers almost anything; the last is a real claim." },
  ],
  challenge: {
    title: "Is It Different?",
    difficulty: "Advanced",
    description: "Two variants score 60% and 64%, both from 100 trials. Do their intervals overlap, and what does that mean?",
    hint: "Overlapping intervals mean the data cannot separate them."
  }
},

{
  id: 3439,
  title: "Statistical Significance",
  category: "data-clarity",
  tag: "Clarity 39 • Statistical Significance",
  description: "How surprising a result would be if nothing were really going on — and what that does not tell you.",
  concepts: ["p-value", "null hypothesis", "chance"],
  codeExample: `from statistics import NormalDist

def p_value(successes, trials, expected=0.5):
    sd = (trials * expected * (1 - expected)) ** 0.5
    z = abs(successes - trials * expected) / sd
    return 2 * (1 - NormalDist().cdf(z))

for successes, trials in [(6, 10), (60, 100), (600, 1000), (520, 1000)]:
    p = p_value(successes, trials)
    verdict = "would be surprising" if p < 0.05 else "easily happens by chance"
    print(f"{successes:>3}/{trials:<5} p = {p:.4f}  {verdict}")`,
  output: `  6/10    p = 0.5271  easily happens by chance
 60/100   p = 0.0455  would be surprising
600/1000  p = 0.0000  would be surprising
520/1000  p = 0.2059  easily happens by chance`,
  algorithmExplanation: "A p-value answers one narrow question: if there were really no effect, how often would chance alone produce a result at least this extreme? A small value means the data sits awkwardly with the no-effect explanation. It does not measure how large the effect is, how important it is, or the probability that the hypothesis is true — and with a large enough sample, a trivial difference becomes statistically significant while remaining practically irrelevant.",
  steps: [
    { line: 3, text: "Everything is computed under the assumption of no effect." },
    { line: 5, text: "How many standard deviations from what chance predicts." },
    { line: 8, text: "60% is unremarkable at n=10 and decisive at n=1000." },
    { line: 10, text: "The last row is significant and only two points from even." },
  ],
  challenge: {
    title: "Significant and Pointless",
    difficulty: "Advanced",
    description: "A change lifts conversion from 5.00% to 5.02% with p = 0.001. Would you ship it? What question is the p-value not answering?",
    hint: "It says the effect is probably real, not that it is worth anything."
  }
},

{
  id: 3440,
  title: "A/B Test",
  category: "data-clarity",
  tag: "Clarity 40 • A/B Test",
  description: "Assigning the change at random, which is what turns a correlation into evidence of cause.",
  concepts: ["randomisation", "control", "comparison"],
  codeExample: `import random
from statistics import mean

rng = random.Random(11)
users = list(range(2000))
rng.shuffle(users)
control, variant = users[:1000], users[1000:]

def converts(user, lift):
    return rng.random() < 0.10 + lift

control_rate = mean(converts(u, 0.00) for u in control)
variant_rate = mean(converts(u, 0.02) for u in variant)

print(f"control: {control_rate:.1%}   variant: {variant_rate:.1%}")
print(f"observed lift: {variant_rate - control_rate:+.1%}")
print("\\nrandom assignment is what rules out the other explanations")`,
  output: `control: 10.6%   variant: 13.0%
observed lift: +2.4%

random assignment is what rules out the other explanations`,
  algorithmExplanation: "Observational data cannot separate a feature's effect from the kind of person who chooses it. Random assignment breaks that link: because nothing about a user decides which group they land in, the two groups differ only by chance and by the change itself. What remains to be handled is running the test long enough, fixing the metric before looking, and resisting the urge to stop as soon as the result looks good.",
  steps: [
    { line: 6, text: "Assignment is random, so the groups are comparable." },
    { line: 7, text: "Two groups, differing only by the change under test." },
    { line: 13, text: "The variant has a genuine two-point advantage." },
    { line: 16, text: "The measured lift is near the real one, not equal to it." },
  ],
  challenge: {
    title: "Peeking",
    difficulty: "Advanced",
    description: "Checking the result every hour and stopping when p drops below 0.05 inflates false positives. Why?",
    hint: "Enough looks at a random walk will eventually show any threshold being crossed."
  }
},

{
  id: 3441,
  title: "Time Series",
  category: "data-clarity",
  tag: "Clarity 41 • Time Series",
  description: "Values indexed by time, where the order carries information that shuffling would destroy.",
  concepts: ["ordering", "interval", "gaps"],
  codeExample: `series = [("2026-03-01", 12), ("2026-03-02", 15), ("2026-03-03", 14),
          ("2026-03-05", 19), ("2026-03-06", 21)]

for day, value in series:
    print(f"{day}  {'#' * value} {value}")

days = [int(d.split("-")[2]) for d, _ in series]
gaps = [b - a for a, b in zip(days, days[1:])]
print("\\nintervals between points:", gaps)
print("there is a missing day, and averaging would never reveal it")`,
  output: `2026-03-01  ############ 12
2026-03-02  ############### 15
2026-03-03  ############## 14
2026-03-05  ################### 19
2026-03-06  ##################### 21

intervals between points: [1, 1, 2, 1]
there is a missing day, and averaging would never reveal it`,
  algorithmExplanation: "In a time series the index is part of the data: the sequence, the spacing and the gaps all carry meaning that an unordered column does not have. Two things are worth checking before any analysis — whether the interval is really regular, and whether a missing period means no activity or no recording. A gap treated as a zero and a gap treated as absent produce different trends from identical files.",
  steps: [
    { line: 1, text: "Each value belongs to a specific moment." },
    { line: 4, text: "The order is the information." },
    { line: 8, text: "Checking the spacing is the first thing to do." },
    { line: 10, text: "The fourth of March is simply absent." },
  ],
  challenge: {
    title: "Zero or Absent?",
    difficulty: "Beginner",
    description: "A shop's sales file has no row for Friday. Give a reason it should be zero and a reason it should be null.",
    hint: "Closed for the day, versus the export failing."
  }
},

{
  id: 3442,
  title: "Moving Average",
  category: "data-clarity",
  tag: "Clarity 42 • Moving Average",
  description: "Averaging a sliding window to see the shape through the noise, at the cost of lag.",
  concepts: ["smoothing", "window", "lag"],
  codeExample: `daily = [10, 22, 9, 25, 11, 24, 12, 26, 13, 28]

def moving(values, window):
    return [round(sum(values[i:i + window]) / window, 1)
            for i in range(len(values) - window + 1)]

print("raw      :", daily)
print("3-point  :", moving(daily, 3))
print("5-point  :", moving(daily, 5))

print("\\nwider windows are smoother and react later")
print("points produced:", len(moving(daily, 3)), "vs", len(moving(daily, 5)))`,
  output: `raw      : [10, 22, 9, 25, 11, 24, 12, 26, 13, 28]
3-point  : [13.7, 18.7, 15.0, 20.0, 15.7, 20.7, 17.0, 22.3]
5-point  : [15.4, 18.2, 16.2, 19.6, 17.2, 20.6]

wider windows are smoother and react later
points produced: 8 vs 6`,
  algorithmExplanation: "A moving average replaces each point with the average of its neighbours, which suppresses short-term variation and leaves the underlying movement visible. Every window size is a trade: wide windows are smooth and slow to react, so a genuine change appears late, and narrow ones follow the noise. The smoothed series is also shorter, because the first few points have no full window behind them.",
  steps: [
    { line: 1, text: "A rising series buried under alternating noise." },
    { line: 3, text: "Each output point averages one window of inputs." },
    { line: 8, text: "The zig-zag is largely gone; the rise is visible." },
    { line: 12, text: "A wider window costs more points at the start." },
  ],
  challenge: {
    title: "Choose a Window",
    difficulty: "Intermediate",
    description: "Weekly seasonality in daily data. What window removes it exactly, and why that number?",
    hint: "A window that spans one full cycle averages the cycle away."
  }
},

{
  id: 3443,
  title: "Seasonality",
  category: "data-clarity",
  tag: "Clarity 43 • Seasonality",
  description: "A pattern that repeats on a fixed cycle, which must be removed before any trend can be read.",
  concepts: ["cycle", "period", "like for like"],
  codeExample: `from statistics import mean

days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
sales = [100, 104, 102, 108, 140, 190, 60,
         104, 108, 106, 112, 146, 198, 63]

for index, name in enumerate(days):
    same_day = sales[index::7]
    print(f"{name}: {same_day}  mean {mean(same_day):.1f}")

print("\\nSaturday vs Sunday says nothing about a trend")
print("Saturday vs last Saturday does:",
      f"{sales[5]} -> {sales[12]} = {(sales[12] / sales[5] - 1):+.1%}")`,
  output: `Mon: [100, 104]  mean 102.0
Tue: [104, 108]  mean 106.0
Wed: [102, 106]  mean 104.0
Thu: [108, 112]  mean 110.0
Fri: [140, 146]  mean 143.0
Sat: [190, 198]  mean 194.0
Sun: [60, 63]  mean 61.5

Saturday vs Sunday says nothing about a trend
Saturday vs last Saturday does: 190 -> 198 = +4.2%`,
  algorithmExplanation: "Seasonality is a cycle with a known period: day of week, month of year, hour of day. Comparing adjacent points across such a cycle is meaningless — a Sunday will always look catastrophic next to a Saturday. Either compare like with like, the same weekday a week apart, or remove the cycle first with a window that spans exactly one period. Only then does a change in the level mean anything.",
  steps: [
    { line: 4, text: "Two weeks of daily sales with a strong weekly pattern." },
    { line: 8, text: "Every seventh value is the same weekday." },
    { line: 7, text: "The weekend pattern is identical in both weeks." },
    { line: 12, text: "Like-for-like shows the real growth, a little over 4%." },
  ],
  challenge: {
    title: "Two Cycles",
    difficulty: "Intermediate",
    description: "Hourly data has both a daily and a weekly cycle. What single window removes both, and what does it cost you?",
    hint: "The window has to span the longer period, which costs a week of points."
  }
},

{
  id: 3444,
  title: "Trend versus Noise",
  category: "data-clarity",
  tag: "Clarity 44 • Trend versus Noise",
  description: "Telling a real movement from ordinary variation, which usually means looking at more than two points.",
  concepts: ["variation", "two-point comparison", "range"],
  codeExample: `from statistics import mean, stdev

flat = [100, 108, 95, 103, 99, 106, 97, 101, 104, 96]

print("last two points:", flat[-2], "->", flat[-1],
      f"({(flat[-1] / flat[-2] - 1):+.1%})")
print("first half mean :", round(mean(flat[:5]), 1))
print("second half mean:", round(mean(flat[5:]), 1))
print(f"typical variation: +/- {stdev(flat):.1f}")

print("\\nthe 'drop' is smaller than the noise, and the series is going nowhere")`,
  output: `last two points: 104 -> 96 (-7.7%)
first half mean : 101
second half mean: 100.8
typical variation: +/- 4.3

the 'drop' is smaller than the noise, and the series is going nowhere`,
  algorithmExplanation: "Any series varies, so any two consecutive points differ, and a percentage computed from them will always produce a headline. The question is whether the movement is larger than the series' ordinary variation. Comparing halves, or comparing a change against the standard deviation, answers it in one line — and a change smaller than the noise is not a finding, however precisely it can be quoted.",
  steps: [
    { line: 3, text: "A series with no trend at all, only variation." },
    { line: 5, text: "Two points always produce a percentage." },
    { line: 8, text: "The halves are nearly identical." },
    { line: 9, text: "The move is well inside the ordinary spread." },
  ],
  challenge: {
    title: "How Many Points?",
    difficulty: "Intermediate",
    description: "What would you need to see before calling a two-point move a trend?",
    hint: "Enough consecutive moves in one direction to be unlikely by chance."
  }
},

{
  id: 3445,
  title: "Year over Year",
  category: "data-clarity",
  tag: "Clarity 45 • Year over Year",
  description: "Comparing a period with the same period a year earlier, which cancels seasonality and hides recent turns.",
  concepts: ["like for like", "annual cycle", "lag"],
  codeExample: `month_2025 = [80, 85, 95, 100, 110, 130]
month_2026 = [88, 93, 104, 109, 118, 120]

for index in range(6):
    change = month_2026[index] / month_2025[index] - 1
    print(f"month {index + 1}: {month_2025[index]:>4} -> {month_2026[index]:>4}  {change:+.1%}")

print("\\nmonth on month within 2026:",
      f"{month_2026[5] / month_2026[4] - 1:+.1%}",
      f"-- but the same month rose {month_2025[5] / month_2025[4] - 1:+.0%} last year")
print("year on year is the like-for-like comparison, and it turned negative in month 6")`,
  output: `month 1:   80 ->   88  +10.0%
month 2:   85 ->   93  +9.4%
month 3:   95 ->  104  +9.5%
month 4:  100 ->  109  +9.0%
month 5:  110 ->  118  +7.3%
month 6:  130 ->  120  -7.7%

month on month within 2026: +1.7% -- but the same month rose +18% last year
year on year is the like-for-like comparison, and it turned negative in month 6`,
  algorithmExplanation: "Comparing a month with the same month a year earlier removes any pattern with an annual cycle, which is why it is the standard business comparison. Its weakness is lag: it takes a full year for a change to stop being compared against a period before that change, and a growth rate that falls can still be positive for months after growth has stopped. Read it next to a shorter comparison, not instead of one.",
  steps: [
    { line: 1, text: "Last year's figures, carrying the same seasonal shape." },
    { line: 5, text: "Each month compared with its own counterpart." },
    { line: 4, text: "Growth is positive for five months and negative in the sixth." },
    { line: 11, text: "The turn is visible here and not in the raw series." },
  ],
  challenge: {
    title: "The Lag",
    difficulty: "Intermediate",
    description: "A product launched in June last year. What will year-on-year growth look like next June, and why is it not news?",
    hint: "The comparison base suddenly includes the launch."
  }
},

{
  id: 3446,
  title: "Aggregation Hides Detail",
  category: "data-clarity",
  tag: "Clarity 46 • Aggregation Hides Detail",
  description: "A single headline can stay perfectly flat while everything underneath it moves.",
  concepts: ["segments", "offsetting", "headline"],
  codeExample: `before = {"mobile": 500, "desktop": 500}
after = {"mobile": 800, "desktop": 200}

print("total before:", sum(before.values()))
print("total after :", sum(after.values()), "-- unchanged")

print("\\nby segment:")
for segment in before:
    change = after[segment] / before[segment] - 1
    print(f"  {segment:<8} {before[segment]} -> {after[segment]}  {change:+.0%}")

print("\\nthe headline is flat because two large moves cancelled")`,
  output: `total before: 1000
total after : 1000 -- unchanged

by segment:
  mobile   500 -> 800  +60%
  desktop  500 -> 200  -60%

the headline is flat because two large moves cancelled`,
  algorithmExplanation: "Totals are sums, and sums hide offsetting movements. A flat headline can conceal one segment collapsing while another grows to match, which is usually the most important thing in the data. The habit worth building is to break every headline down by one or two dimensions before publishing it — and to be most suspicious of the numbers that never move.",
  steps: [
    { line: 1, text: "Two segments, evenly split." },
    { line: 5, text: "The headline is identical." },
    { line: 8, text: "One segment grew by 60%, the other fell by 60%." },
    { line: 12, text: "The interesting story is entirely inside the total." },
  ],
  challenge: {
    title: "Which Dimension?",
    difficulty: "Intermediate",
    description: "You can split a flat revenue headline by one dimension only. Which would you choose, and why that one?",
    hint: "Pick the dimension most likely to be changing underneath."
  }
},

{
  id: 3447,
  title: "Misleading Axes",
  category: "data-clarity",
  tag: "Clarity 47 • Misleading Axes",
  description: "The same numbers can look dramatic or trivial depending on where the axis starts.",
  concepts: ["baseline zero", "scale", "perception"],
  codeExample: `values = [100, 101, 102, 103]

def bar(value, low, high, width=40):
    filled = int((value - low) / (high - low) * width)
    return "#" * max(filled, 0)

print("axis starting at 0:")
for value in values:
    print(f"  {value}  {bar(value, 0, 110)}")

print("\\naxis starting at 99:")
for value in values:
    print(f"  {value}  {bar(value, 99, 104)}")`,
  output: `axis starting at 0:
  100  ####################################
  101  ####################################
  102  #####################################
  103  #####################################

axis starting at 99:
  100  ########
  101  ################
  102  ########################
  103  ################################`,
  algorithmExplanation: "Truncating an axis magnifies small differences, and starting at zero can make a meaningful change invisible. Neither is dishonest in itself — a chart of body temperature starting at zero would be useless — but the choice must match the question. For bar charts, where length encodes the value, a zero baseline is required; for line charts showing change over time, a truncated axis is acceptable as long as it is labelled clearly.",
  steps: [
    { line: 1, text: "A three-percent range, from first to last." },
    { line: 3, text: "The axis range is the only thing that changes." },
    { line: 7, text: "Honest, and the differences are invisible." },
    { line: 11, text: "The same numbers, now looking like a surge." },
  ],
  challenge: {
    title: "Pick a Rule",
    difficulty: "Intermediate",
    description: "Write a one-line rule for when truncating is acceptable. Which chart types does it exclude?",
    hint: "It depends on whether the mark's length is encoding the value."
  }
},

{
  id: 3448,
  title: "Choosing a Chart",
  category: "data-clarity",
  tag: "Clarity 48 • Choosing a Chart",
  description: "Matching the shape of the question to the shape of the picture, before drawing anything.",
  concepts: ["comparison", "composition", "distribution"],
  codeExample: `questions = {
    "how did it change over time?":        "line",
    "which category is largest?":          "bar",
    "how are the values spread?":          "histogram",
    "do two measures move together?":      "scatter",
    "what share does each part hold?":     "stacked bar (and rarely a pie)",
}
for question, chart in questions.items():
    print(f"{question:<38} {chart}")

print("\\nthe question comes first; the chart is the answer's shape")
print("charts that answer no stated question are decoration")`,
  output: `how did it change over time?           line
which category is largest?             bar
how are the values spread?             histogram
do two measures move together?         scatter
what share does each part hold?        stacked bar (and rarely a pie)

the question comes first; the chart is the answer's shape
charts that answer no stated question are decoration`,
  algorithmExplanation: "Each chart type answers one kind of question well. Lines are for change over an ordered axis, bars for comparing categories, histograms for the shape of one column, scatter plots for the relationship between two. Choosing the picture before stating the question is how dashboards fill with charts nobody reads — and if the question can be answered by a single number, that number is usually the better chart.",
  steps: [
    { line: 1, text: "Five questions, each with a natural picture." },
    { line: 4, text: "Distribution questions need the whole shape, not a summary." },
    { line: 8, text: "The question determines the chart, never the reverse." },
    { line: 12, text: "A chart with no question behind it is not worth the space." },
  ],
  challenge: {
    title: "Name the Question",
    difficulty: "Beginner",
    description: "Open any dashboard and write the question each chart answers. How many have none?",
    hint: "The charts that survive that test are the ones worth keeping."
  }
}

];
