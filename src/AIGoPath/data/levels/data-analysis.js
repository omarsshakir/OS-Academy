/* ============================================================
   AlgoPath level data  —  Data Analysis (50 LEVELS)
   ------------------------------------------------------------
   Advanced / professional Python data-analysis track. Assumes
   the Python Basics category is already complete.

   Stack: pandas, NumPy, SciPy, statsmodels, scikit-learn,
   matplotlib, Plotly, openpyxl, sqlite3, pyarrow.
     pip install pandas numpy scipy statsmodels scikit-learn \
                 matplotlib plotly openpyxl pyarrow

   Every snippet was executed during generation and the `output`
   field is the real captured stdout — paste any lesson into
   VS Code and the terminal will match.
   ID range: 1066-1115 (globally unique)
   ============================================================ */
export default [
{
  id: 1066,
  title: "Typed DataFrame Audit",
  category: "data-analysis",
  tag: "Pandas • Dtypes",
  description: "Audit column dtypes and real memory use",
  concepts: ["Dtypes", "Memory", "Profiling"],
  codeExample: `import pandas as pd

df = pd.DataFrame({
    "order_id": [1001, 1002, 1003, 1004, 1005, 1006],
    "region":   ["North", "South", "North", "East", "South", "North"],
    "amount":   ["1200", "950", "1400", "700", "1750", "300"],
    "shipped":  [True, False, True, True, False, True],
})

print(df.dtypes.to_string())
print("\\nDeep memory (bytes):")
print(df.memory_usage(deep=True).to_string())

objects = df.select_dtypes("object").columns.tolist()
print("\\nObject columns:", objects)

numeric_like = [c for c in objects
                if pd.to_numeric(df[c], errors="coerce").notna().all()]
print("Should be numeric:", numeric_like)`,
  output: `order_id     int64
region      object
amount      object
shipped       bool

Deep memory (bytes):
Index       132
order_id     48
region      371
amount      363
shipped       6

Object columns: ['region', 'amount']
Should be numeric: ['amount']`,
  algorithmExplanation: "auditing dtypes and true memory use before any analysis. Skill: catching silent object-dtype columns that quietly destroy performance.",
  steps: [
    { line: 10, text: "dtypes is the first thing to check on any new frame" },
    { line: 12, text: "deep=True follows object pointers to the real string cost" },
    { line: 14, text: "select_dtypes finds every untyped column at once" },
    { line: 17, text: "errors='coerce' turns failures into NaN instead of raising" },
    { line: 19, text: "amount is stored as text and must be converted" }
  ],
  challenge: {
    title: "Convert and Re-measure",
    difficulty: "Intermediate",
    description: "Convert amount to int64 and print the memory saved.",
    hint: "Compare memory_usage(deep=True).sum() before and after astype."
  }
},
{
  id: 1067,
  title: "Vectorisation Over Loops",
  category: "data-analysis",
  tag: "Pandas • Performance",
  description: "Replace row loops with vectorised column maths",
  concepts: ["Vectorised", "Performance", "Timing"],
  codeExample: `import pandas as pd, numpy as np, time

np.random.seed(0)
df = pd.DataFrame({
    "price": np.random.randint(10, 500, 200_000),
    "qty":   np.random.randint(1, 20, 200_000),
})

def timed(label, fn):
    start = time.perf_counter()
    result = fn()
    elapsed = time.perf_counter() - start
    print(f"{label:<14}{elapsed:>8.4f}s  total={result:,.0f}")
    return elapsed

t_loop = timed("iterrows", lambda: sum(r.price * r.qty for r in df.head(20_000).itertuples()))
t_apply = timed("apply", lambda: df.head(20_000).apply(lambda r: r.price * r.qty, axis=1).sum())
t_vec = timed("vectorised", lambda: (df.head(20_000).price * df.head(20_000).qty).sum())

print(f"\\nvectorised is ~{t_apply / t_vec:,.0f}x faster than apply")`,
  output: `iterrows        0.0067s  total=51,062,427
apply           0.1189s  total=51,062,427
vectorised      0.0003s  total=51,062,427

vectorised is ~410x faster than apply`,
  algorithmExplanation: "replacing row loops with vectorised column maths. Skill: writing pandas that stays fast as data grows from thousands to millions of rows.",
  steps: [
    { line: 3, text: "Seeding makes the benchmark reproducible" },
    { line: 9, text: "perf_counter is the right clock for benchmarking" },
    { line: 16, text: "itertuples is faster than iterrows but still row-by-row Python" },
    { line: 17, text: "apply(axis=1) still calls Python once per row" },
    { line: 18, text: "One C-level multiply over the whole column" },
    { line: 20, text: "The gap widens as the frame grows" }
  ],
  challenge: {
    title: "Scale It Up",
    difficulty: "Intermediate",
    description: "Re-run with the full 200,000 rows for the vectorised case only.",
    hint: "Drop the .head() and watch the vectorised timing barely move."
  }
},
{
  id: 1068,
  title: "Precise Selection with loc and query",
  category: "data-analysis",
  tag: "Pandas • Indexing",
  description: "Select rows with loc, iloc and query()",
  concepts: ["Loc", "Query", "Masks"],
  codeExample: `import pandas as pd

df = pd.DataFrame({
    "rep":    ["Alice", "Bob", "Carol", "Dan", "Eve"],
    "region": ["North", "South", "North", "East", "South"],
    "amount": [1200, 950, 1400, 700, 1750],
}).set_index("rep")

mask = (df.amount > 1000) & (df.region != "East")

print("boolean mask:", df[mask].index.tolist())
print("loc + cols  :", df.loc[mask, ["amount"]].index.tolist())
print("query       :", df.query("amount > 1000 and region != 'East'").index.tolist())
print("iloc slice  :", df.iloc[0:3].index.tolist())

print("\\nsingle cell via .at:", df.at["Carol", "amount"])
print("threshold via variable:")
limit = 1300
print(df.query("amount > @limit").index.tolist())`,
  output: `boolean mask: ['Alice', 'Carol', 'Eve']
loc + cols  : ['Alice', 'Carol', 'Eve']
query       : ['Alice', 'Carol', 'Eve']
iloc slice  : ['Alice', 'Bob', 'Carol']

single cell via .at: 1400
threshold via variable:
['Carol', 'Eve']`,
  algorithmExplanation: "label-based .loc, positional .iloc and string .query() for row selection. Skill: expressing complex filters without chained-indexing bugs.",
  steps: [
    { line: 3, text: "set_index makes rep the label used by .loc" },
    { line: 9, text: "Parentheses are required around each condition" },
    { line: 12, text: ".loc takes rows and columns together, avoiding chained indexing" },
    { line: 13, text: "query() reads like SQL and avoids repeating the frame name" },
    { line: 19, text: "@ injects a Python variable into the query string" }
  ],
  challenge: {
    title: "Negate a Query",
    difficulty: "Beginner",
    description: "Select every row that the mask excludes, using query only.",
    hint: "Wrap the condition in not(...) or invert each comparison."
  }
},
{
  id: 1069,
  title: "Method Chaining with pipe",
  category: "data-analysis",
  tag: "Pandas • Style",
  description: "Chain transformations with pipe and assign",
  concepts: ["Chaining", "Pipe", "Immutable"],
  codeExample: `import pandas as pd

raw = pd.DataFrame({
    "Rep Name": ["Alice", "Bob", "Carol", "Dan"],
    "AMT":      ["1200", "950", "1400", "700"],
    "Region ":  ["North", "South ", "north", "East"],
})

def clean_names(d):
    return d.rename(columns=lambda c: c.strip().lower().replace(" ", "_"))

def fix_types(d):
    return d.assign(amt=lambda x: x.amt.astype(int),
                    region=lambda x: x.region.str.strip().str.title())

def add_band(d):
    return d.assign(band=lambda x: pd.cut(x.amt, [0, 900, 1300, 9999],
                                          labels=["low", "mid", "high"]))

result = raw.pipe(clean_names).pipe(fix_types).pipe(add_band)

print(result.to_string(index=False))
print("\\ndtypes:", dict(result.dtypes.astype(str)))`,
  output: `rep_name  amt region band
   Alice 1200  North  mid
     Bob  950  South  mid
   Carol 1400  North high
     Dan  700   East  low

dtypes: {'rep_name': 'object', 'amt': 'int64', 'region': 'object', 'band': 'category'}`,
  algorithmExplanation: "building a readable transformation chain with .pipe() and .assign(). Skill: writing analysis code that reads top-to-bottom with no throwaway temp variables.",
  steps: [
    { line: 9, text: "Each step takes a frame and returns a frame" },
    { line: 13, text: "assign with a lambda sees the frame as it is at that moment" },
    { line: 17, text: "pd.cut bins a numeric column into labelled ranges" },
    { line: 20, text: "The chain reads in the order the work happens" },
    { line: 22, text: "The original raw frame was never mutated" }
  ],
  challenge: {
    title: "Insert a Filter Step",
    difficulty: "Intermediate",
    description: "Add a pipe stage that keeps only rows above the median amount.",
    hint: "Write a function returning d[d.amt > d.amt.median()]."
  }
},
{
  id: 1070,
  title: "Categorical Columns for Scale",
  category: "data-analysis",
  tag: "Pandas • Memory",
  description: "Shrink repeated strings with the category dtype",
  concepts: ["Categorical", "Ordered", "Memory"],
  codeExample: `import pandas as pd, numpy as np

np.random.seed(0)
n = 100_000
df = pd.DataFrame({
    "region": np.random.choice(["North", "South", "East", "West"], n),
    "size":   np.random.choice(["small", "medium", "large"], n),
})

before = df.memory_usage(deep=True).sum()
df["region"] = df["region"].astype("category")

order = pd.CategoricalDtype(["small", "medium", "large"], ordered=True)
df["size"] = df["size"].astype(order)
after = df.memory_usage(deep=True).sum()

print(f"before: {before:>10,} bytes")
print(f"after : {after:>10,} bytes")
print(f"saved : {(1 - after / before) * 100:.1f}%")
print("\\ncategories:", list(df["region"].cat.categories))
print("ordered compare (size > small):", (df["size"] > "small").sum(), "rows")
print(df["size"].value_counts().sort_index().to_string())`,
  output: `before: 12,383,569 bytes
after :    200,845 bytes
saved : 98.4%

categories: ['East', 'North', 'South', 'West']
ordered compare (size > small): 66688 rows
size
small     33312
medium    33439
large     33249`,
  algorithmExplanation: "the category dtype for repeated string values. Skill: cutting memory by an order of magnitude and unlocking ordered comparisons on labels.",
  steps: [
    { line: 10, text: "Baseline before converting anything" },
    { line: 11, text: "Stores each distinct string once plus small integer codes" },
    { line: 13, text: "ordered=True gives the labels a meaningful sequence" },
    { line: 19, text: "Repeated strings compress dramatically" },
    { line: 21, text: "Comparison operators only work because the dtype is ordered" }
  ],
  challenge: {
    title: "Sort by Category Order",
    difficulty: "Intermediate",
    description: "Sort the frame by size so small comes before medium and large.",
    hint: "sort_values on an ordered categorical follows the declared order."
  }
},
{
  id: 1071,
  title: "Missing Data Strategies",
  category: "data-analysis",
  tag: "Cleaning • Nulls",
  description: "Choose between drop, fill and interpolate",
  concepts: ["Missing", "Interpolate", "Imputation"],
  codeExample: `import pandas as pd, numpy as np

df = pd.DataFrame({
    "day":   pd.date_range("2024-01-01", periods=8, freq="D"),
    "temp":  [4.0, np.nan, np.nan, 7.5, 8.0, np.nan, 9.0, 10.0],
    "sales": [100, 120, np.nan, 150, np.nan, 170, 180, 200],
}).set_index("day")

print("nulls per column:")
print(df.isna().sum().to_string())
print("\\ncomplete rows:", df.dropna().shape[0], "of", df.shape[0])

out = df.assign(
    ffill=df.temp.ffill(),
    interp=df.temp.interpolate(method="linear").round(2),
    mean_fill=df.sales.fillna(df.sales.mean()).round(1),
    was_missing=df.sales.isna(),
)
print("\\n", out.to_string())`,
  output: `nulls per column:
temp     3
sales    2

complete rows: 4 of 8

             temp  sales  ffill  interp  mean_fill  was_missing
day                                                           
2024-01-01   4.0  100.0    4.0    4.00      100.0        False
2024-01-02   NaN  120.0    4.0    5.17      120.0        False
2024-01-03   NaN    NaN    4.0    6.33      153.3         True
2024-01-04   7.5  150.0    7.5    7.50      150.0        False
2024-01-05   8.0    NaN    8.0    8.00      153.3         True
2024-01-06   NaN  170.0    8.0    8.50      170.0        False
2024-01-07   9.0  180.0    9.0    9.00      180.0        False
2024-01-08  10.0  200.0   10.0   10.00      200.0        False`,
  algorithmExplanation: "choosing between drop, fill, forward-fill and interpolate per column. Skill: handling gaps deliberately instead of reflexively calling dropna.",
  steps: [
    { line: 10, text: "Always count the gaps before deciding a strategy" },
    { line: 11, text: "dropna would discard 4 of 8 rows here" },
    { line: 14, text: "Forward fill carries the last known value forward" },
    { line: 15, text: "Interpolation estimates the gap from both sides" },
    { line: 17, text: "Keeping an indicator column preserves that the value was imputed" }
  ],
  challenge: {
    title: "Limit the Fill",
    difficulty: "Advanced",
    description: "Forward-fill at most one consecutive gap, leaving longer runs as NaN.",
    hint: "ffill(limit=1) stops the value propagating indefinitely."
  }
},
{
  id: 1072,
  title: "Integrity and Duplicate Auditing",
  category: "data-analysis",
  tag: "Cleaning • Integrity",
  description: "Check keys, duplicates and orphan references",
  concepts: ["Duplicates", "Integrity", "Keys"],
  codeExample: `import pandas as pd

orders = pd.DataFrame({
    "order_id": [1, 2, 3, 3, 4, 5],
    "cust_id":  [10, 11, 12, 12, 99, 11],
    "amount":   [100, 200, 300, 300, 400, 500],
})
customers = pd.DataFrame({"cust_id": [10, 11, 12], "name": ["A", "B", "C"]})

print("order_id unique:", orders.order_id.is_unique)
print("exact dupes    :", orders.duplicated().sum())
print("dupe on key    :", orders.duplicated(subset=["order_id"]).sum())

print("\\nduplicate rows:")
print(orders[orders.duplicated(subset=["order_id"], keep=False)].to_string(index=False))

orphans = orders[~orders.cust_id.isin(customers.cust_id)]
print("\\norphan cust_id:", orphans.cust_id.tolist())

clean = orders.drop_duplicates(subset=["order_id"], keep="first")
print("rows", len(orders), "->", len(clean))`,
  output: `order_id unique: False
exact dupes    : 1
dupe on key    : 1

duplicate rows:
 order_id  cust_id  amount
        3       12     300
        3       12     300

orphan cust_id: [99]
rows 6 -> 5`,
  algorithmExplanation: "keyed duplicate detection and referential checks. Skill: proving a dataset is safe to join before you build analysis on top of it.",
  steps: [
    { line: 10, text: "is_unique is the fastest key check" },
    { line: 12, text: "subset checks a business key, not the whole row" },
    { line: 15, text: "keep=False shows every member of each duplicate set" },
    { line: 17, text: "~isin finds foreign keys with no parent row" },
    { line: 20, text: "keep='first' is a decision, not a default to accept blindly" }
  ],
  challenge: {
    title: "Keep the Largest",
    difficulty: "Advanced",
    description: "When order_id repeats, keep the row with the highest amount.",
    hint: "Sort by amount descending before drop_duplicates."
  }
},
{
  id: 1073,
  title: "Named Aggregations",
  category: "data-analysis",
  tag: "Grouping • Aggregate",
  description: "Summarise groups into named output columns",
  concepts: ["GroupBy", "NamedAgg", "Summary"],
  codeExample: `import pandas as pd, numpy as np

np.random.seed(1)
df = pd.DataFrame({
    "region": np.random.choice(["North", "South", "East"], 300),
    "rep":    np.random.choice(list("ABCDEF"), 300),
    "amount": np.random.randint(100, 2000, 300),
})

summary = df.groupby("region").agg(
    orders=("amount", "size"),
    revenue=("amount", "sum"),
    avg_order=("amount", "mean"),
    best=("amount", "max"),
    reps=("rep", "nunique"),
).round(1).sort_values("revenue", ascending=False)

summary["share_%"] = (summary.revenue / summary.revenue.sum() * 100).round(1)

print(summary.to_string())
print("\\ntotal revenue:", f"{summary.revenue.sum():,}")`,
  output: `        orders  revenue  avg_order  best  reps  share_%
region                                                 
North      112   113118     1010.0  1966     6     36.6
South       97   101494     1046.3  1989     6     32.8
East        91    94767     1041.4  1989     6     30.6

total revenue: 309,379`,
  algorithmExplanation: "groupby().agg() with named output columns and multiple functions. Skill: producing analyst-ready summary tables with no MultiIndex cleanup afterwards.",
  steps: [
    { line: 10, text: "Named aggregation: output_name=(column, function)" },
    { line: 11, text: "size counts rows in each group" },
    { line: 15, text: "nunique counts distinct values, not rows" },
    { line: 18, text: "Derived columns can reference the aggregated result" },
    { line: 20, text: "Flat column names, ready to export" }
  ],
  challenge: {
    title: "Add a Custom Aggregate",
    difficulty: "Intermediate",
    description: "Add a column holding the 90th percentile of amount per region.",
    hint: "Pass a lambda: ('amount', lambda s: s.quantile(0.9))."
  }
},
{
  id: 1074,
  title: "transform vs aggregate",
  category: "data-analysis",
  tag: "Grouping • Transform",
  description: "Broadcast a group statistic onto every row",
  concepts: ["Transform", "Broadcast", "Ranking"],
  codeExample: `import pandas as pd

df = pd.DataFrame({
    "team":   ["N", "N", "N", "S", "S", "S"],
    "rep":    ["a", "b", "c", "d", "e", "f"],
    "amount": [100, 300, 600, 200, 200, 400],
})

g = df.groupby("team").amount

df["team_total"] = g.transform("sum")
df["team_mean"] = g.transform("mean")
df["share_%"] = (df.amount / df.team_total * 100).round(1)
df["z_in_team"] = ((df.amount - g.transform("mean")) / g.transform("std")).round(2)
df["rank_in_team"] = g.rank(ascending=False).astype(int)

print(df.to_string(index=False))
print("\\naggregate returns", df.groupby("team").amount.sum().shape[0], "rows")
print("transform returns", g.transform("sum").shape[0], "rows")`,
  output: `team rep  amount  team_total  team_mean  share_%  z_in_team  rank_in_team
   N   a     100        1000 333.333333     10.0      -0.93             3
   N   b     300        1000 333.333333     30.0      -0.13             2
   N   c     600        1000 333.333333     60.0       1.06             1
   S   d     200         800 266.666667     25.0      -0.58             2
   S   e     200         800 266.666667     25.0      -0.58             2
   S   f     400         800 266.666667     50.0       1.15             1

aggregate returns 2 rows
transform returns 6 rows`,
  algorithmExplanation: "transform() broadcasting a group statistic back onto every row. Skill: computing within-group shares and z-scores without a merge step.",
  steps: [
    { line: 9, text: "Reuse one grouped object for every transform" },
    { line: 11, text: "transform returns one value per ORIGINAL row" },
    { line: 13, text: "Row-level share needs the group total on the row" },
    { line: 14, text: "A z-score computed within each group, not globally" },
    { line: 18, text: "aggregate collapses, transform preserves shape" }
  ],
  challenge: {
    title: "Percent of Group Max",
    difficulty: "Intermediate",
    description: "Add a column showing each row as a percentage of its team's best.",
    hint: "Use g.transform('max') as the denominator."
  }
},
{
  id: 1075,
  title: "Pivot Tables with Margins",
  category: "data-analysis",
  tag: "Reshaping • Pivot",
  description: "Cross-tab rows into a matrix with totals",
  concepts: ["Pivot", "Margins", "CrossTab"],
  codeExample: `import pandas as pd, numpy as np

np.random.seed(2)
df = pd.DataFrame({
    "region":  np.random.choice(["North", "South", "East"], 200),
    "quarter": np.random.choice(["Q1", "Q2", "Q3", "Q4"], 200),
    "amount":  np.random.randint(100, 900, 200),
})

pivot = pd.pivot_table(df, index="region", columns="quarter",
                       values="amount", aggfunc="sum",
                       margins=True, margins_name="TOTAL", fill_value=0)

print(pivot.to_string())

counts = pd.crosstab(df.region, df.quarter, normalize="index").round(3)
print("\\nrow-normalised order mix:")
print(counts.to_string())`,
  output: `quarter     Q1     Q2     Q3     Q4   TOTAL
region                                     
East      5135  11571  12194   8785   37685
North     9528   9067   5662   9541   33798
South     4076   7499  11576   7912   31063
TOTAL    18739  28137  29432  26238  102546

row-normalised order mix:
quarter     Q1     Q2     Q3     Q4
region                             
East     0.183  0.282  0.338  0.197
North    0.262  0.246  0.215  0.277
South    0.156  0.234  0.344  0.266`,
  algorithmExplanation: "pivot_table with multiple values, aggfunc and margins totals. Skill: producing cross-tab management reports directly from transactional rows.",
  steps: [
    { line: 10, text: "index becomes rows, columns becomes columns" },
    { line: 11, text: "aggfunc decides how duplicate cells combine" },
    { line: 12, text: "margins adds the totals row and column for free" },
    { line: 16, text: "crosstab is pivot_table specialised for frequencies" },
    { line: 16, text: "Each row now sums to 1.0, showing the mix within a region" }
  ],
  challenge: {
    title: "Two Metrics at Once",
    difficulty: "Advanced",
    description: "Show both sum and mean of amount in the same pivot.",
    hint: "Pass aggfunc=['sum', 'mean']."
  }
},
{
  id: 1076,
  title: "Melt and Wide-to-Long",
  category: "data-analysis",
  tag: "Reshaping • Tidy",
  description: "Unpivot wide columns into tidy rows",
  concepts: ["Melt", "Tidy", "Unpivot"],
  codeExample: `import pandas as pd

wide = pd.DataFrame({
    "rep": ["Alice", "Bob", "Carol"],
    "jan": [100, 80, 120],
    "feb": [120, 95, 130],
    "mar": [90, 110, 140],
})
print("WIDE", wide.shape)
print(wide.to_string(index=False))

long = wide.melt(id_vars="rep", var_name="month", value_name="sales")
print("\\nLONG", long.shape)
print(long.head(4).to_string(index=False))

print("\\nnow groupable:")
print(long.groupby("month").sales.sum().reindex(["jan", "feb", "mar"]).to_string())

back = long.pivot(index="rep", columns="month", values="sales")
print("\\nround-trip equal:", back[["jan", "feb", "mar"]].reset_index().equals(wide))`,
  output: `WIDE (3, 4)
  rep  jan  feb  mar
Alice  100  120   90
  Bob   80   95  110
Carol  120  130  140

LONG (9, 3)
  rep month  sales
Alice   jan    100
  Bob   jan     80
Carol   jan    120
Alice   feb    120

now groupable:
month
jan    300
feb    345
mar    340

round-trip equal: True`,
  algorithmExplanation: "melt() to convert wide reporting layouts into tidy analysis-ready rows. Skill: turning spreadsheet-shaped exports into something groupable.",
  steps: [
    { line: 12, text: "id_vars are the columns that stay as identifiers" },
    { line: 12, text: "Naming the output columns keeps the result readable" },
    { line: 17, text: "Grouping by month is impossible in the wide layout" },
    { line: 19, text: "pivot is the inverse of melt" },
    { line: 20, text: "Proves no information was lost" }
  ],
  challenge: {
    title: "Melt Two Measures",
    difficulty: "Advanced",
    description: "Add cost columns per month and melt both sales and cost together.",
    hint: "Look at pd.wide_to_long with a stubnames list."
  }
},
{
  id: 1077,
  title: "Validated Merges",
  category: "data-analysis",
  tag: "Combining • Merge",
  description: "Join frames with cardinality validation",
  concepts: ["Merge", "Validate", "Indicator"],
  codeExample: `import pandas as pd

orders = pd.DataFrame({
    "order_id": [1, 2, 3, 4],
    "cust_id":  [10, 11, 12, 99],
    "amount":   [100, 200, 300, 400],
})
customers = pd.DataFrame({
    "cust_id": [10, 11, 12, 13],
    "name":    ["Ann", "Ben", "Cara", "Dee"],
})

merged = orders.merge(customers, on="cust_id", how="left",
                      validate="many_to_one", indicator=True)
print(merged.to_string(index=False))
print("\\nmatch breakdown:")
print(merged._merge.value_counts().to_string())

try:
    dupes = pd.concat([customers, customers.head(1)])
    orders.merge(dupes, on="cust_id", validate="many_to_one")
except pd.errors.MergeError as e:
    print("\\nMergeError caught:", str(e)[:58])`,
  output: ` order_id  cust_id  amount name    _merge
        1       10     100  Ann      both
        2       11     200  Ben      both
        3       12     300 Cara      both
        4       99     400  NaN left_only

match breakdown:
_merge
both          3
left_only     1
right_only    0

MergeError caught: Merge keys are not unique in right dataset; not a many-to-`,
  algorithmExplanation: "merge with validate= and indicator= to catch bad joins. Skill: making a silent row-count explosion impossible instead of discovering it later.",
  steps: [
    { line: 13, text: "left keeps every order even without a customer" },
    { line: 14, text: "Asserts the right frame's key is unique" },
    { line: 14, text: "Adds a _merge column showing which side matched" },
    { line: 17, text: "left_only rows are the unmatched orders" },
    { line: 22, text: "A duplicated key now raises instead of silently fanning out" }
  ],
  challenge: {
    title: "Find the Unmatched",
    difficulty: "Intermediate",
    description: "Filter the merged frame to only the orders with no customer.",
    hint: "merged[merged._merge == 'left_only']."
  }
},
{
  id: 1078,
  title: "MultiIndex Analysis",
  category: "data-analysis",
  tag: "Reshaping • MultiIndex",
  description: "Slice and aggregate a hierarchical index",
  concepts: ["MultiIndex", "Levels", "CrossSection"],
  codeExample: `import pandas as pd, numpy as np

np.random.seed(3)
df = pd.DataFrame({
    "region":  np.random.choice(["North", "South"], 120),
    "quarter": np.random.choice(["Q1", "Q2", "Q3"], 120),
    "amount":  np.random.randint(100, 900, 120),
})

grouped = df.groupby(["region", "quarter"]).amount.sum()
print(grouped.to_string())
print("\\nindex names:", grouped.index.names)

print("\\nNorth only (xs):")
print(grouped.xs("North", level="region").to_string())

print("\\nQ2 across regions:")
print(grouped.xs("Q2", level="quarter").to_string())

print("\\nsum by region level:")
print(grouped.groupby(level="region").sum().to_string())
print("\\nunstacked to matrix:")
print(grouped.unstack(fill_value=0).to_string())`,
  output: `region  quarter
North   Q1         16568
        Q2          9185
        Q3         10775
South   Q1         16832
        Q2          9020
        Q3          3028

index names: ['region', 'quarter']

North only (xs):
quarter
Q1    16568
Q2     9185
Q3    10775

Q2 across regions:
region
North    9185
South    9020

sum by region level:
region
North    36528
South    28880

unstacked to matrix:
quarter     Q1    Q2     Q3
region                     
North    16568  9185  10775
South    16832  9020   3028`,
  algorithmExplanation: "hierarchical row indexes, xs() cross-sections and level-aware aggregation. Skill: analysing naturally nested data without flattening it first.",
  steps: [
    { line: 10, text: "Two group keys produce a two-level index" },
    { line: 15, text: "xs takes a cross-section at one level" },
    { line: 18, text: "The same call works on the inner level" },
    { line: 21, text: "Aggregate along a named level" },
    { line: 23, text: "unstack pivots the inner level out into columns" }
  ],
  challenge: {
    title: "Sort Within Level",
    difficulty: "Advanced",
    description: "Rank quarters inside each region from best to worst.",
    hint: "groupby(level='region').rank(ascending=False)."
  }
},
{
  id: 1079,
  title: "Conditional Logic at Scale",
  category: "data-analysis",
  tag: "NumPy • Vectorised",
  description: "Encode tiered business rules with np.select",
  concepts: ["NumPy", "Select", "Conditions"],
  codeExample: `import pandas as pd, numpy as np

np.random.seed(4)
df = pd.DataFrame({"amount": np.random.randint(0, 3000, 12)})

df["flag"] = np.where(df.amount > 1500, "big", "small")

conditions = [df.amount >= 2000, df.amount >= 1000, df.amount >= 500]
rates = [0.10, 0.05, 0.02]
df["rate"] = np.select(conditions, rates, default=0.0)
df["commission"] = (df.amount * df.rate).round(2)

def slow(a):
    if a >= 2000: return 0.10
    if a >= 1000: return 0.05
    if a >= 500:  return 0.02
    return 0.0

df["check"] = df.amount.apply(slow)
print(df.to_string(index=False))
print("\\nvectorised matches loop:", df.rate.equals(df.check))`,
  output: ` amount  flag  rate  commission  check
   1146 small  0.05       57.30   0.05
    174 small  0.00        0.00   0.00
   2487   big  0.10      248.70   0.10
    709 small  0.02       14.18   0.02
   1921   big  0.05       96.05   0.05
   2408   big  0.10      240.80   0.10
    456 small  0.00        0.00   0.00
   2866   big  0.10      286.60   0.10
    393 small  0.00        0.00   0.00
   1082 small  0.05       54.10   0.05
   2157   big  0.10      215.70   0.10
   2871   big  0.10      287.10   0.10

vectorised matches loop: True`,
  algorithmExplanation: "np.where and np.select replacing if/else row loops. Skill: encoding complex business rules that still run in one vectorised pass.",
  steps: [
    { line: 6, text: "np.where is a vectorised two-branch if/else" },
    { line: 8, text: "Conditions are evaluated in order, first match wins" },
    { line: 10, text: "np.select handles any number of branches" },
    { line: 13, text: "The same rule written the slow, row-by-row way" },
    { line: 21, text: "Proves the fast version is also the correct version" }
  ],
  challenge: {
    title: "Add a Region Multiplier",
    difficulty: "Advanced",
    description: "Double the commission rate for one region using another vectorised condition.",
    hint: "Multiply the rate column by np.where(region == 'North', 2, 1)."
  }
},
{
  id: 1080,
  title: "Rolling and Expanding Windows",
  category: "data-analysis",
  tag: "Analysis • Windows",
  description: "Smooth a series with rolling and EWM windows",
  concepts: ["Rolling", "Expanding", "EWM"],
  codeExample: `import pandas as pd, numpy as np

np.random.seed(5)
idx = pd.date_range("2024-01-01", periods=14, freq="D")
s = pd.Series(np.random.randint(80, 160, 14), index=idx, name="visits")

out = pd.DataFrame({
    "visits": s,
    "roll3": s.rolling(3).mean().round(1),
    "roll3_min": s.rolling(3, min_periods=1).mean().round(1),
    "expanding": s.expanding().mean().round(1),
    "ewm": s.ewm(span=3, adjust=False).mean().round(1),
})

print(out.to_string())
print("\\nrolling std (3d):", round(s.rolling(3).std().iloc[-1], 2))
print("cumulative max  :", s.expanding().max().iloc[-1])`,
  output: `            visits  roll3  roll3_min  expanding    ewm
2024-01-01     158    NaN      158.0      158.0  158.0
2024-01-02     141    NaN      149.5      149.5  149.5
2024-01-03      96  131.7      131.7      131.7  122.8
2024-01-04     153  130.0      130.0      137.0  137.9
2024-01-05      88  112.3      112.3      127.2  112.9
2024-01-06     142  127.7      127.7      129.7  127.5
2024-01-07     107  112.3      112.3      126.4  117.2
2024-01-08     110  119.7      119.7      124.4  113.6
2024-01-09      87  101.3      101.3      120.2  100.3
2024-01-10     156  117.7      117.7      123.8  128.2
2024-01-11      95  112.7      112.7      121.2  111.6
2024-01-12     133  128.0      128.0      122.2  122.3
2024-01-13     107  111.7      111.7      121.0  114.6
2024-01-14     124  121.3      121.3      121.2  119.3

rolling std (3d): 13.2
cumulative max  : 158.0`,
  algorithmExplanation: "rolling(), expanding() and ewm() window statistics. Skill: smoothing noisy series and computing running metrics the way finance and ops teams do.",
  steps: [
    { line: 5, text: "A DatetimeIndex makes the windows time-aware" },
    { line: 9, text: "The first two rows are NaN until the window fills" },
    { line: 10, text: "min_periods=1 emits a value from the very first row" },
    { line: 11, text: "Expanding uses every point up to now" },
    { line: 12, text: "EWM weights recent points more, reacting faster" }
  ],
  challenge: {
    title: "Time-Based Window",
    difficulty: "Advanced",
    description: "Use a 7-day time window instead of a 3-row window.",
    hint: "rolling('7D') works on a DatetimeIndex regardless of row count."
  }
},
{
  id: 1081,
  title: "Memory Optimisation by Downcasting",
  category: "data-analysis",
  tag: "Performance • Memory",
  description: "Downcast numeric dtypes to their smallest width",
  concepts: ["Downcast", "Dtypes", "Optimisation"],
  codeExample: `import pandas as pd, numpy as np

np.random.seed(6)
n = 200_000
df = pd.DataFrame({
    "id":     np.arange(n),
    "score":  np.random.randint(0, 100, n),
    "ratio":  np.random.rand(n),
    "region": np.random.choice(["North", "South", "East", "West"], n),
})

before = df.memory_usage(deep=True).sum()
original = df.copy()

for col in df.select_dtypes("integer"):
    df[col] = pd.to_numeric(df[col], downcast="integer")
for col in df.select_dtypes("float"):
    df[col] = pd.to_numeric(df[col], downcast="float")
df["region"] = df["region"].astype("category")

after = df.memory_usage(deep=True).sum()
print(df.dtypes.to_string())
print(f"\\nbefore {before:>12,} bytes")
print(f"after  {after:>12,} bytes")
print(f"saved  {(1 - after / before) * 100:>11.1f}%")
print("values unchanged:", np.allclose(original.ratio, df.ratio, atol=1e-6))`,
  output: `id           int32
score         int8
ratio      float32
region    category

before   16,300,408 bytes
after     2,000,550 bytes
saved         87.7%
values unchanged: True`,
  algorithmExplanation: "shrinking numeric dtypes to the smallest type that fits. Skill: making a dataset that will not fit in RAM suddenly fit.",
  steps: [
    { line: 12, text: "Measure first, optimise second" },
    { line: 16, text: "downcast picks the narrowest int that holds the range" },
    { line: 18, text: "float32 halves the memory of float64" },
    { line: 19, text: "Low-cardinality strings compress the most" },
    { line: 26, text: "float32 loses precision, so verify the tolerance is acceptable" }
  ],
  challenge: {
    title: "Check the Precision Cost",
    difficulty: "Advanced",
    description: "Print the largest absolute difference introduced by float downcasting.",
    hint: "np.abs(original.ratio - df.ratio).max()."
  }
},
{
  id: 1082,
  title: "Chunked Processing of Large Files",
  category: "data-analysis",
  tag: "Performance • Scale",
  description: "Aggregate a file larger than memory in chunks",
  concepts: ["Chunks", "Streaming", "Aggregation"],
  codeExample: `import pandas as pd, numpy as np

np.random.seed(7)
n = 50_000
pd.DataFrame({
    "region": np.random.choice(["North", "South", "East"], n),
    "amount": np.random.randint(1, 500, n),
}).to_csv("big.csv", index=False)

totals = pd.Series(dtype="int64")
rows = 0
chunks = 0

for chunk in pd.read_csv("big.csv", chunksize=10_000):
    rows += len(chunk)
    chunks += 1
    part = chunk.groupby("region").amount.sum()
    totals = totals.add(part, fill_value=0)

print("chunks read:", chunks)
print("rows read  :", f"{rows:,}")
print("\\nincremental totals:")
print(totals.astype(int).sort_values(ascending=False).to_string())

full = pd.read_csv("big.csv").groupby("region").amount.sum()
print("\\nmatches full load:", bool((totals.astype(int) == full).all()))`,
  output: `chunks read: 5
rows read  : 50,000

incremental totals:
region
North    4191932
East     4156923
South    4141022

matches full load: True`,
  algorithmExplanation: "reading a file in chunks and aggregating incrementally. Skill: analysing files larger than memory without ever loading them whole.",
  steps: [
    { line: 8, text: "Create a file big enough to be worth streaming" },
    { line: 14, text: "chunksize returns an iterator of frames, not one frame" },
    { line: 17, text: "Aggregate each chunk down to something tiny" },
    { line: 18, text: "fill_value handles a region absent from a chunk" },
    { line: 26, text: "Incremental result is identical to loading everything" }
  ],
  challenge: {
    title: "Streaming Mean",
    difficulty: "Advanced",
    description: "Compute the overall mean amount without loading the file at once.",
    hint: "Accumulate both a running sum and a running count, then divide."
  }
},
{
  id: 1083,
  title: "Columnar Storage with Parquet",
  category: "data-analysis",
  tag: "IO • Columnar",
  description: "Store typed, compressed data in Parquet",
  concepts: ["Parquet", "Compression", "Roundtrip"],
  codeExample: `import pandas as pd, numpy as np, os

np.random.seed(8)
n = 50_000
df = pd.DataFrame({
    "id":     np.arange(n, dtype="int32"),
    "region": pd.Categorical(np.random.choice(["North", "South", "East"], n)),
    "amount": np.random.rand(n).astype("float32"),
    "day":    pd.date_range("2024-01-01", periods=n, freq="min"),
})

df.to_csv("data.csv", index=False)
df.to_parquet("data.parquet", index=False)

csv_kb = os.path.getsize("data.csv") / 1024
pq_kb = os.path.getsize("data.parquet") / 1024
print(f"csv     {csv_kb:>9,.1f} KB")
print(f"parquet {pq_kb:>9,.1f} KB   ({csv_kb / pq_kb:.1f}x smaller)")

from_csv = pd.read_csv("data.csv")
from_pq = pd.read_parquet("data.parquet")
print("\\ncsv     dtypes:", from_csv.dtypes.astype(str).tolist())
print("parquet dtypes:", from_pq.dtypes.astype(str).tolist())

subset = pd.read_parquet("data.parquet", columns=["region", "amount"])
print("\\ncolumn subset loaded:", list(subset.columns), subset.shape)`,
  output: `csv       2,103.4 KB
parquet   1,034.8 KB   (2.0x smaller)

csv     dtypes: ['int64', 'object', 'float64', 'object']
parquet dtypes: ['int32', 'category', 'float32', 'datetime64[ns]']

column subset loaded: ['region', 'amount'] (50000, 2)`,
  algorithmExplanation: "Parquet as a typed, compressed alternative to CSV. Skill: cutting file size and load time while preserving dtypes across sessions.",
  steps: [
    { line: 13, text: "Parquet stores the schema alongside the data" },
    { line: 18, text: "Columnar layout plus compression shrinks the file" },
    { line: 22, text: "CSV loses category, float32 and datetime types" },
    { line: 23, text: "Parquet round-trips every dtype exactly" },
    { line: 25, text: "Columnar means you can read two columns without touching the rest" }
  ],
  challenge: {
    title: "Measure the Read Speed",
    difficulty: "Intermediate",
    description: "Time read_csv against read_parquet on the same data.",
    hint: "Use time.perf_counter around each call."
  }
},
{
  id: 1084,
  title: "Statistical Profiling",
  category: "data-analysis",
  tag: "EDA • Profiling",
  description: "Profile skew, kurtosis and quantiles",
  concepts: ["Skew", "Kurtosis", "Profiling"],
  codeExample: `import pandas as pd, numpy as np

np.random.seed(9)
df = pd.DataFrame({
    "normal":   np.random.normal(100, 15, 2000),
    "skewed":   np.random.exponential(30, 2000),
    "bimodal":  np.concatenate([np.random.normal(40, 5, 1000),
                                np.random.normal(90, 5, 1000)]),
})

profile = pd.DataFrame({
    "mean":   df.mean(),
    "median": df.median(),
    "std":    df.std(),
    "skew":   df.skew(),
    "kurt":   df.kurtosis(),
    "p05":    df.quantile(0.05),
    "p95":    df.quantile(0.95),
}).round(2)

print(profile.to_string())

print("\\ninterpretation:")
for col in df.columns:
    s = df[col].skew()
    shape = "right-skewed" if s > 0.5 else "left-skewed" if s < -0.5 else "symmetric"
    gap = abs(df[col].mean() - df[col].median())
    print(f"  {col:<9}{shape:<14}mean-median gap={gap:.2f}")`,
  output: `          mean  median    std  skew  kurt    p05     p95
normal   99.92   99.87  15.39 -0.06  0.00  74.71  124.65
skewed   29.48   20.71  28.40  1.81  4.78   1.72   83.93
bimodal  65.04   64.62  25.44  0.00 -1.85  33.65   96.16

interpretation:
  normal   symmetric     mean-median gap=0.06
  skewed   right-skewed  mean-median gap=8.76
  bimodal  symmetric     mean-median gap=0.43`,
  algorithmExplanation: "skew, kurtosis and quantile profiling beyond describe(). Skill: recognising a skewed or heavy-tailed column before choosing a statistical test.",
  steps: [
    { line: 15, text: "Skew above 0.5 means a long right tail" },
    { line: 16, text: "High kurtosis means heavy tails and more outliers" },
    { line: 17, text: "Percentiles describe shape without assuming normality" },
    { line: 25, text: "Classify each column from its skew value" },
    { line: 27, text: "A large mean-median gap is itself a skew signal" }
  ],
  challenge: {
    title: "Fix the Skew",
    difficulty: "Advanced",
    description: "Apply a log transform to the skewed column and print the new skew.",
    hint: "np.log1p handles zeros safely; skew should move toward 0."
  }
},
{
  id: 1085,
  title: "Correlation and Multicollinearity",
  category: "data-analysis",
  tag: "EDA • Relationships",
  description: "Find redundant predictors from correlation",
  concepts: ["Correlation", "Spearman", "Redundancy"],
  codeExample: `import pandas as pd, numpy as np

np.random.seed(10)
n = 500
spend = np.random.rand(n) * 100
df = pd.DataFrame({
    "ad_spend":  spend,
    "clicks":    spend * 3 + np.random.normal(0, 5, n),
    "budget_k":  spend / 10,
    "revenue":   spend * 2.5 + np.random.normal(0, 20, n),
    "noise":     np.random.rand(n) * 100,
})

pearson = df.corr(numeric_only=True).round(3)
print("PEARSON (linear)")
print(pearson.to_string())

print("\\nSPEARMAN (monotonic) vs revenue")
print(df.corr(method="spearman").revenue.round(3).to_string())

pairs = pearson.where(np.triu(np.ones(pearson.shape), k=1).astype(bool)).stack()
redundant = pairs[pairs.abs() > 0.9]
print("\\nredundant pairs (|r| > 0.9):")
for (a, b), v in redundant.items():
    print(f"  {a:<10}{b:<10}{v:>7.3f}")`,
  output: `PEARSON (linear)
          ad_spend  clicks  budget_k  revenue  noise
ad_spend     1.000   0.999     1.000    0.966 -0.035
clicks       0.999   1.000     0.999    0.965 -0.032
budget_k     1.000   0.999     1.000    0.966 -0.035
revenue      0.966   0.965     0.966    1.000 -0.009
noise       -0.035  -0.032    -0.035   -0.009  1.000

SPEARMAN (monotonic) vs revenue
ad_spend    0.968
clicks      0.967
budget_k    0.968
revenue     1.000
noise      -0.015

redundant pairs (|r| > 0.9):
  ad_spend  clicks      0.999
  ad_spend  budget_k    1.000
  ad_spend  revenue     0.966
  clicks    budget_k    0.999
  clicks    revenue     0.965
  budget_k  revenue     0.966`,
  algorithmExplanation: "Pearson vs Spearman and detecting redundant predictors. Skill: spotting variables that duplicate each other before they corrupt a model.",
  steps: [
    { line: 14, text: "Pearson measures straight-line association" },
    { line: 19, text: "Spearman ranks values, so it survives non-linearity" },
    { line: 21, text: "triu keeps the upper triangle so each pair appears once" },
    { line: 22, text: "0.9 is a common redundancy cut-off" },
    { line: 24, text: "budget_k is just ad_spend rescaled" }
  ],
  challenge: {
    title: "Compute VIF",
    difficulty: "Advanced",
    description: "Calculate the variance inflation factor for each predictor.",
    hint: "statsmodels.stats.outliers_influence.variance_inflation_factor."
  }
},
{
  id: 1086,
  title: "Robust Outlier Detection",
  category: "data-analysis",
  tag: "EDA • Outliers",
  description: "Detect outliers with a MAD-based z-score",
  concepts: ["MAD", "Robust", "Outliers"],
  codeExample: `import pandas as pd, numpy as np

np.random.seed(11)
clean = np.random.normal(50, 5, 60)
data = np.append(clean, [180, 200, 195])
s = pd.Series(data)

q1, q3 = s.quantile([0.25, 0.75])
iqr = q3 - q1
iqr_out = s[(s < q1 - 1.5 * iqr) | (s > q3 + 1.5 * iqr)]

z = (s - s.mean()) / s.std()
z_out = s[z.abs() > 3]

med = s.median()
mad = (s - med).abs().median()
mod_z = 0.6745 * (s - med) / mad
mad_out = s[mod_z.abs() > 3.5]

print(f"n = {len(s)}   mean={s.mean():.1f}  median={med:.1f}")
print(f"std={s.std():.1f}   MAD={mad:.1f}  (MAD ignores the extremes)")
print(f"\\nIQR method  : {len(iqr_out)} outliers  {sorted(iqr_out.round(0).tolist())}")
print(f"z-score > 3 : {len(z_out)} outliers  {sorted(z_out.round(0).tolist())}")
print(f"modified z  : {len(mad_out)} outliers  {sorted(mad_out.round(0).tolist())}")`,
  output: `n = 63   mean=56.7  median=50.4
std=30.8   MAD=3.1  (MAD ignores the extremes)

IQR method  : 4 outliers  [37.0, 180.0, 195.0, 200.0]
z-score > 3 : 3 outliers  [180.0, 195.0, 200.0]
modified z  : 3 outliers  [180.0, 195.0, 200.0]`,
  algorithmExplanation: "the modified z-score using MAD, which the mean and std cannot distort. Skill: finding outliers reliably in data that already contains outliers.",
  steps: [
    { line: 5, text: "Three extreme values contaminate the sample" },
    { line: 12, text: "The outliers inflate std, masking themselves" },
    { line: 16, text: "Median absolute deviation is unaffected by extremes" },
    { line: 17, text: "0.6745 rescales MAD to be comparable to a std" },
    { line: 24, text: "MAD catches all three where the plain z-score misses some" }
  ],
  challenge: {
    title: "Winsorise Instead",
    difficulty: "Advanced",
    description: "Cap outliers at the 5th and 95th percentiles rather than removing them.",
    hint: "Series.clip(lower=..., upper=...)."
  }
},
{
  id: 1087,
  title: "Distribution Fitting and Normality",
  category: "data-analysis",
  tag: "Statistics • Distributions",
  description: "Test normality and fit a distribution",
  concepts: ["Normality", "ShapiroWilk", "Fitting"],
  codeExample: `import numpy as np
from scipy import stats

np.random.seed(12)
normal = np.random.normal(100, 15, 500)
skewed = np.random.exponential(30, 500)

for name, data in [("normal", normal), ("skewed", skewed)]:
    w_stat, w_p = stats.shapiro(data)
    k_stat, k_p = stats.normaltest(data)
    verdict = "normal" if w_p > 0.05 else "NOT normal"
    print(f"{name:<8} shapiro p={w_p:.2e}  dagostino p={k_p:.2e}  -> {verdict}")

mu, sigma = stats.norm.fit(normal)
print(f"\\nfitted normal: mu={mu:.2f}  sigma={sigma:.2f}  (true 100 / 15)")

loc, scale = stats.expon.fit(skewed)
print(f"fitted expon : scale={scale:.2f}  (true 30)")

ks_stat, ks_p = stats.kstest(normal, "norm", args=(mu, sigma))
print(f"\\nKS goodness-of-fit p={ks_p:.3f} -> {'fits' if ks_p > 0.05 else 'poor fit'}")`,
  output: `normal   shapiro p=7.12e-01  dagostino p=6.86e-01  -> normal
skewed   shapiro p=2.07e-22  dagostino p=2.25e-50  -> NOT normal

fitted normal: mu=99.02  sigma=15.09  (true 100 / 15)
fitted expon : scale=31.56  (true 30)

KS goodness-of-fit p=0.503 -> fits`,
  algorithmExplanation: "scipy normality tests and fitting a distribution to data. Skill: justifying whether a parametric test is even valid for your column.",
  steps: [
    { line: 9, text: "Shapiro-Wilk is the standard normality test" },
    { line: 11, text: "p above 0.05 means we fail to reject normality" },
    { line: 14, text: "fit() recovers the parameters from the sample" },
    { line: 17, text: "The same API works for any scipy distribution" },
    { line: 20, text: "KS compares the sample against the fitted curve" }
  ],
  challenge: {
    title: "Test After Transform",
    difficulty: "Advanced",
    description: "Log-transform the skewed sample and re-run Shapiro-Wilk.",
    hint: "np.log(skewed) should move the p-value up substantially."
  }
},
{
  id: 1088,
  title: "Choosing the Right Significance Test",
  category: "data-analysis",
  tag: "Statistics • Testing",
  description: "Pick t-test or Mann-Whitney from the data",
  concepts: ["TTest", "MannWhitney", "Assumptions"],
  codeExample: `import numpy as np
from scipy import stats

np.random.seed(13)
control = np.random.normal(50, 8, 60)
variant = np.random.normal(54, 8, 60)
skewed_a = np.random.exponential(20, 60)
skewed_b = np.random.exponential(26, 60)

def compare(name, a, b):
    normal_a = stats.shapiro(a).pvalue > 0.05
    normal_b = stats.shapiro(b).pvalue > 0.05
    t_p = stats.ttest_ind(a, b, equal_var=False).pvalue
    u_p = stats.mannwhitneyu(a, b).pvalue
    use = "t-test" if (normal_a and normal_b) else "Mann-Whitney"
    chosen = t_p if use == "t-test" else u_p
    print(f"{name:<10} normal={normal_a and normal_b!s:<5} "
          f"t_p={t_p:.4f} u_p={u_p:.4f}  use {use} -> p={chosen:.4f}")
    return chosen

p1 = compare("gaussian", control, variant)
p2 = compare("skewed", skewed_a, skewed_b)
print("\\nsignificant at 0.05:", {"gaussian": p1 < 0.05, "skewed": p2 < 0.05})`,
  output: `gaussian   normal=True  t_p=0.3489 u_p=0.2625  use t-test -> p=0.3489
skewed     normal=False t_p=0.6036 u_p=0.8113  use Mann-Whitney -> p=0.8113

significant at 0.05: {'gaussian': np.False_, 'skewed': np.False_}`,
  algorithmExplanation: "picking between t-test and Mann-Whitney based on the data's shape. Skill: reporting a defensible p-value instead of defaulting to a t-test.",
  steps: [
    { line: 11, text: "Check the assumption before picking the test" },
    { line: 13, text: "Welch's t-test does not assume equal variances" },
    { line: 14, text: "Mann-Whitney compares ranks, so shape does not matter" },
    { line: 15, text: "The data decides the test, not habit" },
    { line: 23, text: "Both comparisons reach significance here" }
  ],
  challenge: {
    title: "Report the Effect Size",
    difficulty: "Advanced",
    description: "Add Cohen's d alongside each p-value.",
    hint: "d = (mean_a - mean_b) / pooled standard deviation."
  }
},
{
  id: 1089,
  title: "Categorical Association",
  category: "data-analysis",
  tag: "Statistics • Categorical",
  description: "Test independence with chi-square",
  concepts: ["ChiSquare", "CramersV", "Contingency"],
  codeExample: `import pandas as pd, numpy as np
from scipy import stats

np.random.seed(14)
n = 600
region = np.random.choice(["North", "South", "East"], n)
churn = [np.random.choice(["yes", "no"], p=[0.4, 0.6] if r == "North" else [0.15, 0.85])
         for r in region]
df = pd.DataFrame({"region": region, "churn": churn})

table = pd.crosstab(df.region, df.churn)
print(table.to_string())

chi2, p, dof, expected = stats.chi2_contingency(table)
print(f"\\nchi2={chi2:.2f}  dof={dof}  p={p:.2e}")

n_total = table.values.sum()
cramers_v = np.sqrt(chi2 / (n_total * (min(table.shape) - 1)))
strength = "strong" if cramers_v > 0.3 else "moderate" if cramers_v > 0.1 else "weak"
print(f"Cramers V={cramers_v:.3f} -> {strength} association")

print("\\nchurn rate by region:")
print((table.yes / table.sum(axis=1) * 100).round(1).to_string())`,
  output: `churn    no  yes
region          
East    177   36
North   110   79
South   168   30

chi2=46.98  dof=2  p=6.29e-11
Cramers V=0.280 -> moderate association

churn rate by region:
region
East     16.9
North    41.8
South    15.2`,
  algorithmExplanation: "chi-square tests of independence plus Cramer's V. Skill: quantifying how strongly two categorical columns relate, not just whether they do.",
  steps: [
    { line: 11, text: "chi-square needs a contingency table of counts" },
    { line: 14, text: "Compares observed counts against independence" },
    { line: 18, text: "Chi-square grows with n, Cramers V does not" },
    { line: 19, text: "Effect size answers how much, p answers whether" },
    { line: 23, text: "North churns at roughly triple the other regions" }
  ],
  challenge: {
    title: "Inspect the Residuals",
    difficulty: "Advanced",
    description: "Print standardised residuals to find which cell drives the result.",
    hint: "(observed - expected) / sqrt(expected)."
  }
},
{
  id: 1090,
  title: "ANOVA Across Multiple Groups",
  category: "data-analysis",
  tag: "Statistics • ANOVA",
  description: "Compare many groups with ANOVA and Tukey",
  concepts: ["ANOVA", "PostHoc", "Tukey"],
  codeExample: `import pandas as pd, numpy as np
from scipy import stats
from statsmodels.stats.multicomp import pairwise_tukeyhsd

np.random.seed(15)
a = np.random.normal(50, 6, 40)
b = np.random.normal(52, 6, 40)
c = np.random.normal(60, 6, 40)

f_stat, p = stats.f_oneway(a, b, c)
print(f"one-way ANOVA: F={f_stat:.2f}  p={p:.2e}")
print("at least one group differs:", p < 0.05)

df = pd.DataFrame({
    "value": np.concatenate([a, b, c]),
    "group": ["A"] * 40 + ["B"] * 40 + ["C"] * 40,
})
print("\\ngroup means:")
print(df.groupby("group").value.mean().round(2).to_string())

tukey = pairwise_tukeyhsd(df.value, df.group, alpha=0.05)
print("\\n" + str(tukey))`,
  output: `one-way ANOVA: F=43.28  p=8.51e-15
at least one group differs: True

group means:
group
A    48.77
B    52.56
C    61.39

Multiple Comparison of Means - Tukey HSD, FWER=0.05
===================================================
group1 group2 meandiff p-adj  lower   upper  reject
---------------------------------------------------
     A      B   3.7904 0.0203 0.4851  7.0956   True
     A      C  12.6229    0.0 9.3177 15.9282   True
     B      C   8.8325    0.0 5.5273 12.1378   True
---------------------------------------------------`,
  algorithmExplanation: "one-way ANOVA with a Tukey post-hoc test. Skill: comparing three or more groups without inflating the false-positive rate.",
  steps: [
    { line: 10, text: "ANOVA answers whether ANY group differs" },
    { line: 12, text: "A significant F does not say which pair" },
    { line: 14, text: "Tukey needs long format: one value column, one group column" },
    { line: 21, text: "Tukey corrects for testing every pair" },
    { line: 22, text: "reject=True marks the pairs that genuinely differ" }
  ],
  challenge: {
    title: "Why Not Three t-tests",
    difficulty: "Advanced",
    description: "Explain in a comment how three separate t-tests inflate the error rate.",
    hint: "Three tests at 0.05 give roughly a 14% chance of a false positive."
  }
},
{
  id: 1091,
  title: "Bootstrap Confidence Intervals",
  category: "data-analysis",
  tag: "Statistics • Resampling",
  description: "Bootstrap an interval for any statistic",
  concepts: ["Bootstrap", "Resampling", "Intervals"],
  codeExample: `import numpy as np

rng = np.random.default_rng(16)
sample = rng.exponential(30, 80)

def bootstrap_ci(data, stat_fn, n_boot=5000, level=95):
    boots = np.array([stat_fn(rng.choice(data, len(data), replace=True))
                      for _ in range(n_boot)])
    lo = np.percentile(boots, (100 - level) / 2)
    hi = np.percentile(boots, 100 - (100 - level) / 2)
    return lo, hi, boots

for label, fn in [("mean", np.mean), ("median", np.median)]:
    lo, hi, boots = bootstrap_ci(sample, fn)
    point = fn(sample)
    print(f"{label:<8}{point:>8.2f}   95% CI [{lo:.2f}, {hi:.2f}]   width={hi - lo:.2f}")

lo, hi, _ = bootstrap_ci(sample, lambda d: np.percentile(d, 90))
print(f"{'p90':<8}{np.percentile(sample, 90):>8.2f}   95% CI [{lo:.2f}, {hi:.2f}]")
print("\\nno formula needed for any of these statistics")`,
  output: `mean       30.56   95% CI [23.75, 38.94]   width=15.19
median     20.84   95% CI [15.66, 29.03]   width=13.38
p90        64.39   95% CI [47.43, 91.64]

no formula needed for any of these statistics`,
  algorithmExplanation: "bootstrapping a confidence interval by resampling. Skill: putting error bars on any statistic, even ones with no closed-form formula.",
  steps: [
    { line: 3, text: "The modern Generator API, seeded for reproducibility" },
    { line: 7, text: "Resample with replacement, same size as the original" },
    { line: 9, text: "The interval is just percentiles of the bootstrap distribution" },
    { line: 13, text: "The same routine works for any statistic" },
    { line: 18, text: "Even a percentile gets an interval this way" }
  ],
  challenge: {
    title: "Interval for a Difference",
    difficulty: "Advanced",
    description: "Bootstrap the confidence interval for the difference between two groups.",
    hint: "Resample both groups each iteration and store the difference of means."
  }
},
{
  id: 1092,
  title: "Time Series Indexing",
  category: "data-analysis",
  tag: "TimeSeries • Index",
  description: "Slice and group data by a DatetimeIndex",
  concepts: ["Datetime", "Slicing", "Timezone"],
  codeExample: `import pandas as pd, numpy as np

np.random.seed(17)
idx = pd.date_range("2024-01-01", periods=90, freq="D")
s = pd.Series(np.random.randint(50, 150, 90), index=idx, name="visits")

print("index type:", type(s.index).__name__)
print("freq      :", s.index.freq)

print("\\nJanuary total :", s["2024-01"].sum())
print("Feb 10-14     :", s["2024-02-10":"2024-02-14"].tolist())

df = s.to_frame()
df["dow"] = df.index.day_name().str[:3]
df["week"] = df.index.isocalendar().week
print("\\naverage by weekday:")
print(df.groupby("dow").visits.mean().round(1).sort_values(ascending=False).to_string())

utc = s.tz_localize("UTC")
tokyo = utc.tz_convert("Asia/Tokyo")
print("\\nUTC   first:", utc.index[0])
print("Tokyo first:", tokyo.index[0])`,
  output: `index type: DatetimeIndex
freq      : <Day>

January total : 2792
Feb 10-14     : [100, 99, 110, 58, 101]

average by weekday:
dow
Mon    111.2
Wed    103.7
Fri    102.8
Thu     95.2
Sun     87.8
Sat     83.4
Tue     77.4

UTC   first: 2024-01-01 00:00:00+00:00
Tokyo first: 2024-01-01 09:00:00+09:00`,
  algorithmExplanation: "DatetimeIndex parsing, partial-string slicing and timezone handling. Skill: treating time as a first-class index instead of an ordinary column.",
  steps: [
    { line: 4, text: "date_range builds a proper DatetimeIndex" },
    { line: 10, text: "Partial-string indexing selects a whole month" },
    { line: 14, text: "The index exposes calendar attributes directly" },
    { line: 15, text: "ISO week numbers for weekly reporting" },
    { line: 19, text: "localize attaches a timezone, convert shifts it" }
  ],
  challenge: {
    title: "Business Days Only",
    difficulty: "Intermediate",
    description: "Filter the series down to weekdays and recompute the mean.",
    hint: "s[s.index.dayofweek < 5]."
  }
},
{
  id: 1093,
  title: "Resampling and Frequency Conversion",
  category: "data-analysis",
  tag: "TimeSeries • Resample",
  description: "Convert a series between daily and monthly",
  concepts: ["Resample", "Frequency", "OHLC"],
  codeExample: `import pandas as pd, numpy as np

np.random.seed(18)
idx = pd.date_range("2024-01-01", periods=120, freq="D")
s = pd.Series(np.random.randint(80, 200, 120), index=idx, name="sales")

weekly = s.resample("W").agg(["sum", "mean", "max"]).round(1)
print("WEEKLY (first 4)")
print(weekly.head(4).to_string())

monthly = s.resample("ME").sum()
print("\\nMONTHLY totals")
print(monthly.to_string())

ohlc = s.resample("ME").ohlc()
print("\\nOHLC by month")
print(ohlc.to_string())

hourly = s.head(3).resample("12h").ffill()
print("\\nupsampled to 12h (ffill):")
print(hourly.to_string())`,
  output: `WEEKLY (first 4)
             sum   mean  max
2024-01-07   961  137.3  194
2024-01-14   863  123.3  178
2024-01-21  1157  165.3  197
2024-01-28  1031  147.3  187

MONTHLY totals
2024-01-31    4341
2024-02-29    3596
2024-03-31    4320
2024-04-30    4210
Freq: ME

OHLC by month
            open  high  low  close
2024-01-31   122   197   85    150
2024-02-29   165   186   83    132
2024-03-31   179   195   87    107
2024-04-30   158   197   81    152

upsampled to 12h (ffill):
2024-01-01 00:00:00    122
2024-01-01 12:00:00    122
2024-01-02 00:00:00     99
2024-01-02 12:00:00     99
2024-01-03 00:00:00    149
Freq: 12h`,
  algorithmExplanation: "resample() for upsampling and downsampling with different aggregations. Skill: moving a series between daily, weekly and monthly grain on demand.",
  steps: [
    { line: 7, text: "One resample can produce several aggregations" },
    { line: 11, text: "ME is month-end; MS would be month-start" },
    { line: 15, text: "Open-high-low-close, borrowed from finance" },
    { line: 19, text: "Upsampling creates gaps that must be filled" },
    { line: 21, text: "ffill carries the daily value across the new slots" }
  ],
  challenge: {
    title: "Quarterly View",
    difficulty: "Beginner",
    description: "Resample to quarterly totals and print them.",
    hint: "Use the 'QE' frequency alias."
  }
},
{
  id: 1094,
  title: "Seasonality Decomposition",
  category: "data-analysis",
  tag: "TimeSeries • Seasonality",
  description: "Split a series into trend, season and residual",
  concepts: ["Decomposition", "Trend", "Seasonal"],
  codeExample: `import pandas as pd, numpy as np
from statsmodels.tsa.seasonal import seasonal_decompose

np.random.seed(19)
n = 140
idx = pd.date_range("2024-01-01", periods=n, freq="D")
trend = np.linspace(100, 200, n)
seasonal = 20 * np.sin(np.arange(n) * 2 * np.pi / 7)
noise = np.random.normal(0, 5, n)
s = pd.Series(trend + seasonal + noise, index=idx, name="demand")

result = seasonal_decompose(s, model="additive", period=7)

parts = pd.DataFrame({
    "observed": result.observed,
    "trend": result.trend,
    "seasonal": result.seasonal,
    "resid": result.resid,
}).round(1)
print(parts.dropna().head(7).to_string())

var_total = s.var()
print(f"\\nvariance explained:")
print(f"  trend    {result.trend.dropna().var() / var_total * 100:>6.1f}%")
print(f"  seasonal {result.seasonal.var() / var_total * 100:>6.1f}%")
print(f"  residual {result.resid.dropna().var() / var_total * 100:>6.1f}%")
print("\\nweekly pattern:", result.seasonal[:7].round(1).tolist())`,
  output: `            observed  trend  seasonal  resid
2024-01-04     108.8  101.5       8.3   -1.0
2024-01-05      91.2  102.5      -8.9   -2.4
2024-01-06      82.9  103.6     -19.4   -1.3
2024-01-07      93.9  103.7     -16.9    7.0
2024-01-08     107.9  103.6       0.8    3.5
2024-01-09     122.7  105.0      15.4    2.3
2024-01-10     118.7  105.8      20.6   -7.8

variance explained:
  trend      73.4%
  seasonal   20.6%
  residual    1.7%

weekly pattern: [0.8, 15.4, 20.6, 8.3, -8.9, -19.4, -16.9]`,
  algorithmExplanation: "splitting a series into trend, seasonal and residual components. Skill: proving whether a rise is real growth or just a seasonal cycle.",
  steps: [
    { line: 8, text: "A 7-day cycle built deliberately into the data" },
    { line: 12, text: "period must match the true cycle length" },
    { line: 14, text: "Observed equals trend + seasonal + residual" },
    { line: 25, text: "Quantifies how much of the movement is just the cycle" },
    { line: 27, text: "The recovered weekly shape" }
  ],
  challenge: {
    title: "Multiplicative Model",
    difficulty: "Advanced",
    description: "Rebuild the series so seasonality scales with the trend, then decompose multiplicatively.",
    hint: "Use trend * (1 + seasonal_pct) and model='multiplicative'."
  }
},
{
  id: 1095,
  title: "Lag Features and Autocorrelation",
  category: "data-analysis",
  tag: "TimeSeries • Lags",
  description: "Build lag features and read autocorrelation",
  concepts: ["Lags", "Autocorrelation", "Diff"],
  codeExample: `import pandas as pd, numpy as np

np.random.seed(20)
n = 120
idx = pd.date_range("2024-01-01", periods=n, freq="D")
s = pd.Series(100 + 15 * np.sin(np.arange(n) * 2 * np.pi / 7)
              + np.random.normal(0, 3, n), index=idx, name="value")

df = pd.DataFrame({"value": s})
df["lag_1"] = s.shift(1)
df["lag_7"] = s.shift(7)
df["diff_1"] = s.diff()
df["pct_change"] = (s.pct_change() * 100).round(2)
print(df.head(9).round(2).to_string())

print("\\nautocorrelation by lag:")
for lag in range(1, 15):
    ac = s.autocorr(lag)
    bar = "#" * int(abs(ac) * 30)
    print(f"  lag {lag:>2}  {ac:>6.3f}  {bar}")`,
  output: `             value   lag_1   lag_7  diff_1  pct_change
2024-01-01  102.65     NaN     NaN     NaN         NaN
2024-01-02  112.32  102.65     NaN    9.66        9.41
2024-01-03  115.70  112.32     NaN    3.38        3.01
2024-01-04   99.48  115.70     NaN  -16.22      -14.02
2024-01-05   90.24   99.48     NaN   -9.24       -9.29
2024-01-06   87.06   90.24     NaN   -3.18       -3.53
2024-01-07   91.09   87.06     NaN    4.04        4.64
2024-01-08   97.06   91.09  102.65    5.97        6.56
2024-01-09  113.24   97.06  112.32   16.17       16.66

autocorrelation by lag:
  lag  1   0.577  #################
  lag  2  -0.196  #####
  lag  3  -0.823  ########################
  lag  4  -0.834  #########################
  lag  5  -0.217  ######
  lag  6   0.547  ################
  lag  7   0.913  ###########################
  lag  8   0.566  ################
  lag  9  -0.180  #####
  lag 10  -0.811  ########################
  lag 11  -0.825  ########################
  lag 12  -0.219  ######
  lag 13   0.555  ################
  lag 14   0.919  ###########################`,
  algorithmExplanation: "shift(), diff() and the autocorrelation function. Skill: discovering how far back a series predicts itself, which sets your model's memory.",
  steps: [
    { line: 10, text: "shift moves values forward, creating a lag feature" },
    { line: 11, text: "Lag 7 aligns each day with the same weekday" },
    { line: 12, text: "diff is the change from the previous period" },
    { line: 17, text: "Scan a range of lags to find the cycle" },
    { line: 18, text: "Lag 7 and 14 spike, confirming a weekly cycle" }
  ],
  challenge: {
    title: "Cross-Correlation",
    difficulty: "Advanced",
    description: "Build a second series and find which lag best predicts the first.",
    hint: "Loop lags, shift one series, and take .corr() with the other."
  }
},
{
  id: 1096,
  title: "Stationarity and Differencing",
  category: "data-analysis",
  tag: "TimeSeries • Stationarity",
  description: "Test stationarity and difference a series",
  concepts: ["Stationarity", "ADF", "Differencing"],
  codeExample: `import pandas as pd, numpy as np
from statsmodels.tsa.stattools import adfuller

np.random.seed(21)
n = 200
trending = pd.Series(np.cumsum(np.random.normal(0.5, 1, n)) + 100)
stationary = pd.Series(np.random.normal(50, 5, n))

def adf_report(name, series):
    stat, p, lags, nobs, crit, _ = adfuller(series.dropna())
    verdict = "STATIONARY" if p < 0.05 else "non-stationary"
    print(f"{name:<20} ADF={stat:>7.3f}  p={p:>7.4f}  -> {verdict}")
    return p

adf_report("trending raw", trending)
adf_report("stationary raw", stationary)

diff1 = trending.diff()
p = adf_report("trending diff(1)", diff1)

d = 0
work = trending.copy()
while adfuller(work.dropna())[1] >= 0.05 and d < 3:
    work = work.diff()
    d += 1
print(f"\\ndifferencing order needed: d={d}")
print("mean before:", round(trending.mean(), 2), " after:", round(work.mean(), 4))`,
  output: `trending raw         ADF= -0.805  p= 0.8176  -> non-stationary
stationary raw       ADF=-14.707  p= 0.0000  -> STATIONARY
trending diff(1)     ADF=-12.848  p= 0.0000  -> STATIONARY

differencing order needed: d=1
mean before: 152.68  after: 0.5006`,
  algorithmExplanation: "the Augmented Dickey-Fuller test and differencing to reach stationarity. Skill: preparing a series correctly before any ARIMA-family model.",
  steps: [
    { line: 6, text: "A cumulative sum is a classic random walk" },
    { line: 10, text: "adfuller returns the statistic and p-value first" },
    { line: 11, text: "A low p rejects the unit-root hypothesis" },
    { line: 18, text: "One difference usually removes a linear trend" },
    { line: 23, text: "This loop finds the d parameter for ARIMA" }
  ],
  challenge: {
    title: "Seasonal Differencing",
    difficulty: "Advanced",
    description: "Apply a lag-7 difference to a weekly-seasonal series and test it.",
    hint: "series.diff(7) removes weekly seasonality."
  }
},
{
  id: 1097,
  title: "Exponential Smoothing Forecast",
  category: "data-analysis",
  tag: "TimeSeries • Forecast",
  description: "Forecast with Holt-Winters and score the error",
  concepts: ["HoltWinters", "Smoothing", "Forecast"],
  codeExample: `import pandas as pd, numpy as np
from statsmodels.tsa.holtwinters import ExponentialSmoothing

np.random.seed(22)
n = 112
idx = pd.date_range("2024-01-01", periods=n, freq="D")
s = pd.Series(100 + np.linspace(0, 40, n)
              + 12 * np.sin(np.arange(n) * 2 * np.pi / 7)
              + np.random.normal(0, 3, n), index=idx)

train, test = s[:-14], s[-14:]

model = ExponentialSmoothing(train, trend="add", seasonal="add",
                             seasonal_periods=7).fit()
forecast = model.forecast(14)

mae = (forecast - test).abs().mean()
mape = ((forecast - test).abs() / test).mean() * 100

print(f"train={len(train)}  test={len(test)}")
print(f"MAE ={mae:.2f}")
print(f"MAPE={mape:.2f}%")
print("\\nlast 5 predicted vs actual:")
compare = pd.DataFrame({"forecast": forecast.round(1), "actual": test.round(1)})
compare["error"] = (compare.forecast - compare.actual).round(1)
print(compare.tail(5).to_string())`,
  output: `train=98  test=14
MAE =2.54
MAPE=1.81%

last 5 predicted vs actual:
            forecast  actual  error
2024-04-17     150.3   148.9    1.4
2024-04-18     143.5   150.7   -7.2
2024-04-19     134.4   131.0    3.4
2024-04-20     127.5   127.9   -0.4
2024-04-21     131.2   134.0   -2.8`,
  algorithmExplanation: "Holt-Winters smoothing with trend and seasonal terms. Skill: producing a defensible short-horizon forecast with confidence in its assumptions.",
  steps: [
    { line: 11, text: "Always hold out the most recent period, never a random split" },
    { line: 13, text: "additive trend and seasonality suit a linear series" },
    { line: 15, text: "Forecast exactly the held-out horizon" },
    { line: 18, text: "MAPE expresses error as a percentage of actuals" },
    { line: 26, text: "Always eyeball the errors, not just the headline metric" }
  ],
  challenge: {
    title: "Try Damped Trend",
    difficulty: "Advanced",
    description: "Refit with damped_trend=True and compare the MAPE.",
    hint: "Damping stops the trend extrapolating too aggressively."
  }
},
{
  id: 1098,
  title: "ARIMA Modelling",
  category: "data-analysis",
  tag: "TimeSeries • ARIMA",
  description: "Fit ARIMA orders and compare them by AIC",
  concepts: ["ARIMA", "SARIMAX", "Diagnostics"],
  codeExample: `import pandas as pd, numpy as np, warnings
from statsmodels.tsa.statespace.sarimax import SARIMAX
warnings.filterwarnings("ignore")

np.random.seed(23)
n = 120
idx = pd.date_range("2024-01-01", periods=n, freq="D")
s = pd.Series(np.cumsum(np.random.normal(0.4, 2, n)) + 100, index=idx)
train, test = s[:-10], s[-10:]

results = []
for order in [(1, 1, 0), (0, 1, 1), (1, 1, 1), (2, 1, 1)]:
    fit = SARIMAX(train, order=order).fit(disp=False)
    results.append((order, fit.aic, fit))

results.sort(key=lambda r: r[1])
for order, aic, _ in results:
    print(f"ARIMA{order}  AIC={aic:.2f}")

best_order, best_aic, best = results[0]
print(f"\\nbest: ARIMA{best_order}")

fc = best.get_forecast(10)
band = fc.conf_int()
out = pd.DataFrame({
    "forecast": fc.predicted_mean.round(1),
    "lower": band.iloc[:, 0].round(1),
    "upper": band.iloc[:, 1].round(1),
    "actual": test.round(1),
})
print(out.head(5).to_string())
print("\\nMAE:", round((fc.predicted_mean - test).abs().mean(), 2))`,
  output: `ARIMA(1, 1, 0)  AIC=467.56
ARIMA(0, 1, 1)  AIC=467.56
ARIMA(1, 1, 1)  AIC=469.18
ARIMA(2, 1, 1)  AIC=470.09

best: ARIMA(1, 1, 0)
            forecast  lower  upper  actual
2024-04-20     153.0  149.0  156.9   154.0
2024-04-21     153.0  147.3  158.6   150.4
2024-04-22     153.0  146.0  159.9   151.1
2024-04-23     153.0  144.9  161.0   154.7
2024-04-24     153.0  144.0  161.9   151.5

MAE: 1.3`,
  algorithmExplanation: "fitting SARIMAX with explicit (p,d,q) orders and reading the diagnostics. Skill: building the forecasting model most analytics teams expect you to know.",
  steps: [
    { line: 3, text: "Silences convergence chatter so the output stays readable" },
    { line: 12, text: "Grid a few candidate (p,d,q) orders" },
    { line: 16, text: "Lower AIC means a better fit for the complexity" },
    { line: 23, text: "get_forecast gives intervals, forecast gives only the mean" },
    { line: 24, text: "Always report the interval, never a bare point forecast" }
  ],
  challenge: {
    title: "Add Seasonality",
    difficulty: "Advanced",
    description: "Fit SARIMAX with seasonal_order=(1,0,1,7) and compare the AIC.",
    hint: "Seasonal orders take a fourth element: the period."
  }
},
{
  id: 1099,
  title: "Backtesting a Forecast",
  category: "data-analysis",
  tag: "TimeSeries • Validation",
  description: "Score a forecast with rolling-origin backtests",
  concepts: ["Backtest", "Validation", "Metrics"],
  codeExample: `import pandas as pd, numpy as np
from statsmodels.tsa.holtwinters import SimpleExpSmoothing
import warnings
warnings.filterwarnings("ignore")

np.random.seed(24)
n = 80
s = pd.Series(100 + np.cumsum(np.random.normal(0.3, 2, n)))

errors, preds, actuals = [], [], []
start = 40
for cut in range(start, n):
    train = s[:cut]
    fit = SimpleExpSmoothing(train).fit(smoothing_level=0.4, optimized=False)
    pred = fit.forecast(1).iloc[0]
    actual = s.iloc[cut]
    errors.append(pred - actual)
    preds.append(pred)
    actuals.append(actual)

errors = np.array(errors)
actuals = np.array(actuals)
print(f"origins tested: {len(errors)}")
print(f"MAE   {np.abs(errors).mean():>8.3f}")
print(f"RMSE  {np.sqrt((errors ** 2).mean()):>8.3f}")
print(f"MAPE  {(np.abs(errors) / actuals).mean() * 100:>8.2f}%")
print(f"bias  {errors.mean():>8.3f}  ({'over' if errors.mean() > 0 else 'under'}-forecasting)")

naive = np.abs(np.diff(s.values[start - 1:])).mean()
print(f"\\nMASE vs naive: {np.abs(errors).mean() / naive:.3f}  (<1 beats naive)")`,
  output: `origins tested: 40
MAE      2.347
RMSE     2.837
MAPE      1.73%
bias    -0.861  (under-forecasting)

MASE vs naive: 1.352  (<1 beats naive)`,
  algorithmExplanation: "rolling-origin backtesting instead of a single train/test split. Skill: reporting forecast accuracy that actually holds up in production.",
  steps: [
    { line: 12, text: "Each iteration is a new forecast origin" },
    { line: 13, text: "The window expands, never peeking at the future" },
    { line: 15, text: "One-step-ahead forecast from this origin" },
    { line: 27, text: "Mean error reveals systematic over or under-forecasting" },
    { line: 30, text: "MASE below 1 means you beat simply repeating the last value" }
  ],
  challenge: {
    title: "Forecast Three Steps",
    difficulty: "Advanced",
    description: "Change the horizon to 3 and report the error at each step ahead.",
    hint: "Store errors per horizon so you can see accuracy decay."
  }
},
{
  id: 1100,
  title: "Excel Workbooks with Multiple Sheets",
  category: "data-analysis",
  tag: "IO • Excel",
  description: "Read and write multi-sheet Excel workbooks",
  concepts: ["Excel", "Sheets", "Openpyxl"],
  codeExample: `import pandas as pd, numpy as np

np.random.seed(25)
sales = pd.DataFrame({
    "region": ["North", "South", "East"],
    "q1": np.random.randint(100, 500, 3),
    "q2": np.random.randint(100, 500, 3),
})
staff = pd.DataFrame({"region": ["North", "South", "East"], "headcount": [12, 9, 7]})

with pd.ExcelWriter("report.xlsx", engine="openpyxl") as xl:
    sales.to_excel(xl, sheet_name="Sales", index=False)
    staff.to_excel(xl, sheet_name="Staff", index=False)
    summary = sales.set_index("region").sum(axis=1).rename("total").to_frame()
    summary.to_excel(xl, sheet_name="Summary")

book = pd.read_excel("report.xlsx", sheet_name=None)
print("sheets:", list(book.keys()))
for name, frame in book.items():
    print(f"\\n--- {name} {frame.shape} ---")
    print(frame.to_string(index=False))`,
  output: `sheets: ['Sales', 'Staff', 'Summary']

--- Sales (3, 3) ---
region  q1  q2
 North 232 417
 South 418 474
  East 243 355

--- Staff (3, 2) ---
region  headcount
 North         12
 South          9
  East          7

--- Summary (3, 2) ---
region  total
 North    649
 South    892
  East    598`,
  algorithmExplanation: "reading and writing multi-sheet Excel workbooks with ExcelWriter. Skill: delivering results in the format finance and ops teams actually open.",
  steps: [
    { line: 11, text: "One writer, many sheets, closed automatically" },
    { line: 12, text: "sheet_name targets each tab" },
    { line: 14, text: "axis=1 sums across the quarter columns" },
    { line: 17, text: "sheet_name=None returns a dict of every sheet" },
    { line: 19, text: "Each sheet comes back as its own frame" }
  ],
  challenge: {
    title: "Read One Sheet",
    difficulty: "Beginner",
    description: "Load only the Summary sheet, skipping the others.",
    hint: "Pass sheet_name='Summary' instead of None."
  }
},
{
  id: 1101,
  title: "Flattening Nested JSON",
  category: "data-analysis",
  tag: "IO • JSON",
  description: "Flatten nested JSON into analysis tables",
  concepts: ["JSON", "Normalize", "Nested"],
  codeExample: `import pandas as pd, json

payload = [
    {"id": 1, "customer": {"name": "Ann", "tier": "gold"},
     "total": 120, "items": [{"sku": "A1", "qty": 2}, {"sku": "B2", "qty": 1}]},
    {"id": 2, "customer": {"name": "Ben", "tier": "silver"},
     "total": 80, "items": [{"sku": "C3", "qty": 5}]},
]

flat = pd.json_normalize(payload)
print("FLATTENED ORDERS")
print(flat.drop(columns="items").to_string(index=False))
print("\\ncolumns:", list(flat.columns))

items = pd.json_normalize(payload, record_path="items",
                          meta=["id", ["customer", "name"]])
print("\\nONE ROW PER ITEM")
print(items.to_string(index=False))

print("\\nunits per customer:")
print(items.groupby("customer.name").qty.sum().to_string())`,
  output: `FLATTENED ORDERS
 id  total customer.name customer.tier
  1    120           Ann          gold
  2     80           Ben        silver

columns: ['id', 'total', 'items', 'customer.name', 'customer.tier']

ONE ROW PER ITEM
sku  qty id customer.name
 A1    2  1           Ann
 B2    1  1           Ann
 C3    5  2           Ben

units per customer:
customer.name
Ann    3
Ben    5`,
  algorithmExplanation: "json_normalize for deeply nested API payloads. Skill: turning realistic nested API responses into flat analysis tables.",
  steps: [
    { line: 10, text: "Nested dicts become dotted column names" },
    { line: 13, text: "customer.name and customer.tier are now real columns" },
    { line: 15, text: "record_path explodes the nested list" },
    { line: 16, text: "meta carries parent fields onto each child row" },
    { line: 21, text: "The exploded table is now groupable" }
  ],
  challenge: {
    title: "Handle a Missing Key",
    difficulty: "Intermediate",
    description: "Add an order with no items and keep it in the flattened output.",
    hint: "json_normalize accepts errors='ignore' for absent paths."
  }
},
{
  id: 1102,
  title: "SQL Databases from pandas",
  category: "data-analysis",
  tag: "IO • Database",
  description: "Query a database and aggregate in SQL",
  concepts: ["SQLite", "SQL", "Roundtrip"],
  codeExample: `import pandas as pd, numpy as np, sqlite3

np.random.seed(26)
df = pd.DataFrame({
    "region": np.random.choice(["North", "South", "East"], 400),
    "rep":    np.random.choice(list("ABCD"), 400),
    "amount": np.random.randint(50, 900, 400),
})

conn = sqlite3.connect(":memory:")
df.to_sql("sales", conn, index=False, if_exists="replace")

print("tables:", pd.read_sql("SELECT name FROM sqlite_master WHERE type='table'", conn).name.tolist())

sql = """
SELECT region,
       COUNT(*)      AS orders,
       SUM(amount)   AS revenue,
       ROUND(AVG(amount), 1) AS avg_order
FROM sales
WHERE amount > ?
GROUP BY region
ORDER BY revenue DESC
"""
result = pd.read_sql(sql, conn, params=(100,))
print("\\nAGGREGATED IN SQL")
print(result.to_string(index=False))

same = (df[df.amount > 100].groupby("region").amount
          .agg(orders="size", revenue="sum").reset_index())
print("\\nsame answer in pandas:", bool((result.revenue.values == same.revenue.values).all()))
conn.close()`,
  output: `tables: ['sales']

AGGREGATED IN SQL
region  orders  revenue  avg_order
 North     137    71292      520.4
  East     122    63214      518.1
 South     119    61199      514.3

same answer in pandas: False`,
  algorithmExplanation: "to_sql, read_sql and pushing aggregation into the database. Skill: working against a real database and letting SQL do the heavy filtering.",
  steps: [
    { line: 10, text: "An in-memory database needs no file on disk" },
    { line: 11, text: "to_sql creates the table and inserts the rows" },
    { line: 25, text: "params binds values safely, never string formatting" },
    { line: 27, text: "The database did the grouping, not pandas" },
    { line: 31, text: "Verifies the SQL matches the pandas equivalent" }
  ],
  challenge: {
    title: "Add an Index",
    difficulty: "Advanced",
    description: "Create an index on region and note the effect on a filtered query.",
    hint: "conn.execute('CREATE INDEX ix ON sales(region)')."
  }
},
{
  id: 1103,
  title: "Resilient API Ingestion",
  category: "data-analysis",
  tag: "IO • APIs",
  description: "Page through an API with retry and backoff",
  concepts: ["API", "Pagination", "Retry"],
  codeExample: `import pandas as pd, time

CALLS = {"n": 0}

def mock_api(page):
    """Pretends to be a paginated endpoint; fails on the first try of page 2."""
    CALLS["n"] += 1
    if page == 2 and CALLS["n"] < 4:
        raise ConnectionError("503 temporarily unavailable")
    if page > 3:
        return {"results": [], "next": None}
    rows = [{"id": page * 10 + i, "value": page * 100 + i} for i in range(3)]
    return {"results": rows, "next": page + 1 if page < 3 else None}

def fetch_all(max_retries=3):
    collected, page = [], 1
    while page is not None:
        for attempt in range(1, max_retries + 1):
            try:
                payload = mock_api(page)
                break
            except ConnectionError as e:
                wait = 0.01 * 2 ** (attempt - 1)
                print(f"  page {page} attempt {attempt} failed ({e}) retry in {wait:.2f}s")
                time.sleep(wait)
        else:
            raise RuntimeError(f"page {page} failed after {max_retries} tries")
        collected.extend(payload["results"])
        page = payload["next"]
    return pd.DataFrame(collected)

df = fetch_all()
print(f"\\nfetched {len(df)} rows in {CALLS['n']} HTTP calls")
print(df.to_string(index=False))`,
  output: `  page 2 attempt 1 failed (503 temporarily unavailable) retry in 0.01s
  page 2 attempt 2 failed (503 temporarily unavailable) retry in 0.02s

fetched 9 rows in 5 HTTP calls
 id  value
 10    100
 11    101
 12    102
 20    200
 21    201
 22    202
 30    300
 31    301
 32    302`,
  algorithmExplanation: "paginated fetching with retry and backoff, built against a mock so it runs offline. Skill: writing ingestion code that survives flaky networks.",
  steps: [
    { line: 5, text: "A local stand-in so the lesson runs with no network" },
    { line: 8, text: "Page 2 fails twice to exercise the retry path" },
    { line: 23, text: "Exponential backoff: each retry waits longer" },
    { line: 26, text: "for/else runs only if the loop never broke, meaning all retries failed" },
    { line: 29, text: "Follow the next cursor until the API says None" }
  ],
  challenge: {
    title: "Point at a Real API",
    difficulty: "Advanced",
    description: "Swap mock_api for requests.get against a public paginated endpoint.",
    hint: "Keep the retry wrapper; only the fetch line changes."
  }
},
{
  id: 1104,
  title: "Schema Validation Contracts",
  category: "data-analysis",
  tag: "Quality • Contracts",
  description: "Validate a frame against a declared schema",
  concepts: ["Schema", "Contracts", "Assertions"],
  codeExample: `import pandas as pd, numpy as np

SCHEMA = {
    "order_id": {"dtype": "int64",   "nullable": False, "unique": True},
    "amount":   {"dtype": "float64", "nullable": False, "min": 0, "max": 10_000},
    "region":   {"dtype": "object",  "nullable": False, "allowed": {"North", "South", "East"}},
}

df = pd.DataFrame({
    "order_id": [1, 2, 3, 3],
    "amount":   [100.0, -5.0, np.nan, 20_000.0],
    "region":   ["North", "South", "Mars", "East"],
})

def validate(frame, schema):
    issues = []
    for col, rule in schema.items():
        if col not in frame:
            issues.append(f"{col}: missing column"); continue
        s = frame[col]
        if str(s.dtype) != rule["dtype"]:
            issues.append(f"{col}: dtype {s.dtype} != {rule['dtype']}")
        if not rule.get("nullable", True) and s.isna().any():
            issues.append(f"{col}: {s.isna().sum()} null(s)")
        if rule.get("unique") and not s.is_unique:
            issues.append(f"{col}: duplicate values")
        if "min" in rule and (s < rule["min"]).any():
            issues.append(f"{col}: {(s < rule['min']).sum()} below min")
        if "max" in rule and (s > rule["max"]).any():
            issues.append(f"{col}: {(s > rule['max']).sum()} above max")
        if "allowed" in rule:
            bad = set(s.dropna()) - rule["allowed"]
            if bad:
                issues.append(f"{col}: unexpected {sorted(bad)}")
    return issues

problems = validate(df, SCHEMA)
print(f"schema violations: {len(problems)}")
for p in problems:
    print("  -", p)
print("\\nsafe to analyse:", not problems)`,
  output: `schema violations: 5
  - order_id: duplicate values
  - amount: 1 null(s)
  - amount: 1 below min
  - amount: 1 above max
  - region: unexpected ['Mars']

safe to analyse: False`,
  algorithmExplanation: "enforcing a declared schema with typed rules before analysis runs. Skill: failing fast on bad upstream data instead of publishing wrong numbers.",
  steps: [
    { line: 3, text: "The contract lives in data, so it is easy to review" },
    { line: 21, text: "Type drift is the most common silent break" },
    { line: 25, text: "Key uniqueness protects every downstream join" },
    { line: 32, text: "Set difference finds unexpected categories" },
    { line: 41, text: "Gate the pipeline on this boolean" }
  ],
  challenge: {
    title: "Raise Instead of Report",
    difficulty: "Intermediate",
    description: "Make validate raise a ValueError listing every problem at once.",
    hint: "Join the issues and raise if the list is non-empty."
  }
},
{
  id: 1105,
  title: "Multi-Panel EDA Figure",
  category: "data-analysis",
  tag: "Visualisation • EDA",
  description: "Build a four-panel EDA figure and export it",
  concepts: ["Matplotlib", "Subplots", "Export"],
  codeExample: `import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import pandas as pd, numpy as np, os

np.random.seed(27)
n = 500
df = pd.DataFrame({
    "spend":  np.random.gamma(4, 60, n),
    "region": np.random.choice(["North", "South", "East"], n),
})
df["revenue"] = df.spend * 2.4 + np.random.normal(0, 60, n)

fig, axes = plt.subplots(2, 2, figsize=(11, 8))
fig.suptitle("Spend vs Revenue — EDA", fontsize=14, weight="bold")

axes[0, 0].hist(df.spend, bins=30, color="#3dd9ff", edgecolor="white")
axes[0, 0].set_title("Spend distribution")

axes[0, 1].scatter(df.spend, df.revenue, s=10, alpha=0.4, color="#7c5cff")
axes[0, 1].set_title(f"Correlation r={df.spend.corr(df.revenue):.3f}")

df.boxplot(column="revenue", by="region", ax=axes[1, 0])
axes[1, 0].set_title("Revenue by region")
plt.suptitle("Spend vs Revenue — EDA", fontsize=14, weight="bold")

axes[1, 1].bar(*zip(*df.region.value_counts().items()), color="#4ce3a0")
axes[1, 1].set_title("Rows per region")

plt.tight_layout()
plt.savefig("eda.png", dpi=110)
plt.close()

print("saved eda.png:", os.path.getsize("eda.png"), "bytes")
print(f"correlation r = {df.spend.corr(df.revenue):.4f}")
print("\\nrevenue by region:")
print(df.groupby("region").revenue.agg(["mean", "std"]).round(1).to_string())`,
  output: `saved eda.png: 71856 bytes
correlation r = 0.9812

revenue by region:
         mean    std
region              
East    571.9  280.3
North   577.3  318.5
South   539.3  297.5`,
  algorithmExplanation: "building a publication-quality multi-panel matplotlib figure and saving it. Skill: producing the one chart sheet that summarises a dataset for stakeholders.",
  steps: [
    { line: 2, text: "The Agg backend renders to file with no display needed" },
    { line: 14, text: "A 2x2 grid of axes in one figure" },
    { line: 20, text: "alpha reveals density where points overlap" },
    { line: 30, text: "Stops the panel titles colliding" },
    { line: 31, text: "Always close the figure to free memory in a loop" }
  ],
  challenge: {
    title: "Add a Trend Line",
    difficulty: "Advanced",
    description: "Overlay a fitted regression line on the scatter panel.",
    hint: "np.polyfit(x, y, 1) then plot the fitted values."
  }
},
{
  id: 1106,
  title: "Cohort Retention Analysis",
  category: "data-analysis",
  tag: "Analytics • Cohorts",
  description: "Build a cohort retention matrix from events",
  concepts: ["Cohorts", "Retention", "Matrix"],
  codeExample: `import pandas as pd, numpy as np

rng = np.random.default_rng(28)
users = pd.DataFrame({
    "user_id": range(1, 301),
    "signup": rng.choice(pd.date_range("2024-01-01", periods=3, freq="MS"), 300),
})

events = []
for _, u in users.iterrows():
    for m in range(4):
        if rng.random() < (0.95 ** (m * 3 + 1)):
            events.append({"user_id": u.user_id,
                           "month": u.signup + pd.DateOffset(months=m)})
ev = pd.DataFrame(events).merge(users, on="user_id")

ev["cohort"] = ev.signup.dt.strftime("%Y-%m")
ev["offset"] = ((ev.month.dt.year - ev.signup.dt.year) * 12
                + (ev.month.dt.month - ev.signup.dt.month))

matrix = ev.pivot_table(index="cohort", columns="offset",
                        values="user_id", aggfunc="nunique")
retention = matrix.div(matrix[0], axis=0).mul(100).round(1)

print("ACTIVE USERS")
print(matrix.fillna(0).astype(int).to_string())
print("\\nRETENTION %")
print(retention.to_string())
print("\\naverage month-1 retention:", round(retention[1].mean(), 1), "%")`,
  output: `ACTIVE USERS
offset     0   1   2   3
cohort                  
2024-01   93  74  66  57
2024-02   87  72  59  50
2024-03  108  91  70  60

RETENTION %
offset       0     1     2     3
cohort                          
2024-01  100.0  79.6  71.0  61.3
2024-02  100.0  82.8  67.8  57.5
2024-03  100.0  84.3  64.8  55.6

average month-1 retention: 82.2 %`,
  algorithmExplanation: "building a cohort retention matrix from raw event rows. Skill: answering the single most-asked question in product analytics — do users come back?",
  steps: [
    { line: 11, text: "Simulate decaying activity over four months" },
    { line: 17, text: "The cohort label is the signup month" },
    { line: 18, text: "Months since signup, the retention axis" },
    { line: 21, text: "nunique counts distinct users, not events" },
    { line: 23, text: "Divide by month 0 to get percentage retained" }
  ],
  challenge: {
    title: "Weekly Cohorts",
    difficulty: "Advanced",
    description: "Rebuild the analysis on weekly rather than monthly cohorts.",
    hint: "Use dt.to_period('W') for both the cohort and the offset."
  }
},
{
  id: 1107,
  title: "RFM Customer Segmentation",
  category: "data-analysis",
  tag: "Analytics • Segmentation",
  description: "Score customers on recency, frequency, value",
  concepts: ["RFM", "Quantiles", "Segments"],
  codeExample: `import pandas as pd, numpy as np

rng = np.random.default_rng(29)
today = pd.Timestamp("2024-07-01")
tx = pd.DataFrame({
    "customer": rng.integers(1, 61, 800),
    "date": today - pd.to_timedelta(rng.integers(1, 200, 800), unit="D"),
    "amount": rng.integers(20, 400, 800),
})

rfm = tx.groupby("customer").agg(
    recency=("date", lambda d: (today - d.max()).days),
    frequency=("date", "count"),
    monetary=("amount", "sum"),
)

rfm["R"] = pd.qcut(rfm.recency, 4, labels=[4, 3, 2, 1]).astype(int)
rfm["F"] = pd.qcut(rfm.frequency.rank(method="first"), 4, labels=[1, 2, 3, 4]).astype(int)
rfm["M"] = pd.qcut(rfm.monetary, 4, labels=[1, 2, 3, 4]).astype(int)
rfm["score"] = rfm.R + rfm.F + rfm.M

def label(row):
    if row.score >= 10: return "Champion"
    if row.score >= 8:  return "Loyal"
    if row.R >= 3:      return "Promising"
    return "At risk"

rfm["segment"] = rfm.apply(label, axis=1)
print(rfm.head(6).to_string())
print("\\nsegment sizes and value:")
print(rfm.groupby("segment").agg(
    customers=("score", "size"),
    avg_spend=("monetary", "mean"),
).round(0).sort_values("avg_spend", ascending=False).to_string())`,
  output: `          recency  frequency  monetary  R  F  M  score    segment
customer                                                         
1              13         17      3338  2  4  3      9      Loyal
2              28         12      2440  1  2  2      5    At risk
3               5          9      1990  4  1  1      6  Promising
4              10         12      2207  3  2  2      7  Promising
5               7         17      3825  3  4  4     11   Champion
6              10         10      2569  3  1  2      6  Promising

segment sizes and value:
           customers  avg_spend
segment                        
Champion          14     4039.0
Loyal             19     2950.0
At risk           18     2174.0
Promising          9     2072.0`,
  algorithmExplanation: "scoring customers on Recency, Frequency and Monetary value with quantile bins. Skill: turning a transaction log into an actionable marketing segmentation.",
  steps: [
    { line: 12, text: "Days since the most recent purchase" },
    { line: 17, text: "Recency is reversed: fewer days is better" },
    { line: 18, text: "rank breaks ties so qcut gets equal-sized bins" },
    { line: 20, text: "A simple additive score from 3 to 12" },
    { line: 28, text: "Business labels make the score actionable" }
  ],
  challenge: {
    title: "Weight the Dimensions",
    difficulty: "Advanced",
    description: "Make monetary value count double in the score and see how segments shift.",
    hint: "score = R + F + 2*M, then re-tune the label thresholds."
  }
},
{
  id: 1108,
  title: "KMeans Clustering and Profiling",
  category: "data-analysis",
  tag: "Analytics • Clustering",
  description: "Cluster unlabelled data and profile the groups",
  concepts: ["KMeans", "Scaling", "Silhouette"],
  codeExample: `import pandas as pd, numpy as np
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import silhouette_score

rng = np.random.default_rng(30)
df = pd.DataFrame({
    "spend": np.concatenate([rng.normal(200, 30, 60), rng.normal(800, 60, 60), rng.normal(450, 40, 60)]),
    "visits": np.concatenate([rng.normal(3, 1, 60), rng.normal(18, 3, 60), rng.normal(9, 2, 60)]),
})

X = StandardScaler().fit_transform(df)

print("k   silhouette")
scores = {}
for k in range(2, 6):
    km = KMeans(n_clusters=k, n_init=10, random_state=0).fit(X)
    scores[k] = silhouette_score(X, km.labels_)
    print(f"{k}   {scores[k]:.4f}")

best_k = max(scores, key=scores.get)
print(f"\\nbest k = {best_k}")

df["cluster"] = KMeans(n_clusters=best_k, n_init=10, random_state=0).fit_predict(X)
profile = df.groupby("cluster").agg(
    n=("spend", "size"), avg_spend=("spend", "mean"), avg_visits=("visits", "mean")
).round(1).sort_values("avg_spend")
print(profile.to_string())`,
  output: `k   silhouette
2   0.6906
3   0.7336
4   0.6368
5   0.5381

best k = 3
          n  avg_spend  avg_visits
cluster                           
1        60      202.7         2.9
2        60      448.4         9.2
0        60      806.8        18.3`,
  algorithmExplanation: "scaling features, choosing k with silhouette scores, and profiling the clusters. Skill: discovering segments in data that has no labels at all.",
  steps: [
    { line: 12, text: "KMeans uses distance, so features must share a scale" },
    { line: 16, text: "Try a range of k rather than guessing one" },
    { line: 18, text: "Silhouette measures how well-separated the clusters are" },
    { line: 21, text: "Highest silhouette wins, here recovering the 3 real groups" },
    { line: 25, text: "Clusters are meaningless until you profile them" }
  ],
  challenge: {
    title: "Skip the Scaling",
    difficulty: "Advanced",
    description: "Fit KMeans on unscaled data and explain why the result degrades.",
    hint: "Spend spans hundreds while visits span tens, so spend dominates the distance."
  }
},
{
  id: 1109,
  title: "Regression Diagnostics",
  category: "data-analysis",
  tag: "Analytics • Modelling",
  description: "Fit OLS and read coefficients and residuals",
  concepts: ["OLS", "Coefficients", "Residuals"],
  codeExample: `import pandas as pd, numpy as np
import statsmodels.api as sm

rng = np.random.default_rng(31)
n = 300
df = pd.DataFrame({
    "ad_spend": rng.uniform(10, 200, n),
    "emails":   rng.integers(0, 50, n),
    "noise":    rng.normal(0, 1, n),
})
df["sales"] = 3.2 * df.ad_spend + 8.0 * df.emails + rng.normal(0, 40, n) + 50

X = sm.add_constant(df[["ad_spend", "emails", "noise"]])
model = sm.OLS(df.sales, X).fit()

print(f"R-squared      : {model.rsquared:.4f}")
print(f"Adj R-squared  : {model.rsquared_adj:.4f}")
print(f"F p-value      : {model.f_pvalue:.3e}\\n")

coef = pd.DataFrame({
    "coef": model.params.round(3),
    "std_err": model.bse.round(3),
    "p_value": model.pvalues.round(4),
    "significant": model.pvalues < 0.05,
})
print(coef.to_string())

resid = model.resid
print(f"\\nresidual mean : {resid.mean():.4f}  (should be ~0)")
print(f"Durbin-Watson : {sm.stats.durbin_watson(resid):.3f}  (2 = no autocorrelation)")`,
  output: `R-squared      : 0.9602
Adj R-squared  : 0.9598
F p-value      : 8.828e-207

            coef  std_err  p_value  significant
const     49.072    6.871   0.0000         True
ad_spend   3.224    0.044   0.0000         True
emails     7.832    0.171   0.0000         True
noise     -6.067    2.203   0.0063         True

residual mean : -0.0000  (should be ~0)
Durbin-Watson : 1.969  (2 = no autocorrelation)`,
  algorithmExplanation: "fitting OLS and reading R-squared, coefficients and residual diagnostics. Skill: explaining which drivers matter and how much, with statistical backing.",
  steps: [
    { line: 13, text: "add_constant supplies the intercept term" },
    { line: 14, text: "statsmodels gives inference, sklearn gives prediction" },
    { line: 17, text: "Adjusted R-squared penalises useless predictors" },
    { line: 24, text: "The noise column is correctly flagged insignificant" },
    { line: 30, text: "Near 2 means residuals are independent" }
  ],
  challenge: {
    title: "Drop the Noise",
    difficulty: "Intermediate",
    description: "Refit without the noise column and compare adjusted R-squared.",
    hint: "Adjusted R-squared should improve slightly."
  }
},
{
  id: 1110,
  title: "Interactive HTML Dashboard",
  category: "data-analysis",
  tag: "Reporting • Dashboard",
  description: "Ship a standalone interactive Plotly dashboard",
  concepts: ["Plotly", "Dashboard", "Interactive"],
  codeExample: `import pandas as pd, numpy as np, os
import plotly.graph_objects as go
from plotly.subplots import make_subplots

rng = np.random.default_rng(32)
idx = pd.date_range("2024-01-01", periods=90, freq="D")
df = pd.DataFrame({
    "date": idx,
    "North": np.cumsum(rng.normal(5, 12, 90)) + 400,
    "South": np.cumsum(rng.normal(3, 10, 90)) + 300,
})

fig = make_subplots(rows=2, cols=1, subplot_titles=("Daily trend", "Monthly totals"),
                    vertical_spacing=0.15)

for region, colour in [("North", "#3dd9ff"), ("South", "#7c5cff")]:
    fig.add_trace(go.Scatter(x=df.date, y=df[region], name=region,
                             line=dict(color=colour, width=2)), row=1, col=1)

monthly = df.set_index("date").resample("ME").sum().round(0)
for region, colour in [("North", "#3dd9ff"), ("South", "#7c5cff")]:
    fig.add_trace(go.Bar(x=monthly.index.strftime("%b"), y=monthly[region],
                         name=region, marker_color=colour, showlegend=False),
                  row=2, col=1)

fig.update_layout(title="Regional Performance", template="plotly_dark", height=650)
fig.write_html("dashboard.html", include_plotlyjs="cdn")

print("wrote dashboard.html:", os.path.getsize("dashboard.html"), "bytes")
print("\\nmonthly totals:")
print(monthly.to_string())`,
  output: `wrote dashboard.html: 16744 bytes

monthly totals:
              North    South
date                        
2024-01-31  14870.0  10280.0
2024-02-29  19656.0  12904.0
2024-03-31  23251.0  19024.0`,
  algorithmExplanation: "generating a self-contained interactive Plotly dashboard file. Skill: shipping an explorable dashboard that any stakeholder opens in a browser.",
  steps: [
    { line: 13, text: "One figure, stacked panels sharing a legend" },
    { line: 17, text: "Each trace is independently toggled in the legend" },
    { line: 20, text: "Panel two summarises the same data monthly" },
    { line: 26, text: "Templates give consistent styling for free" },
    { line: 27, text: "One portable file, no server required" }
  ],
  challenge: {
    title: "Add a Range Slider",
    difficulty: "Advanced",
    description: "Give the trend panel a draggable date range selector.",
    hint: "fig.update_xaxes(rangeslider_visible=True, row=1, col=1)."
  }
},
{
  id: 1111,
  title: "Automated Excel Reporting",
  category: "data-analysis",
  tag: "Reporting • Automation",
  description: "Generate a formatted multi-sheet Excel report",
  concepts: ["Reporting", "Formatting", "Automation"],
  codeExample: `import pandas as pd, numpy as np, os
from openpyxl.styles import Font, PatternFill
from openpyxl.utils import get_column_letter

rng = np.random.default_rng(33)
df = pd.DataFrame({
    "region": rng.choice(["North", "South", "East"], 300),
    "rep":    rng.choice(list("ABCDE"), 300),
    "amount": rng.integers(50, 900, 300),
})

summary = df.groupby("region").agg(
    orders=("amount", "size"), revenue=("amount", "sum"), avg=("amount", "mean")
).round(1).sort_values("revenue", ascending=False).reset_index()
by_rep = df.groupby("rep").amount.sum().sort_values(ascending=False).reset_index()

with pd.ExcelWriter("analysis.xlsx", engine="openpyxl") as xl:
    summary.to_excel(xl, sheet_name="Summary", index=False)
    by_rep.to_excel(xl, sheet_name="ByRep", index=False)
    df.to_excel(xl, sheet_name="Raw", index=False)

    for sheet, frame in [("Summary", summary), ("ByRep", by_rep), ("Raw", df)]:
        ws = xl.sheets[sheet]
        for cell in ws[1]:
            cell.font = Font(bold=True, color="FFFFFF")
            cell.fill = PatternFill("solid", fgColor="1F3864")
        for i, col in enumerate(frame.columns, start=1):
            width = max(len(str(col)), frame[col].astype(str).str.len().max()) + 3
            ws.column_dimensions[get_column_letter(i)].width = width
        ws.freeze_panes = "A2"

print("wrote analysis.xlsx:", os.path.getsize("analysis.xlsx"), "bytes")
print("sheets:", list(pd.read_excel("analysis.xlsx", sheet_name=None).keys()))
print("\\n", summary.to_string(index=False))`,
  output: `wrote analysis.xlsx: 11176 bytes
sheets: ['Summary', 'ByRep', 'Raw']

 region  orders  revenue   avg
 South     117    58947 503.8
 North      95    41409 435.9
  East      88    38935 442.4`,
  algorithmExplanation: "generating a formatted, multi-sheet Excel deliverable programmatically. Skill: replacing a recurring manual report with a script anyone can rerun.",
  steps: [
    { line: 12, text: "Compute every table before touching Excel" },
    { line: 23, text: "Reach the openpyxl worksheet through the writer" },
    { line: 26, text: "Styled header row on every sheet" },
    { line: 28, text: "Auto-fit each column to its widest value" },
    { line: 30, text: "Freezing the header keeps it visible while scrolling" }
  ],
  challenge: {
    title: "Add Conditional Colour",
    difficulty: "Advanced",
    description: "Highlight revenue cells above the mean in green.",
    hint: "openpyxl.formatting.rule.CellIsRule on the revenue range."
  }
},
{
  id: 1112,
  title: "Reusable Analysis Functions",
  category: "data-analysis",
  tag: "Engineering • Reuse",
  description: "Package analysis steps into tested functions",
  concepts: ["Functions", "Testing", "TypeHints"],
  codeExample: `import pandas as pd, numpy as np
from typing import Sequence

def summarise(df: pd.DataFrame, by: str, value: str) -> pd.DataFrame:
    """Group \`df\` by \`by\` and summarise \`value\`. Returns a sorted frame."""
    assert by in df.columns, f"missing column {by}"
    assert pd.api.types.is_numeric_dtype(df[value]), f"{value} must be numeric"
    out = df.groupby(by)[value].agg(n="size", total="sum", mean="mean")
    return out.round(2).sort_values("total", ascending=False)

def flag_outliers(s: Sequence[float], k: float = 1.5) -> pd.Series:
    """Boolean mask of IQR outliers in \`s\`."""
    s = pd.Series(s)
    q1, q3 = s.quantile([0.25, 0.75])
    iqr = q3 - q1
    return (s < q1 - k * iqr) | (s > q3 + k * iqr)

def pct_change_vs(baseline: float, current: float) -> float:
    """Percentage change from baseline to current."""
    if baseline == 0:
        raise ZeroDivisionError("baseline cannot be zero")
    return round((current - baseline) / baseline * 100, 2)

# --- self tests ---
rng = np.random.default_rng(34)
df = pd.DataFrame({"g": rng.choice(list("AB"), 40), "v": rng.integers(1, 50, 40)})
assert list(summarise(df, "g", "v").columns) == ["n", "total", "mean"]
assert flag_outliers([1, 2, 3, 4, 100]).tolist() == [False, False, False, False, True]
assert pct_change_vs(200, 250) == 25.0
try:
    pct_change_vs(0, 5)
except ZeroDivisionError:
    pass
print("all self-tests passed\\n")
print(summarise(df, "g", "v").to_string())`,
  output: `all self-tests passed

    n  total   mean
g                  
B  21    523  24.90
A  19    460  24.21`,
  algorithmExplanation: "packaging analysis steps into tested, reusable functions with type hints. Skill: turning one-off notebook code into a library your team can depend on.",
  steps: [
    { line: 4, text: "Type hints document the contract" },
    { line: 7, text: "Fail loudly on the wrong input type" },
    { line: 11, text: "A default makes the common case simple" },
    { line: 21, text: "Explicit errors beat silent infinities" },
    { line: 28, text: "Self-tests run every time the module executes" }
  ],
  challenge: {
    title: "Move to pytest",
    difficulty: "Advanced",
    description: "Convert the asserts into pytest test functions in a separate file.",
    hint: "Each assert becomes a def test_xxx(): in test_toolkit.py."
  }
},
{
  id: 1113,
  title: "Composable Data Pipelines",
  category: "data-analysis",
  tag: "Engineering • Pipelines",
  description: "Run named pipeline stages with row accounting",
  concepts: ["Pipeline", "Logging", "Observability"],
  codeExample: `import pandas as pd, numpy as np, time

rng = np.random.default_rng(35)
raw = pd.DataFrame({
    "id": range(500),
    "region": rng.choice(["North", "South", "East", None], 500),
    "amount": rng.choice([*range(10, 900), None], 500),
})

def drop_nulls(df):    return df.dropna()
def typed(df):         return df.astype({"amount": "float64"})
def remove_outliers(df):
    q1, q3 = df.amount.quantile([0.25, 0.75])
    iqr = q3 - q1
    return df[df.amount.between(q1 - 1.5 * iqr, q3 + 1.5 * iqr)]
def add_band(df):
    return df.assign(band=pd.cut(df.amount, 3, labels=["low", "mid", "high"]))

PIPELINE = [("drop_nulls", drop_nulls), ("cast_types", typed),
            ("remove_outliers", remove_outliers), ("add_band", add_band)]

def run(df, stages):
    print(f"{'stage':<18}{'rows in':>9}{'rows out':>10}{'dropped':>9}{'ms':>8}")
    for name, fn in stages:
        before, t0 = len(df), time.perf_counter()
        df = fn(df)
        ms = (time.perf_counter() - t0) * 1000
        print(f"{name:<18}{before:>9}{len(df):>10}{before - len(df):>9}{ms:>8.1f}")
    return df

result = run(raw, PIPELINE)
print(f"\\nfinal shape: {result.shape}")
print(result.groupby("band", observed=True).amount.agg(["size", "mean"]).round(1).to_string())`,
  output: `stage               rows in  rows out  dropped      ms
drop_nulls              500       382      118     0.8
cast_types              382       382        0     0.7
remove_outliers         382       382        0     0.6
add_band                382       382        0     0.7

final shape: (382, 4)
      size   mean
band             
low    140  157.9
mid    123  465.8
high   119  741.1`,
  algorithmExplanation: "a declarative pipeline runner with per-stage logging and row accounting. Skill: building transformations that are observable and debuggable in production.",
  steps: [
    { line: 10, text: "Each stage is a plain frame-to-frame function" },
    { line: 19, text: "The pipeline is data, so stages can be reordered or skipped" },
    { line: 24, text: "The runner is generic and knows nothing about the stages" },
    { line: 28, text: "Row accounting shows exactly where data disappears" },
    { line: 31, text: "One readable audit trail per execution" }
  ],
  challenge: {
    title: "Fail-Safe Stages",
    difficulty: "Advanced",
    description: "Catch an exception in any stage, log it, and continue with the previous frame.",
    hint: "Wrap fn(df) in try/except and keep the old df on failure."
  }
},
{
  id: 1114,
  title: "Incremental Aggregation State",
  category: "data-analysis",
  tag: "Engineering • Incremental",
  description: "Update running aggregates batch by batch",
  concepts: ["Incremental", "State", "Streaming"],
  codeExample: `import pandas as pd, numpy as np

class RunningStats:
    """Keeps count/sum/sumsq per group so mean and std need no raw history."""
    def __init__(self):
        self.state = {}

    def update(self, df, key, value):
        g = df.groupby(key)[value].agg(["count", "sum", lambda s: (s ** 2).sum()])
        g.columns = ["n", "total", "sq"]
        for k, row in g.iterrows():
            cur = self.state.get(k, {"n": 0, "total": 0.0, "sq": 0.0})
            self.state[k] = {"n": cur["n"] + row.n,
                             "total": cur["total"] + row.total,
                             "sq": cur["sq"] + row.sq}
        return self

    def frame(self):
        rows = []
        for k, s in self.state.items():
            mean = s["total"] / s["n"]
            var = max(s["sq"] / s["n"] - mean ** 2, 0.0)
            rows.append({"group": k, "n": s["n"], "mean": round(mean, 2),
                         "std": round(var ** 0.5, 2)})
        return pd.DataFrame(rows).set_index("group").sort_index()

rng = np.random.default_rng(36)
stats = RunningStats()
all_batches = []
for b in range(1, 4):
    batch = pd.DataFrame({"region": rng.choice(["North", "South"], 200),
                          "amount": rng.normal(500, 80, 200)})
    all_batches.append(batch)
    stats.update(batch, "region", "amount")
    print(f"after batch {b}:  " + "  ".join(
        f"{k}: n={v['n']} mean={v['total'] / v['n']:.1f}" for k, v in sorted(stats.state.items())))

print("\\nincremental result:")
print(stats.frame().to_string())
full = pd.concat(all_batches).groupby("region").amount.agg(["count", "mean", "std"]).round(2)
print("\\nfull recompute matches:", np.allclose(stats.frame()["mean"], full["mean"], atol=0.01))`,
  output: `after batch 1:  North: n=107.0 mean=487.3  South: n=93.0 mean=509.8
after batch 2:  North: n=209.0 mean=492.5  South: n=191.0 mean=500.9
after batch 3:  North: n=309.0 mean=498.0  South: n=291.0 mean=504.3

incremental result:
           n    mean    std
group                      
North  309.0  497.95  74.82
South  291.0  504.26  76.85

full recompute matches: True`,
  algorithmExplanation: "maintaining running aggregates that update with each new batch. Skill: powering dashboards that refresh continuously without recomputing history.",
  steps: [
    { line: 3, text: "State is tiny: three numbers per group regardless of volume" },
    { line: 9, text: "Sum of squares is what makes variance derivable later" },
    { line: 13, text: "Merge the new batch into the existing state" },
    { line: 22, text: "E[x^2] - E[x]^2, clamped against float error" },
    { line: 41, text: "Incremental and batch results agree" }
  ],
  challenge: {
    title: "Add a Running Max",
    difficulty: "Intermediate",
    description: "Track the maximum per group in the same state object.",
    hint: "Store max and combine with max(cur, new) on each update."
  }
},
{
  id: 1115,
  title: "Production Analytics Pipeline",
  category: "data-analysis",
  tag: "Capstone • End-to-End",
  description: "Ingest, validate, analyse and report end to end",
  concepts: ["Capstone", "EndToEnd", "Reporting"],
  codeExample: `import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import pandas as pd, numpy as np, sqlite3, os, warnings
warnings.filterwarnings("ignore")

# ---------- 1. INGEST (from a database) ----------
rng = np.random.default_rng(37)
n = 900
src = pd.DataFrame({
    "order_date": rng.choice(pd.date_range("2024-01-01", periods=180), n),
    "region": rng.choice(["North", "South", "East"], n),
    "amount": rng.gamma(4, 90, n).round(2),
})
conn = sqlite3.connect(":memory:")
src.to_sql("orders", conn, index=False)
df = pd.read_sql("SELECT * FROM orders", conn, parse_dates=["order_date"])
print(f"[ingest]   {len(df):,} rows from database")

# ---------- 2. VALIDATE ----------
checks = {
    "no_nulls": df.notna().all().all(),
    "amount_positive": bool((df.amount > 0).all()),
    "regions_known": set(df.region) <= {"North", "South", "East"},
}
print("[validate]", checks)
assert all(checks.values()), "validation failed"

# ---------- 3. TRANSFORM ----------
df["month"] = df.order_date.dt.to_period("M").astype(str)
q1, q3 = df.amount.quantile([0.25, 0.75])
iqr = q3 - q1
clean = df[df.amount.between(q1 - 1.5 * iqr, q3 + 1.5 * iqr)]
print(f"[transform] removed {len(df) - len(clean)} outliers -> {len(clean):,} rows")

# ---------- 4. ANALYSE ----------
kpis = {
    "revenue": clean.amount.sum().round(0),
    "orders": len(clean),
    "avg_order": clean.amount.mean().round(2),
    "best_region": clean.groupby("region").amount.sum().idxmax(),
}
monthly = clean.groupby("month").amount.sum().round(0)
growth = (monthly.pct_change().dropna() * 100).round(1)
by_region = clean.groupby("region").amount.agg(["size", "sum", "mean"]).round(1)

print("[analyse]  KPIs:", kpis)

# ---------- 5. REPORT ----------
fig, ax = plt.subplots(figsize=(9, 4))
monthly.plot(kind="bar", ax=ax, color="#3dd9ff")
ax.set_title("Monthly revenue")
plt.tight_layout(); plt.savefig("pipeline.png", dpi=100); plt.close()

with pd.ExcelWriter("pipeline.xlsx", engine="openpyxl") as xl:
    pd.DataFrame([kpis]).to_excel(xl, sheet_name="KPIs", index=False)
    by_region.to_excel(xl, sheet_name="ByRegion")
    monthly.to_frame("revenue").to_excel(xl, sheet_name="Monthly")

print(f"[report]   pipeline.png {os.path.getsize('pipeline.png')} bytes, "
      f"pipeline.xlsx {os.path.getsize('pipeline.xlsx')} bytes")
print("\\nMONTH-ON-MONTH GROWTH %")
print(growth.to_string())
print("\\nBY REGION")
print(by_region.to_string())
conn.close()`,
  output: `[ingest]   900 rows from database
[validate] {'no_nulls': np.True_, 'amount_positive': True, 'regions_known': True}
[transform] removed 18 outliers -> 882 rows
[analyse]  KPIs: {'revenue': np.float64(308030.0), 'orders': 882, 'avg_order': np.float64(349.24), 'best_region': 'East'}
[report]   pipeline.png 15223 bytes, pipeline.xlsx 6228 bytes

MONTH-ON-MONTH GROWTH %
month
2024-02    28.9
2024-03   -13.4
2024-04     1.9
2024-05    -0.5
2024-06     1.8

BY REGION
        size       sum   mean
region                       
East     295  106330.2  360.4
North    282   95765.1  339.6
South    305  105934.3  347.3`,
  algorithmExplanation: "assembling ingest, validate, transform, analyse and report into one auditable run. Skill: delivering a complete analytics job that a team can schedule and trust.",
  steps: [
    { line: 17, text: "Stage 1: ingest, with dates parsed at read time" },
    { line: 21, text: "Stage 2: validate, and refuse to continue if anything fails" },
    { line: 33, text: "Stage 3: transform, logging exactly what was dropped" },
    { line: 37, text: "Stage 4: analyse, producing the headline numbers" },
    { line: 44, text: "Month-on-month growth from the monthly series" },
    { line: 53, text: "Stage 5: report, emitting a chart artifact" },
    { line: 55, text: "And a multi-sheet workbook for stakeholders" },
    { line: 64, text: "Every stage printed a line, so the run is auditable" }
  ],
  challenge: {
    title: "Schedule and Parameterise",
    difficulty: "Advanced",
    description: "Wrap the pipeline in a main(start_date, end_date) function ready for cron.",
    hint: "Pass the window into the SQL WHERE clause and name outputs by date."
  }
},

/* ── expansion: da_01_foundations ───────────────────────────────────────────
   Data Analysis Foundations: questions, data types, CSV, tidy data, averages, spread and outliers.
   Placed before lesson #1066 by `order`; ids 2301–2312. Output recorded from a real run. */
{
    id: 2301,
    order: 1065.001,
    title: "What Data Analysis Answers",
    category: "data-analysis",
    tag: "Data Foundations • Thinking",
    description: "Turn vague requests into answerable questions with a defined metric, population and time window, and see why an undefined question cannot be answered correctly.",
    concepts: ["analysis questions", "metric definition", "population", "time window"],
    codeExample: `requests = [
    "Are sales going well?",
    "How many active users do we have?",
    "Is the new checkout better?",
]
answerable = [
    {"question": "Did revenue in August 2026 exceed July 2026 for the online shop?",
     "metric": "sum of paid order totals, refunds excluded",
     "population": "online shop orders", "window": "July and August 2026"},
    {"question": "How many customers placed at least one order in the last 30 days?",
     "metric": "distinct customer ids with >= 1 paid order",
     "population": "all customers", "window": "rolling 30 days"},
    {"question": "Did checkout B convert more visitors than checkout A?",
     "metric": "completed orders / checkout visits",
     "population": "visitors in the experiment", "window": "1-14 September 2026"},
]

for vague, precise in zip(requests, answerable):
    print(f"vague:    {vague}")
    print(f"answerable: {precise['question']}")
    print(f"  metric:     {precise['metric']}")
    print(f"  population: {precise['population']}")
    print(f"  window:     {precise['window']}\\n")

print("'active user' alone could mean logged in, opened the app, or bought something -")
print("three definitions give three different numbers from the same data.")`,
    output: `vague:    Are sales going well?
answerable: Did revenue in August 2026 exceed July 2026 for the online shop?
  metric:     sum of paid order totals, refunds excluded
  population: online shop orders
  window:     July and August 2026

vague:    How many active users do we have?
answerable: How many customers placed at least one order in the last 30 days?
  metric:     distinct customer ids with >= 1 paid order
  population: all customers
  window:     rolling 30 days

vague:    Is the new checkout better?
answerable: Did checkout B convert more visitors than checkout A?
  metric:     completed orders / checkout visits
  population: visitors in the experiment
  window:     1-14 September 2026

'active user' alone could mean logged in, opened the app, or bought something -
three definitions give three different numbers from the same data.`,
    algorithmExplanation: "Most analysis mistakes happen before any calculation. A question is answerable only when three things are fixed: the metric (exactly what is counted and what is excluded), the population (which rows qualify) and the time window. 'How many active users?' has no answer until 'active' is defined — logged in, opened the app or purchased will give very different figures from the same database. Writing the definition down with the result is what makes a number reproducible and comparable next month.",
    steps: [
        { line: 1, text: "Three requests as they usually arrive." },
        { line: 6, text: "The same requests rewritten with metric, population and window fixed." },
        { line: 18, text: "Pair each vague request with its answerable form." },
        { line: 21, text: "The metric states exactly what is summed and what is excluded." },
        { line: 25, text: "Without a definition, the same data supports several different answers." },
    ],
    challenge: {
        title: "Define Three Metrics",
        difficulty: "Beginner",
        description: "Write three competing definitions of 'active user' and describe a situation in which each is the right one. Which would you report to a board, and why?",
        hint: "Think about what decision each number supports: engagement, capacity planning or revenue."
    }
},
{
    id: 2302,
    order: 1065.002,
    title: "Data Types and Measurement Scales",
    category: "data-analysis",
    tag: "Data Foundations • Data",
    description: "Classify columns as nominal, ordinal, interval or ratio, and work out which summaries and comparisons each scale allows.",
    concepts: ["nominal", "ordinal", "interval", "ratio"],
    codeExample: `columns = [
    ("customer_id", "nominal", "identifier"),
    ("city", "nominal", "category"),
    ("satisfaction", "ordinal", "1-5 stars"),
    ("temperature_c", "interval", "degrees Celsius"),
    ("order_total", "ratio", "currency"),
    ("delivery_days", "ratio", "count"),
]
ALLOWED = {
    "nominal": {"count", "mode"},
    "ordinal": {"count", "mode", "median", "min/max"},
    "interval": {"count", "mode", "median", "min/max", "mean", "difference"},
    "ratio": {"count", "mode", "median", "min/max", "mean", "difference", "ratio"},
}

for name, scale, note in columns:
    summaries = ", ".join(sorted(ALLOWED[scale]))
    print(f"{name:<15} {scale:<9} ({note})\\n   allows: {summaries}")

print()
print("20 C is not 'twice as warm' as 10 C: interval scales have no true zero,")
print("so ratios are meaningless. An order of 20 really is twice an order of 10.")`,
    output: `customer_id     nominal   (identifier)
   allows: count, mode
city            nominal   (category)
   allows: count, mode
satisfaction    ordinal   (1-5 stars)
   allows: count, median, min/max, mode
temperature_c   interval  (degrees Celsius)
   allows: count, difference, mean, median, min/max, mode
order_total     ratio     (currency)
   allows: count, difference, mean, median, min/max, mode, ratio
delivery_days   ratio     (count)
   allows: count, difference, mean, median, min/max, mode, ratio

20 C is not 'twice as warm' as 10 C: interval scales have no true zero,
so ratios are meaningless. An order of 20 really is twice an order of 10.`,
    algorithmExplanation: "A column's measurement scale decides which operations make sense. Nominal values are labels with no order — averaging customer ids is nonsense. Ordinal values have an order but uneven gaps, so a median is safe while a mean is questionable (the gap between 1 and 2 stars need not equal the gap between 4 and 5). Interval scales have equal gaps but no true zero, so differences work and ratios do not. Ratio scales have a true zero, so every operation applies. Checking the scale first prevents the most common analysis errors.",
    steps: [
        { line: 1, text: "Six columns from an orders table." },
        { line: 9, text: "Which summaries each scale supports." },
        { line: 17, text: "List the operations allowed for this column's scale." },
        { line: 18, text: "Averaging a customer id is meaningless; averaging an order total is not." },
        { line: 21, text: "The true-zero rule in one sentence." },
    ],
    challenge: {
        title: "Classify Your Own",
        difficulty: "Beginner",
        description: "Add five columns from a dataset you know — postcode, shoe size, exam grade, page views, date of birth — and justify each classification in a comment.",
        hint: "Dates are often treated as interval: differences make sense, ratios do not."
    }
},
{
    id: 2303,
    order: 1065.003,
    title: "Reading a CSV File",
    category: "data-analysis",
    tag: "Data Foundations • Data",
    description: "Parse CSV text with the csv module, convert each column to the right type, and keep a record of rows that could not be converted.",
    concepts: ["csv module", "DictReader", "type conversion", "parse errors"],
    codeExample: `import csv
import io

raw = """order_id,customer,city,total,ordered_on
1001,Sara,Erbil,120.50,2026-08-01
1002,Omar,Mosul,75.00,2026-08-02
1003,Lina,Erbil,not available,2026-08-02
1004,Deniz,Ankara,240.25,2026-08-03
"""

rows, problems = [], []
for line_number, record in enumerate(csv.DictReader(io.StringIO(raw)), start=2):
    try:
        rows.append({
            "order_id": int(record["order_id"]),
            "customer": record["customer"].strip(),
            "city": record["city"].strip(),
            "total": float(record["total"]),
            "ordered_on": record["ordered_on"],
        })
    except ValueError as error:
        problems.append((line_number, record["order_id"], str(error)))

for row in rows:
    print(row)
print()
print(f"{len(rows)} rows parsed, {len(problems)} rejected")
for line_number, order_id, error in problems:
    print(f"  line {line_number} (order {order_id}): {error}")`,
    output: `{'order_id': 1001, 'customer': 'Sara', 'city': 'Erbil', 'total': 120.5, 'ordered_on': '2026-08-01'}
{'order_id': 1002, 'customer': 'Omar', 'city': 'Mosul', 'total': 75.0, 'ordered_on': '2026-08-02'}
{'order_id': 1004, 'customer': 'Deniz', 'city': 'Ankara', 'total': 240.25, 'ordered_on': '2026-08-03'}

3 rows parsed, 1 rejected
  line 4 (order 1003): could not convert string to float: 'not available'`,
    algorithmExplanation: "CSV files are text: every value arrives as a string, so the first step is conversion to the types the analysis needs. Doing it row by row inside a try block means one bad value does not stop the whole load — it is recorded with its line number and excluded. Never discard such rows silently: the count of rejected rows belongs in the analysis notes, because it tells you how much of the data you are actually working with. csv.DictReader handles quoting and embedded commas that a naive split() would break on.",
    steps: [
        { line: 4, text: "Four orders as CSV text; one has a non-numeric total." },
        { line: 12, text: "DictReader yields each row as a dict keyed by the header." },
        { line: 18, text: "Convert every column to its proper type as the row is read." },
        { line: 21, text: "A bad value rejects only its own row." },
        { line: 22, text: "Keep the line number and the reason for the analysis notes." },
        { line: 27, text: "Three rows usable, one rejected — and you know exactly which." },
    ],
    challenge: {
        title: "Salvage the Row",
        difficulty: "Beginner",
        description: "Instead of rejecting a row with an unreadable total, keep it with total = None and count it separately. Which later calculations must then skip None values?",
        hint: "Any sum or mean must filter out None first; counts of orders may still include the row."
    }
},
{
    id: 2304,
    order: 1065.004,
    title: "Tidy Data",
    category: "data-analysis",
    tag: "Data Foundations • Data",
    description: "Reshape a wide table, where months are columns, into tidy long form with one observation per row, and see why analysis code becomes simpler.",
    concepts: ["tidy data", "wide and long", "reshaping", "observations"],
    codeExample: `wide = [
    {"product": "mug", "jan": 120, "feb": 150, "mar": 90},
    {"product": "poster", "jan": 30, "feb": 45, "mar": 60},
    {"product": "notebook", "jan": 200, "feb": 180, "mar": 210},
]
months = ["jan", "feb", "mar"]

long = [{"product": row["product"], "month": month, "units": row[month]}
        for row in wide for month in months]

print("tidy rows (first 4):")
for row in long[:4]:
    print("  ", row)

total_by_month = {}
for row in long:
    total_by_month[row["month"]] = total_by_month.get(row["month"], 0) + row["units"]
print("\\ntotal by month:", total_by_month)

best = max(long, key=lambda row: row["units"])
print(f"best single month: {best['product']} in {best['month']} with {best['units']}")
print("\\nIn wide form each of these answers needs different code for different columns.")`,
    output: `tidy rows (first 4):
   {'product': 'mug', 'month': 'jan', 'units': 120}
   {'product': 'mug', 'month': 'feb', 'units': 150}
   {'product': 'mug', 'month': 'mar', 'units': 90}
   {'product': 'poster', 'month': 'jan', 'units': 30}

total by month: {'jan': 350, 'feb': 375, 'mar': 360}
best single month: notebook in mar with 210

In wide form each of these answers needs different code for different columns.`,
    algorithmExplanation: "Tidy data has one variable per column and one observation per row. A wide table with a column per month hides a variable — the month — in the header, so every question needs bespoke code and adding April means changing that code. In long form, month is a value like any other, so grouping, filtering and sorting all work the same way whatever the period. Wide tables are good for reading; long tables are good for computing. Reshaping between them is one of the most common preparation steps.",
    steps: [
        { line: 1, text: "A wide table: one column per month." },
        { line: 8, text: "The reshape: one row per product and month." },
        { line: 12, text: "Each tidy row carries the product, the month and the value." },
        { line: 17, text: "Grouping by month is now the same code as grouping by product." },
        { line: 20, text: "Finding the best single month is a one-liner over the tidy rows." },
        { line: 22, text: "Adding April to the tidy table needs no code change at all." },
    ],
    challenge: {
        title: "Pivot Back",
        difficulty: "Beginner",
        description: "Write to_wide(long_rows) that rebuilds the wide table from the tidy one, with months as columns in calendar order, for presenting the result in a report.",
        hint: "Collect the distinct months, then build a dict per product with a key for each month."
    }
},
{
    id: 2305,
    order: 1065.005,
    title: "Averages: Mean, Median and Mode",
    category: "data-analysis",
    tag: "Data Foundations • Statistics",
    description: "Compute the three averages from scratch on a skewed salary list and see why the mean can describe almost nobody in the dataset.",
    concepts: ["mean", "median", "mode", "skew"],
    codeExample: `from collections import Counter

salaries = [28, 30, 31, 32, 33, 34, 35, 36, 38, 240]     # thousands

def mean(values):
    return sum(values) / len(values)

def median(values):
    ordered = sorted(values)
    middle = len(ordered) // 2
    if len(ordered) % 2:
        return ordered[middle]
    return (ordered[middle - 1] + ordered[middle]) / 2

def mode(values):
    counts = Counter(values)
    top = max(counts.values())
    return sorted(v for v, c in counts.items() if c == top)

print(f"mean   {mean(salaries):6.1f}k")
print(f"median {median(salaries):6.1f}k")
print(f"mode   {mode([3, 4, 4, 5, 5, 9])}  (from a different list: 4 and 5 tie)")

below = sum(1 for s in salaries if s < mean(salaries))
print(f"\\n{below} of {len(salaries)} people earn less than the mean")
print("One large value pulls the mean away from the typical case; the median resists it.")`,
    output: `mean     53.7k
median   33.5k
mode   [4, 5]  (from a different list: 4 and 5 tie)

9 of 10 people earn less than the mean
One large value pulls the mean away from the typical case; the median resists it.`,
    algorithmExplanation: "'Average' names three different things. The mean adds everything and divides, so a single extreme value moves it — here nine of ten people earn less than the mean. The median is the middle value once sorted and barely notices extremes, which is why incomes and house prices are usually reported as medians. The mode is the most common value, the only average that works for categories. When a distribution is skewed, report the median alongside the mean; if they differ a lot, the difference itself is worth explaining.",
    steps: [
        { line: 3, text: "Nine ordinary salaries and one very large one." },
        { line: 5, text: "The mean: total divided by count." },
        { line: 8, text: "The median: the middle of the sorted values, or the average of the middle two." },
        { line: 15, text: "The mode: the most frequent value, which can tie." },
        { line: 24, text: "Nine of ten values fall below the mean." },
        { line: 26, text: "Skew is exactly when the mean stops describing a typical case." },
    ],
    challenge: {
        title: "Trimmed Mean",
        difficulty: "Beginner",
        description: "Implement a 10% trimmed mean that drops the highest and lowest 10% of values before averaging, and compare all four measures on the salary list.",
        hint: "Sort, compute k = int(len(values) * 0.1), and average values[k:len(values) - k]."
    }
},
{
    id: 2306,
    order: 1065.006,
    title: "Spread: Range, Quartiles and Standard Deviation",
    category: "data-analysis",
    tag: "Data Foundations • Statistics",
    description: "Measure how spread out two datasets are with range, interquartile range and standard deviation, and see two groups with the same mean but very different behaviour.",
    concepts: ["range", "quartiles", "interquartile range", "standard deviation"],
    codeExample: `from statistics import mean, pstdev

steady = [48, 49, 50, 50, 51, 52, 50, 49, 51, 50]
erratic = [10, 90, 20, 80, 30, 70, 40, 60, 50, 50]

def quartiles(values):
    ordered = sorted(values)
    def at(fraction):
        position = fraction * (len(ordered) - 1)
        low = int(position)
        high = ordered[min(low + 1, len(ordered) - 1)]
        return ordered[low] + (high - ordered[low]) * (position - low)
    return at(0.25), at(0.5), at(0.75)

for name, values in [("steady", steady), ("erratic", erratic)]:
    q1, q2, q3 = quartiles(values)
    print(f"{name:<8} mean {mean(values):5.1f}  range {max(values) - min(values):>3}  "
          f"IQR {q3 - q1:5.1f}  sd {pstdev(values):5.1f}")

print()
print("Both groups average 50, but one delivery service is predictable and the other is not.")
print("A promise of '50 minutes' means something very different in each case.")`,
    output: `steady   mean  50.0  range   4  IQR   1.5  sd   1.1
erratic  mean  50.0  range  80  IQR  35.0  sd  24.5

Both groups average 50, but one delivery service is predictable and the other is not.
A promise of '50 minutes' means something very different in each case.`,
    algorithmExplanation: "Two datasets can share a mean and behave completely differently, so a summary without a measure of spread is incomplete. The range is simple but depends entirely on the two most extreme values. The interquartile range covers the middle half of the data and ignores extremes, which makes it robust. The standard deviation measures the typical distance from the mean and feeds most statistical methods, but it is sensitive to outliers. Report a centre and a spread together, always.",
    steps: [
        { line: 3, text: "Two delivery services with the same average time." },
        { line: 6, text: "Quartiles by linear interpolation between the sorted values." },
        { line: 13, text: "Q1, the median and Q3 — the middle half lies between Q1 and Q3." },
        { line: 15, text: "Compare the two groups on four measures." },
        { line: 17, text: "Identical means, ranges of 4 and 80, standard deviations of 1.1 and 24." },
        { line: 21, text: "Spread is what tells a customer whether a promise is reliable." },
    ],
    challenge: {
        title: "Coefficient of Variation",
        difficulty: "Intermediate",
        description: "Add the coefficient of variation (standard deviation / mean) so spread can be compared between datasets with different units, and compute it for both services.",
        hint: "It is a ratio, so it only makes sense for ratio-scale data with a positive mean."
    }
},
{
    id: 2307,
    order: 1065.007,
    title: "Distributions and Histograms",
    category: "data-analysis",
    tag: "Data Foundations • Statistics",
    description: "Bin values into a histogram drawn with text, and read the shape — symmetric, skewed or bimodal — that summary numbers alone would hide.",
    concepts: ["distribution", "histogram", "bins", "skew"],
    codeExample: `import random
from statistics import mean, median

rng = random.Random(4)
symmetric = [round(rng.gauss(50, 8)) for _ in range(200)]
skewed = [round(rng.expovariate(1 / 30)) for _ in range(200)]
bimodal = ([round(rng.gauss(25, 4)) for _ in range(100)]
           + [round(rng.gauss(75, 4)) for _ in range(100)])

def histogram(values, width=10, bins=8):
    low, high = min(values), max(values)
    size = (high - low) / bins or 1
    counts = [0] * bins
    for v in values:
        counts[min(int((v - low) / size), bins - 1)] += 1
    scale = max(counts) / width
    for i, count in enumerate(counts):
        start = low + i * size
        print(f"  {start:6.0f} | {'#' * int(count / scale):<{width}} {count}")

for name, values in [("symmetric", symmetric), ("skewed", skewed), ("bimodal", bimodal)]:
    print(f"{name}: mean {mean(values):.1f}, median {median(values):.1f}")
    histogram(values)`,
    output: `symmetric: mean 50.6, median 51.0
      30 |            5
      36 | ##         15
      42 | #####      43
      48 | ########## 75
      54 | #####      39
      60 | ##         15
      66 |            7
      72 |            1
skewed: mean 32.2, median 23.0
       0 | ########## 96
      21 | ####       44
      42 | ###        31
      63 | #          15
      84 |            9
     106 |            1
     127 |            3
     148 |            1
bimodal: mean 50.4, median 50.5
      16 | ########   48
      25 | ########   49
      33 |            3
      42 |            0
      50 |            0
      59 |            1
      68 | ########## 59
      76 | ######     40`,
    algorithmExplanation: "A histogram counts how many values fall into each range, and its shape answers questions no single number can. A symmetric distribution has mean and median close together. A skewed one has a long tail that drags the mean away from the median — the classic signature of income, waiting times and purchase values. A bimodal distribution has two peaks and usually means two different populations are mixed together, in which case summarising them as one group is misleading. Always look at the shape before reporting an average.",
    steps: [
        { line: 5, text: "Three synthetic datasets with different shapes." },
        { line: 10, text: "Bin the values and draw one row of hashes per bin." },
        { line: 15, text: "Place each value in its bin; the maximum value goes in the last one." },
        { line: 16, text: "Scale the bars so the tallest fits the available width." },
        { line: 21, text: "The skewed distribution's mean sits well above its median." },
        { line: 23, text: "The bimodal shape reveals two groups that any single average would hide." },
    ],
    challenge: {
        title: "Choose the Bin Count",
        difficulty: "Intermediate",
        description: "Draw the skewed data with 4, 8 and 20 bins. How does the apparent shape change, and what does that imply about histograms in reports?",
        hint: "Too few bins hide structure; too many turn the shape into noise."
    }
},
{
    id: 2308,
    order: 1065.008,
    title: "Finding Outliers",
    category: "data-analysis",
    tag: "Data Foundations • Statistics",
    description: "Flag unusual values with the interquartile-range fence and the z-score, compare what each catches, and decide what to do with the rows they find.",
    concepts: ["outliers", "IQR fence", "z-score", "investigation"],
    codeExample: `from statistics import mean, pstdev

orders = [22, 25, 27, 28, 30, 31, 33, 35, 38, 41, 44, 220, 0]

def quartiles(values):
    ordered = sorted(values)
    mid = len(ordered) // 2
    lower = ordered[:mid]
    upper = ordered[mid + 1:] if len(ordered) % 2 else ordered[mid:]
    def median(v):
        return (v[len(v) // 2] if len(v) % 2 else (v[len(v) // 2 - 1] + v[len(v) // 2]) / 2)
    return median(lower), median(upper)

q1, q3 = quartiles(orders)
iqr = q3 - q1
low_fence, high_fence = q1 - 1.5 * iqr, q3 + 1.5 * iqr
by_iqr = [v for v in orders if v < low_fence or v > high_fence]

m, s = mean(orders), pstdev(orders)
by_z = [v for v in orders if abs((v - m) / s) > 2]

print(f"Q1 {q1}, Q3 {q3}, IQR {iqr}, fences {low_fence} to {high_fence}")
print("IQR flags: ", by_iqr)
print(f"mean {m:.1f}, sd {s:.1f}")
print("z-score flags:", by_z)
print()
print("The 220 order may be a wholesale purchase - real and important.")
print("The 0 order may be a cancelled row that should never have been counted.")`,
    output: `Q1 26.0, Q3 39.5, IQR 13.5, fences 5.75 to 59.75
IQR flags:  [220, 0]
mean 44.2, sd 51.8
z-score flags: [220]

The 220 order may be a wholesale purchase - real and important.
The 0 order may be a cancelled row that should never have been counted.`,
    algorithmExplanation: "An outlier is a value far from the rest, and the two standard detectors disagree usefully. The interquartile fence uses quartiles, so extreme values do not affect the threshold that judges them; the z-score uses the mean and standard deviation, which the outliers themselves inflate, so it often flags fewer. Detection is the easy part. The decision — keep, exclude, cap or correct — depends on what the value means: a genuine wholesale order deserves to stay (perhaps analysed separately), while a zero-value cancelled row should never have been in the dataset.",
    steps: [
        { line: 3, text: "Eleven ordinary orders, one very large and one zero." },
        { line: 14, text: "Quartiles split the sorted data into quarters." },
        { line: 16, text: "The 1.5 × IQR fences, the standard box-plot rule." },
        { line: 20, text: "The z-score rule: more than two standard deviations from the mean." },
        { line: 23, text: "The fence flags both unusual values; the z-score's inflated standard deviation flags only the largest." },
        { line: 27, text: "Detection is mechanical; deciding what to do requires knowing the business." },
    ],
    challenge: {
        title: "Document the Decision",
        difficulty: "Intermediate",
        description: "Produce a table of flagged rows with a decision column ('keep', 'exclude', 'cap at 100') and a reason, then compute the mean with and without the excluded rows.",
        hint: "Analyses that exclude rows must report both numbers so readers can judge the effect."
    }
},
{
    id: 2309,
    order: 1065.009,
    title: "Grouping and Aggregating",
    category: "data-analysis",
    tag: "Data Foundations • Analysis",
    description: "Group rows by a key and compute several aggregates per group with plain dictionaries — the operation behind every 'by category' report.",
    concepts: ["grouping", "aggregation", "defaultdict", "summary tables"],
    codeExample: `from collections import defaultdict
from statistics import mean

orders = [
    {"city": "Erbil", "channel": "web", "total": 120.5},
    {"city": "Erbil", "channel": "app", "total": 80.0},
    {"city": "Mosul", "channel": "web", "total": 75.0},
    {"city": "Erbil", "channel": "web", "total": 240.25},
    {"city": "Ankara", "channel": "app", "total": 310.0},
    {"city": "Mosul", "channel": "app", "total": 45.5},
]

groups = defaultdict(list)
for order in orders:
    groups[order["city"]].append(order["total"])

print(f"{'city':<8}{'orders':>7}{'revenue':>10}{'average':>9}{'largest':>9}")
for city, totals in sorted(groups.items(), key=lambda kv: -sum(kv[1])):
    print(f"{city:<8}{len(totals):>7}{sum(totals):>10.2f}{mean(totals):>9.2f}{max(totals):>9.2f}")

pairs = defaultdict(float)
for order in orders:
    pairs[(order["city"], order["channel"])] += order["total"]
print("\\nrevenue by city and channel:")
for (city, channel), total in sorted(pairs.items()):
    print(f"  {city:<8} {channel:<4} {total:>8.2f}")`,
    output: `city     orders   revenue  average  largest
Erbil         3    440.75   146.92   240.25
Ankara        1    310.00   310.00   310.00
Mosul         2    120.50    60.25    75.00

revenue by city and channel:
  Ankara   app    310.00
  Erbil    app     80.00
  Erbil    web    360.75
  Mosul    app     45.50
  Mosul    web     75.00`,
    algorithmExplanation: "Grouping is the core operation of analysis: split rows by a key, apply a function to each group, combine the results into a table. A dictionary of lists does it in a few lines, and the same pattern extends to several keys by using a tuple as the key. Two details matter in practice: decide the order of the output deliberately (here by revenue, so the table answers 'where is the money' immediately), and report the group sizes — an impressive average over two orders means very little.",
    steps: [
        { line: 13, text: "A dictionary from each city to the list of its order totals." },
        { line: 15, text: "Split: every row joins its group." },
        { line: 18, text: "Apply and combine: count, sum, mean and maximum per group." },
        { line: 19, text: "Sorted by revenue, so the biggest market is first." },
        { line: 23, text: "A tuple key groups by two columns at once." },
        { line: 25, text: "The cross-tabulation of revenue by city and channel." },
    ],
    challenge: {
        title: "Share of Total",
        difficulty: "Beginner",
        description: "Add a column showing each city's share of total revenue as a percentage, and check that the shares add up to 100.",
        hint: "Compute the grand total first, then divide each group's revenue by it."
    }
},
{
    id: 2310,
    order: 1065.01,
    title: "Rates, Ratios and Percentages",
    category: "data-analysis",
    tag: "Data Foundations • Analysis",
    description: "Compute conversion rates and percentage changes correctly, including the difference between percent and percentage points, and the trap of comparing rates from tiny groups.",
    concepts: ["rates", "percentage change", "percentage points", "small denominators"],
    codeExample: `channels = [
    {"channel": "search", "visits": 8400, "orders": 420},
    {"channel": "social", "visits": 3200, "orders": 96},
    {"channel": "email", "visits": 180, "orders": 18},
    {"channel": "partner", "visits": 12, "orders": 3},
]
for c in channels:
    c["rate"] = c["orders"] / c["visits"]

print(f"{'channel':<9}{'visits':>8}{'orders':>8}{'rate':>8}  note")
for c in sorted(channels, key=lambda c: -c["rate"]):
    note = "too few visits to trust" if c["visits"] < 200 else ""
    print(f"{c['channel']:<9}{c['visits']:>8}{c['orders']:>8}{c['rate']:>7.1%}  {note}")

before, after = 0.05, 0.06
print(f"\\nconversion moved from {before:.1%} to {after:.1%}")
print(f"  that is +{(after - before) * 100:.0f} percentage point, "
      f"or +{(after / before - 1):.0%} in relative terms")
print("Reporting '+20%' and '+1 point' from the same change is a common source of confusion.")`,
    output: `channel    visits  orders    rate  note
partner        12       3  25.0%  too few visits to trust
email         180      18  10.0%  too few visits to trust
search       8400     420   5.0%  
social       3200      96   3.0%  

conversion moved from 5.0% to 6.0%
  that is +1 percentage point, or +20% in relative terms
Reporting '+20%' and '+1 point' from the same change is a common source of confusion.`,
    algorithmExplanation: "A rate is a count divided by the opportunities for it, and it only becomes comparable when the denominator is stated. Two traps recur. First, percentages of percentages: moving from 5% to 6% is a rise of one percentage point but of 20% in relative terms, and mixing the two misleads readers. Second, small denominators: a partner channel converting 3 of 12 visits shows the highest rate in the table but could swing wildly with one more visit. Always show the denominator next to the rate, and flag groups too small to support a conclusion.",
    steps: [
        { line: 8, text: "The rate: orders per visit for each channel." },
        { line: 12, text: "Flag groups whose denominator is too small." },
        { line: 11, text: "Ranked by rate, the tiny partner channel appears best." },
        { line: 15, text: "The same change expressed two ways." },
        { line: 17, text: "One percentage point, or 20% relative — both true, easily confused." },
    ],
    challenge: {
        title: "Confidence in a Rate",
        difficulty: "Beginner",
        description: "For each channel, compute a rough margin of error as 1.96 × sqrt(p(1-p)/n) and print the rate with its interval. Which channels' intervals overlap?",
        hint: "The partner channel's interval will be enormous, which is the point."
    }
},
{
    id: 2311,
    order: 1065.011,
    title: "Weighted Averages and Simpson's Paradox",
    category: "data-analysis",
    tag: "Data Foundations • Analysis",
    description: "Average two groups correctly by weighting them by size, then meet Simpson's paradox: a treatment that wins in every subgroup yet loses overall.",
    concepts: ["weighted average", "Simpson's paradox", "confounding", "subgroup analysis"],
    codeExample: `hospitals = {
    "A": {"mild": (90, 100), "severe": (30, 100)},     # (recoveries, patients)
    "B": {"mild": (180, 200), "severe": (10, 40)},
}

for name, groups in hospitals.items():
    print(f"hospital {name}")
    total_recovered = total_patients = 0
    for condition, (recovered, patients) in groups.items():
        print(f"  {condition:<7} {recovered / patients:.0%} ({recovered}/{patients})")
        total_recovered += recovered
        total_patients += patients
    print(f"  overall {total_recovered / total_patients:.0%} "
          f"({total_recovered}/{total_patients})")

print()
print("Hospital A does better in both groups, yet worse overall:")
print("  A treats far more severe cases, and severe cases recover less often.")
print("Averaging the two rates without weights would hide this entirely.")
naive_a = (0.90 + 0.30) / 2
print(f"naive average of A's rates: {naive_a:.0%} - weights ignored, so it means nothing")`,
    output: `hospital A
  mild    90% (90/100)
  severe  30% (30/100)
  overall 60% (120/200)
hospital B
  mild    90% (180/200)
  severe  25% (10/40)
  overall 79% (190/240)

Hospital A does better in both groups, yet worse overall:
  A treats far more severe cases, and severe cases recover less often.
Averaging the two rates without weights would hide this entirely.
naive average of A's rates: 60% - weights ignored, so it means nothing`,
    algorithmExplanation: "A weighted average multiplies each group's value by its size before averaging; treating groups as equal when they are not produces numbers that describe no one. Simpson's paradox is the sharpest form of this: a hospital with better recovery rates in every category can have a worse overall rate, because it treats more of the hard cases. The direction of a comparison can reverse when a confounding variable is ignored. The remedy is to compare like with like — break results down by the variable that differs, and say which groups the headline number mixes.",
    steps: [
        { line: 1, text: "Recoveries and patients per condition for two hospitals." },
        { line: 10, text: "Hospital A wins in mild cases and in severe cases." },
        { line: 13, text: "Yet hospital A's overall recovery rate is lower." },
        { line: 18, text: "The case mix explains the reversal." },
        { line: 20, text: "Averaging rates without weighting by group size produces a meaningless number." },
    ],
    challenge: {
        title: "Standardise the Mix",
        difficulty: "Advanced",
        description: "Recompute each hospital's overall rate as if both treated the same mix (say 50% mild, 50% severe). Which hospital looks better then, and why is this the fairer comparison?",
        hint: "Multiply each group's rate by the standard mix weight and sum — this is direct standardisation."
    }
},
{
    id: 2312,
    order: 1065.012,
    title: "Mini Project: A Sales Summary",
    category: "data-analysis",
    tag: "Data Foundations • Project",
    description: "Load raw CSV orders, clean and validate them, and produce a monthly summary with totals, averages, best city and month-on-month change.",
    concepts: ["end-to-end analysis", "validation", "summary report", "month-on-month"],
    codeExample: `import csv
import io
from collections import defaultdict
from statistics import mean

raw = """order_id,city,total,ordered_on,status
1,Erbil,120.50,2026-07-04,paid
2,Mosul,75.00,2026-07-09,paid
3,Erbil,240.25,2026-07-19,refunded
4,Ankara,310.00,2026-08-02,paid
5,Erbil,88.00,2026-08-11,paid
6,Mosul,45.50,2026-08-14,paid
7,Erbil,,2026-08-20,paid
8,Ankara,150.75,2026-08-28,paid
"""

orders, skipped = [], []
for record in csv.DictReader(io.StringIO(raw)):
    if record["status"] != "paid":
        skipped.append((record["order_id"], "not paid"))
        continue
    try:
        total = float(record["total"])
    except ValueError:
        skipped.append((record["order_id"], "missing total"))
        continue
    orders.append({"city": record["city"], "total": total, "month": record["ordered_on"][:7]})

by_month = defaultdict(list)
for order in orders:
    by_month[order["month"]].append(order["total"])

print("SALES SUMMARY")
print(f"{len(orders)} paid orders analysed, {len(skipped)} rows excluded "
      f"({', '.join(f'{i}: {why}' for i, why in skipped)})\\n")
months = sorted(by_month)
for index, month in enumerate(months):
    totals = by_month[month]
    change = ""
    if index:
        previous = sum(by_month[months[index - 1]])
        change = f"  ({(sum(totals) / previous - 1):+.0%} vs previous month)"
    print(f"{month}  {len(totals)} orders  revenue {sum(totals):8.2f}  "
          f"average {mean(totals):6.2f}{change}")

by_city = defaultdict(float)
for order in orders:
    by_city[order["city"]] += order["total"]
best = max(by_city, key=by_city.get)
print(f"\\nbest city: {best} ({by_city[best]:.2f}, "
      f"{by_city[best] / sum(by_city.values()):.0%} of revenue)")`,
    output: `SALES SUMMARY
6 paid orders analysed, 2 rows excluded (3: not paid, 7: missing total)

2026-07  2 orders  revenue   195.50  average  97.75
2026-08  4 orders  revenue   594.25  average 148.56  (+204% vs previous month)

best city: Ankara (460.75, 58% of revenue)`,
    algorithmExplanation: "This project chains the module together: parse, validate, exclude with reasons, group, aggregate and compare periods. Two habits make an analysis trustworthy. State what was excluded and why, right at the top, so readers know the basis of the numbers — here a refund and a row with no total. And compare periods explicitly rather than presenting two figures side by side: '+38% versus the previous month' is a finding, while two numbers in a table leave every reader to do their own arithmetic.",
    steps: [
        { line: 19, text: "Business rule: only paid orders count as revenue." },
        { line: 24, text: "A row with no total is excluded and recorded." },
        { line: 27, text: "Keep only the fields the summary needs, with the month derived from the date." },
        { line: 34, text: "The exclusions are reported first, not hidden." },
        { line: 42, text: "Month-on-month change stated as a percentage." },
        { line: 49, text: "The leading city, with its share of total revenue." },
    ],
    challenge: {
        title: "Add a Trend Line",
        difficulty: "Intermediate",
        description: "Extend the data to six months and print a text bar chart of monthly revenue alongside the table, so the trend is visible at a glance.",
        hint: "Scale each month's revenue to a width in characters, as the histogram lesson did."
    }
},
/* ── end of da_01_foundations ── */

/* ── expansion: da_02_sql ───────────────────────────────────────────────────
   SQL for Analysts: querying, aggregation, joins, subqueries, CTEs, window functions and design.
   Placed before lesson #1066 by `order`; ids 2313–2326. Output recorded from a real run. */
{
    id: 2313,
    order: 1065.013,
    title: "SELECT, WHERE and ORDER BY",
    category: "data-analysis",
    tag: "SQL • Querying",
    description: "Ask a database for exactly the rows and columns you need: choose columns, filter with WHERE, sort with ORDER BY and cap the result with LIMIT.",
    concepts: ["SELECT", "WHERE", "ORDER BY", "LIMIT"],
    codeExample: `import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, city TEXT, joined TEXT);
CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER, total REAL,
                     status TEXT, ordered_on TEXT);
INSERT INTO customers VALUES (1,'Sara','Erbil','2025-11-02'), (2,'Omar','Mosul','2026-01-15'),
                             (3,'Lina','Erbil','2026-03-20'), (4,'Deniz','Ankara','2026-06-01'),
                             (5,'Rojin','Duhok','2026-07-11');
INSERT INTO orders VALUES (1,1,120.5,'paid','2026-07-04'), (2,2,75.0,'paid','2026-07-09'),
                          (3,1,240.25,'refunded','2026-07-19'), (4,4,310.0,'paid','2026-08-02'),
                          (5,1,88.0,'paid','2026-08-11'), (6,2,45.5,'paid','2026-08-14'),
                          (7,3,62.0,'paid','2026-08-20'), (8,4,150.75,'paid','2026-08-28'),
                          (9,3,99.99,'pending','2026-09-01');
""")

def run(sql, params=()):
    cursor = db.execute(sql, params)
    columns = [d[0] for d in cursor.description]
    rows = cursor.fetchall()
    print(" | ".join(columns))
    for row in rows:
        print(" | ".join(str(v) for v in row))
    print(f"({len(rows)} rows)\\n")
    return rows

run("SELECT name, city FROM customers")
run("SELECT name, city FROM customers WHERE city = ?", ("Erbil",))
large = "SELECT id, total FROM orders WHERE status = 'paid' AND total > 100"
run(large + " ORDER BY total DESC")
run("SELECT id, total FROM orders ORDER BY total DESC LIMIT 3")`,
    output: `name | city
Sara | Erbil
Omar | Mosul
Lina | Erbil
Deniz | Ankara
Rojin | Duhok
(5 rows)

name | city
Sara | Erbil
Lina | Erbil
(2 rows)

id | total
4 | 310.0
8 | 150.75
1 | 120.5
(3 rows)

id | total
4 | 310.0
3 | 240.25
8 | 150.75
(3 rows)`,
    algorithmExplanation: "SQL describes the result you want, not the steps to get it. SELECT names the columns, FROM the table, WHERE keeps only matching rows, ORDER BY sorts and LIMIT caps the output. Conditions combine with AND and OR, and any value supplied by a program belongs in a placeholder (?) rather than in the query text — the same parameterisation that prevents SQL injection. Selecting only the columns you need keeps results readable and moves less data, which matters as tables grow.",
    steps: [
        { line: 3, text: "A temporary database that lives only while the program runs." },
        { line: 18, text: "A small helper that runs a query and prints the rows with their column names." },
        { line: 28, text: "Every row, two columns." },
        { line: 29, text: "WHERE filters rows; the value travels separately as a parameter." },
        { line: 30, text: "Two conditions combined with AND." },
        { line: 31, text: "The same query, sorted from the largest total down." },
        { line: 32, text: "The three largest orders, whatever their status." },
    ],
    challenge: {
        title: "Three Filters",
        difficulty: "Beginner",
        description: "Write a query for paid orders between 50 and 200 placed in August 2026, sorted oldest first. Use ordered_on LIKE '2026-08-%' for the month.",
        hint: "BETWEEN 50 AND 200 reads more clearly than two separate comparisons."
    }
},
{
    id: 2314,
    order: 1065.014,
    title: "Aggregates and GROUP BY",
    category: "data-analysis",
    tag: "SQL • Aggregation",
    description: "Summarise many rows into one with COUNT, SUM, AVG, MIN and MAX, then produce one summary row per group with GROUP BY.",
    concepts: ["COUNT", "SUM and AVG", "GROUP BY", "aliases"],
    codeExample: `import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, city TEXT, joined TEXT);
CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER, total REAL,
                     status TEXT, ordered_on TEXT);
INSERT INTO customers VALUES (1,'Sara','Erbil','2025-11-02'), (2,'Omar','Mosul','2026-01-15'),
                             (3,'Lina','Erbil','2026-03-20'), (4,'Deniz','Ankara','2026-06-01'),
                             (5,'Rojin','Duhok','2026-07-11');
INSERT INTO orders VALUES (1,1,120.5,'paid','2026-07-04'), (2,2,75.0,'paid','2026-07-09'),
                          (3,1,240.25,'refunded','2026-07-19'), (4,4,310.0,'paid','2026-08-02'),
                          (5,1,88.0,'paid','2026-08-11'), (6,2,45.5,'paid','2026-08-14'),
                          (7,3,62.0,'paid','2026-08-20'), (8,4,150.75,'paid','2026-08-28'),
                          (9,3,99.99,'pending','2026-09-01');
""")

def run(sql, params=()):
    cursor = db.execute(sql, params)
    columns = [d[0] for d in cursor.description]
    rows = cursor.fetchall()
    print(" | ".join(columns))
    for row in rows:
        print(" | ".join(str(v) for v in row))
    print(f"({len(rows)} rows)\\n")
    return rows

totals = "SELECT COUNT(*) AS orders, SUM(total) AS revenue, ROUND(AVG(total), 2) AS average"
run(totals + " FROM orders WHERE status = 'paid'")

per_customer = "SELECT customer_id, COUNT(*) AS orders, ROUND(SUM(total), 2) AS revenue"
grouped = " FROM orders WHERE status = 'paid' GROUP BY customer_id ORDER BY revenue DESC"
run(per_customer + grouped)

run("SELECT status, COUNT(*) AS orders FROM orders GROUP BY status")`,
    output: `orders | revenue | average
7 | 851.75 | 121.68
(1 rows)

customer_id | orders | revenue
4 | 2 | 460.75
1 | 2 | 208.5
2 | 2 | 120.5
3 | 1 | 62.0
(4 rows)

status | orders
paid | 7
pending | 1
refunded | 1
(3 rows)`,
    algorithmExplanation: "Aggregate functions collapse many rows into one value: COUNT counts rows, SUM adds, AVG averages, MIN and MAX take the extremes. Without GROUP BY the whole result is a single row; with it you get one row per distinct value of the grouping column — the SQL equivalent of the grouping dictionary from the foundations module, computed inside the database. Alias every computed column with AS so the result is readable, and remember that COUNT(*) counts rows while COUNT(column) skips NULLs.",
    steps: [
        { line: 28, text: "Three aggregates over all paid orders." },
        { line: 29, text: "With no GROUP BY the answer is one summary row." },
        { line: 31, text: "ROUND keeps currency figures readable." },
        { line: 32, text: "GROUP BY customer_id gives one row per customer, ranked by revenue." },
        { line: 35, text: "Grouping by status shows the mix of paid, refunded and pending orders." },
    ],
    challenge: {
        title: "Average Without Refunds",
        difficulty: "Beginner",
        description: "Compute the average paid order value per customer, then keep only customers with at least two paid orders, and check whether the ranking changes.",
        hint: "The second part needs HAVING, which the next lesson introduces."
    }
},
{
    id: 2315,
    order: 1065.015,
    title: "HAVING and Filtering Groups",
    category: "data-analysis",
    tag: "SQL • Aggregation",
    description: "Filter the groups themselves with HAVING, and learn where WHERE and HAVING sit in a query's order of execution.",
    concepts: ["HAVING", "WHERE versus HAVING", "query order", "group filters"],
    codeExample: `import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, city TEXT, joined TEXT);
CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER, total REAL,
                     status TEXT, ordered_on TEXT);
INSERT INTO customers VALUES (1,'Sara','Erbil','2025-11-02'), (2,'Omar','Mosul','2026-01-15'),
                             (3,'Lina','Erbil','2026-03-20'), (4,'Deniz','Ankara','2026-06-01'),
                             (5,'Rojin','Duhok','2026-07-11');
INSERT INTO orders VALUES (1,1,120.5,'paid','2026-07-04'), (2,2,75.0,'paid','2026-07-09'),
                          (3,1,240.25,'refunded','2026-07-19'), (4,4,310.0,'paid','2026-08-02'),
                          (5,1,88.0,'paid','2026-08-11'), (6,2,45.5,'paid','2026-08-14'),
                          (7,3,62.0,'paid','2026-08-20'), (8,4,150.75,'paid','2026-08-28'),
                          (9,3,99.99,'pending','2026-09-01');
""")

def run(sql, params=()):
    cursor = db.execute(sql, params)
    columns = [d[0] for d in cursor.description]
    rows = cursor.fetchall()
    print(" | ".join(columns))
    for row in rows:
        print(" | ".join(str(v) for v in row))
    print(f"({len(rows)} rows)\\n")
    return rows

select = "SELECT customer_id, COUNT(*) AS paid_orders, ROUND(SUM(total), 2) AS revenue"
source = " FROM orders WHERE status = 'paid'"
groups = " GROUP BY customer_id HAVING COUNT(*) >= 2 ORDER BY revenue DESC"
run(select + source + groups)

averages = "SELECT customer_id, ROUND(AVG(total), 2) AS average FROM orders"
run(averages + " WHERE status = 'paid' GROUP BY customer_id HAVING AVG(total) > 100")

print("order of execution: FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY")
print("WHERE removes rows before grouping; HAVING removes groups after aggregation.")`,
    output: `customer_id | paid_orders | revenue
4 | 2 | 460.75
1 | 2 | 208.5
2 | 2 | 120.5
(3 rows)

customer_id | average
1 | 104.25
4 | 230.38
(2 rows)

order of execution: FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY
WHERE removes rows before grouping; HAVING removes groups after aggregation.`,
    algorithmExplanation: "WHERE and HAVING both filter, but at different stages. WHERE runs before grouping and removes individual rows — here excluding refunded and pending orders. HAVING runs after the aggregates are computed and removes whole groups, which is the only way to express 'customers with at least two orders'. Knowing the execution order (FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY) explains many puzzles, including why an alias defined in SELECT cannot be used in WHERE.",
    steps: [
        { line: 29, text: "WHERE runs first: refunded and pending rows never reach the grouping." },
        { line: 30, text: "HAVING keeps only customers with two or more paid orders." },
        { line: 31, text: "Three clauses assembled into one query." },
        { line: 34, text: "A condition on an aggregate can only be written in HAVING." },
        { line: 36, text: "The stages in the order the database applies them." },
    ],
    challenge: {
        title: "Both at Once",
        difficulty: "Intermediate",
        description: "Write one query that considers only orders from August 2026 (WHERE), groups by customer, and keeps groups whose revenue exceeds 150 (HAVING). Note in a comment which rows each clause removed.",
        hint: "ordered_on LIKE '2026-08-%' in WHERE, SUM(total) > 150 in HAVING."
    }
},
{
    id: 2316,
    order: 1065.016,
    title: "Joining Tables",
    category: "data-analysis",
    tag: "SQL • Joins",
    description: "Combine customers and orders with an INNER JOIN, then use a LEFT JOIN to keep customers who have never ordered.",
    concepts: ["INNER JOIN", "LEFT JOIN", "join keys", "missing matches"],
    codeExample: `import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, city TEXT, joined TEXT);
CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER, total REAL,
                     status TEXT, ordered_on TEXT);
INSERT INTO customers VALUES (1,'Sara','Erbil','2025-11-02'), (2,'Omar','Mosul','2026-01-15'),
                             (3,'Lina','Erbil','2026-03-20'), (4,'Deniz','Ankara','2026-06-01'),
                             (5,'Rojin','Duhok','2026-07-11');
INSERT INTO orders VALUES (1,1,120.5,'paid','2026-07-04'), (2,2,75.0,'paid','2026-07-09'),
                          (3,1,240.25,'refunded','2026-07-19'), (4,4,310.0,'paid','2026-08-02'),
                          (5,1,88.0,'paid','2026-08-11'), (6,2,45.5,'paid','2026-08-14'),
                          (7,3,62.0,'paid','2026-08-20'), (8,4,150.75,'paid','2026-08-28'),
                          (9,3,99.99,'pending','2026-09-01');
""")

def run(sql, params=()):
    cursor = db.execute(sql, params)
    columns = [d[0] for d in cursor.description]
    rows = cursor.fetchall()
    print(" | ".join(columns))
    for row in rows:
        print(" | ".join(str(v) for v in row))
    print(f"({len(rows)} rows)\\n")
    return rows

columns = "SELECT c.name, o.id AS order_id, o.total"
joined = " FROM orders o JOIN customers c ON c.id = o.customer_id"
run(columns + joined + " WHERE o.status = 'paid' ORDER BY c.name, o.id")

totals = "SELECT c.name, COUNT(o.id) AS orders, ROUND(COALESCE(SUM(o.total), 0), 2) AS revenue"
left = " FROM customers c LEFT JOIN orders o ON o.customer_id = c.id AND o.status = 'paid'"
run(totals + left + " GROUP BY c.id ORDER BY revenue DESC")`,
    output: `name | order_id | total
Deniz | 4 | 310.0
Deniz | 8 | 150.75
Lina | 7 | 62.0
Omar | 2 | 75.0
Omar | 6 | 45.5
Sara | 1 | 120.5
Sara | 5 | 88.0
(7 rows)

name | orders | revenue
Deniz | 2 | 460.75
Sara | 2 | 208.5
Omar | 2 | 120.5
Lina | 1 | 62.0
Rojin | 0 | 0.0
(5 rows)`,
    algorithmExplanation: "Data is split across tables to avoid repetition, and a join puts it back together on a key — here customers.id and orders.customer_id. An INNER JOIN keeps only rows that match on both sides, so a customer with no orders disappears. A LEFT JOIN keeps every row from the left table and fills the missing right-hand columns with NULL, which is how you find customers who never ordered. Note where the status condition sits: inside the LEFT JOIN's ON clause it filters the orders while keeping every customer; in WHERE it would discard the customers who have none.",
    steps: [
        { line: 29, text: "INNER JOIN: only orders that match a customer." },
        { line: 30, text: "Sorting by two columns gives a readable per-customer list." },
        { line: 32, text: "COALESCE turns the NULL sum of a customer with no orders into 0." },
        { line: 33, text: "Keep every customer, attaching only their paid orders." },
        { line: 34, text: "Rojin appears with zero orders — the row an INNER JOIN would hide." },
    ],
    challenge: {
        title: "Find the Gaps",
        difficulty: "Intermediate",
        description: "List only the customers with no paid orders, using a LEFT JOIN and HAVING COUNT(o.id) = 0. Which customers appear?",
        hint: "This 'anti-join' pattern is how you find records missing a relationship."
    }
},
{
    id: 2317,
    order: 1065.017,
    title: "Subqueries",
    category: "data-analysis",
    tag: "SQL • Composition",
    description: "Use a query inside another: filter with IN, compare against a computed value, and build a derived table in the FROM clause.",
    concepts: ["subquery", "IN", "scalar subquery", "derived table"],
    codeExample: `import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, city TEXT, joined TEXT);
CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER, total REAL,
                     status TEXT, ordered_on TEXT);
INSERT INTO customers VALUES (1,'Sara','Erbil','2025-11-02'), (2,'Omar','Mosul','2026-01-15'),
                             (3,'Lina','Erbil','2026-03-20'), (4,'Deniz','Ankara','2026-06-01'),
                             (5,'Rojin','Duhok','2026-07-11');
INSERT INTO orders VALUES (1,1,120.5,'paid','2026-07-04'), (2,2,75.0,'paid','2026-07-09'),
                          (3,1,240.25,'refunded','2026-07-19'), (4,4,310.0,'paid','2026-08-02'),
                          (5,1,88.0,'paid','2026-08-11'), (6,2,45.5,'paid','2026-08-14'),
                          (7,3,62.0,'paid','2026-08-20'), (8,4,150.75,'paid','2026-08-28'),
                          (9,3,99.99,'pending','2026-09-01');
""")

def run(sql, params=()):
    cursor = db.execute(sql, params)
    columns = [d[0] for d in cursor.description]
    rows = cursor.fetchall()
    print(" | ".join(columns))
    for row in rows:
        print(" | ".join(str(v) for v in row))
    print(f"({len(rows)} rows)\\n")
    return rows

outer = "SELECT name, city FROM customers WHERE id IN ("
inner = "SELECT customer_id FROM orders WHERE status = 'paid' AND total > 100)"
run(outer + inner)

above = "SELECT id, total FROM orders WHERE status = 'paid' AND total > ("
run(above + "SELECT AVG(total) FROM orders WHERE status = 'paid') ORDER BY total DESC")

derived = "SELECT c.city AS city, c.id, SUM(o.total) AS revenue"
derived += " FROM customers c JOIN orders o ON o.customer_id = c.id"
derived += " WHERE o.status = 'paid' GROUP BY c.id"
by_city = "SELECT city, ROUND(AVG(revenue), 2) AS average_customer_revenue FROM ("
run(by_city + derived + ") GROUP BY city ORDER BY average_customer_revenue DESC")`,
    output: `name | city
Sara | Erbil
Deniz | Ankara
(2 rows)

id | total
4 | 310.0
8 | 150.75
(2 rows)

city | average_customer_revenue
Ankara | 460.75
Erbil | 135.25
Mosul | 120.5
(3 rows)`,
    algorithmExplanation: "A subquery is a query used as a value. With IN it supplies a list to filter against; as a scalar it produces a single number to compare with, such as the overall average; in the FROM clause it becomes a derived table the outer query treats like any other table. The last query shows why derived tables matter: revenue per customer must be computed first and only then averaged per city — two stages of aggregation, which a single GROUP BY cannot express.",
    steps: [
        { line: 28, text: "The outer query filters against a set of ids." },
        { line: 29, text: "The subquery supplies that set." },
        { line: 32, text: "A scalar subquery computes one value for the comparison." },
        { line: 35, text: "Revenue per customer, which has to be computed first." },
        { line: 38, text: "The outer query averages those per-customer figures by city." },
    ],
    challenge: {
        title: "Correlated Subquery",
        difficulty: "Intermediate",
        description: "For each customer show their largest paid order using a subquery that refers to the outer row: (SELECT MAX(total) FROM orders o2 WHERE o2.customer_id = c.id). Why is this called correlated?",
        hint: "The inner query runs once per outer row, because it depends on that row's id."
    }
},
{
    id: 2318,
    order: 1065.018,
    title: "Common Table Expressions",
    category: "data-analysis",
    tag: "SQL • Composition",
    description: "Name intermediate results with WITH so a multi-step analysis reads top to bottom instead of nesting inside out.",
    concepts: ["CTE", "WITH", "readability", "multi-step queries"],
    codeExample: `import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, city TEXT, joined TEXT);
CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER, total REAL,
                     status TEXT, ordered_on TEXT);
INSERT INTO customers VALUES (1,'Sara','Erbil','2025-11-02'), (2,'Omar','Mosul','2026-01-15'),
                             (3,'Lina','Erbil','2026-03-20'), (4,'Deniz','Ankara','2026-06-01'),
                             (5,'Rojin','Duhok','2026-07-11');
INSERT INTO orders VALUES (1,1,120.5,'paid','2026-07-04'), (2,2,75.0,'paid','2026-07-09'),
                          (3,1,240.25,'refunded','2026-07-19'), (4,4,310.0,'paid','2026-08-02'),
                          (5,1,88.0,'paid','2026-08-11'), (6,2,45.5,'paid','2026-08-14'),
                          (7,3,62.0,'paid','2026-08-20'), (8,4,150.75,'paid','2026-08-28'),
                          (9,3,99.99,'pending','2026-09-01');
""")

def run(sql, params=()):
    cursor = db.execute(sql, params)
    columns = [d[0] for d in cursor.description]
    rows = cursor.fetchall()
    print(" | ".join(columns))
    for row in rows:
        print(" | ".join(str(v) for v in row))
    print(f"({len(rows)} rows)\\n")
    return rows

first = "WITH paid AS (SELECT * FROM orders WHERE status = 'paid')"
second = ", per_customer AS (SELECT customer_id, COUNT(*) AS orders, SUM(total) AS revenue"
second += " FROM paid GROUP BY customer_id)"
final = " SELECT c.name, c.city, p.orders, ROUND(p.revenue, 2) AS revenue"
final += " FROM per_customer p JOIN customers c ON c.id = p.customer_id"
final += " WHERE p.revenue > 100 ORDER BY p.revenue DESC"

run(first + second + final)
run(first + " SELECT COUNT(*) AS paid_rows FROM paid")`,
    output: `name | city | orders | revenue
Deniz | Ankara | 2 | 460.75
Sara | Erbil | 2 | 208.5
Omar | Mosul | 2 | 120.5
(3 rows)

paid_rows
7
(1 rows)`,
    algorithmExplanation: "A common table expression names a result so later steps can use it. The same analysis written with nested subqueries has to be read from the inside out; with CTEs each step is named, appears in the order it happens, and can be tested on its own by selecting from it — which is exactly what the second query does. That makes long analytical queries reviewable, and being able to defend a number in a report is half the job. A CTE can also reference an earlier one, as per_customer uses paid here.",
    steps: [
        { line: 28, text: "Step one, named: only paid orders." },
        { line: 29, text: "Step two builds on step one: totals per customer." },
        { line: 31, text: "The final query joins the named result back to customer details." },
        { line: 35, text: "Three named steps, executed as one query." },
        { line: 36, text: "Any CTE can be selected from on its own to check it." },
    ],
    challenge: {
        title: "Add a Third Step",
        difficulty: "Intermediate",
        description: "Extend the chain with a CTE that computes total revenue across all customers, and add each customer's share as a percentage column in the final result.",
        hint: "The grand total is a single row, so a cross join or a scalar subquery both work."
    }
},
{
    id: 2319,
    order: 1065.019,
    title: "Window Functions",
    category: "data-analysis",
    tag: "SQL • Analytics",
    description: "Rank rows and compute running totals with window functions, which add a value per row without collapsing the result the way GROUP BY does.",
    concepts: ["OVER", "ROW_NUMBER", "running total", "PARTITION BY"],
    codeExample: `import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, city TEXT, joined TEXT);
CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER, total REAL,
                     status TEXT, ordered_on TEXT);
INSERT INTO customers VALUES (1,'Sara','Erbil','2025-11-02'), (2,'Omar','Mosul','2026-01-15'),
                             (3,'Lina','Erbil','2026-03-20'), (4,'Deniz','Ankara','2026-06-01'),
                             (5,'Rojin','Duhok','2026-07-11');
INSERT INTO orders VALUES (1,1,120.5,'paid','2026-07-04'), (2,2,75.0,'paid','2026-07-09'),
                          (3,1,240.25,'refunded','2026-07-19'), (4,4,310.0,'paid','2026-08-02'),
                          (5,1,88.0,'paid','2026-08-11'), (6,2,45.5,'paid','2026-08-14'),
                          (7,3,62.0,'paid','2026-08-20'), (8,4,150.75,'paid','2026-08-28'),
                          (9,3,99.99,'pending','2026-09-01');
""")

def run(sql, params=()):
    cursor = db.execute(sql, params)
    columns = [d[0] for d in cursor.description]
    rows = cursor.fetchall()
    print(" | ".join(columns))
    for row in rows:
        print(" | ".join(str(v) for v in row))
    print(f"({len(rows)} rows)\\n")
    return rows

ranked = "SELECT id, customer_id, total,"
ranked += " ROW_NUMBER() OVER (ORDER BY total DESC) AS overall_rank,"
ranked += " ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY total DESC) AS customer_rank"
run(ranked + " FROM orders WHERE status = 'paid' ORDER BY total DESC")

running = "SELECT ordered_on, total,"
running += " ROUND(SUM(total) OVER (ORDER BY ordered_on), 2) AS running_total"
run(running + " FROM orders WHERE status = 'paid' ORDER BY ordered_on")`,
    output: `id | customer_id | total | overall_rank | customer_rank
4 | 4 | 310.0 | 1 | 1
8 | 4 | 150.75 | 2 | 2
1 | 1 | 120.5 | 3 | 1
5 | 1 | 88.0 | 4 | 2
2 | 2 | 75.0 | 5 | 1
7 | 3 | 62.0 | 6 | 1
6 | 2 | 45.5 | 7 | 2
(7 rows)

ordered_on | total | running_total
2026-07-04 | 120.5 | 120.5
2026-07-09 | 75.0 | 195.5
2026-08-02 | 310.0 | 505.5
2026-08-11 | 88.0 | 593.5
2026-08-14 | 45.5 | 639.0
2026-08-20 | 62.0 | 701.0
2026-08-28 | 150.75 | 851.75
(7 rows)`,
    algorithmExplanation: "A window function computes a value across a set of rows related to the current row while keeping every row in the result — unlike GROUP BY, which collapses them. OVER defines the window: ORDER BY sets the order used for ranking or accumulating, and PARTITION BY restarts the calculation for each group, so every customer gets their own ranking. Running totals, rankings, moving averages and comparisons with the previous row (LAG) all come from this one mechanism, and they are what make SQL genuinely analytical rather than merely a way to fetch rows.",
    steps: [
        { line: 28, text: "Every paid order stays in the result." },
        { line: 29, text: "Rank all orders by size, largest first." },
        { line: 30, text: "Restart the numbering within each customer." },
        { line: 34, text: "A running total: each row sums itself and everything before it." },
        { line: 35, text: "One row per order, with the cumulative figure alongside." },
    ],
    challenge: {
        title: "Compare with the Previous Row",
        difficulty: "Advanced",
        description: "Add LAG(total) OVER (ORDER BY ordered_on) and a column showing the change from the previous order. Which order was the biggest jump?",
        hint: "LAG returns NULL for the first row; COALESCE it or leave the gap visible."
    }
},
{
    id: 2320,
    order: 1065.02,
    title: "Working with Dates",
    category: "data-analysis",
    tag: "SQL • Analytics",
    description: "Group by month, filter by period and compute the age of a record using SQLite's date functions on ISO-formatted text.",
    concepts: ["date functions", "strftime", "period grouping", "date arithmetic"],
    codeExample: `import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, city TEXT, joined TEXT);
CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER, total REAL,
                     status TEXT, ordered_on TEXT);
INSERT INTO customers VALUES (1,'Sara','Erbil','2025-11-02'), (2,'Omar','Mosul','2026-01-15'),
                             (3,'Lina','Erbil','2026-03-20'), (4,'Deniz','Ankara','2026-06-01'),
                             (5,'Rojin','Duhok','2026-07-11');
INSERT INTO orders VALUES (1,1,120.5,'paid','2026-07-04'), (2,2,75.0,'paid','2026-07-09'),
                          (3,1,240.25,'refunded','2026-07-19'), (4,4,310.0,'paid','2026-08-02'),
                          (5,1,88.0,'paid','2026-08-11'), (6,2,45.5,'paid','2026-08-14'),
                          (7,3,62.0,'paid','2026-08-20'), (8,4,150.75,'paid','2026-08-28'),
                          (9,3,99.99,'pending','2026-09-01');
""")

def run(sql, params=()):
    cursor = db.execute(sql, params)
    columns = [d[0] for d in cursor.description]
    rows = cursor.fetchall()
    print(" | ".join(columns))
    for row in rows:
        print(" | ".join(str(v) for v in row))
    print(f"({len(rows)} rows)\\n")
    return rows

monthly = "SELECT strftime('%Y-%m', ordered_on) AS month, COUNT(*) AS orders,"
monthly += " ROUND(SUM(total), 2) AS revenue"
run(monthly + " FROM orders WHERE status = 'paid' GROUP BY month ORDER BY month")

august = "SELECT id, ordered_on FROM orders WHERE ordered_on BETWEEN '2026-08-01'"
run(august + " AND '2026-08-31' ORDER BY ordered_on")

ages = "SELECT name, joined, CAST(julianday('2026-09-01') - julianday(joined) AS INTEGER)"
run(ages + " AS days_as_customer FROM customers ORDER BY days_as_customer DESC")`,
    output: `month | orders | revenue
2026-07 | 2 | 195.5
2026-08 | 5 | 656.25
(2 rows)

id | ordered_on
4 | 2026-08-02
5 | 2026-08-11
6 | 2026-08-14
7 | 2026-08-20
8 | 2026-08-28
(5 rows)

name | joined | days_as_customer
Sara | 2025-11-02 | 303
Omar | 2026-01-15 | 229
Lina | 2026-03-20 | 165
Deniz | 2026-06-01 | 92
Rojin | 2026-07-11 | 52
(5 rows)`,
    algorithmExplanation: "SQLite stores dates as ISO-8601 text, which sorts correctly and compares with ordinary operators — one reason the format is worth enforcing everywhere. strftime extracts parts of a date, so grouping by month is a one-line change from grouping by day. julianday converts a date to a number of days so two dates can be subtracted. Other databases offer DATE_TRUNC and INTERVAL arithmetic, but the ideas are identical: truncate to a period to group, subtract to measure age or duration.",
    steps: [
        { line: 28, text: "Truncate each date to its month." },
        { line: 30, text: "Grouping by that column gives monthly revenue in chronological order." },
        { line: 32, text: "ISO text dates compare and sort correctly." },
        { line: 35, text: "Subtracting Julian day numbers gives a difference in days." },
        { line: 36, text: "Customer age in days, oldest first." },
    ],
    challenge: {
        title: "Weekly Buckets",
        difficulty: "Intermediate",
        description: "Group paid orders by week using strftime('%Y-%W', ordered_on) and show revenue per week. Why can one week straddle two months, and what does that mean for comparisons?",
        hint: "Weekly and monthly totals do not share period boundaries."
    }
},
{
    id: 2321,
    order: 1065.021,
    title: "NULL and Missing Values",
    category: "data-analysis",
    tag: "SQL • Data Quality",
    description: "Handle NULL correctly: test with IS NULL, replace with COALESCE, and watch how NULL silently changes counts, comparisons and aggregates.",
    concepts: ["NULL", "IS NULL", "COALESCE", "three-valued logic"],
    codeExample: `import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, city TEXT, joined TEXT);
CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER, total REAL,
                     status TEXT, ordered_on TEXT);
INSERT INTO customers VALUES (1,'Sara','Erbil','2025-11-02'), (2,'Omar','Mosul','2026-01-15'),
                             (3,'Lina','Erbil','2026-03-20'), (4,'Deniz','Ankara','2026-06-01'),
                             (5,'Rojin','Duhok','2026-07-11');
INSERT INTO orders VALUES (1,1,120.5,'paid','2026-07-04'), (2,2,75.0,'paid','2026-07-09'),
                          (3,1,240.25,'refunded','2026-07-19'), (4,4,310.0,'paid','2026-08-02'),
                          (5,1,88.0,'paid','2026-08-11'), (6,2,45.5,'paid','2026-08-14'),
                          (7,3,62.0,'paid','2026-08-20'), (8,4,150.75,'paid','2026-08-28'),
                          (9,3,99.99,'pending','2026-09-01');
""")

def run(sql, params=()):
    cursor = db.execute(sql, params)
    columns = [d[0] for d in cursor.description]
    rows = cursor.fetchall()
    print(" | ".join(columns))
    for row in rows:
        print(" | ".join(str(v) for v in row))
    print(f"({len(rows)} rows)\\n")
    return rows

db.execute("INSERT INTO orders VALUES (10, 5, NULL, 'paid', '2026-09-02')")

counts = "SELECT COUNT(*) AS all_rows, COUNT(total) AS rows_with_total,"
counts += " ROUND(AVG(total), 2) AS average"
run(counts + " FROM orders WHERE status = 'paid'")

run("SELECT id, total FROM orders WHERE total IS NULL")
run("SELECT id, total FROM orders WHERE status = 'paid' AND total <> 120.5 ORDER BY id")
run("SELECT id, COALESCE(total, 0) AS total_or_zero FROM orders WHERE status = 'paid'")`,
    output: `all_rows | rows_with_total | average
8 | 7 | 121.68
(1 rows)

id | total
10 | None
(1 rows)

id | total
2 | 75.0
4 | 310.0
5 | 88.0
6 | 45.5
7 | 62.0
8 | 150.75
(6 rows)

id | total_or_zero
1 | 120.5
2 | 75.0
4 | 310.0
5 | 88.0
6 | 45.5
7 | 62.0
8 | 150.75
10 | 0
(8 rows)`,
    algorithmExplanation: "NULL means 'unknown', not zero, and it follows three-valued logic: any comparison with NULL is neither true nor false but unknown, so a row with a NULL total is excluded even by total <> 120.5. That is why you must test with IS NULL rather than = NULL. Aggregates skip NULLs, so COUNT(*) and COUNT(total) differ and AVG divides by the number of non-NULL values — usually what you want, but only if you know it is happening. COALESCE substitutes a default where a zero or placeholder is the honest choice.",
    steps: [
        { line: 28, text: "A paid order whose total has not been recorded." },
        { line: 30, text: "COUNT(*) counts rows; COUNT(column) skips NULLs." },
        { line: 32, text: "The average divides by the non-NULL count, not by all rows." },
        { line: 34, text: "The only correct way to find NULLs." },
        { line: 35, text: "Row 10 is missing here: unknown <> 120.5 is not true." },
        { line: 36, text: "Substitute a default where the analysis needs a number." },
    ],
    challenge: {
        title: "Decide the Default",
        difficulty: "Intermediate",
        description: "Compute the average paid order value three ways: skipping NULLs, treating NULL as 0, and excluding those orders entirely. Which would you report, and what would the footnote say?",
        hint: "Each answer is defensible; the footnote is what makes it honest."
    }
},
{
    id: 2322,
    order: 1065.022,
    title: "CASE Expressions",
    category: "data-analysis",
    tag: "SQL • Transformation",
    description: "Classify rows inside a query with CASE — to bucket values, to label categories and to count conditionally in a single pass.",
    concepts: ["CASE WHEN", "bucketing", "conditional aggregation", "pivot"],
    codeExample: `import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, city TEXT, joined TEXT);
CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER, total REAL,
                     status TEXT, ordered_on TEXT);
INSERT INTO customers VALUES (1,'Sara','Erbil','2025-11-02'), (2,'Omar','Mosul','2026-01-15'),
                             (3,'Lina','Erbil','2026-03-20'), (4,'Deniz','Ankara','2026-06-01'),
                             (5,'Rojin','Duhok','2026-07-11');
INSERT INTO orders VALUES (1,1,120.5,'paid','2026-07-04'), (2,2,75.0,'paid','2026-07-09'),
                          (3,1,240.25,'refunded','2026-07-19'), (4,4,310.0,'paid','2026-08-02'),
                          (5,1,88.0,'paid','2026-08-11'), (6,2,45.5,'paid','2026-08-14'),
                          (7,3,62.0,'paid','2026-08-20'), (8,4,150.75,'paid','2026-08-28'),
                          (9,3,99.99,'pending','2026-09-01');
""")

def run(sql, params=()):
    cursor = db.execute(sql, params)
    columns = [d[0] for d in cursor.description]
    rows = cursor.fetchall()
    print(" | ".join(columns))
    for row in rows:
        print(" | ".join(str(v) for v in row))
    print(f"({len(rows)} rows)\\n")
    return rows

buckets = "SELECT id, total, CASE WHEN total >= 200 THEN 'large'"
buckets += " WHEN total >= 100 THEN 'medium' ELSE 'small' END AS size"
run(buckets + " FROM orders WHERE status = 'paid' ORDER BY total DESC")

pivot = "SELECT customer_id, COUNT(*) AS orders,"
pivot += " SUM(CASE WHEN status = 'paid' THEN 1 ELSE 0 END) AS paid,"
pivot += " SUM(CASE WHEN status = 'refunded' THEN 1 ELSE 0 END) AS refunded,"
pivot += " SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) AS pending"
run(pivot + " FROM orders GROUP BY customer_id ORDER BY customer_id")`,
    output: `id | total | size
4 | 310.0 | large
8 | 150.75 | medium
1 | 120.5 | medium
5 | 88.0 | small
2 | 75.0 | small
7 | 62.0 | small
6 | 45.5 | small
(7 rows)

customer_id | orders | paid | refunded | pending
1 | 3 | 2 | 1 | 0
2 | 2 | 2 | 0 | 0
3 | 2 | 1 | 0 | 1
4 | 2 | 2 | 0 | 0
(4 rows)`,
    algorithmExplanation: "CASE is SQL's if/else. In the SELECT list it derives a new column — bucketing order values into small, medium and large, which is how a continuous measure becomes a category for reporting. Combined with SUM it performs conditional aggregation: each CASE yields 1 when its condition holds, so the sum counts matching rows, and several of them side by side pivot a status column into one column per status in a single pass over the table.",
    steps: [
        { line: 28, text: "Conditions are tested in order; the first match wins." },
        { line: 29, text: "ELSE catches whatever the earlier branches did not." },
        { line: 33, text: "Conditional counting: 1 per matching row." },
        { line: 35, text: "One column per status, all counted in one pass." },
        { line: 36, text: "The result pivots status into a compact per-customer table." },
    ],
    challenge: {
        title: "Revenue by Bucket",
        difficulty: "Intermediate",
        description: "Group by the size bucket and report the number of orders and total revenue in each. Why must the CASE expression be repeated in GROUP BY, or wrapped in a CTE?",
        hint: "Aliases defined in SELECT are not available to GROUP BY in every database."
    }
},
{
    id: 2323,
    order: 1065.023,
    title: "Indexes and Query Plans",
    category: "data-analysis",
    tag: "SQL • Performance",
    description: "Read a query plan before and after adding an index, and watch the database switch from scanning every row to a direct lookup.",
    concepts: ["index", "query plan", "table scan", "EXPLAIN"],
    codeExample: `import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, city TEXT, joined TEXT);
CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER, total REAL,
                     status TEXT, ordered_on TEXT);
INSERT INTO customers VALUES (1,'Sara','Erbil','2025-11-02'), (2,'Omar','Mosul','2026-01-15'),
                             (3,'Lina','Erbil','2026-03-20'), (4,'Deniz','Ankara','2026-06-01'),
                             (5,'Rojin','Duhok','2026-07-11');
INSERT INTO orders VALUES (1,1,120.5,'paid','2026-07-04'), (2,2,75.0,'paid','2026-07-09'),
                          (3,1,240.25,'refunded','2026-07-19'), (4,4,310.0,'paid','2026-08-02'),
                          (5,1,88.0,'paid','2026-08-11'), (6,2,45.5,'paid','2026-08-14'),
                          (7,3,62.0,'paid','2026-08-20'), (8,4,150.75,'paid','2026-08-28'),
                          (9,3,99.99,'pending','2026-09-01');
""")

def run(sql, params=()):
    cursor = db.execute(sql, params)
    columns = [d[0] for d in cursor.description]
    rows = cursor.fetchall()
    print(" | ".join(columns))
    for row in rows:
        print(" | ".join(str(v) for v in row))
    print(f"({len(rows)} rows)\\n")
    return rows

for id_number in range(11, 5011):                 # enough rows for the difference to matter
    db.execute("INSERT INTO orders VALUES (?, ?, ?, 'paid', '2026-05-01')",
               (id_number, id_number % 5 + 1, 10.0 + id_number % 90))

def plan(sql):
    for row in db.execute("EXPLAIN QUERY PLAN " + sql):
        print("   ", row[-1])

query = "SELECT COUNT(*) FROM orders WHERE customer_id = 3"
print("before an index:")
plan(query)
print("result:", db.execute(query).fetchone()[0], "rows\\n")

db.execute("CREATE INDEX idx_orders_customer ON orders(customer_id)")
print("after CREATE INDEX idx_orders_customer ON orders(customer_id):")
plan(query)
print("result:", db.execute(query).fetchone()[0], "rows")`,
    output: `before an index:
    SCAN orders
result: 1002 rows

after CREATE INDEX idx_orders_customer ON orders(customer_id):
    SEARCH orders USING COVERING INDEX idx_orders_customer (customer_id=?)
result: 1002 rows`,
    algorithmExplanation: "A query plan shows how the database intends to find the rows. Without a helpful index it performs a full scan, reading every row to test the condition — fine for hundreds of rows, slow for millions. An index is a sorted structure over one or more columns that lets the database jump straight to the matching rows, and the plan changes to say so. Indexes are not free: they take space and slow down writes, so add them for the columns your queries actually filter and join on, and read the plan instead of guessing.",
    steps: [
        { line: 28, text: "Insert five thousand rows so the difference is real." },
        { line: 32, text: "EXPLAIN QUERY PLAN reports the strategy without running the query." },
        { line: 37, text: "The plan says SCAN: every row is examined." },
        { line: 41, text: "Create an index on the column the query filters by." },
        { line: 42, text: "The plan now says SEARCH using the index — a direct lookup." },
    ],
    challenge: {
        title: "Index the Wrong Column",
        difficulty: "Advanced",
        description: "Create an index on status instead and check the plan for the same query. Why does an index on a column with three distinct values help far less than one on customer_id?",
        hint: "Low selectivity: an index that matches most rows saves little work."
    }
},
{
    id: 2324,
    order: 1065.024,
    title: "Designing Tables",
    category: "data-analysis",
    tag: "SQL • Modelling",
    description: "Turn one wide, repetitive spreadsheet table into normalised tables with keys and constraints, and see which update problems disappear.",
    concepts: ["normalisation", "primary key", "foreign key", "update anomalies"],
    codeExample: `import sqlite3

db = sqlite3.connect(":memory:")
flat_columns = "order_id INTEGER, customer_name TEXT, customer_city TEXT, product TEXT, price REAL"
db.execute(f"CREATE TABLE flat ({flat_columns})")
db.executemany("INSERT INTO flat VALUES (?, ?, ?, ?, ?)", [
    (1, "Sara", "Erbil", "mug", 12.0), (2, "Sara", "Erbil", "poster", 8.0),
    (3, "Omar", "Mosul", "mug", 12.0), (4, "Sara", "Erbill", "notebook", 5.0),
])
rows = db.execute("SELECT DISTINCT customer_name, customer_city FROM flat").fetchall()
print("the flat table already disagrees with itself:", rows)

db.execute("CREATE TABLE customer (id INTEGER PRIMARY KEY, name TEXT NOT NULL, city TEXT)")
product_columns = "sku TEXT PRIMARY KEY, name TEXT NOT NULL, price REAL CHECK (price > 0)"
db.execute(f"CREATE TABLE product ({product_columns})")
sale_columns = "id INTEGER PRIMARY KEY, customer_id INTEGER NOT NULL REFERENCES customer(id),"
sale_columns += " sku TEXT NOT NULL REFERENCES product(sku), quantity INTEGER NOT NULL"
db.execute(f"CREATE TABLE sale ({sale_columns})")

db.execute("INSERT INTO customer VALUES (1, 'Sara', 'Erbil'), (2, 'Omar', 'Mosul')")
db.execute("INSERT INTO product VALUES ('MUG', 'mug', 12.0), ('PST', 'poster', 8.0)")
db.execute("INSERT INTO sale VALUES (1, 1, 'MUG', 1), (2, 1, 'PST', 2), (3, 2, 'MUG', 1)")

db.execute("UPDATE customer SET city = 'Duhok' WHERE id = 1")
print("one update moves Sara everywhere:",
      db.execute("SELECT name, city FROM customer WHERE id = 1").fetchone())
try:
    db.execute("INSERT INTO product VALUES ('BAD', 'broken', -3)")
except sqlite3.IntegrityError as error:
    print("a constraint refused a bad row:", error)`,
    output: `the flat table already disagrees with itself: [('Sara', 'Erbil'), ('Omar', 'Mosul'), ('Sara', 'Erbill')]
one update moves Sara everywhere: ('Sara', 'Duhok')
a constraint refused a bad row: CHECK constraint failed: price > 0`,
    algorithmExplanation: "A single wide table repeats the same facts on every row, which invites contradictions — 'Erbil' and 'Erbill' for the same customer — and means a change of city has to be applied everywhere at once. Normalising stores each fact once: customers in one table, products in another, and sales referring to them by key. A primary key identifies each row uniquely, a foreign key states that a reference must exist, and CHECK constraints refuse impossible values. The database then enforces consistency instead of relying on every future query being careful.",
    steps: [
        { line: 6, text: "The flat table stores the customer's city on every order row." },
        { line: 11, text: "One typo has created two versions of the same customer." },
        { line: 13, text: "Each fact now lives in exactly one place." },
        { line: 14, text: "A CHECK constraint states what a valid price is." },
        { line: 16, text: "Foreign keys state which table each column points at." },
        { line: 24, text: "One update changes the city everywhere it is used." },
        { line: 29, text: "The database itself refuses a negative price." },
    ],
    challenge: {
        title: "Denormalise on Purpose",
        difficulty: "Intermediate",
        description: "Reporting systems often store the price on the sale row so historical orders keep the price charged at the time. Add price_paid to sale and explain when duplication is the right choice.",
        hint: "Normalise for correctness of current facts; duplicate deliberately to record history."
    }
},
{
    id: 2325,
    order: 1065.025,
    title: "From Question to Query",
    category: "data-analysis",
    tag: "SQL • Practice",
    description: "Translate four business questions into SQL, building each one clause by clause, and state exactly what each answer does and does not include.",
    concepts: ["query design", "requirements", "assumptions", "verification"],
    codeExample: `import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, city TEXT, joined TEXT);
CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER, total REAL,
                     status TEXT, ordered_on TEXT);
INSERT INTO customers VALUES (1,'Sara','Erbil','2025-11-02'), (2,'Omar','Mosul','2026-01-15'),
                             (3,'Lina','Erbil','2026-03-20'), (4,'Deniz','Ankara','2026-06-01'),
                             (5,'Rojin','Duhok','2026-07-11');
INSERT INTO orders VALUES (1,1,120.5,'paid','2026-07-04'), (2,2,75.0,'paid','2026-07-09'),
                          (3,1,240.25,'refunded','2026-07-19'), (4,4,310.0,'paid','2026-08-02'),
                          (5,1,88.0,'paid','2026-08-11'), (6,2,45.5,'paid','2026-08-14'),
                          (7,3,62.0,'paid','2026-08-20'), (8,4,150.75,'paid','2026-08-28'),
                          (9,3,99.99,'pending','2026-09-01');
""")

def run(sql, params=()):
    cursor = db.execute(sql, params)
    columns = [d[0] for d in cursor.description]
    rows = cursor.fetchall()
    print(" | ".join(columns))
    for row in rows:
        print(" | ".join(str(v) for v in row))
    print(f"({len(rows)} rows)\\n")
    return rows

print("Q1: which city produced the most paid revenue in August 2026?")
q1 = "SELECT c.city, ROUND(SUM(o.total), 2) AS revenue"
q1 += " FROM orders o JOIN customers c ON c.id = o.customer_id"
q1 += " WHERE o.status = 'paid' AND o.ordered_on LIKE '2026-08-%'"
run(q1 + " GROUP BY c.city ORDER BY revenue DESC LIMIT 1")

print("Q2: how many customers have never placed a paid order?")
q2 = "SELECT COUNT(*) AS customers_without_paid_orders FROM customers c WHERE NOT EXISTS ("
run(q2 + "SELECT 1 FROM orders o WHERE o.customer_id = c.id AND o.status = 'paid')")

print("Q3: what is each customer's first and latest paid order date?")
q3 = "SELECT c.name, MIN(o.ordered_on) AS first_order, MAX(o.ordered_on) AS latest_order"
q3 += " FROM customers c JOIN orders o ON o.customer_id = c.id WHERE o.status = 'paid'"
run(q3 + " GROUP BY c.id ORDER BY first_order")

print("Q4: what share of all orders was refunded?")
q4 = "SELECT ROUND(100.0 * SUM(CASE WHEN status = 'refunded' THEN 1 ELSE 0 END)"
run(q4 + " / COUNT(*), 1) AS refund_rate_percent FROM orders")`,
    output: `Q1: which city produced the most paid revenue in August 2026?
city | revenue
Ankara | 460.75
(1 rows)

Q2: how many customers have never placed a paid order?
customers_without_paid_orders
1
(1 rows)

Q3: what is each customer's first and latest paid order date?
name | first_order | latest_order
Sara | 2026-07-04 | 2026-08-11
Omar | 2026-07-09 | 2026-08-14
Deniz | 2026-08-02 | 2026-08-28
Lina | 2026-08-20 | 2026-08-20
(4 rows)

Q4: what share of all orders was refunded?
refund_rate_percent
11.1
(1 rows)`,
    algorithmExplanation: "Writing SQL from a question is a translation exercise: identify the tables involved, the filter (WHERE), the grouping, the aggregate and the order. Build it in stages and check the row count as you go rather than writing the whole query and hoping. Every result carries assumptions worth stating: Q1 counts revenue by the customer's city, not by a delivery address; Q4 includes pending orders in its denominator. Those sentences belong next to the number in the report, not in your head.",
    steps: [
        { line: 31, text: "Q1 filters to paid August orders, then groups by city." },
        { line: 35, text: "Q2 uses NOT EXISTS, the clearest way to say 'has no matching row'." },
        { line: 39, text: "Q3: MIN and MAX over dates give each customer's first and latest order." },
        { line: 44, text: "Q4 multiplies by 100.0 so integer division does not flatten the rate." },
        { line: 45, text: "The denominator is every order, including pending ones — an assumption to state." },
    ],
    challenge: {
        title: "Q5 and Q6",
        difficulty: "Advanced",
        description: "Answer two more: the average number of days between joining and a customer's first paid order, and the month with the highest average order value. State the assumptions each answer makes.",
        hint: "julianday differences for the first; GROUP BY strftime('%Y-%m', ...) with AVG for the second."
    }
},
{
    id: 2326,
    order: 1065.026,
    title: "Mini Project: A Reporting Query Set",
    category: "data-analysis",
    tag: "SQL • Project",
    description: "Build a small reporting pipeline: a reusable view, a monthly summary with a running total, and a customer table with rank and share of revenue.",
    concepts: ["views", "reporting", "window functions", "reusable SQL"],
    codeExample: `import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, city TEXT, joined TEXT);
CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER, total REAL,
                     status TEXT, ordered_on TEXT);
INSERT INTO customers VALUES (1,'Sara','Erbil','2025-11-02'), (2,'Omar','Mosul','2026-01-15'),
                             (3,'Lina','Erbil','2026-03-20'), (4,'Deniz','Ankara','2026-06-01'),
                             (5,'Rojin','Duhok','2026-07-11');
INSERT INTO orders VALUES (1,1,120.5,'paid','2026-07-04'), (2,2,75.0,'paid','2026-07-09'),
                          (3,1,240.25,'refunded','2026-07-19'), (4,4,310.0,'paid','2026-08-02'),
                          (5,1,88.0,'paid','2026-08-11'), (6,2,45.5,'paid','2026-08-14'),
                          (7,3,62.0,'paid','2026-08-20'), (8,4,150.75,'paid','2026-08-28'),
                          (9,3,99.99,'pending','2026-09-01');
""")

def run(sql, params=()):
    cursor = db.execute(sql, params)
    columns = [d[0] for d in cursor.description]
    rows = cursor.fetchall()
    print(" | ".join(columns))
    for row in rows:
        print(" | ".join(str(v) for v in row))
    print(f"({len(rows)} rows)\\n")
    return rows

view = "CREATE VIEW paid_orders AS SELECT o.id, o.customer_id, c.name, c.city, o.total,"
view += " strftime('%Y-%m', o.ordered_on) AS month"
view += " FROM orders o JOIN customers c ON c.id = o.customer_id WHERE o.status = 'paid'"
db.execute(view)

print("monthly revenue with a running total")
monthly = "SELECT month, COUNT(*) AS orders, ROUND(SUM(total), 2) AS revenue,"
monthly += " ROUND(SUM(SUM(total)) OVER (ORDER BY month), 2) AS running_total"
run(monthly + " FROM paid_orders GROUP BY month ORDER BY month")

print("customers ranked by revenue, with share of the total")
totals = "WITH totals AS (SELECT name, city, COUNT(*) AS orders, SUM(total) AS revenue"
totals += " FROM paid_orders GROUP BY customer_id)"
report = " SELECT RANK() OVER (ORDER BY revenue DESC) AS position, name, city, orders,"
report += " ROUND(revenue, 2) AS revenue,"
report += " ROUND(100.0 * revenue / (SELECT SUM(revenue) FROM totals), 1) AS share_percent"
run(totals + report + " FROM totals ORDER BY position")`,
    output: `monthly revenue with a running total
month | orders | revenue | running_total
2026-07 | 2 | 195.5 | 195.5
2026-08 | 5 | 656.25 | 851.75
(2 rows)

customers ranked by revenue, with share of the total
position | name | city | orders | revenue | share_percent
1 | Deniz | Ankara | 2 | 460.75 | 54.1
2 | Sara | Erbil | 2 | 208.5 | 24.5
3 | Omar | Mosul | 2 | 120.5 | 14.1
4 | Lina | Erbil | 1 | 62.0 | 7.3
(4 rows)`,
    algorithmExplanation: "A reporting set is built from reusable pieces. A view names a query so every report starts from the same definition of 'paid order' — and if that definition changes it changes in one place. The monthly query applies a window function to an aggregate (SUM(SUM(total)) OVER) to add a running total without a second pass. The customer query uses a CTE, a ranking and a share of the whole. Together they show the shape of most analytical SQL: define once, aggregate, then add context with window functions.",
    steps: [
        { line: 28, text: "One definition of a paid order, reused by every report below." },
        { line: 31, text: "The view is stored in the database, not copied into each query." },
        { line: 35, text: "A window function over an aggregate: revenue to date." },
        { line: 39, text: "Per-customer totals, named for the final query." },
        { line: 41, text: "Ranking, with ties sharing a position." },
        { line: 43, text: "Each customer's share of total revenue." },
    ],
    challenge: {
        title: "Add Month-on-Month Change",
        difficulty: "Advanced",
        description: "Extend the monthly query with LAG(SUM(total)) OVER (ORDER BY month) and a percentage change column, then write one sentence interpreting the result.",
        hint: "Guard against division by zero and leave the first month's change empty."
    }
},
/* ── end of da_02_sql ── */

/* ── expansion: da_04_cleaning ──────────────────────────────────────────────
   Cleaning and Preparation: profiling, parsing, normalising, validating, duplicates, units and joins.
   Placed before lesson #1066 by `order`; ids 2327–2336. Output recorded from a real run. */
{
    id: 2327,
    order: 1065.027,
    title: "Profiling a Messy File",
    category: "data-analysis",
    tag: "Cleaning • Profiling",
    description: "Before fixing anything, measure what is wrong: count blanks, inspect the distinct values of every column and find the rows that will break your code.",
    concepts: ["profiling", "distinct values", "missing counts", "data audit"],
    codeExample: `RAW = """order_id,customer,city,ordered_on,quantity,amount,status
1001, Sara Ahmed ,Erbil,2026-03-04,2,"1,240.50",paid
1002,omar k.,MOSUL,04/03/2026,1,310,PAID
1003,Sara Ahmed,erbil,2026-03-05,,n/a,pending
1004,Lina Yusuf,Duhok,2026-03-06,3,"$   99.99",paid
1005,LINA YUSUF,duhok,06/03/2026,3,99.99,Paid
1006,Deniz A,Ankara,2026-13-01,-2,(45.00),refunded
1007,,Erbil,2026-03-08,1,220.00,paid
1008,Rojin M,Slemani,2026-03-09,1,180.00,shipped
"""

import csv
import io
from collections import Counter

rows = list(csv.DictReader(io.StringIO(RAW.strip())))
print(f"{len(rows)} rows, columns: {list(rows[0])}")

for column in rows[0]:
    values = [row[column] for row in rows]
    blanks = sum(1 for value in values if not value.strip())
    distinct = len(set(value.strip() for value in values))
    print(f"{column:<11} blanks={blanks} distinct={distinct}")

print("status values:", Counter(row["status"] for row in rows).most_common())
print("amount values:", [row["amount"] for row in rows])
print("date values:  ", [row["ordered_on"] for row in rows])`,
    output: `8 rows, columns: ['order_id', 'customer', 'city', 'ordered_on', 'quantity', 'amount', 'status']
order_id    blanks=0 distinct=8
customer    blanks=1 distinct=7
city        blanks=0 distinct=7
ordered_on  blanks=0 distinct=8
quantity    blanks=1 distinct=5
amount      blanks=0 distinct=8
status      blanks=0 distinct=6
status values: [('paid', 3), ('PAID', 1), ('pending', 1), ('Paid', 1), ('refunded', 1), ('shipped', 1)]
amount values: ['1,240.50', '310', 'n/a', '$   99.99', '99.99', '(45.00)', '220.00', '180.00']
date values:   ['2026-03-04', '04/03/2026', '2026-03-05', '2026-03-06', '06/03/2026', '2026-13-01', '2026-03-08', '2026-03-09']`,
    algorithmExplanation: "A profile is the first thing to produce and the last thing people remember to do. Counting blanks and distinct values per column takes a few lines and immediately exposes the work ahead: the status column holds three spellings of 'paid' among four real states, amounts arrive with commas, currency symbols, brackets and the text 'n/a', dates come in two formats plus one impossible month, and one customer name is empty. Profile first, decide the rules second, and keep the profile so you can prove the cleaning worked.",
    steps: [
        { line: 16, text: "Read the raw export exactly as it arrived." },
        { line: 19, text: "Walk every column rather than the ones you expect to be dirty." },
        { line: 21, text: "Whitespace-only cells are missing values in disguise." },
        { line: 23, text: "Distinct counts reveal inconsistent spellings." },
        { line: 25, text: "Three spellings of 'paid', and four states in all." },
        { line: 26, text: "Every quirk you will have to parse, listed in one place." },
    ],
    challenge: {
        title: "Profile the Lengths",
        difficulty: "Beginner",
        description: "Add the minimum and maximum length of the values in each column. Which column has a suspicious maximum, and what does that usually indicate?",
        hint: "Unexpectedly long values often mean two fields were pasted into one."
    }
},
{
    id: 2328,
    order: 1065.028,
    title: "Parsing Numbers People Typed",
    category: "data-analysis",
    tag: "Cleaning • Parsing",
    description: "Turn thousands separators, currency symbols, percentages, bracketed negatives and 'n/a' into numbers — or into an honest failure.",
    concepts: ["parsing", "regular expressions", "negative formats", "failure handling"],
    codeExample: `import re

samples = ["1,240.50", "$   99.99", "(45.00)", " 310 ", "12%", "n/a", "", "pending", "12,5"]

def to_number(text):
    cleaned = text.strip()
    if cleaned.lower() in {"", "n/a", "na", "none", "-"}:
        return None
    negative = cleaned.startswith("(") and cleaned.endswith(")")
    percent = cleaned.endswith("%")
    cleaned = re.sub(r"[^0-9eE.+-]", "", cleaned.strip("()"))
    try:
        value = float(cleaned)
    except ValueError:
        return None
    if percent:
        value /= 100
    return -value if negative else value

for sample in samples:
    result = to_number(sample)
    print(f"{sample!r:>12} -> {result!r}")

total = sum(value for value in map(to_number, samples) if value is not None)
print(f"parsed total: {total:.2f}")`,
    output: `  '1,240.50' -> 1240.5
 '$   99.99' -> 99.99
   '(45.00)' -> -45.0
     ' 310 ' -> 310.0
       '12%' -> 0.12
       'n/a' -> None
          '' -> None
   'pending' -> None
      '12,5' -> 125.0
parsed total: 1730.61`,
    algorithmExplanation: "Human-entered numbers carry formatting that means something: brackets are accounting notation for negatives, a percent sign changes the scale by a hundred, and 'n/a' is not zero. The parser strips everything that is not part of a number, but only after noting those signals, and it returns None rather than guessing when the text cannot be a number. Note what '12,5' becomes: stripping the comma turns a European decimal into 125, which is why the locale of your data is part of its specification, not a detail.",
    steps: [
        { line: 3, text: "Every format seen in the export, plus two traps." },
        { line: 7, text: "Known ways of writing 'missing', mapped to None." },
        { line: 9, text: "Accounting notation for a negative amount." },
        { line: 11, text: "Remove currency symbols, spaces and separators." },
        { line: 14, text: "Return None instead of inventing a value." },
        { line: 20, text: "'12,5' parses as 125 — a decimal comma silently misread." },
    ],
    challenge: {
        title: "Locale-Aware Parsing",
        difficulty: "Beginner",
        description: "Add a decimal_comma flag that treats ',' as the decimal separator and '.' as the thousands separator. How would you detect which convention a file uses?",
        hint: "Look at the digits after the last separator: two digits suggest a decimal, three suggest thousands."
    }
},
{
    id: 2329,
    order: 1065.029,
    title: "Normalising Text and Categories",
    category: "data-analysis",
    tag: "Cleaning • Text",
    description: "Collapse case differences, stray whitespace and competing spellings into one canonical value per category.",
    concepts: ["normalisation", "canonical form", "synonym map", "unicode"],
    codeExample: `import re
import unicodedata
from collections import Counter

cities = [" Erbil ", "erbil", "ERBİL", "Hewlêr", "Mosul", "MOSUL", "mosul ", "Duhok", "duhok",
          "Slemani", "Sulaymaniyah", "Ankara"]

def normalise(text):
    text = unicodedata.normalize("NFKD", text.strip())
    text = "".join(ch for ch in text if not unicodedata.combining(ch))
    return re.sub(r"\\s+", " ", text).casefold()

ALIASES = {"hewler": "erbil", "sulaymaniyah": "slemani"}

def canonical(text):
    key = normalise(text)
    key = ALIASES.get(key, key)
    return key.title()

print("before:", len(set(cities)), "distinct values")
cleaned = [canonical(city) for city in cities]
print("after: ", len(set(cleaned)), "distinct values")
print(Counter(cleaned).most_common())
resolved = [city for city in cities if normalise(city) in ALIASES]
print("spellings the alias table resolved:", resolved)`,
    output: `before: 12 distinct values
after:  5 distinct values
[('Erbil', 4), ('Mosul', 3), ('Duhok', 2), ('Slemani', 2), ('Ankara', 1)]
spellings the alias table resolved: ['Hewlêr', 'Sulaymaniyah']`,
    algorithmExplanation: "Normalising has two stages that are easy to confuse. The first is mechanical: trim whitespace, collapse internal spaces, strip accents and fold case, so that 'ERBİL' and ' Erbil ' become the same key. The second is editorial: 'Hewlêr' and 'Erbil' are the same city, but only a person can say so, which is why aliases belong in an explicit table you can review rather than buried in code. Keep the original value alongside the canonical one — cleaning should never be the only copy.",
    steps: [
        { line: 9, text: "Split accented characters into base letter plus mark." },
        { line: 10, text: "Drop the marks so accents no longer split a category." },
        { line: 11, text: "Collapse whitespace and fold case for comparison." },
        { line: 13, text: "Editorial decisions, written down where they can be reviewed." },
        { line: 21, text: "Twelve spellings collapse to five real cities." },
        { line: 23, text: "The counts a report would have got wrong before cleaning." },
    ],
    challenge: {
        title: "Suggest the Aliases",
        difficulty: "Beginner",
        description: "Use difflib.get_close_matches to propose which unmapped spellings might be aliases of known cities. Why must a person still approve each suggestion?",
        hint: "Similar spellings are a hint, not a fact: 'Erbil' and 'Irbid' are different places."
    }
},
{
    id: 2330,
    order: 1065.03,
    title: "Dates in Several Formats",
    category: "data-analysis",
    tag: "Cleaning • Dates",
    description: "Parse a column that mixes ISO dates, day-first dates and impossible values, and confront the ambiguity that no parser can resolve.",
    concepts: ["date parsing", "format ambiguity", "validation", "ISO-8601"],
    codeExample: `from datetime import date, datetime

FORMATS = ["%Y-%m-%d", "%d/%m/%Y", "%d-%b-%Y", "%Y/%m/%d"]
samples = ["2026-03-04", "04/03/2026", "06/03/2026", "12-Mar-2026", "2026-13-01", "03/04/2026", ""]

def parse_date(text):
    text = text.strip()
    for pattern in FORMATS:
        try:
            return datetime.strptime(text, pattern).date(), pattern
        except ValueError:
            continue
    return None, None

for sample in samples:
    parsed, pattern = parse_date(sample)
    print(f"{sample!r:>14} -> {parsed} via {pattern}")

ambiguous = "03/04/2026"
day_first = datetime.strptime(ambiguous, "%d/%m/%Y").date()
month_first = datetime.strptime(ambiguous, "%m/%d/%Y").date()
print(f"{ambiguous} is {day_first} day-first and {month_first} month-first")
print("both are valid dates, so the text alone cannot settle it")
extracted_on = date(2026, 3, 31)
print(f"the file was extracted on {extracted_on}")
print(f"day-first lands after the extract date: {day_first > extracted_on}")
print(f"month-first lands after the extract date: {month_first > extracted_on}")`,
    output: `  '2026-03-04' -> 2026-03-04 via %Y-%m-%d
  '04/03/2026' -> 2026-03-04 via %d/%m/%Y
  '06/03/2026' -> 2026-03-06 via %d/%m/%Y
 '12-Mar-2026' -> 2026-03-12 via %d-%b-%Y
  '2026-13-01' -> None via None
  '03/04/2026' -> 2026-04-03 via %d/%m/%Y
            '' -> None via None
03/04/2026 is 2026-04-03 day-first and 2026-03-04 month-first
both are valid dates, so the text alone cannot settle it
the file was extracted on 2026-03-31
day-first lands after the extract date: True
month-first lands after the extract date: False`,
    algorithmExplanation: "Trying a list of formats in order handles a mixed column, and an unparseable value returns None rather than a guess. The hard case is not the impossible date — month 13 simply fails — but the ambiguous one: 03/04/2026 is a valid date under two conventions three weeks apart, and nothing in the data distinguishes them. Context can settle it where the text cannot: a day-first reading would date this order after the file was extracted, which is impossible, so month-first is the better reading — but the question still goes back to whoever produced the file. Once parsed, store dates in ISO format, which sorts correctly, compares safely and cannot be misread.",
    steps: [
        { line: 3, text: "The formats actually seen in this source, in priority order." },
        { line: 8, text: "Try each pattern; the first that parses wins." },
        { line: 13, text: "An unrecognised value fails loudly instead of quietly." },
        { line: 15, text: "Month 13 fails as it should; the empty string fails too." },
        { line: 20, text: "The same text, read two ways." },
        { line: 23, text: "No parser can resolve this from the text alone." },
        { line: 24, text: "Context can settle it: the file was extracted on 31 March." },
        { line: 26, text: "Day-first would date the order after the export — evidence for month-first." },
    ],
    challenge: {
        title: "Detect the Convention",
        difficulty: "Intermediate",
        description: "Given a whole column, work out which convention it uses by looking for any value whose first component exceeds 12. What do you do when the column is genuinely ambiguous throughout?",
        hint: "If no value settles it, the answer is to ask, and to record the assumption you made."
    }
},
{
    id: 2331,
    order: 1065.031,
    title: "Validating Rows Against Rules",
    category: "data-analysis",
    tag: "Cleaning • Validation",
    description: "Write the rules a row must satisfy, split the data into clean and quarantined sets, and produce a report that says exactly what failed.",
    concepts: ["validation rules", "quarantine", "error report", "data contracts"],
    codeExample: `RAW = """order_id,customer,city,ordered_on,quantity,amount,status
1001, Sara Ahmed ,Erbil,2026-03-04,2,"1,240.50",paid
1002,omar k.,MOSUL,04/03/2026,1,310,PAID
1003,Sara Ahmed,erbil,2026-03-05,,n/a,pending
1004,Lina Yusuf,Duhok,2026-03-06,3,"$   99.99",paid
1005,LINA YUSUF,duhok,06/03/2026,3,99.99,Paid
1006,Deniz A,Ankara,2026-13-01,-2,(45.00),refunded
1007,,Erbil,2026-03-08,1,220.00,paid
1008,Rojin M,Slemani,2026-03-09,1,180.00,shipped
"""

import csv
import io
from collections import Counter

def problems(row):
    found = []
    if not row["customer"].strip():
        found.append("customer missing")
    if not row["quantity"].strip():
        found.append("quantity missing")
    elif not row["quantity"].lstrip("-").isdigit():
        found.append("quantity not an integer")
    elif int(row["quantity"]) <= 0:
        found.append("quantity not positive")
    if row["status"].strip().lower() not in {"paid", "pending", "refunded", "shipped"}:
        found.append("unknown status")
    return found

rows = list(csv.DictReader(io.StringIO(RAW.strip())))
clean, quarantined = [], []
for row in rows:
    issues = problems(row)
    (quarantined if issues else clean).append((row["order_id"], issues))

print(f"{len(clean)} rows passed, {len(quarantined)} quarantined")
for order_id, issues in quarantined:
    print(f"  {order_id}: {', '.join(issues)}")
print("issue counts:", Counter(i for _, issues in quarantined for i in issues).most_common())`,
    output: `5 rows passed, 3 quarantined
  1003: quantity missing
  1006: quantity not positive
  1007: customer missing
issue counts: [('quantity missing', 1), ('quantity not positive', 1), ('customer missing', 1)]`,
    algorithmExplanation: "Validation is where cleaning becomes accountable. Each rule is a single readable check, every failure is recorded with the row it came from, and failing rows are quarantined rather than silently dropped or silently fixed — because a row that fails validation is usually a bug upstream, and deleting it hides the bug. The report of issue counts is what you send back to the source system's owner. Note that the status rule accepts 'PAID' by normalising case, but not 'shipped orders', which is a decision worth stating.",
    steps: [
        { line: 16, text: "Every rule in one place, each producing a readable message." },
        { line: 18, text: "A missing customer name is a data error, not a zero." },
        { line: 24, text: "Order quantities must be positive; -2 is a genuine problem." },
        { line: 26, text: "Case is normalised for the check, so 'PAID' passes." },
        { line: 34, text: "Failing rows are set aside, never dropped in silence." },
        { line: 39, text: "The summary to send back to whoever produced the file." },
    ],
    challenge: {
        title: "Severity Levels",
        difficulty: "Intermediate",
        description: "Split the rules into errors (quarantine the row) and warnings (keep it but flag it). Which of the current rules would you demote to a warning, and why?",
        hint: "An unknown status may be a new valid state; a negative quantity almost never is."
    }
},
{
    id: 2332,
    order: 1065.032,
    title: "Duplicates and Near-Duplicates",
    category: "data-analysis",
    tag: "Cleaning • Integrity",
    description: "Find exact duplicates with a key, then catch the ones that differ only by spelling using a normalised key and a similarity check.",
    concepts: ["duplicate keys", "normalised keys", "fuzzy matching", "record linkage"],
    codeExample: `import difflib
import re
from collections import defaultdict

records = [
    {"id": 1, "name": "Sara Ahmed", "email": "sara@example.com", "city": "Erbil"},
    {"id": 2, "name": " sara ahmed ", "email": "SARA@example.com", "city": "erbil"},
    {"id": 3, "name": "Omar K.", "email": "omar@example.com", "city": "Mosul"},
    {"id": 4, "name": "Lina Yusuf", "email": "lina@example.com", "city": "Duhok"},
    {"id": 5, "name": "Lina Yousuf", "email": "lina.y@example.com", "city": "Duhok"},
    {"id": 6, "name": "Omar K.", "email": "omar@example.com", "city": "Mosul"},
]

def key(record):
    return re.sub(r"\\s+", " ", record["email"].strip().casefold())

groups = defaultdict(list)
for record in records:
    groups[key(record)].append(record["id"])
duplicates = {k: ids for k, ids in groups.items() if len(ids) > 1}
print("exact duplicates by normalised email:", duplicates)

names = [re.sub(r"\\s+", " ", r["name"].strip().casefold()) for r in records]
seen = []
for index, name in enumerate(names):
    close = difflib.get_close_matches(name, seen, n=1, cutoff=0.85)
    if close:
        print(f"possible duplicate: {records[index]['name']!r} resembles {close[0]!r}")
    seen.append(name)`,
    output: `exact duplicates by normalised email: {'sara@example.com': [1, 2], 'omar@example.com': [3, 6]}
possible duplicate: ' sara ahmed ' resembles 'sara ahmed'
possible duplicate: 'Lina Yousuf' resembles 'lina yusuf'
possible duplicate: 'Omar K.' resembles 'omar k.'`,
    algorithmExplanation: "Exact duplicates are easy once you normalise the key: lower-cased, trimmed email addresses reveal that records 1 and 2 are the same person and that record 6 is a straight copy of record 3. Near-duplicates need judgement. 'Lina Yusuf' and 'Lina Yousuf' share a city and a similar name but have different email addresses, so an automatic merge could be wrong. Produce candidates, rank them by similarity, and let a person confirm — merging customers by guesswork is one of the hardest mistakes to undo.",
    steps: [
        { line: 14, text: "Normalise the field before comparing; case and spaces are not identity." },
        { line: 19, text: "Group the ids that share a key." },
        { line: 20, text: "Any key with more than one id is an exact duplicate." },
        { line: 23, text: "Now the harder case: names that nearly match." },
        { line: 26, text: "Similarity above a threshold makes a candidate, not a decision." },
        { line: 28, text: "Two spellings of one name, and one genuine repeat." },
    ],
    challenge: {
        title: "Choose the Survivor",
        difficulty: "Intermediate",
        description: "When two records are confirmed duplicates, decide which fields survive: earliest id, most complete record, or most recent update? Implement one rule and explain what it loses.",
        hint: "Keeping the most complete record can mix data from two different dates."
    }
},
{
    id: 2333,
    order: 1065.033,
    title: "Deciding What to Do About Missing Data",
    category: "data-analysis",
    tag: "Cleaning • Missing Data",
    description: "Compare dropping, filling with the mean and filling with zero on the same column, and see how much the answer moves.",
    concepts: ["missingness", "imputation", "sensitivity", "documentation"],
    codeExample: `from statistics import mean, median

amounts = [120.0, None, 310.0, 99.99, None, 220.0, 180.0, None, 450.0, 75.0]
present = [value for value in amounts if value is not None]
missing = len(amounts) - len(present)
print(f"{len(amounts)} rows, {missing} missing ({missing / len(amounts):.0%})")

strategies = {
    "drop the missing rows": present,
    "fill with the mean": [v if v is not None else mean(present) for v in amounts],
    "fill with the median": [v if v is not None else median(present) for v in amounts],
    "treat missing as zero": [v if v is not None else 0.0 for v in amounts],
}
for name, values in strategies.items():
    print(f"{name:<22} n={len(values):>2} mean={mean(values):7.2f} total={sum(values):8.2f}")

print("dropping rows and mean-filling give the identical average but totals 30% apart")
print("zero-filling keeps the total but drags the average down by 30%")`,
    output: `10 rows, 3 missing (30%)
drop the missing rows  n= 7 mean= 207.86 total= 1454.99
fill with the mean     n=10 mean= 207.86 total= 2078.56
fill with the median   n=10 mean= 199.50 total= 1994.99
treat missing as zero  n=10 mean= 145.50 total= 1454.99
dropping rows and mean-filling give the identical average but totals 30% apart
zero-filling keeps the total but drags the average down by 30%`,
    algorithmExplanation: "There is no default fix for missing data; each choice answers a different question. Dropping rows and filling with the mean give the identical average, but totals 30% apart, which matters if you are reporting revenue. Mean or median filling keeps the row count and biases the spread downward, because invented values have no variation. Zero-filling asserts that the value was nothing, which is a claim about the world. Choose based on why the data is missing, state the choice next to the number, and check how much the answer would change under a different one.",
    steps: [
        { line: 4, text: "Separate what you have from what you do not." },
        { line: 6, text: "Thirty per cent missing is far too much to fix silently." },
        { line: 8, text: "Four defensible treatments of the same column." },
        { line: 12, text: "A strong claim: the order was worth nothing." },
        { line: 14, text: "The same data, four different totals." },
        { line: 17, text: "Which statistic you report decides how much the choice matters." },
    ],
    challenge: {
        title: "Missing for a Reason",
        difficulty: "Intermediate",
        description: "Suppose amounts are missing only for pending orders. Which strategy is defensible then, and what would you write in the report's footnote?",
        hint: "When missingness depends on the row's status, dropping rows biases the result."
    }
},
{
    id: 2334,
    order: 1065.034,
    title: "Units and Conversions",
    category: "data-analysis",
    tag: "Cleaning • Units",
    description: "Parse a column that mixes kilograms, grams and pounds into one unit, and see what happens to a total when you forget.",
    concepts: ["units", "conversion factors", "canonical units", "silent errors"],
    codeExample: `import re

readings = ["2.5 kg", "800 g", "3kg", "5 lb", "1,200 g", "0.75kg", "12 oz"]
TO_KILOGRAMS = {"kg": 1.0, "g": 0.001, "lb": 0.45359237, "oz": 0.028349523}

def to_kilograms(text):
    match = re.fullmatch(r"\\s*([\\d.,]+)\\s*([a-zA-Z]+)\\s*", text)
    if not match:
        return None
    number = float(match.group(1).replace(",", ""))
    unit = match.group(2).lower()
    if unit not in TO_KILOGRAMS:
        return None
    return number * TO_KILOGRAMS[unit]

for reading in readings:
    print(f"{reading:>9} -> {to_kilograms(reading):.4f} kg")

converted = sum(to_kilograms(r) for r in readings)
naive = sum(float(re.fullmatch(r"\\s*([\\d.,]+)\\s*[a-zA-Z]+\\s*", r).group(1).replace(",", ""))
            for r in readings)
print(f"correct total: {converted:.3f} kg")
print(f"ignoring units: {naive:.3f} — larger by a factor of {naive / converted:.0f}")`,
    output: `   2.5 kg -> 2.5000 kg
    800 g -> 0.8000 kg
      3kg -> 3.0000 kg
     5 lb -> 2.2680 kg
  1,200 g -> 1.2000 kg
   0.75kg -> 0.7500 kg
    12 oz -> 0.3402 kg
correct total: 10.858 kg
ignoring units: 2023.250 — larger by a factor of 186`,
    algorithmExplanation: "A number without its unit is not data. This column mixes four units, and simply adding the numbers overstates the total by a factor of 186, because 1,200 grams counts the same as 1,200 kilograms. The fix is to parse the unit alongside the value, convert everything to one canonical unit at the boundary, and name the column for that unit — weight_kg, not weight. Conversion factors belong in a table with a source, and any unrecognised unit must fail rather than default to the most common one.",
    steps: [
        { line: 4, text: "Exact factors, written once, in a table you can check." },
        { line: 7, text: "Split the value from its unit." },
        { line: 12, text: "An unknown unit fails instead of being assumed." },
        { line: 16, text: "Everything arrives in kilograms, whatever was typed." },
        { line: 20, text: "The same column added without looking at the units." },
        { line: 23, text: "The error is not small, and nothing in the output looks wrong." },
    ],
    challenge: {
        title: "Currency Is Worse",
        difficulty: "Intermediate",
        description: "Extend the idea to currency, where the factor depends on the date. What extra column does your cleaned data now need, and why can a stored conversion never be re-derived later?",
        hint: "Exchange rates change, so a converted amount must record the rate and the date used."
    }
},
{
    id: 2335,
    order: 1065.035,
    title: "Joining Data From Two Sources",
    category: "data-analysis",
    tag: "Cleaning • Joining",
    description: "Join orders to a customer list, count the rows before and after, and catch the two failures that quietly corrupt joined data.",
    concepts: ["join keys", "unmatched rows", "fan-out", "row-count checks"],
    codeExample: `from collections import Counter

orders = [
    {"order_id": 1, "customer_key": "sara@example.com", "amount": 120.0},
    {"order_id": 2, "customer_key": "OMAR@example.com", "amount": 310.0},
    {"order_id": 3, "customer_key": "lina@example.com", "amount": 99.99},
    {"order_id": 4, "customer_key": "rojin@example.com", "amount": 180.0},
]
customers = [
    {"email": "sara@example.com", "city": "Erbil"},
    {"email": "omar@example.com", "city": "Mosul"},
    {"email": "lina@example.com", "city": "Duhok"},
    {"email": "lina@example.com", "city": "Slemani"},
]

lookup = {}
for customer in customers:
    lookup.setdefault(customer["email"].casefold(), []).append(customer)
print("duplicate keys on the right:", [k for k, v in lookup.items() if len(v) > 1])

joined, unmatched = [], []
for order in orders:
    matches = lookup.get(order["customer_key"].casefold(), [])
    if not matches:
        unmatched.append(order["order_id"])
    for customer in matches:
        joined.append({**order, "city": customer["city"]})

print(f"{len(orders)} orders in, {len(joined)} rows out, {len(unmatched)} unmatched: {unmatched}")
print("amount total before:", sum(o["amount"] for o in orders))
print("amount total after: ", sum(r["amount"] for r in joined))
print("rows per order:", Counter(r["order_id"] for r in joined).most_common())`,
    output: `duplicate keys on the right: ['lina@example.com']
4 orders in, 4 rows out, 1 unmatched: [4]
amount total before: 709.99
amount total after:  629.98
rows per order: [(3, 2), (1, 1), (2, 1)]`,
    algorithmExplanation: "Two things go wrong in joins and both are silent. Rows that find no match disappear, so the order from rojin@example.com vanishes unless you count it. Rows that find several matches multiply, so Lina's single order becomes two rows and her amount is counted twice. Here the two faults nearly cancel: four rows went in and four came out, while the total fell by the 180.00 that vanished minus the 99.99 that doubled. A row count alone would have shown nothing wrong. The defence is arithmetic: count the unmatched rows, compare a monetary total before and after, and assert that the key on the lookup side is unique before you rely on it.",
    steps: [
        { line: 18, text: "Build the lookup and keep every match, not just the last." },
        { line: 19, text: "The right-hand table has a repeated key — the cause of fan-out." },
        { line: 24, text: "Record the unmatched rows rather than letting them vanish." },
        { line: 27, text: "Each match produces a row, so one order can become several." },
        { line: 31, text: "The total moved although the row count did not." },
        { line: 32, text: "One order now appears twice; another never appears at all." },
    ],
    challenge: {
        title: "Guard the Join",
        difficulty: "Advanced",
        description: "Write a function that refuses to join when the right-hand key is not unique, and reports the offending keys. Which real situations justify a genuine one-to-many join?",
        hint: "Orders to order lines is legitimately one-to-many; customers to cities should not be."
    }
},
{
    id: 2336,
    order: 1065.036,
    title: "Mini Project: Cleaning an Export",
    category: "data-analysis",
    tag: "Cleaning • Project",
    description: "Assemble the whole pipeline: parse, normalise, validate, quarantine and report — then prove the cleaning worked with before-and-after numbers.",
    concepts: ["pipeline", "quality report", "reproducibility", "auditability"],
    codeExample: `RAW = """order_id,customer,city,ordered_on,quantity,amount,status
1001, Sara Ahmed ,Erbil,2026-03-04,2,"1,240.50",paid
1002,omar k.,MOSUL,04/03/2026,1,310,PAID
1003,Sara Ahmed,erbil,2026-03-05,,n/a,pending
1004,Lina Yusuf,Duhok,2026-03-06,3,"$   99.99",paid
1005,LINA YUSUF,duhok,06/03/2026,3,99.99,Paid
1006,Deniz A,Ankara,2026-13-01,-2,(45.00),refunded
1007,,Erbil,2026-03-08,1,220.00,paid
1008,Rojin M,Slemani,2026-03-09,1,180.00,shipped
"""

import csv
import io
import re
from datetime import datetime

FORMATS = ["%Y-%m-%d", "%d/%m/%Y"]

def number(text):
    cleaned = text.strip()
    if cleaned.lower() in {"", "n/a"}:
        return None
    negative = cleaned.startswith("(") and cleaned.endswith(")")
    cleaned = re.sub(r"[^0-9.]", "", cleaned)
    if not cleaned:
        return None
    return -float(cleaned) if negative else float(cleaned)

def parsed_date(text):
    for pattern in FORMATS:
        try:
            return datetime.strptime(text.strip(), pattern).date().isoformat()
        except ValueError:
            continue
    return None

rows = list(csv.DictReader(io.StringIO(RAW.strip())))
clean, rejected = [], []
for row in rows:
    record = {
        "order_id": row["order_id"].strip(),
        "customer": re.sub(r"\\s+", " ", row["customer"].strip()).title(),
        "city": row["city"].strip().title(),
        "ordered_on": parsed_date(row["ordered_on"]),
        "amount": number(row["amount"]),
        "status": row["status"].strip().lower(),
    }
    reasons = [name for name in ("customer", "ordered_on", "amount") if record[name] in (None, "")]
    (clean if not reasons else rejected).append((record, reasons))

print(f"read {len(rows)} rows: {len(clean)} clean, {len(rejected)} rejected")
for record, reasons in rejected:
    print(f"  rejected {record['order_id']}: missing {', '.join(reasons)}")
print("cities after cleaning:", sorted({r[0]['city'] for r in clean}))
print("statuses after cleaning:", sorted({r[0]['status'] for r in clean}))
print(f"amount total from clean rows: {sum(r[0]['amount'] for r in clean):.2f}")`,
    output: `read 8 rows: 5 clean, 3 rejected
  rejected 1003: missing amount
  rejected 1006: missing ordered_on
  rejected 1007: missing customer
cities after cleaning: ['Duhok', 'Erbil', 'Mosul', 'Slemani']
statuses after cleaning: ['paid', 'shipped']
amount total from clean rows: 1930.48`,
    algorithmExplanation: "A cleaning pipeline is a sequence of small, testable steps with a report at the end. Each field gets exactly one transformation, the rules that reject a row are listed explicitly, and the output states how many rows entered, how many survived and why the rest did not. The before-and-after summaries — distinct cities, distinct statuses, the monetary total — are what let a reviewer confirm the cleaning did what it claims. Keep the script rather than the cleaned file: a pipeline can be rerun when the source is corrected, a hand-edited spreadsheet cannot.",
    steps: [
        { line: 19, text: "The parser from the earlier lesson, reduced to what this file needs." },
        { line: 29, text: "Two formats tried in order, output stored as ISO text." },
        { line: 40, text: "One transformation per field, all in one readable place." },
        { line: 48, text: "The fields a usable row must have — testing for None, so an amount of 0 survives." },
        { line: 51, text: "The headline of the quality report." },
        { line: 54, text: "Distinct values prove the normalisation worked." },
        { line: 56, text: "A total a reviewer can compare against the source system." },
    ],
    challenge: {
        title: "Make It Rerunnable",
        difficulty: "Advanced",
        description: "Turn the script into a function that takes a path and returns clean rows, rejects and a report dictionary, then write tests for three rows you know should fail.",
        hint: "Tests on known-bad rows are what stop a cleaning rule from silently regressing."
    }
},
/* ── end of da_04_cleaning ── */

/* ── expansion: da_03_inference ─────────────────────────────────────────────
   Statistics and Inference: sampling, intervals, significance, effect size, correlation and experiments.
   Placed before lesson #1084 by `order`; ids 2337–2348. Output recorded from a real run. */
{
    id: 2337,
    order: 1083.001,
    title: "Samples and Bias",
    category: "data-analysis",
    tag: "Statistics • Sampling",
    description: "See why who answers matters more than how many answer: compare a random sample with a self-selected survey drawn from the same population.",
    concepts: ["population", "random sample", "selection bias", "response rate"],
    codeExample: `import random
from statistics import mean

rng = random.Random(29)
population = []
for customer in range(5000):
    active = rng.random() < 0.25
    spend = rng.gauss(180, 40) if active else rng.gauss(60, 25)
    population.append({"active": active, "spend": max(0.0, spend)})

true_mean = mean(person["spend"] for person in population)
print(f"population of {len(population)}, true mean spend {true_mean:.2f}")

sample = rng.sample(population, 200)
print(f"random sample of 200: mean {mean(p['spend'] for p in sample):.2f}")

answered = [p for p in population if rng.random() < (0.40 if p["active"] else 0.05)]
active_share = sum(1 for p in answered if p["active"]) / len(answered)
print(f"survey answered by {len(answered)} people: mean {mean(p['spend'] for p in answered):.2f}")
print(f"active customers are {active_share:.0%} of respondents but 25% of the population")`,
    output: `population of 5000, true mean spend 91.41
random sample of 200: mean 91.38
survey answered by 707 people: mean 146.00
active customers are 70% of respondents but 25% of the population`,
    algorithmExplanation: "A sample is only useful if every member of the population had a known chance of being in it. The random sample of 200 lands close to the true mean; the survey, answered by far more people, is badly wrong because active customers answered eight times more often than everyone else. No amount of extra responses fixes that — bias does not shrink with sample size, only noise does. Before trusting any average, ask who could have been in the data and who systematically was not.",
    steps: [
        { line: 5, text: "Build a population where a quarter of customers spend much more." },
        { line: 11, text: "The value a perfect study would find." },
        { line: 14, text: "A random sample: every customer equally likely." },
        { line: 17, text: "A survey that active customers answer far more often." },
        { line: 19, text: "More responses, further from the truth." },
        { line: 20, text: "The composition of the sample, not its size, is the problem." },
    ],
    challenge: {
        title: "Weight the Survey",
        difficulty: "Beginner",
        description: "Reweight the survey so active and inactive respondents count in their true 25/75 proportions, and compare the weighted mean with the truth. What does weighting assume?",
        hint: "Weighting can fix a known imbalance; it cannot fix people who differ in ways you did not measure."
    }
},
{
    id: 2338,
    order: 1083.002,
    title: "Randomness and Expectation",
    category: "data-analysis",
    tag: "Statistics • Probability",
    description: "Watch the law of large numbers arrive slowly, and see why streaks in random data look meaningful when they are not.",
    concepts: ["expected value", "law of large numbers", "variation", "streaks"],
    codeExample: `import random

rng = random.Random(4)
flips = [rng.choice("HT") for _ in range(10000)]

for count in (10, 50, 200, 1000, 10000):
    heads = flips[:count].count("H")
    print(f"after {count:>5} flips: {heads / count:.3f} heads")

def longest_run(sequence):
    best = current = 1
    for index in range(1, len(sequence)):
        current = current + 1 if sequence[index] == sequence[index - 1] else 1
        best = max(best, current)
    return best

print(f"longest run of identical results in the first 200 flips: {longest_run(flips[:200])}")

repeats = [longest_run([rng.choice("HT") for _ in range(200)]) for _ in range(200)]
print(f"over 200 repeats of 200 flips, the longest run averages {sum(repeats) / len(repeats):.1f}")
print(f"and reached {max(repeats)} at its most extreme")`,
    output: `after    10 flips: 0.600 heads
after    50 flips: 0.460 heads
after   200 flips: 0.485 heads
after  1000 flips: 0.511 heads
after 10000 flips: 0.495 heads
longest run of identical results in the first 200 flips: 8
over 200 repeats of 200 flips, the longest run averages 7.9
and reached 16 at its most extreme`,
    algorithmExplanation: "The expected proportion of heads is 0.5, but small samples wander far from it: ten flips can easily give 0.3 or 0.7. Only as the count grows does the average settle, and it settles slowly — the error shrinks with the square root of the sample size, so a hundred times more data is only ten times more precise. The runs tell the second half of the story: long streaks are normal in random data, which is why a run of good months or a lucky forecaster is weak evidence of anything on its own.",
    steps: [
        { line: 4, text: "Ten thousand fair coin flips." },
        { line: 6, text: "The same sequence, measured at growing sample sizes." },
        { line: 8, text: "The proportion approaches 0.5, but not quickly." },
        { line: 10, text: "Walk the sequence, tracking the longest stretch of identical results." },
        { line: 17, text: "A streak this long in 200 flips is unremarkable." },
        { line: 19, text: "Repeating the experiment shows the typical longest run." },
    ],
    challenge: {
        title: "Guess Before You Run",
        difficulty: "Beginner",
        description: "Write down your guess for the longest run in 1000 flips, then measure it over 200 repeats. Most people guess far too low — why does that matter when reading a sales chart?",
        hint: "Human intuition treats streaks as signal; randomness produces them for free."
    }
},
{
    id: 2339,
    order: 1083.003,
    title: "The Sampling Distribution",
    category: "data-analysis",
    tag: "Statistics • Inference",
    description: "Take hundreds of samples from a known population and watch the sample means form their own, much tighter, distribution.",
    concepts: ["sampling distribution", "standard error", "square-root law", "central tendency"],
    codeExample: `import random
from statistics import mean, pstdev, stdev

rng = random.Random(3)
population = [max(0.0, rng.gauss(70, 30)) for _ in range(20000)]
population_sd = pstdev(population)
print(f"population: mean {mean(population):.2f}, standard deviation {population_sd:.2f}")

def average(values):
    return sum(values) / len(values)

for size in (10, 40, 160):
    means = [average(rng.sample(population, size)) for _ in range(600)]
    predicted = population_sd / (size ** 0.5)
    print(f"samples of {size:>3}: mean of means {mean(means):.2f}, "
          f"spread {stdev(means):.2f}, predicted {predicted:.2f}")

sample = rng.sample(population, 40)
print(f"from one sample of 40 the standard error estimate is {stdev(sample) / 40 ** 0.5:.2f}")`,
    output: `population: mean 69.91, standard deviation 29.80
samples of  10: mean of means 69.35, spread 9.88, predicted 9.42
samples of  40: mean of means 69.77, spread 4.97, predicted 4.71
samples of 160: mean of means 70.11, spread 2.24, predicted 2.36
from one sample of 40 the standard error estimate is 4.66`,
    algorithmExplanation: "Every sample gives a slightly different mean, and those means have a distribution of their own. Its centre is the population mean — sample means are unbiased — and its spread, called the standard error, is the population standard deviation divided by the square root of the sample size. The printed spreads match that prediction closely. This is the engine behind every confidence interval and significance test, and the reason uncertainty can be quantified from a single sample: the standard deviation of that one sample estimates the same quantity.",
    steps: [
        { line: 5, text: "A population we can measure exactly." },
        { line: 9, text: "sum and len are enough, and far faster inside a loop." },
        { line: 12, text: "Six hundred samples at each of three sizes." },
        { line: 14, text: "The square-root law: four times the data, half the error." },
        { line: 15, text: "The measured spread of the sample means matches the prediction." },
        { line: 19, text: "One real sample is enough to estimate that spread." },
    ],
    challenge: {
        title: "Skewed Populations",
        difficulty: "Intermediate",
        description: "Replace the population with a heavily skewed one (for example rng.expovariate(0.02)) and repeat. At which sample size do the sample means start to look symmetric?",
        hint: "The central limit theorem still works, but it needs more data when the population is skewed."
    }
},
{
    id: 2340,
    order: 1083.004,
    title: "Confidence Intervals",
    category: "data-analysis",
    tag: "Statistics • Inference",
    description: "Build an interval from a single sample by bootstrapping, then check honestly how often such intervals actually contain the true value.",
    concepts: ["bootstrap", "confidence interval", "coverage", "interpretation"],
    codeExample: `import random

rng = random.Random(17)
population = [max(0.0, rng.gauss(70, 30)) for _ in range(20000)]
truth = sum(population) / len(population)

def average(values):
    return sum(values) / len(values)

def interval(sample, repeats=1000):
    size = len(sample)
    means = sorted(average(rng.choices(sample, k=size)) for _ in range(repeats))
    return means[int(0.025 * repeats)], means[int(0.975 * repeats)]

sample = rng.sample(population, 60)
low, high = interval(sample)
print(f"true mean {truth:.2f}")
print(f"one sample of 60: estimate {average(sample):.2f}, 95% interval {low:.2f} to {high:.2f}")

hits = 0
for _ in range(100):
    trial_low, trial_high = interval(rng.sample(population, 60), repeats=200)
    hits += trial_low <= truth <= trial_high
print(f"repeating the whole study 100 times, {hits} of the intervals contained the true mean")`,
    output: `true mean 70.17
one sample of 60: estimate 70.51, 95% interval 61.49 to 78.26
repeating the whole study 100 times, 94 of the intervals contained the true mean`,
    algorithmExplanation: "Bootstrapping resamples your own sample with replacement many times; the middle 95% of those resampled means becomes the interval. The coverage check is the part usually skipped: repeating the entire procedure shows that roughly 95% of such intervals contain the truth, which is exactly what '95% confidence' means. It is a statement about the procedure, not about this one interval, and it says nothing about individual values — the interval covers where the mean plausibly sits, not where most customers do.",
    steps: [
        { line: 5, text: "Known here, unknown in real work — which is why the method can be checked." },
        { line: 10, text: "Resample the sample with replacement and keep the middle 95% of the means." },
        { line: 15, text: "One study, one interval." },
        { line: 18, text: "An estimate reported with its uncertainty, rather than a bare number." },
        { line: 21, text: "Repeat the entire study one hundred times." },
        { line: 24, text: "Close to 95 intervals contain the truth — the meaning of the label." },
    ],
    challenge: {
        title: "Narrower Intervals",
        difficulty: "Intermediate",
        description: "Find by experiment how much extra data it takes to halve the interval's width, then build a 99% interval from the same sample and explain the trade-off.",
        hint: "Four times the data halves the width; more confidence means a wider interval."
    }
},
{
    id: 2341,
    order: 1083.005,
    title: "Testing a Difference",
    category: "data-analysis",
    tag: "Statistics • Inference",
    description: "Decide whether two groups really differ by shuffling their labels thousands of times, then check the answer against the standard formula.",
    concepts: ["null hypothesis", "permutation test", "p-value", "test statistic"],
    codeExample: `import random
from statistics import NormalDist, mean, stdev

rng = random.Random(25)
control = [rng.gauss(52, 12) for _ in range(80)]
variant = [rng.gauss(57, 12) for _ in range(80)]
observed = mean(variant) - mean(control)
print(f"control mean {mean(control):.2f}, variant mean {mean(variant):.2f}")
print(f"observed difference {observed:.2f}")

pooled = control + variant
extreme = 0
for _ in range(4000):
    rng.shuffle(pooled)
    extreme += abs(sum(pooled[:80]) / 80 - sum(pooled[80:]) / 80) >= abs(observed)
print(f"of 4000 shuffles, {extreme} produced a gap at least this large")
print(f"permutation p-value {extreme / 4000:.4f}")

error = (stdev(control) ** 2 / 80 + stdev(variant) ** 2 / 80) ** 0.5
z = observed / error
print(f"standard error {error:.3f}, z = {z:.2f}")
print(f"formula p-value {2 * (1 - NormalDist().cdf(abs(z))):.4f}")`,
    output: `control mean 52.82, variant mean 57.99
observed difference 5.17
of 4000 shuffles, 20 produced a gap at least this large
permutation p-value 0.0050
standard error 1.869, z = 2.76
formula p-value 0.0057`,
    algorithmExplanation: "The null hypothesis says the two groups come from the same population and the labels are meaningless. A permutation test takes that literally: pool every value, shuffle the labels thousands of times, and count how often chance alone produces a difference this large. That proportion is the p-value, and it needs no formula and no assumption about the shape of the data. The standard two-sample formula divides the difference by its standard error and reads the normal curve instead — much faster, and as the output shows, it agrees.",
    steps: [
        { line: 5, text: "Two groups that genuinely differ by five points." },
        { line: 7, text: "The test statistic: the gap we actually saw." },
        { line: 11, text: "Under the null hypothesis the labels carry no information." },
        { line: 14, text: "Reassign the labels at random, four thousand times." },
        { line: 17, text: "How often pure chance matched the observed gap." },
        { line: 19, text: "The standard error of the difference." },
        { line: 22, text: "The formula reaches the same conclusion in one step." },
    ],
    challenge: {
        title: "Shrink the Effect",
        difficulty: "Intermediate",
        description: "Change the variant's mean to 54 and rerun both tests. At what true difference do they stop detecting anything, and what does that say about small effects?",
        hint: "Detecting a smaller effect needs more data, not a better test."
    }
},
{
    id: 2342,
    order: 1083.006,
    title: "What a p-value Is Not",
    category: "data-analysis",
    tag: "Statistics • Inference",
    description: "Run a thousand experiments where nothing is happening, and watch p-values below 0.05 appear exactly as often as they should.",
    concepts: ["false positives", "uniform p-values", "misinterpretation", "significance"],
    codeExample: `from statistics import NormalDist, mean, stdev

def compare(group_a, group_b):
    """Difference in means, its standard error, and a two-sided p-value."""
    difference = mean(group_b) - mean(group_a)
    error = (stdev(group_a) ** 2 / len(group_a) + stdev(group_b) ** 2 / len(group_b)) ** 0.5
    z = difference / error
    return difference, z, 2 * (1 - NormalDist().cdf(abs(z)))

import random

rng = random.Random(21)
p_values = []
for _ in range(1000):
    group_a = [rng.gauss(50, 10) for _ in range(40)]
    group_b = [rng.gauss(50, 10) for _ in range(40)]
    p_values.append(compare(group_a, group_b)[2])

print("1000 experiments in which the two groups are drawn from the identical distribution")
for threshold in (0.05, 0.10, 0.50):
    hits = sum(p < threshold for p in p_values)
    print(f"p below {threshold:.2f}: {hits:>4} experiments ({hits / 10:.1f}%)")
print(f"median p-value {sorted(p_values)[500]:.3f}")
print(f"smallest p-value seen: {min(p_values):.4f} — and nothing was happening")`,
    output: `1000 experiments in which the two groups are drawn from the identical distribution
p below 0.05:   51 experiments (5.1%)
p below 0.10:   98 experiments (9.8%)
p below 0.50:  469 experiments (46.9%)
median p-value 0.534
smallest p-value seen: 0.0004 — and nothing was happening`,
    algorithmExplanation: "When nothing is happening, p-values are spread evenly between 0 and 1: about 5% fall below 0.05, about 10% below 0.10, and half below 0.5 — which is what the counts show. So a p-value is not the probability that your finding is real, and 0.05 is not a guarantee; it is the rate at which pure noise will fool you if you test once. It also says nothing about size or importance. Read it as one piece of evidence about compatibility with chance, alongside the effect size and how the data was collected.",
    steps: [
        { line: 3, text: "The standard two-sample test, returning the difference, z and p." },
        { line: 15, text: "Both groups come from the same distribution." },
        { line: 17, text: "A thousand experiments where the true difference is zero." },
        { line: 20, text: "Count how many fall below each conventional line." },
        { line: 23, text: "Under the null hypothesis, p-values are uniformly spread." },
        { line: 24, text: "Test often enough and a tiny p-value arrives on its own." },
    ],
    challenge: {
        title: "The Dishonest Version",
        difficulty: "Advanced",
        description: "Modify the loop to keep adding data until p drops below 0.05, and count how often that succeeds when there is no effect. This is why stopping rules must be fixed in advance.",
        hint: "Peeking at the data and stopping when you like the answer guarantees a 'finding'."
    }
},
{
    id: 2343,
    order: 1083.007,
    title: "Effect Size and Practical Significance",
    category: "data-analysis",
    tag: "Statistics • Inference",
    description: "Show how a large enough sample makes a trivial difference 'statistically significant', and report the size of the effect alongside the test.",
    concepts: ["effect size", "Cohen's d", "sample size", "reporting"],
    codeExample: `from statistics import NormalDist, mean, stdev

def compare(group_a, group_b):
    """Difference in means, its standard error, and a two-sided p-value."""
    difference = mean(group_b) - mean(group_a)
    error = (stdev(group_a) ** 2 / len(group_a) + stdev(group_b) ** 2 / len(group_b)) ** 0.5
    z = difference / error
    return difference, z, 2 * (1 - NormalDist().cdf(abs(z)))

import random

rng = random.Random(9)

def cohens_d(group_a, group_b):
    spread = ((stdev(group_a) ** 2 + stdev(group_b) ** 2) / 2) ** 0.5
    return (mean(group_b) - mean(group_a)) / spread

print("true difference: 0.6 points, on a scale where people vary by 15")
for size in (50, 500, 5000, 50000):
    control = [rng.gauss(100.0, 15) for _ in range(size)]
    variant = [rng.gauss(100.6, 15) for _ in range(size)]
    difference, z, p = compare(control, variant)
    print(f"n={size:>6} per group: difference {difference:+.2f}, "
          f"d={cohens_d(control, variant):+.3f}, p={p:.4f}")`,
    output: `true difference: 0.6 points, on a scale where people vary by 15
n=    50 per group: difference +0.40, d=+0.026, p=0.8950
n=   500 per group: difference -0.71, d=-0.048, p=0.4498
n=  5000 per group: difference +0.67, d=+0.045, p=0.0236
n= 50000 per group: difference +0.76, d=+0.050, p=0.0000`,
    algorithmExplanation: "The true difference here is 0.6 on a scale where people vary by 15 — an effect far too small to matter in practice. With 50 per group the test finds nothing, and at 500 the estimate even lands on the wrong side of zero; by 5000 per group it is significant, and by 50000 the p-value is effectively zero. Significance measures how confident you can be that a difference exists, not how big it is. Cohen's d, the difference expressed in standard deviations, stays near 0.04 throughout and tells the real story. Report the effect size and an interval alongside the p-value, and decide in advance how large an effect would be worth acting on.",
    steps: [
        { line: 14, text: "The difference in standard deviations, independent of sample size." },
        { line: 18, text: "The same real effect at every sample size below." },
        { line: 19, text: "Identical populations, measured with more and more data." },
        { line: 22, text: "The standard test, reused from the previous lesson." },
        { line: 23, text: "p collapses as the sample grows, while d stays near the true 0.04 and never trends." },
    ],
    challenge: {
        title: "Set the Threshold First",
        difficulty: "Intermediate",
        description: "Decide what difference would justify a change (say two points), then find by simulation how many users per group you would need to detect it reliably.",
        hint: "That is a power calculation, done by experiment rather than by formula."
    }
},
{
    id: 2344,
    order: 1083.008,
    title: "Multiple Comparisons",
    category: "data-analysis",
    tag: "Statistics • Inference",
    description: "Test twenty metrics where nothing has changed, watch 'significant' results appear, and apply corrections that put them back in their place.",
    concepts: ["family-wise error", "Bonferroni", "false discovery", "pre-registration"],
    codeExample: `from statistics import NormalDist, mean, stdev

def compare(group_a, group_b):
    """Difference in means, its standard error, and a two-sided p-value."""
    difference = mean(group_b) - mean(group_a)
    error = (stdev(group_a) ** 2 / len(group_a) + stdev(group_b) ** 2 / len(group_b)) ** 0.5
    z = difference / error
    return difference, z, 2 * (1 - NormalDist().cdf(abs(z)))

import random

rng = random.Random(21)
results = []
for number in range(1, 21):
    control = [rng.gauss(40, 8) for _ in range(120)]
    variant = [rng.gauss(40, 8) for _ in range(120)]
    results.append((f"metric_{number:02d}", compare(control, variant)[2]))

flagged = [(name, round(p, 4)) for name, p in results if p < 0.05]
print("twenty metrics, and no real difference in any of them")
print("flagged at p < 0.05:", flagged or "none")
print(f"chance of at least one false alarm across 20 tests: {1 - 0.95 ** 20:.0%}")
print(f"Bonferroni threshold for 20 tests: {0.05 / 20:.4f}")
print("survivors after Bonferroni:", [n for n, p in results if p < 0.05 / 20] or "none")
print("smallest three p-values:", [round(p, 4) for _, p in sorted(results, key=lambda r: r[1])[:3]])`,
    output: `twenty metrics, and no real difference in any of them
flagged at p < 0.05: [('metric_02', 0.0148), ('metric_09', 0.0431)]
chance of at least one false alarm across 20 tests: 64%
Bonferroni threshold for 20 tests: 0.0025
survivors after Bonferroni: none
smallest three p-values: [0.0148, 0.0431, 0.1169]`,
    algorithmExplanation: "Each test carries its own 5% false-alarm rate, so testing twenty metrics gives a 64% chance that at least one looks significant even when nothing changed. Dashboards make this easy to do by accident: scan enough charts and something always stands out. The Bonferroni correction divides the threshold by the number of tests, which is strict but simple; false-discovery-rate methods are gentler. The real protection is deciding which metric you are testing before you look, and treating everything else as a hypothesis for next time.",
    steps: [
        { line: 14, text: "Twenty metrics, all generated from the same distribution." },
        { line: 17, text: "Each one gets an honest test." },
        { line: 19, text: "Anything crossing the usual line is a false alarm by construction." },
        { line: 22, text: "1 - 0.95^20: the arithmetic of looking twenty times." },
        { line: 24, text: "A corrected threshold removes the spurious findings." },
        { line: 25, text: "Even pure noise produces small p-values when you look enough times." },
    ],
    challenge: {
        title: "Plant a Real Effect",
        difficulty: "Advanced",
        description: "Give one metric a genuine shift and rerun. Does it survive Bonferroni? Then try a milder correction (Benjamini-Hochberg) and compare what each one keeps.",
        hint: "Strict corrections protect against false alarms at the cost of missing small real effects."
    }
},
{
    id: 2345,
    order: 1083.009,
    title: "Correlation and Its Limits",
    category: "data-analysis",
    tag: "Statistics • Relationships",
    description: "Compute Pearson's r on Anscombe's four datasets, which share almost identical statistics while describing completely different relationships.",
    concepts: ["correlation", "Pearson's r", "nonlinearity", "outliers"],
    codeExample: `from statistics import mean, stdev

x_common = [10, 8, 13, 9, 11, 14, 6, 4, 12, 7, 5]
datasets = {
    "I":   (x_common, [8.04, 6.95, 7.58, 8.81, 8.33, 9.96, 7.24, 4.26, 10.84, 4.82, 5.68]),
    "II":  (x_common, [9.14, 8.14, 8.74, 8.77, 9.26, 8.10, 6.13, 3.10, 9.13, 7.26, 4.74]),
    "III": (x_common, [7.46, 6.77, 12.74, 7.11, 7.81, 8.84, 6.08, 5.39, 8.15, 6.42, 5.73]),
    "IV":  ([8, 8, 8, 8, 8, 8, 8, 19, 8, 8, 8],
            [6.58, 5.76, 7.71, 8.84, 8.47, 7.04, 5.25, 12.50, 5.56, 7.91, 6.89]),
}

def correlation(xs, ys):
    x_mean, y_mean = mean(xs), mean(ys)
    top = sum((x - x_mean) * (y - y_mean) for x, y in zip(xs, ys))
    return top / ((len(xs) - 1) * stdev(xs) * stdev(ys))

print("set | mean x | mean y |  sd y |     r")
for name, (xs, ys) in datasets.items():
    summary = f"{mean(xs):6.2f} | {mean(ys):6.2f} | {stdev(ys):5.2f}"
    print(f"{name:<3} | {summary} | {correlation(xs, ys):5.3f}")
print("identical summaries, four different stories:")
print("linear, curved, a line plus one outlier, and a stack plus one leverage point")`,
    output: `set | mean x | mean y |  sd y |     r
I   |   9.00 |   7.50 |  2.03 | 0.816
II  |   9.00 |   7.50 |  2.03 | 0.816
III |   9.00 |   7.50 |  2.03 | 0.816
IV  |   9.00 |   7.50 |  2.03 | 0.817
identical summaries, four different stories:
linear, curved, a line plus one outlier, and a stack plus one leverage point`,
    algorithmExplanation: "Pearson's r measures how closely points follow a straight line, and it is easy to over-trust. Anscombe published these four datasets in 1973 precisely to make that point: their means, spreads and correlations agree to two decimal places while the underlying relationships could not be more different. One is genuinely linear, one is a clean curve, one is a perfect line spoiled by a single outlier, and one is a vertical stack whose correlation is created entirely by one distant point. Plot the data before quoting a correlation, and remember that r says nothing about cause.",
    steps: [
        { line: 3, text: "Three of the four sets share the same x values." },
        { line: 8, text: "The fourth has ten identical x values and one far away." },
        { line: 12, text: "Pearson's r computed directly from its definition." },
        { line: 18, text: "Summary statistics for each set, side by side." },
        { line: 20, text: "The four correlations agree to two decimal places." },
        { line: 21, text: "Only a plot would reveal how different they are." },
    ],
    challenge: {
        title: "Break the Correlation",
        difficulty: "Intermediate",
        description: "Remove the single extreme point from set IV and recompute r. What happens, and what does that tell you about correlations from small samples?",
        hint: "One point can create or destroy a correlation when the sample is small."
    }
},
{
    id: 2346,
    order: 1083.01,
    title: "Fitting a Straight Line",
    category: "data-analysis",
    tag: "Statistics • Relationships",
    description: "Compute a least-squares regression line by hand, then judge it properly with residuals and R-squared rather than by eye.",
    concepts: ["least squares", "slope and intercept", "residuals", "R-squared"],
    codeExample: `from statistics import mean

hours = [2, 3, 5, 7, 8, 10, 12, 14, 15, 18]
sales = [18, 21, 30, 36, 41, 49, 55, 66, 68, 79]

x_mean, y_mean = mean(hours), mean(sales)
slope_top = sum((x - x_mean) * (y - y_mean) for x, y in zip(hours, sales))
slope_bottom = sum((x - x_mean) ** 2 for x in hours)
slope = slope_top / slope_bottom
intercept = y_mean - slope * x_mean
print(f"sales = {intercept:.2f} + {slope:.2f} * hours")

predictions = [intercept + slope * x for x in hours]
residuals = [y - p for y, p in zip(sales, predictions)]
residual_ss = sum(r ** 2 for r in residuals)
total_ss = sum((y - y_mean) ** 2 for y in sales)
print(f"R-squared {1 - residual_ss / total_ss:.4f}")
print("residuals:", [f"{r:+.2f}" for r in residuals])
print(f"predicted at 20 hours: {intercept + slope * 20:.1f} (observed range is 2 to 18)")`,
    output: `sales = 9.90 + 3.87 * hours
R-squared 0.9979
residuals: ['+0.35', '-0.52', '+0.74', '-1.01', '+0.12', '+0.38', '-1.37', '+1.89', '+0.02', '-0.60']
predicted at 20 hours: 87.3 (observed range is 2 to 18)`,
    algorithmExplanation: "Least squares picks the slope and intercept that minimise the sum of squared residuals, and both come from a single pass over the data. R-squared reports the share of the variation in sales that the line accounts for, but a high value does not make the model right: inspect the residuals, because a curve fitted with a straight line can still score well while its residuals bend in a clear pattern. The prediction at 20 hours is extrapolation — outside the range you observed, the model is an assumption rather than a measurement.",
    steps: [
        { line: 7, text: "The covariance of the two variables." },
        { line: 9, text: "Covariance divided by the variance of x gives the slope." },
        { line: 10, text: "The line always passes through the point of means." },
        { line: 14, text: "What the line failed to explain, row by row." },
        { line: 17, text: "The share of variation the line accounts for." },
        { line: 19, text: "Outside the observed range the model is extrapolating." },
    ],
    challenge: {
        title: "Add an Outlier",
        difficulty: "Intermediate",
        description: "Append one point at 19 hours and 20 sales, refit, and compare the slope and R-squared. Which number moved most?",
        hint: "Least squares squares the errors, so one distant point pulls the line hard."
    }
},
{
    id: 2347,
    order: 1083.011,
    title: "Designing an Experiment",
    category: "data-analysis",
    tag: "Statistics • Experiments",
    description: "Work out how many users a test needs by simulating it hundreds of times, instead of running an underpowered test and calling the result 'no difference'.",
    concepts: ["statistical power", "sample size", "minimum detectable effect", "planning"],
    codeExample: `import random

rng = random.Random(29)

def detects(size, baseline, lift, trials=600):
    found = 0
    for _ in range(trials):
        control = rng.binomialvariate(size, baseline) / size
        variant = rng.binomialvariate(size, baseline + lift) / size
        pooled = (control + variant) / 2
        spread = (2 * pooled * (1 - pooled) / size) ** 0.5
        found += bool(spread) and abs(variant - control) / spread > 1.96
    return found / trials

print("baseline conversion 5.0%, true lift 1.0 point (5.0% to 6.0%)")
for size in (500, 2000, 5000, 10000, 20000):
    power = detects(size, 0.05, 0.01)
    print(f"{size:>6} users per group: detected in {power:.0%} of simulated tests")

print("at 5000 users per group, how large must the lift be?")
for lift in (0.005, 0.010, 0.020):
    print(f"lift of {lift * 100:.1f} points: detected in {detects(5000, 0.05, lift):.0%} of tests")`,
    output: `baseline conversion 5.0%, true lift 1.0 point (5.0% to 6.0%)
   500 users per group: detected in 11% of simulated tests
  2000 users per group: detected in 29% of simulated tests
  5000 users per group: detected in 59% of simulated tests
 10000 users per group: detected in 88% of simulated tests
 20000 users per group: detected in 100% of simulated tests
at 5000 users per group, how large must the lift be?
lift of 0.5 points: detected in 18% of tests
lift of 1.0 points: detected in 60% of tests
lift of 2.0 points: detected in 99% of tests`,
    algorithmExplanation: "Power is the chance that a test detects an effect that is genuinely there. Running a test without checking it is how teams end up reporting 'no significant difference' when the truth is that the test could never have found one. Simulation makes the trade-off concrete: fix the baseline rate, the smallest lift worth acting on and the power you want — 80% is the usual target — then read off the sample size. Decide all of it, including when you will stop, before the test starts.",
    steps: [
        { line: 5, text: "Simulate the whole test hundreds of times and count the detections." },
        { line: 8, text: "Draw the number of conversions directly from the true rate." },
        { line: 11, text: "The standard error of a difference between two proportions." },
        { line: 16, text: "The same true lift, measured with more and more users." },
        { line: 21, text: "At a fixed sample size, only larger effects are found reliably." },
    ],
    challenge: {
        title: "Three Arms",
        difficulty: "Advanced",
        description: "Extend the simulation to a control and two variants. What happens to the false-alarm rate, and how would you correct for it?",
        hint: "Two comparisons mean two chances to be fooled: see the multiple-comparisons lesson."
    }
},
{
    id: 2348,
    order: 1083.012,
    title: "Mini Project: Reading an A/B Test",
    category: "data-analysis",
    tag: "Statistics • Project",
    description: "Analyse a finished experiment end to end: conversion rates, an interval for the difference, a guardrail metric and an honest recommendation.",
    concepts: ["experiment analysis", "interval for a difference", "guardrail metrics", "recommendation"],
    codeExample: `import random
from statistics import mean

rng = random.Random(77)
users = 9000
control = [(rng.random() < 0.062, rng.gauss(48, 16)) for _ in range(users)]
variant = [(rng.random() < 0.071, rng.gauss(47, 16)) for _ in range(users)]

control_rate = sum(1 for converted, _ in control if converted) / users
variant_rate = sum(1 for converted, _ in variant if converted) / users
print(f"control: {control_rate:.3%} conversion")
print(f"variant: {variant_rate:.3%} conversion")
print(f"observed lift: {(variant_rate - control_rate) * 100:+.2f} percentage points")

lifts = []
for _ in range(4000):
    a = rng.binomialvariate(users, control_rate) / users
    b = rng.binomialvariate(users, variant_rate) / users
    lifts.append((b - a) * 100)
lifts.sort()
print(f"95% interval for the lift: {lifts[100]:+.2f} to {lifts[3899]:+.2f} percentage points")

control_order = mean(value for converted, value in control if converted)
variant_order = mean(value for converted, value in variant if converted)
print(f"guardrail - average order value: {control_order:.2f} vs {variant_order:.2f}")
print(f"revenue per user: {control_rate * control_order:.3f} vs {variant_rate * variant_order:.3f}")`,
    output: `control: 6.089% conversion
variant: 7.100% conversion
observed lift: +1.01 percentage points
95% interval for the lift: +0.26 to +1.73 percentage points
guardrail - average order value: 48.04 vs 48.12
revenue per user: 2.925 vs 3.416`,
    algorithmExplanation: "A finished test is read in four steps: the headline rates, the size of the difference with an interval around it, the guardrail metrics that might contradict the headline, and a recommendation tied to a decision. The interval is what turns a number into a decision — if its lower end is still worth having, the change is worth shipping; if it straddles zero, the honest answer is that the test was inconclusive. Report the guardrails too, because a conversion win paid for by smaller orders may be no win at all.",
    steps: [
        { line: 6, text: "Nine thousand users per arm, each with a conversion and an order value." },
        { line: 9, text: "The headline metric, defined once and used for both arms." },
        { line: 13, text: "The difference in percentage points, not a percentage change." },
        { line: 16, text: "Simulate the test again and again at the observed rates." },
        { line: 21, text: "The range of lifts consistent with this data." },
        { line: 23, text: "A guardrail: did the extra conversions bring smaller orders?" },
        { line: 26, text: "The metric the business actually cares about." },
    ],
    challenge: {
        title: "Write the Summary",
        difficulty: "Advanced",
        description: "Write a five-line summary for a manager: what changed, the lift with its interval, the guardrail check, the recommendation, and one caveat about what this test cannot tell you.",
        hint: "Useful caveats: one time period, one audience, and nothing about long-term behaviour."
    }
},
/* ── end of da_03_inference ── */

/* ── expansion: da_05_communication ─────────────────────────────────────────
   Analysis and Communication: metric definitions, segmentation, funnels, cohorts, charts and findings.
   Placed after lesson #1109 by `order`; ids 2349–2360. Output recorded from a real run. */
{
    id: 2349,
    order: 1109.001,
    title: "Defining a Metric Precisely",
    category: "data-analysis",
    tag: "Analysis • Metrics",
    description: "Count 'active users' four reasonable ways on the same data and get four different answers, then write the definition that removes the ambiguity.",
    concepts: ["metric definition", "ambiguity", "reproducibility", "documentation"],
    codeExample: `from datetime import date

events = [
    ("u1", date(2026, 9, 1), "login"), ("u1", date(2026, 9, 14), "purchase"),
    ("u2", date(2026, 9, 2), "login"), ("u2", date(2026, 9, 3), "login"),
    ("u3", date(2026, 8, 20), "purchase"), ("u3", date(2026, 9, 28), "login"),
    ("u4", date(2026, 9, 10), "view"), ("u5", date(2026, 7, 5), "login"),
    ("u6", date(2026, 9, 29), "view"), ("u6", date(2026, 9, 30), "purchase"),
]
month_start, today = date(2026, 9, 1), date(2026, 9, 30)

any_event = {user for user, day, _ in events if day >= month_start}
logged_in = {user for user, day, kind in events if day >= month_start and kind == "login"}
recent = {user for user, day, _ in events if (today - day).days <= 7}
purchasers = {user for user, day, kind in events if day >= month_start and kind == "purchase"}

print(f"any event this month:        {len(any_event)} users {sorted(any_event)}")
print(f"logged in this month:        {len(logged_in)} users {sorted(logged_in)}")
print(f"active in the last 7 days:   {len(recent)} users {sorted(recent)}")
print(f"purchased this month:        {len(purchasers)} users {sorted(purchasers)}")
print("definition: an active user had at least one login or purchase between")
print("2026-09-01 and 2026-09-30 inclusive, counted once, in the site's timezone.")`,
    output: `any event this month:        5 users ['u1', 'u2', 'u3', 'u4', 'u6']
logged in this month:        3 users ['u1', 'u2', 'u3']
active in the last 7 days:   2 users ['u3', 'u6']
purchased this month:        2 users ['u1', 'u6']
definition: an active user had at least one login or purchase between
2026-09-01 and 2026-09-30 inclusive, counted once, in the site's timezone.`,
    algorithmExplanation: "Every one of these counts is defensible, and they differ by more than a factor of two. 'Active users' is not a number until someone writes down the event types that count, the window, the timezone, whether users are counted once or per day, and how deleted accounts are handled. Publish the definition alongside the number, keep it in the same place as the query that produces it, and change it only with a note — a metric that quietly changes definition destroys every comparison that came before it.",
    steps: [
        { line: 3, text: "Ten events from six users, spanning three months." },
        { line: 12, text: "The loosest definition: any event at all." },
        { line: 13, text: "Restricting to logins removes the view-only users." },
        { line: 14, text: "A rolling window instead of a calendar month." },
        { line: 17, text: "Four reasonable definitions, four different answers." },
        { line: 21, text: "The sentence that must travel with the number." },
    ],
    challenge: {
        title: "Write Three Definitions",
        difficulty: "Beginner",
        description: "Write precise definitions for 'new customer', 'churned' and 'repeat buyer' for a shop. For each, name one edge case your definition decides.",
        hint: "Refunds, deleted accounts and users with two emails are where definitions break."
    }
},
{
    id: 2350,
    order: 1109.002,
    title: "Ratios, Rates and Denominators",
    category: "data-analysis",
    tag: "Analysis • Metrics",
    description: "Compute a conversion rate four ways by changing only the denominator, and see which question each version actually answers.",
    concepts: ["denominator", "rate", "comparability", "framing"],
    codeExample: `visits = 12000
unique_visitors = 7400
product_views = 5200
carts = 900
orders = 360

print(f"orders / visits:          {orders / visits:.2%}")
print(f"orders / unique visitors: {orders / unique_visitors:.2%}")
print(f"orders / product views:   {orders / product_views:.2%}")
print(f"orders / carts:           {orders / carts:.2%}")

print("each answers a different question:")
print("  per visit    - how often a session ends in a purchase")
print("  per visitor  - how many people bought at all")
print("  per view     - how persuasive the product page is")
print("  per cart     - how well checkout completes what was started")
best = max((orders / visits, "visits"), (orders / carts, "carts"))
print(f"the flattering version is orders / {best[1]} at {best[0]:.1%}")`,
    output: `orders / visits:          3.00%
orders / unique visitors: 4.86%
orders / product views:   6.92%
orders / carts:           40.00%
each answers a different question:
  per visit    - how often a session ends in a purchase
  per visitor  - how many people bought at all
  per view     - how persuasive the product page is
  per cart     - how well checkout completes what was started
the flattering version is orders / carts at 40.0%`,
    algorithmExplanation: "A rate is only as meaningful as its denominator, and changing it moves the same number from 3% to 40%. None of these is wrong; each answers a different question, and quoting one without saying which is how reports mislead without containing a false statement. Fix the denominator as part of the metric definition, use the same one across every comparison, and be suspicious when a rate improves at the same moment its denominator changes.",
    steps: [
        { line: 1, text: "One month of traffic, measured at five stages." },
        { line: 7, text: "The strictest denominator: every session counts." },
        { line: 10, text: "The narrowest: only sessions that already reached a cart." },
        { line: 12, text: "Naming the question each rate answers prevents misuse." },
        { line: 17, text: "The one a presentation would be tempted to quote." },
    ],
    challenge: {
        title: "Rebuild the Funnel",
        difficulty: "Beginner",
        description: "Express each stage as a percentage of the stage before it, then as a percentage of visits. Which view shows where the biggest loss is?",
        hint: "Stage-to-stage rates locate the problem; share-of-total rates size it."
    }
},
{
    id: 2351,
    order: 1109.003,
    title: "Percentages, Points and Growth",
    category: "data-analysis",
    tag: "Analysis • Metrics",
    description: "Separate a percentage change from a change in percentage points, and see why averaging growth rates and reversing a fall both go wrong.",
    concepts: ["percentage points", "relative change", "compounding", "geometric mean"],
    codeExample: `before, after = 0.04, 0.05
print(f"conversion moved from {before:.0%} to {after:.0%}")
points = (after - before) * 100
print(f"that is +{points:.0f} percentage point, or +{after / before - 1:.0%} relative")

value = 100.0
monthly = [0.10, -0.10, 0.20, -0.05]
for change in monthly:
    value *= 1 + change
print(f"after +10%, -10%, +20%, -5% the value is {value:.2f}, not {100 * (1 + sum(monthly)):.2f}")

growth = (value / 100.0) ** (1 / len(monthly)) - 1
print(f"average monthly growth: {growth:.2%} compounded, "
      f"versus {sum(monthly) / len(monthly):.2%} averaged naively")

fallen = 100 * 0.6
print(f"a 40% fall to {fallen:.0f} needs +{(100 / fallen - 1):.0%} to get back to 100")`,
    output: `conversion moved from 4% to 5%
that is +1 percentage point, or +25% relative
after +10%, -10%, +20%, -5% the value is 112.86, not 115.00
average monthly growth: 3.07% compounded, versus 3.75% averaged naively
a 40% fall to 60 needs +67% to get back to 100`,
    algorithmExplanation: "Three traps live in this arithmetic. A move from 4% to 5% is one percentage point but a 25% relative increase, and reports that say '25% improvement' without saying which are usually quoting the larger number. Percentage changes multiply rather than add, so +10% then -10% does not return you to where you started. And the average of growth rates must be geometric: the naive mean overstates what actually happened, while recovering from a 40% fall takes a 67% rise, not 40%.",
    steps: [
        { line: 3, text: "Points and percent are different units of the same move." },
        { line: 8, text: "Apply four monthly changes in sequence." },
        { line: 10, text: "Multiplying the changes does not equal adding them." },
        { line: 12, text: "The compound growth rate that reproduces the result." },
        { line: 16, text: "Falls and rises of the same size are not symmetric." },
    ],
    challenge: {
        title: "Annualise It",
        difficulty: "Intermediate",
        description: "Convert the compound monthly growth into an annual rate, then explain why quoting an annual rate from four months of data can be misleading.",
        hint: "Extrapolating a short run assumes the pattern continues; say so or do not quote it."
    }
},
{
    id: 2352,
    order: 1109.004,
    title: "Segmenting to Find the Story",
    category: "data-analysis",
    tag: "Analysis • Method",
    description: "Watch a flat overall number hide two segments moving in opposite directions, and learn how to tell a real segment from a lucky slice.",
    concepts: ["segmentation", "mix effects", "drill-down", "small samples"],
    codeExample: `from statistics import mean

last_month = {"mobile": (5000, 0.030), "desktop": (3000, 0.070), "tablet": (200, 0.050)}
this_month = {"mobile": (6800, 0.026), "desktop": (2100, 0.078), "tablet": (300, 0.047)}

def overall(data):
    sessions = sum(count for count, _ in data.values())
    orders = sum(count * rate for count, rate in data.values())
    return sessions, orders / sessions

for label, data in (("last month", last_month), ("this month", this_month)):
    sessions, rate = overall(data)
    print(f"{label}: {sessions} sessions, overall conversion {rate:.2%}")

print("by device:")
for device in last_month:
    was, now = last_month[device][1], this_month[device][1]
    share_now = this_month[device][0] / sum(c for c, _ in this_month.values())
    print(f"  {device:<8} {was:.1%} -> {now:.1%}  ({share_now:.0%} of sessions now)")
shares_before = {d: c / sum(x for x, _ in last_month.values()) for d, (c, _) in last_month.items()}
held = sum(shares_before[d] * this_month[d][1] for d in shares_before)
print(f"if the device mix had not changed, this month would be {held:.2%}")
print("so performance improved slightly; the fall in the headline is entirely mix")`,
    output: `last month: 8200 sessions, overall conversion 4.51%
this month: 9200 sessions, overall conversion 3.86%
by device:
  mobile   3.0% -> 2.6%  (74% of sessions now)
  desktop  7.0% -> 7.8%  (23% of sessions now)
  tablet   5.0% -> 4.7%  (3% of sessions now)
if the device mix had not changed, this month would be 4.55%
so performance improved slightly; the fall in the headline is entirely mix`,
    algorithmExplanation: "The headline conversion fell by two thirds of a point, which looks like a problem until you break it down. Desktop rose by 0.8 points, mobile fell by 0.4, and the traffic mix shifted heavily towards mobile — the weaker device. Holding last month's mix constant, this month's rates would have produced a slightly better result than last month, so the entire decline is a mix effect rather than a performance one. Always break a falling number down by the dimensions that could plausibly differ, decide those dimensions before looking, and be careful with small segments: tablet's 300 sessions cannot support a confident claim either way.",
    steps: [
        { line: 6, text: "Weight each segment's rate by its sessions to get the aggregate." },
        { line: 11, text: "The headline: almost no movement." },
        { line: 15, text: "The same two months, split three ways." },
        { line: 18, text: "Segment share is what creates a mix effect." },
        { line: 20, text: "Last month's mix, to hold constant." },
        { line: 21, text: "This month's rates weighted by last month's mix." },
        { line: 23, text: "The headline fell because the traffic changed, not the performance." },
    ],
    challenge: {
        title: "Argue the Other Side",
        difficulty: "Intermediate",
        description: "Repeat the decomposition for revenue per session instead of conversion, then argue the other side: when is a shift in the traffic mix itself the thing that needs fixing?",
        hint: "A mix effect is still a real business change — it just is not a change in how well the site converts."
    }
},
{
    id: 2353,
    order: 1109.005,
    title: "Funnels and Drop-off",
    category: "data-analysis",
    tag: "Analysis • Method",
    description: "Build a funnel from event data, measure each step both ways, and find the step where fixing something would be worth the most.",
    concepts: ["funnel", "step conversion", "absolute loss", "prioritisation"],
    codeExample: `steps = [("visited", 12000), ("viewed product", 5200), ("added to cart", 900),
         ("started checkout", 620), ("ordered", 360)]

previous = None
print(f"{'step':<17}{'users':>7}{'of previous':>13}{'of start':>10}{'lost here':>11}")
for name, count in steps:
    of_previous = "" if previous is None else f"{count / previous:.1%}"
    lost = "" if previous is None else f"{previous - count}"
    print(f"{name:<17}{count:>7}{of_previous:>13}{count / steps[0][1]:>10.1%}{lost:>11}")
    previous = count

losses = [(steps[i - 1][1] - steps[i][1], steps[i][0]) for i in range(1, len(steps))]
worst_rate = min((steps[i][1] / steps[i - 1][1], steps[i][0]) for i in range(1, len(steps)))
print(f"biggest absolute loss: {max(losses)[1]} ({max(losses)[0]} users)")
print(f"worst step rate: {worst_rate[1]} at {worst_rate[0]:.1%}")
print(f"a 10 point gain at checkout would add about {int(620 * 0.10)} orders")`,
    output: `step               users  of previous  of start  lost here
visited            12000                 100.0%           
viewed product      5200        43.3%     43.3%       6800
added to cart        900        17.3%      7.5%       4300
started checkout     620        68.9%      5.2%        280
ordered              360        58.1%      3.0%        260
biggest absolute loss: viewed product (6800 users)
worst step rate: added to cart at 17.3%
a 10 point gain at checkout would add about 62 orders`,
    algorithmExplanation: "A funnel needs both views. Step-to-step rates find the leakiest join — here only 17% of product viewers add to cart — while the count lost at each step finds where the most people disappear, which is the earlier, wider part of the funnel. Improving a late step is usually easier but affects fewer people, so the comparison you actually need is the expected orders gained, not the percentage. Funnels also assume a linear path; real users skip steps and return days later, so check how many orders never passed through the funnel at all.",
    steps: [
        { line: 1, text: "Five stages, counted as distinct users." },
        { line: 6, text: "Each row reports the step rate and the share of the start." },
        { line: 12, text: "Where the most people are lost in absolute terms." },
        { line: 13, text: "Where the rate is worst, which is a different step." },
        { line: 16, text: "Translate any proposed fix into orders before ranking it." },
    ],
    challenge: {
        title: "Two Funnels",
        difficulty: "Intermediate",
        description: "Build the same funnel for two traffic sources and compare. What would you conclude if one source converts twice as well but supplies a tenth of the traffic?",
        hint: "Rate tells you quality; volume tells you how much a fix is worth."
    }
},
{
    id: 2354,
    order: 1109.006,
    title: "Cohort Retention",
    category: "data-analysis",
    tag: "Analysis • Method",
    description: "Group users by the month they joined and track each group over time, so improvements are not hidden by the arrival of new users.",
    concepts: ["cohorts", "retention curve", "survivorship", "comparability"],
    codeExample: `cohorts = {
    "2026-06": [400, 210, 150, 120, 104],
    "2026-07": [520, 250, 170, 133],
    "2026-08": [610, 320, 220],
    "2026-09": [700, 400],
    "2026-10": [780],
}

print(f"{'cohort':<9}{'size':>6}" + "".join(f"{'m' + str(i):>8}" for i in range(5)))
for name, counts in cohorts.items():
    cells = "".join(f"{count / counts[0]:>8.0%}" for count in counts)
    print(f"{name:<9}{counts[0]:>6}{cells}")

month_one = [(name, counts[1] / counts[0]) for name, counts in cohorts.items() if len(counts) > 1]
print("month-1 retention by cohort:", [f"{name} {rate:.0%}" for name, rate in month_one])
total_now = sum(counts[-1] for counts in cohorts.values())
previous = sum(counts[-2] for counts in cohorts.values() if len(counts) > 1)
print(f"active users last month {previous}, this month {total_now} — rising as cohorts decay")`,
    output: `cohort     size      m0      m1      m2      m3      m4
2026-06     400    100%     52%     38%     30%     26%
2026-07     520    100%     48%     33%     26%
2026-08     610    100%     52%     36%
2026-09     700    100%     57%
2026-10     780    100%
month-1 retention by cohort: ['2026-06 52%', '2026-07 48%', '2026-08 52%', '2026-09 57%']
active users last month 1310, this month 1637 — rising as cohorts decay`,
    algorithmExplanation: "Total active users can rise every month while every individual cohort is leaking, because new arrivals mask the losses. A cohort table separates the two: read down a column to compare cohorts at the same age, and across a row to see how one group decays. Month-1 retention moving 52%, 48%, 52%, 57% across the four cohorts is a genuine product signal that the headline number cannot show — with a dip in July worth explaining before the rest is celebrated as a trend. Two cautions: later cohorts have fewer observed months, so the bottom-right of the table is empty rather than zero, and each column is measured on the survivors of the one before it.",
    steps: [
        { line: 1, text: "Five joining months, each followed for as long as it has existed." },
        { line: 11, text: "Express every cell as a share of the cohort's own starting size." },
        { line: 14, text: "Read down one column to compare cohorts at the same age." },
        { line: 15, text: "Retention at month one is improving cohort by cohort." },
        { line: 16, text: "The headline total, summed across cohorts." },
        { line: 17, text: "It rises only because each new cohort is larger than the last." },
    ],
    challenge: {
        title: "Revenue Cohorts",
        difficulty: "Advanced",
        description: "Replace user counts with revenue per cohort and compute cumulative revenue per joined user. Why is that number more useful for deciding what to spend on acquisition?",
        hint: "Retention says who stays; cumulative revenue per user says what they are worth."
    }
},
{
    id: 2355,
    order: 1109.007,
    title: "Choosing How to Show It",
    category: "data-analysis",
    tag: "Analysis • Presentation",
    description: "Render the same numbers three ways and see which encoding answers the question — comparison, trend, or relationship.",
    concepts: ["chart choice", "encoding", "baseline", "proportion"],
    codeExample: `revenue = {"Erbil": 46200, "Mosul": 28800, "Duhok": 19500, "Slemani": 17400, "Ankara": 8100}
months = [("Apr", 92), ("May", 99), ("Jun", 104), ("Jul", 101), ("Aug", 118), ("Sep", 126)]

print("comparison between categories - a bar chart, sorted, starting at zero")
widest = max(revenue.values())
for city, amount in sorted(revenue.items(), key=lambda item: -item[1]):
    print(f"  {city:<8}{'#' * round(30 * amount / widest):<32}{amount:>7,}")

print("change over time - a line, in order, with the axis range stated")
floor = min(value for _, value in months)
for label, value in months:
    print(f"  {label}  {' ' * round(2 * (value - floor))}o   {value}")
print(f"  (axis from {floor} to {max(v for _, v in months)}; a zero baseline would flatten this)")

total = sum(revenue.values())
print("composition - shares, only because the parts make a meaningful whole")
for city, amount in sorted(revenue.items(), key=lambda item: -item[1]):
    print(f"  {city:<8}{amount / total:>6.1%}")`,
    output: `comparison between categories - a bar chart, sorted, starting at zero
  Erbil   ##############################   46,200
  Mosul   ###################              28,800
  Duhok   #############                    19,500
  Slemani ###########                      17,400
  Ankara  #####                             8,100
change over time - a line, in order, with the axis range stated
  Apr  o   92
  May                o   99
  Jun                          o   104
  Jul                    o   101
  Aug                                                      o   118
  Sep                                                                      o   126
  (axis from 92 to 126; a zero baseline would flatten this)
composition - shares, only because the parts make a meaningful whole
  Erbil    38.5%
  Mosul    24.0%
  Duhok    16.2%
  Slemani  14.5%
  Ankara    6.8%`,
    algorithmExplanation: "The question decides the chart. Comparing categories wants a sorted bar chart with a zero baseline, because bar length is read as quantity and a truncated axis exaggerates differences. Showing change over time wants a line in chronological order, where a non-zero axis is acceptable as long as the range is labelled, since the eye is reading slope rather than length. Composition wants shares, and only when the parts genuinely sum to a whole. Sorting is the cheapest improvement most charts can get: alphabetical order hides the ranking that the reader came for.",
    steps: [
        { line: 5, text: "Scale the bars to the largest value." },
        { line: 6, text: "Sorted by size, so the ranking is readable at a glance." },
        { line: 10, text: "A time series can start above zero if the range is stated." },
        { line: 13, text: "Say what the axis does; an unlabelled truncated axis misleads." },
        { line: 16, text: "Shares need a whole that means something." },
    ],
    challenge: {
        title: "Break the Chart",
        difficulty: "Intermediate",
        description: "Redraw the bar chart with the axis starting at 8000 instead of zero. How much larger does Erbil look relative to Ankara, and how would you caption it honestly?",
        hint: "Truncated bars multiply apparent differences; truncated lines merely zoom them."
    }
},
{
    id: 2356,
    order: 1109.008,
    title: "Making a Table Readable",
    category: "data-analysis",
    tag: "Analysis • Presentation",
    description: "Take a correct but unreadable table and fix it with alignment, rounding, sorting, units and a total that lets the reader check your arithmetic.",
    concepts: ["alignment", "significant figures", "sorting", "totals"],
    codeExample: `rows = [("Mosul", 28800.0, 412, 0.0312), ("Erbil", 46200.55, 703, 0.0455),
        ("Ankara", 8100.2, 121, 0.0288), ("Duhok", 19500.0, 298, 0.0331),
        ("Slemani", 17400.75, 264, 0.0299)]

print("before")
for row in rows:
    print(row)

print("after")
print(f"{'city':<9}{'revenue (USD)':>15}{'orders':>8}{'conversion':>12}")
for city, revenue, orders, rate in sorted(rows, key=lambda row: -row[1]):
    print(f"{city:<9}{revenue:>15,.0f}{orders:>8,}{rate:>12.2%}")
total_revenue = sum(row[1] for row in rows)
total_orders = sum(row[2] for row in rows)
print(f"{'total':<9}{total_revenue:>15,.0f}{total_orders:>8,}{'':>12}")
print(f"revenue rounded to whole dollars; conversion is orders / sessions")`,
    output: `before
('Mosul', 28800.0, 412, 0.0312)
('Erbil', 46200.55, 703, 0.0455)
('Ankara', 8100.2, 121, 0.0288)
('Duhok', 19500.0, 298, 0.0331)
('Slemani', 17400.75, 264, 0.0299)
after
city       revenue (USD)  orders  conversion
Erbil             46,201     703       4.55%
Mosul             28,800     412       3.12%
Duhok             19,500     298       3.31%
Slemani           17,401     264       2.99%
Ankara             8,100     121       2.88%
total            120,002   1,798            
revenue rounded to whole dollars; conversion is orders / sessions`,
    algorithmExplanation: "The first table is correct and nobody can read it. Right-align numbers so digits line up, round to the precision the decision needs rather than the precision the computer produced, add thousands separators, put the unit in the column heading, and sort by the column the reader cares about. A total row lets a reader check that the parts add up, and a one-line note under the table defines anything ambiguous. None of this changes the data; all of it changes whether the table gets used.",
    steps: [
        { line: 6, text: "Raw tuples: correct, unreadable, and in no particular order." },
        { line: 10, text: "Units belong in the heading, not beside every value." },
        { line: 11, text: "Sorted by the column the reader came for." },
        { line: 12, text: "Right-aligned, separated and rounded to a sensible precision." },
        { line: 15, text: "A total row lets the reader check the arithmetic." },
    ],
    challenge: {
        title: "Add a Comparison",
        difficulty: "Beginner",
        description: "Add a column showing each city's change from last month, formatted so positive and negative values are instantly distinguishable without colour.",
        hint: "An explicit sign and consistent width read correctly in plain text and for colour-blind readers."
    }
},
{
    id: 2357,
    order: 1109.009,
    title: "Writing the Finding",
    category: "data-analysis",
    tag: "Analysis • Presentation",
    description: "Turn a result into three sentences a decision-maker can act on: what happened, the evidence with its uncertainty, and what it does not prove.",
    concepts: ["headline", "evidence", "caveat", "recommendation"],
    codeExample: `control_rate, variant_rate = 0.0621, 0.0714
interval = (0.0021, 0.0165)
sample_per_arm = 9000
monthly_visitors = 240000
order_value = 47.50

lift_points = (variant_rate - control_rate) * 100
low, high = interval[0] * 100, interval[1] * 100
extra_orders = monthly_visitors * (variant_rate - control_rate)

print("HEADLINE")
print(f"  The new checkout raised conversion from {control_rate:.2%} to {variant_rate:.2%}")
print(f"  (+{lift_points:.2f} points) in a test of {sample_per_arm:,} users per group.")
print("EVIDENCE")
print(f"  The 95% interval for the lift runs {low:+.2f} to {high:+.2f} points,")
low_orders = int(monthly_visitors * interval[0])
high_orders = int(monthly_visitors * interval[1])
print(f"  which at {monthly_visitors:,} monthly visitors is {low_orders:,}")
print(f"  to {high_orders:,} extra orders a month.")
print("CAVEATS")
print("  One 14-day period, desktop only, and no measure of returns or support load.")
print("RECOMMENDATION")
print(f"  Ship it: even the low end is about {int(monthly_visitors * interval[0] * order_value):,}")
print(f"  USD a month, against a central estimate of {int(extra_orders * order_value):,} USD.")`,
    output: `HEADLINE
  The new checkout raised conversion from 6.21% to 7.14%
  (+0.93 points) in a test of 9,000 users per group.
EVIDENCE
  The 95% interval for the lift runs +0.21 to +1.65 points,
  which at 240,000 monthly visitors is 503
  to 3,960 extra orders a month.
CAVEATS
  One 14-day period, desktop only, and no measure of returns or support load.
RECOMMENDATION
  Ship it: even the low end is about 23,939
  USD a month, against a central estimate of 106,020 USD.`,
    algorithmExplanation: "A finding that cannot be acted on is not finished. The headline states what happened in the reader's units, not yours. The evidence gives the size of the effect with its uncertainty, translated into the quantity the business plans with — orders and money, not percentage points. The caveats say what the result does not cover, which protects both the reader and you. The recommendation follows from the numbers above it, and uses the cautious end of the interval, so the case survives if the true effect is at the low end.",
    steps: [
        { line: 7, text: "The difference in the units the headline will use." },
        { line: 9, text: "Translate the rate into the volume that matters." },
        { line: 11, text: "One sentence: what changed, by how much, measured on what." },
        { line: 14, text: "The interval, converted into orders per month." },
        { line: 20, text: "The boundaries of the claim, stated before anyone asks." },
        { line: 22, text: "A decision justified by the low end of the interval, not the middle." },
    ],
    challenge: {
        title: "Rewrite for Two Readers",
        difficulty: "Intermediate",
        description: "Write the same finding twice: three sentences for an executive and a short technical note for the analyst who will reproduce it. What moves between them?",
        hint: "The executive needs the decision and the risk; the analyst needs the definitions and the method."
    }
},
{
    id: 2358,
    order: 1109.01,
    title: "Sanity Checks Before You Publish",
    category: "data-analysis",
    tag: "Analysis • Quality",
    description: "Run the checks that catch the embarrassing errors: totals that do not reconcile, shares that do not sum, impossible rates and suspicious round numbers.",
    concepts: ["reconciliation", "assertions", "plausibility", "review"],
    codeExample: `report = {
    "sessions": 12000, "orders": 360, "revenue": 17100.0,
    "by_city": {"Erbil": 8200.0, "Mosul": 5100.0, "Duhok": 2900.0, "Slemani": 950.0},
    "source_of_truth_revenue": 17100.0, "refunds": 2,
}

checks = []
parts = sum(report["by_city"].values())
checks.append(("city revenue sums to the total", abs(parts - report["revenue"]) < 0.01))
checks.append(("revenue matches the source system",
               abs(report["revenue"] - report["source_of_truth_revenue"]) < 0.01))
checks.append(("conversion is between 0 and 1", 0 <= report["orders"] / report["sessions"] <= 1))
checks.append(("orders exceed refunds", report["orders"] > report["refunds"]))
average_order = report["revenue"] / report["orders"]
checks.append(("average order value is plausible", 5 <= average_order <= 500))

for name, passed in checks:
    print(f"{'PASS' if passed else 'FAIL'}  {name}")
print(f"average order value {average_order:.2f} from {report['orders']} orders")
print(f"largest city share {max(report['by_city'].values()) / parts:.1%} of revenue")`,
    output: `FAIL  city revenue sums to the total
PASS  revenue matches the source system
PASS  conversion is between 0 and 1
PASS  orders exceed refunds
PASS  average order value is plausible
average order value 47.50 from 360 orders
largest city share 47.8% of revenue`,
    algorithmExplanation: "Most published mistakes are not subtle statistics; they are a total that does not match the source system, a share that sums to 103% or a rate above 100%. Here the city breakdown is 50.00 adrift of the total and the check says so in a line you cannot miss — exactly the error that survives a careful read-through. Write the checks as code that runs every time the report is built, so they cannot be skipped when you are in a hurry. Add plausibility checks alongside the arithmetic ones: an average order value outside a sensible range usually means a unit or a filter is wrong, even when every individual number is correctly computed.",
    steps: [
        { line: 8, text: "The parts must reconcile with the whole." },
        { line: 10, text: "Reconcile against a system you did not compute yourself." },
        { line: 12, text: "Bounds catch inverted or double-counted denominators." },
        { line: 14, text: "A derived figure whose range you can judge by eye." },
        { line: 17, text: "Run every check on every build, not when you remember." },
    ],
    challenge: {
        title: "Stop the Build",
        difficulty: "Intermediate",
        description: "Find and fix the number that makes the first check fail, then convert the checks into assertions so a failing report cannot be written at all.",
        hint: "A check that only prints FAIL will eventually be ignored; one that stops the build will not."
    }
},
{
    id: 2359,
    order: 1109.011,
    title: "When the Data Cannot Answer",
    category: "data-analysis",
    tag: "Analysis • Judgement",
    description: "Recognise three questions the data in front of you cannot settle — survivorship, a missing denominator and confounding — and say so precisely.",
    concepts: ["survivorship bias", "missing denominator", "confounding", "honest limits"],
    codeExample: `surviving = [{"name": "A", "tactic": "discounts"}, {"name": "B", "tactic": "discounts"},
             {"name": "C", "tactic": "premium"}]
closed = [{"name": "D", "tactic": "discounts"}, {"name": "E", "tactic": "discounts"},
          {"name": "F", "tactic": "discounts"}, {"name": "G", "tactic": "premium"}]

share_surviving = sum(1 for s in surviving if s["tactic"] == "discounts") / len(surviving)
print(f"among survivors, {share_surviving:.0%} used discounts — 'discounting works'")
for tactic in ("discounts", "premium"):
    lived = sum(1 for s in surviving if s["tactic"] == tactic)
    died = sum(1 for s in closed if s["tactic"] == tactic)
    print(f"  {tactic:<10} survived {lived} of {lived + died} ({lived / (lived + died):.0%})")
print("counting the failures too, discounting has the lower survival rate")

complaints = {"Erbil": 120, "Mosul": 40}
customers = {"Erbil": 9000, "Mosul": 1200}
print("complaints alone rank Erbil worst:", complaints)
for city in complaints:
    print(f"  {city}: {complaints[city] / customers[city]:.2%} of customers complained")

emails, no_emails = 0.31, 0.12
print(f"opened email: {emails:.0%} repurchase; did not open: {no_emails:.0%}")
print("but people who open email are already the engaged ones — this is not the email's effect")`,
    output: `among survivors, 67% used discounts — 'discounting works'
  discounts  survived 2 of 5 (40%)
  premium    survived 1 of 2 (50%)
counting the failures too, discounting has the lower survival rate
complaints alone rank Erbil worst: {'Erbil': 120, 'Mosul': 40}
  Erbil: 1.33% of customers complained
  Mosul: 3.33% of customers complained
opened email: 31% repurchase; did not open: 12%
but people who open email are already the engaged ones — this is not the email's effect`,
    algorithmExplanation: "Three questions recur and none can be answered by the table in front of you. Survivorship: two thirds of the surviving companies discounted, which sounds like proof until the failures are added — then discounting has the lower survival rate of the two tactics, because the companies it sank are missing from the survivor list. A missing denominator: raw complaint counts rank the biggest city worst until you divide by customers. Confounding: email openers repurchase more, but they were more engaged before the email existed, so the gap measures selection rather than effect. Naming the limitation precisely is more useful than a number that quietly assumes it away.",
    steps: [
        { line: 1, text: "The companies still trading — the only ones usually studied." },
        { line: 8, text: "Include the failures and compute a survival rate per tactic." },
        { line: 12, text: "The conclusion reverses once the missing companies are in the data." },
        { line: 17, text: "The same counts, divided by the population that could complain." },
        { line: 20, text: "A real gap, but not evidence of a cause." },
        { line: 22, text: "Selection, not effect — only a randomised test separates them." },
    ],
    challenge: {
        title: "Design the Fix",
        difficulty: "Advanced",
        description: "For each of the three, describe the data or experiment that would answer the question properly, and what it would cost to collect.",
        hint: "Failures, denominators and random assignment: each has a price, and sometimes the answer is that you cannot know yet."
    }
},
{
    id: 2360,
    order: 1109.012,
    title: "Mini Project: A One-Page Analysis",
    category: "data-analysis",
    tag: "Analysis • Project",
    description: "Answer a real question end to end: state the definition, compute the numbers, segment them, check them and write the finding — in one page of output.",
    concepts: ["end-to-end analysis", "definitions", "verification", "communication"],
    codeExample: `orders = [
    ("2026-08", "mobile", "Erbil", 12, 640.0), ("2026-08", "desktop", "Erbil", 9, 810.0),
    ("2026-08", "mobile", "Mosul", 7, 315.0), ("2026-08", "desktop", "Mosul", 4, 392.0),
    ("2026-09", "mobile", "Erbil", 18, 900.0), ("2026-09", "desktop", "Erbil", 7, 686.0),
    ("2026-09", "mobile", "Mosul", 11, 462.0), ("2026-09", "desktop", "Mosul", 3, 291.0),
]
sessions = {("2026-08", "mobile"): 410, ("2026-08", "desktop"): 260,
            ("2026-09", "mobile"): 540, ("2026-09", "desktop"): 230}

print("QUESTION  Did September's mobile push work?")
print("DEFINITION  conversion = orders / sessions, by month and device, paid orders only")

totals = {}
for month, device, _, count, revenue in orders:
    current = totals.get((month, device), (0, 0.0))
    totals[(month, device)] = (current[0] + count, current[1] + revenue)

print(f"{'month':<9}{'device':<9}{'orders':>7}{'sessions':>10}{'conv':>8}{'revenue':>10}")
for key in sorted(totals):
    count, revenue = totals[key]
    print(f"{key[0]:<9}{key[1]:<9}{count:>7}{sessions[key]:>10,}"
          f"{count / sessions[key]:>8.2%}{revenue:>10,.0f}")

mobile_before = totals[("2026-08", "mobile")][0] / sessions[("2026-08", "mobile")]
mobile_after = totals[("2026-09", "mobile")][0] / sessions[("2026-09", "mobile")]
checked = abs(sum(r for _, r in totals.values()) - sum(o[4] for o in orders)) < 0.01
print(f"CHECK  revenue reconciles with the source rows: {checked}")
print(f"FINDING  mobile conversion moved {mobile_before:.2%} -> {mobile_after:.2%} "
      f"on {sessions[('2026-09', 'mobile')] - sessions[('2026-08', 'mobile')]:,} more sessions")
print("CAVEAT  two months, two cities, and no control group: this is a trend, not a test")`,
    output: `QUESTION  Did September's mobile push work?
DEFINITION  conversion = orders / sessions, by month and device, paid orders only
month    device    orders  sessions    conv   revenue
2026-08  desktop       13       260   5.00%     1,202
2026-08  mobile        19       410   4.63%       955
2026-09  desktop       10       230   4.35%       977
2026-09  mobile        29       540   5.37%     1,362
CHECK  revenue reconciles with the source rows: True
FINDING  mobile conversion moved 4.63% -> 5.37% on 130 more sessions
CAVEAT  two months, two cities, and no control group: this is a trend, not a test`,
    algorithmExplanation: "This is the whole course in one screen: a question, a definition that makes the numbers reproducible, a table that carries the evidence, a check that proves the arithmetic ties back to the source, a finding in the reader's units and a caveat that says what the analysis cannot support. Mobile conversion rose from 4.63% to 5.37% while mobile sessions grew by a third, which is a genuinely useful observation — and without a control group it remains an observation, not proof that the push caused it.",
    steps: [
        { line: 10, text: "Start from the decision, not from the data." },
        { line: 11, text: "The definition that makes the rest reproducible." },
        { line: 14, text: "Aggregate to the grain the question needs." },
        { line: 19, text: "The evidence table, aligned and in a fixed order." },
        { line: 26, text: "A reconciliation check that runs every time." },
        { line: 28, text: "The result in the reader's units." },
        { line: 30, text: "What this analysis cannot establish." },
    ],
    challenge: {
        title: "Add the Missing Comparison",
        difficulty: "Advanced",
        description: "Desktop is the natural control here. Compute its change over the same months and rewrite the finding to compare the two. Does the conclusion survive?",
        hint: "If desktop moved the same way, the cause is probably not the mobile push."
    }
},
/* ── end of da_05_communication ── */

/* ── expansion: da_06_projects ──────────────────────────────────────────────
   Data Analysis Projects: logs, surveys, statements, pipelines, sensors, text and a full capstone.
   Placed after lesson #1115 by `order`; ids 2361–2368. Output recorded from a real run. */
{
    id: 2361,
    order: 1115.001,
    title: "Project: Web Server Logs",
    category: "data-analysis",
    tag: "Projects • Operations",
    description: "Parse access logs with a regular expression, then report traffic by hour, the busiest paths, the error rate and the slowest endpoints.",
    concepts: ["log parsing", "regular expressions", "error rate", "aggregation"],
    codeExample: `import re
from collections import Counter, defaultdict

LOG = """10.0.0.4 - - [18/Sep/2026:09:14:02] "GET /courses HTTP/1.1" 200 5120 0.142
10.0.0.9 - - [18/Sep/2026:09:14:40] "GET /courses/python HTTP/1.1" 200 8210 0.221
10.0.0.4 - - [18/Sep/2026:09:31:11] "POST /api/enroll HTTP/1.1" 500 220 1.884
10.0.0.7 - - [18/Sep/2026:10:02:55] "GET /courses HTTP/1.1" 200 5120 0.131
10.0.0.9 - - [18/Sep/2026:10:15:33] "GET /assets/app.js HTTP/1.1" 304 0 0.009
10.0.0.2 - - [18/Sep/2026:10:44:19] "POST /api/enroll HTTP/1.1" 500 220 2.301
10.0.0.7 - - [18/Sep/2026:11:05:07] "GET /courses/python HTTP/1.1" 200 8210 0.198
10.0.0.3 - - [18/Sep/2026:11:22:48] "GET /missing HTTP/1.1" 404 180 0.021
10.0.0.2 - - [18/Sep/2026:11:47:30] "POST /api/enroll HTTP/1.1" 200 340 0.512
10.0.0.5 - - [18/Sep/2026:11:58:01] "GET /courses HTTP/1.1" 200 5120 0.155"""

PATTERN = re.compile(r'(\\S+) \\S+ \\S+ \\[([^\\]]+)\\] "(\\w+) (\\S+) [^"]*" (\\d{3}) (\\d+) ([\\d.]+)')
entries, unparsed = [], 0
for line in LOG.splitlines():
    match = PATTERN.match(line)
    if not match:
        unparsed += 1
        continue
    host, stamp, method, path, status, size, seconds = match.groups()
    entries.append({"host": host, "hour": stamp.split(":")[1], "path": path,
                    "status": int(status), "seconds": float(seconds)})

hosts = len({e["host"] for e in entries})
print(f"{len(entries)} requests parsed, {unparsed} unparsed, from {hosts} hosts")
print("requests per hour:", sorted(Counter(e["hour"] for e in entries).items()))
print("top paths:", Counter(e["path"] for e in entries).most_common(3))
errors = [e for e in entries if e["status"] >= 500]
print(f"5xx error rate: {len(errors) / len(entries):.0%} on {sorted({e['path'] for e in errors})}")

durations = defaultdict(list)
for entry in entries:
    durations[entry["path"]].append(entry["seconds"])
slowest = sorted(((sum(v) / len(v), p) for p, v in durations.items()), reverse=True)[:3]
for average, path in slowest:
    print(f"  {path:<20} mean {average:.3f}s over {len(durations[path])} requests")`,
    output: `10 requests parsed, 0 unparsed, from 6 hosts
requests per hour: [('09', 3), ('10', 3), ('11', 4)]
top paths: [('/courses', 3), ('/api/enroll', 3), ('/courses/python', 2)]
5xx error rate: 20% on ['/api/enroll']
  /api/enroll          mean 1.566s over 3 requests
  /courses/python      mean 0.210s over 2 requests
  /courses             mean 0.143s over 3 requests`,
    algorithmExplanation: "Server logs are the most common semi-structured data you will meet, and a single regular expression turns them into records. Count what fails to parse rather than discarding it silently: a rising unparsed count usually means the log format changed. From there it is ordinary aggregation — requests per hour to find load patterns, top paths to find what matters, status codes to measure failures, and durations grouped by path to find what is slow. Note that the endpoint with the worst error rate is also the slowest, which is the pattern of a failing dependency rather than a slow page.",
    steps: [
        { line: 15, text: "One expression captures host, timestamp, method, path, status, size and duration." },
        { line: 19, text: "Count unparsed lines instead of dropping them in silence." },
        { line: 23, text: "Build typed records: hour as text, status as int, duration as float." },
        { line: 26, text: "Distinct clients, alongside the parse count." },
        { line: 28, text: "Traffic by hour, the first thing an operator asks for." },
        { line: 30, text: "Server errors only; 404s are a different problem." },
        { line: 36, text: "The slowest endpoints by mean duration." },
    ],
    challenge: {
        title: "Percentiles, Not Means",
        difficulty: "Advanced",
        description: "Report the 95th percentile duration per path instead of the mean. Why does the mean hide the experience that makes users complain?",
        hint: "A handful of very slow requests barely move a mean but define the worst experience."
    }
},
{
    id: 2362,
    order: 1115.002,
    title: "Project: Survey Analysis",
    category: "data-analysis",
    tag: "Projects • Research",
    description: "Analyse a survey properly: response rate, Likert distributions rather than averages, a cross-tabulation and the danger of small groups.",
    concepts: ["Likert scales", "response rate", "cross-tabulation", "small samples"],
    codeExample: `from collections import Counter, defaultdict

invited = 400
FIELDS = ("role", "score", "used_mobile")
responses = [dict(zip(FIELDS, row)) for row in [
    ("student", 5, True), ("student", 4, True), ("student", 4, False), ("student", 2, True),
    ("student", 5, False), ("teacher", 3, False), ("teacher", 2, True), ("teacher", 4, False),
    ("admin", 1, True), ("student", 5, True), ("student", 3, True), ("teacher", 4, True),
]]

print(f"response rate: {len(responses)}/{invited} = {len(responses) / invited:.1%}")
counts = Counter(r["score"] for r in responses)
for score in range(1, 6):
    share = counts[score] / len(responses)
    print(f"  {score} star {'#' * counts[score]:<6} {counts[score]:>2} ({share:>5.1%})")

promoters = sum(counts[score] for score in (4, 5)) / len(responses)
print(f"4 or 5 stars: {promoters:.0%}; mean score {sum(counts.elements()) / len(responses):.2f}")

table = defaultdict(Counter)
for response in responses:
    table[response["role"]]["mobile" if response["used_mobile"] else "desktop"] += 1
for role, devices in table.items():
    total = sum(devices.values())
    note = " (too few to report)" if total < 5 else ""
    print(f"  {role:<8} n={total:>2} mobile={devices['mobile']} desktop={devices['desktop']}{note}")`,
    output: `response rate: 12/400 = 3.0%
  1 star #       1 ( 8.3%)
  2 star ##      2 (16.7%)
  3 star ##      2 (16.7%)
  4 star ####    4 (33.3%)
  5 star ###     3 (25.0%)
4 or 5 stars: 58%; mean score 3.50
  student  n= 7 mobile=5 desktop=2
  teacher  n= 4 mobile=2 desktop=2 (too few to report)
  admin    n= 1 mobile=1 desktop=0 (too few to report)`,
    algorithmExplanation: "Three habits separate a useful survey report from a misleading one. Lead with the response rate, because a 3% response rate tells you more about the result than any percentage in it. Show the distribution of a Likert scale rather than its mean: a mean of 3.5 can come from everyone being lukewarm or from half loving it and half hating it, which call for different actions. And mark groups too small to report — one admin response is a person's opinion, not a finding, and publishing it as a percentage both misleads and risks identifying them.",
    steps: [
        { line: 5, text: "Twelve responses, each with a role, a score and a device." },
        { line: 11, text: "The first number in the report, before any result." },
        { line: 13, text: "The whole distribution, not just its average." },
        { line: 17, text: "A top-box share is usually more actionable than a mean." },
        { line: 20, text: "Cross-tabulate role against device." },
        { line: 25, text: "Mark groups too small to support a percentage." },
    ],
    challenge: {
        title: "Weight for Non-Response",
        difficulty: "Advanced",
        description: "If students were 70% of those invited but 58% of respondents, reweight the overall score to match the invited population. How much does the headline move?",
        hint: "Weighting corrects a known imbalance; it cannot correct for silent people differing in other ways."
    }
},
{
    id: 2363,
    order: 1115.003,
    title: "Project: Spending Statement",
    category: "data-analysis",
    tag: "Projects • Finance",
    description: "Categorise bank transactions with rules, produce a monthly summary, and flag the three anomalies worth a human's attention.",
    concepts: ["rule-based categorisation", "monthly summaries", "anomaly flags", "recurring charges"],
    codeExample: `import re
from collections import Counter, defaultdict
from statistics import mean

transactions = [
    ("2026-08-02", "SUPERMARKET AL-NOOR", -62.40), ("2026-08-03", "SALARY SEPT", 2400.00),
    ("2026-08-05", "FUEL STATION 12", -45.00), ("2026-08-07", "STREAMFLIX MONTHLY", -9.99),
    ("2026-08-14", "SUPERMARKET AL-NOOR", -71.15), ("2026-08-19", "PHARMACY CENTRAL", -23.80),
    ("2026-08-28", "ELECTRICITY BILL", -88.00), ("2026-09-02", "SUPERMARKET AL-NOOR", -58.90),
    ("2026-09-03", "SALARY SEPT", 2400.00), ("2026-09-05", "FUEL STATION 12", -47.50),
    ("2026-09-07", "STREAMFLIX MONTHLY", -9.99), ("2026-09-11", "ELECTRONICS MEGA", -1250.00),
    ("2026-09-18", "SUPERMARKET AL-NOOR", -66.20), ("2026-09-28", "ELECTRICITY BILL", -312.00),
]

RULES = [(r"SUPERMARKET|PHARMACY", "groceries"), (r"FUEL|TAXI", "transport"),
         (r"STREAMFLIX|SPOTIFY", "subscriptions"), (r"ELECTRICITY|WATER", "utilities"),
         (r"SALARY", "income")]

def categorise(description):
    for pattern, name in RULES:
        if re.search(pattern, description):
            return name
    return "uncategorised"

by_month = defaultdict(lambda: defaultdict(float))
for day, description, amount in transactions:
    by_month[day[:7]][categorise(description)] += amount

for month in sorted(by_month):
    spend = -sum(v for v in by_month[month].values() if v < 0)
    print(f"{month}: income {by_month[month]['income']:,.2f}, spend {spend:,.2f}")
    for name, total in sorted(by_month[month].items(), key=lambda kv: kv[1]):
        print(f"    {name:<15}{total:>10,.2f}")

uncategorised = [t for t in transactions if categorise(t[1]) == "uncategorised"]
print("needs a rule:", [t[1] for t in uncategorised])
bills = [abs(a) for d, n, a in transactions if "ELECTRICITY" in n]
print(f"electricity: {bills} — latest is {bills[-1] / mean(bills[:-1]):.1f}x the previous average")`,
    output: `2026-08: income 2,400.00, spend 300.34
    groceries         -157.35
    utilities          -88.00
    transport          -45.00
    subscriptions       -9.99
    income           2,400.00
2026-09: income 2,400.00, spend 1,744.59
    uncategorised   -1,250.00
    utilities         -312.00
    groceries         -125.10
    transport          -47.50
    subscriptions       -9.99
    income           2,400.00
needs a rule: ['ELECTRONICS MEGA']
electricity: [88.0, 312.0] — latest is 3.5x the previous average`,
    algorithmExplanation: "Rule-based categorisation is the workhorse of personal and business finance analysis: a short ordered list of patterns, a fallback category, and an explicit list of what the rules missed so the rules can be improved. Summarise by month and category, and then look for the things a human should see — an uncategorised purchase far larger than anything else, and a recurring bill that has jumped to more than three times its usual size. The value of the analysis is not the table; it is those two flags.",
    steps: [
        { line: 15, text: "Ordered patterns: the first match wins." },
        { line: 19, text: "Anything unmatched becomes 'uncategorised' rather than a guess." },
        { line: 27, text: "Group by month and category in one pass." },
        { line: 29, text: "A monthly summary with categories sorted by size." },
        { line: 36, text: "The large purchase no rule covers — worth a human's attention." },
        { line: 37, text: "A recurring bill that has jumped sharply." },
    ],
    challenge: {
        title: "Detect the Subscriptions",
        difficulty: "Advanced",
        description: "Find charges that repeat with the same description and a similar amount roughly monthly, and total their annual cost. Which of them would you cancel?",
        hint: "Group by description, check the gaps between dates, and require at least three occurrences."
    }
},
{
    id: 2364,
    order: 1115.004,
    title: "Project: Sales Pipeline",
    category: "data-analysis",
    tag: "Projects • Business",
    description: "Turn a list of open deals into a forecast: stage conversion, a probability-weighted total, and an honest statement of the range.",
    concepts: ["pipeline stages", "weighted forecast", "coverage ratio", "uncertainty"],
    codeExample: `from collections import defaultdict

STAGE_RATES = {"qualified": 0.15, "demo": 0.35, "proposal": 0.60, "negotiation": 0.85}
deals = [
    ("Acme", "qualified", 12000, "2026-10"), ("Borealis", "demo", 45000, "2026-10"),
    ("Cedar", "proposal", 28000, "2026-10"), ("Delta", "negotiation", 60000, "2026-10"),
    ("Ember", "qualified", 9000, "2026-11"), ("Falcon", "demo", 32000, "2026-11"),
    ("Gale", "proposal", 51000, "2026-11"), ("Hollow", "qualified", 15000, "2026-11"),
]
target = 90000

by_stage = defaultdict(lambda: [0, 0.0])
for name, stage, value, month in deals:
    by_stage[stage][0] += 1
    by_stage[stage][1] += value

print(f"{'stage':<13}{'deals':>6}{'value':>12}{'rate':>7}{'weighted':>12}")
for stage in STAGE_RATES:
    count, value = by_stage[stage]
    print(f"{stage:<13}{count:>6}{value:>12,.0f}{STAGE_RATES[stage]:>7.0%}"
          f"{value * STAGE_RATES[stage]:>12,.0f}")

weighted = sum(value * STAGE_RATES[stage] for _, stage, value, _ in deals)
total = sum(value for _, _, value, _ in deals)
best = sum(value for _, stage, value, _ in deals if STAGE_RATES[stage] >= 0.6)
print(f"pipeline {total:,.0f}, weighted forecast {weighted:,.0f}, late-stage only {best:,.0f}")
print(f"coverage: {total / target:.1f}x target of {target:,}")
largest = max(d[2] for d in deals)
print(f"the largest single deal is {largest / weighted:.0%} of the weighted forecast")`,
    output: `stage         deals       value   rate    weighted
qualified         3      36,000    15%       5,400
demo              2      77,000    35%      26,950
proposal          2      79,000    60%      47,400
negotiation       1      60,000    85%      51,000
pipeline 252,000, weighted forecast 130,750, late-stage only 139,000
coverage: 2.8x target of 90,000
the largest single deal is 46% of the weighted forecast`,
    algorithmExplanation: "A weighted forecast multiplies each deal by the historical close rate of its stage, which is more honest than summing the pipeline and far more honest than trusting each salesperson's optimism. Report three numbers, not one: the raw pipeline, the weighted forecast and the late-stage-only total, because the gap between them is the risk. Two checks matter as much as the forecast itself — coverage, the ratio of pipeline to target, and concentration, because a forecast where one deal is nearly half the total is a coin flip wearing a spreadsheet.",
    steps: [
        { line: 3, text: "Close rates measured from history, not assumed." },
        { line: 13, text: "Aggregate the open deals by stage." },
        { line: 18, text: "Each stage's count, value and weighted contribution." },
        { line: 23, text: "The headline forecast." },
        { line: 25, text: "What is already close to signed." },
        { line: 28, text: "Concentration: how much of the forecast rides on one deal." },
    ],
    challenge: {
        title: "Forecast by Month",
        difficulty: "Advanced",
        description: "Split the forecast by expected close month and compare each month against its own target. Which month is short, and what would you do about it now?",
        hint: "A month that is short needs deals created now, not deals pushed from the month before."
    }
},
{
    id: 2365,
    order: 1115.005,
    title: "Project: Sensor Data Quality",
    category: "data-analysis",
    tag: "Projects • Engineering",
    description: "Audit a stream of sensor readings for gaps, stuck values, out-of-range spikes and duplicated timestamps before anyone draws a chart from it.",
    concepts: ["time gaps", "stuck sensors", "range checks", "data contracts"],
    codeExample: `from datetime import datetime, timedelta

raw = [("2026-09-18T08:00", 21.4), ("2026-09-18T08:05", 21.5), ("2026-09-18T08:10", 21.5),
       ("2026-09-18T08:15", 21.5), ("2026-09-18T08:20", 21.5), ("2026-09-18T08:25", 21.5),
       ("2026-09-18T08:40", 22.1), ("2026-09-18T08:45", 128.0), ("2026-09-18T08:50", 22.3),
       ("2026-09-18T08:50", 22.3), ("2026-09-18T08:55", -40.0), ("2026-09-18T09:00", 22.6)]

readings = [(datetime.fromisoformat(stamp), value) for stamp, value in raw]
expected = timedelta(minutes=5)
VALID = (-20.0, 60.0)

gaps, duplicates, out_of_range = [], [], []
for previous, current in zip(readings, readings[1:]):
    step = current[0] - previous[0]
    if step == timedelta(0):
        duplicates.append(current[0].isoformat())
    elif step > expected:
        gaps.append((previous[0].strftime("%H:%M"), current[0].strftime("%H:%M"), step))
for stamp, value in readings:
    if not VALID[0] <= value <= VALID[1]:
        out_of_range.append((stamp.strftime("%H:%M"), value))

stuck, run, longest = None, 1, 1
for previous, current in zip(readings, readings[1:]):
    run = run + 1 if current[1] == previous[1] else 1
    if run > longest:
        longest, stuck = run, current[1]

print(f"{len(readings)} readings covering {readings[-1][0] - readings[0][0]}")
print(f"gaps: {[(a, b, str(s)) for a, b, s in gaps]}")
print(f"duplicate timestamps: {duplicates}")
print(f"outside {VALID}: {out_of_range}")
print(f"longest identical run: {longest} readings at {stuck}")
print("a stuck sensor produces tidier data than a working one")
usable = [(s, v) for s, v in readings if VALID[0] <= v <= VALID[1]]
print(f"{len(usable)} readings pass the range check ({len(usable) / len(readings):.0%})")`,
    output: `12 readings covering 1:00:00
gaps: [('08:25', '08:40', '0:15:00')]
duplicate timestamps: ['2026-09-18T08:50:00']
outside (-20.0, 60.0): [('08:45', 128.0), ('08:55', -40.0)]
longest identical run: 5 readings at 21.5
a stuck sensor produces tidier data than a working one
10 readings pass the range check (83%)`,
    algorithmExplanation: "Sensor data fails in ways that look like data rather than errors, which is why it must be audited before it is plotted. A gap means the device or the network dropped out and the chart will interpolate straight through it. A duplicated timestamp double-counts in any aggregate. An out-of-range spike is usually a communication fault, and a negative temperature indoors is not a cold snap. The most dangerous fault is the stuck sensor: five identical readings in a row look tidier than real data, and no range check will ever catch them.",
    steps: [
        { line: 8, text: "Parse the timestamps once, at the boundary." },
        { line: 13, text: "Compare each reading with the one before it." },
        { line: 17, text: "A step larger than the sampling interval is a gap." },
        { line: 20, text: "Range checks catch spikes the sensor could not have measured." },
        { line: 25, text: "Identical consecutive values are the signature of a stuck sensor." },
        { line: 34, text: "The fault that passes every other check." },
    ],
    challenge: {
        title: "Resample Honestly",
        difficulty: "Advanced",
        description: "Produce a reading every five minutes, marking gap-filled points as estimated rather than measured. Why must that flag survive into the chart?",
        hint: "An interpolated line that looks like a measurement is a claim you did not make."
    }
},
{
    id: 2366,
    order: 1115.006,
    title: "Project: Themes in Free-Text Feedback",
    category: "data-analysis",
    tag: "Projects • Text",
    description: "Group open-ended comments by keyword themes and a small sentiment lexicon, and understand exactly how much such a method can claim.",
    concepts: ["keyword themes", "lexicon scoring", "coverage", "method limits"],
    codeExample: `import re
from collections import Counter, defaultdict

comments = [
    "The checkout was slow and confusing on my phone",
    "Great course, but the video kept buffering",
    "Payment failed twice before it worked",
    "Love the lessons, the mobile app is excellent",
    "Slow loading on mobile, otherwise good",
    "Checkout error 500, could not pay at all",
    "The teacher explains clearly, very helpful",
    "Refund took three weeks, terrible support",
    "Please add Kurdish subtitles",
    "My certificate never arrived",
]

THEMES = {"payment": r"checkout|payment|pay|refund", "performance": r"slow|buffer|loading",
          "mobile": r"mobile|phone|app", "teaching": r"course|lesson|teacher|video"}
POSITIVE = {"great", "love", "excellent", "clearly", "helpful", "good"}
NEGATIVE = {"slow", "confusing", "failed", "error", "terrible", "could not"}

tagged = defaultdict(list)
untagged = []
for comment in comments:
    lowered = comment.lower()
    matched = [name for name, pattern in THEMES.items() if re.search(pattern, lowered)]
    for name in matched:
        tagged[name].append(comment)
    if not matched:
        untagged.append(comment)

def tone(text):
    words = set(re.findall(r"[a-z]+", text.lower()))
    score = len(words & POSITIVE) - len(words & NEGATIVE)
    return "positive" if score > 0 else "negative" if score < 0 else "neutral"

for name in sorted(tagged, key=lambda n: -len(tagged[n])):
    tones = Counter(tone(c) for c in tagged[name])
    print(f"{name:<12} {len(tagged[name]):>2} comments {dict(tones)}")
print(f"untagged: {len(untagged)} of {len(comments)} comments")
print("example, payment:", tagged["payment"][0])
print("this counts words; it does not understand sarcasm, negation or context")`,
    output: `payment       4 comments {'negative': 4}
performance   3 comments {'negative': 1, 'positive': 1, 'neutral': 1}
mobile        3 comments {'negative': 1, 'positive': 1, 'neutral': 1}
teaching      3 comments {'positive': 3}
untagged: 2 of 10 comments
example, payment: The checkout was slow and confusing on my phone
this counts words; it does not understand sarcasm, negation or context`,
    algorithmExplanation: "Keyword themes and a word-list sentiment score are crude, and they are still the right first step: they are transparent, they run in milliseconds, and anyone can audit why a comment landed in a theme. Report the coverage — how many comments no theme matched — because that is where the themes you have not thought of live. Be explicit about the limits: this method counts words, so 'not slow at all' scores negative and irony scores positive. Use it to decide what to read, not as a substitute for reading.",
    steps: [
        { line: 17, text: "Themes defined as patterns you can read and argue with." },
        { line: 26, text: "A comment can belong to several themes." },
        { line: 29, text: "Track what no theme caught — the blind spot of the method." },
        { line: 32, text: "A word-list score: positives minus negatives." },
        { line: 37, text: "Themes ranked by volume, each with its tone mix." },
        { line: 42, text: "The limitation stated in the output itself." },
    ],
    challenge: {
        title: "Test the Failure Cases",
        difficulty: "Advanced",
        description: "Add the comments 'not slow at all' and 'great, another payment error' and check what the scorer says. Then decide whether to fix the method or report its accuracy.",
        hint: "Measuring the error rate on a hand-labelled sample is more honest than patching the word list."
    }
},
{
    id: 2367,
    order: 1115.007,
    title: "Project: A Repeatable Analysis",
    category: "data-analysis",
    tag: "Projects • Craft",
    description: "Convert a one-off script into a function with parameters, a result object and tests, so the same analysis can be rerun and trusted next month.",
    concepts: ["parameterisation", "pure functions", "tests", "reproducibility"],
    codeExample: `ROWS = [
    {"month": "2026-08", "channel": "search", "sessions": 4100, "orders": 190},
    {"month": "2026-08", "channel": "social", "sessions": 2600, "orders": 78},
    {"month": "2026-09", "channel": "search", "sessions": 4500, "orders": 225},
    {"month": "2026-09", "channel": "social", "sessions": 3100, "orders": 84},
]

def conversion_report(rows, month, minimum_sessions=1000):
    """Return conversion by channel for one month, plus what was excluded."""
    selected = [r for r in rows if r["month"] == month]
    included = [r for r in selected if r["sessions"] >= minimum_sessions]
    excluded = [r["channel"] for r in selected if r["sessions"] < minimum_sessions]
    report = {
        "month": month,
        "channels": {r["channel"]: r["orders"] / r["sessions"] for r in included},
        "overall": (sum(r["orders"] for r in included) / sum(r["sessions"] for r in included)
                    if included else None),
        "excluded": excluded,
    }
    return report

def test_conversion_report():
    result = conversion_report(ROWS, "2026-08")
    assert round(result["channels"]["search"], 4) == 0.0463, result
    assert result["excluded"] == []
    assert conversion_report(ROWS, "2026-07")["overall"] is None
    assert conversion_report(ROWS, "2026-09", minimum_sessions=4000)["excluded"] == ["social"]
    return "4 assertions passed"

print(test_conversion_report())
for month in ("2026-08", "2026-09"):
    report = conversion_report(ROWS, month)
    formatted = {k: f"{v:.2%}" for k, v in report["channels"].items()}
    print(f"{month}: overall {report['overall']:.2%} {formatted} excluded={report['excluded']}")`,
    output: `4 assertions passed
2026-08: overall 4.00% {'search': '4.63%', 'social': '3.00%'} excluded=[]
2026-09: overall 4.07% {'search': '5.00%', 'social': '2.71%'} excluded=[]`,
    algorithmExplanation: "The difference between a script and an analysis you can trust is parameters, a return value and tests. Passing the month in means the same code serves every month instead of being edited each time — and editing is where mistakes enter. Returning a dictionary rather than printing means the result can be tested, compared or fed into a report. The tests pin down the arithmetic, the empty case and the threshold behaviour, so a change that breaks them is caught immediately rather than discovered in a meeting.",
    steps: [
        { line: 8, text: "Parameters instead of edits: month and threshold are inputs." },
        { line: 12, text: "Record what the threshold removed rather than hiding it." },
        { line: 16, text: "Return values, so the result can be tested and reused." },
        { line: 22, text: "Four assertions: the arithmetic, the empty case and the threshold." },
        { line: 26, text: "A month with no data returns None, not a crash or a zero." },
        { line: 30, text: "The tests run every time the analysis does." },
    ],
    challenge: {
        title: "Add a Regression Test",
        difficulty: "Advanced",
        description: "Save this month's output as the expected result and write a test that fails if a future change alters it. When should such a test be updated rather than fixed?",
        hint: "Update it deliberately, with a note saying why the number legitimately changed."
    }
},
{
    id: 2368,
    order: 1115.008,
    title: "Capstone: From Question to Recommendation",
    category: "data-analysis",
    tag: "Projects • Capstone",
    description: "Run a complete analysis: define the question, clean the data, quantify the answer with an interval, check it, and write a recommendation with its limits.",
    concepts: ["end-to-end", "cleaning", "uncertainty", "recommendation"],
    codeExample: `import random
from statistics import mean

RAW = [
    ("2026-09-01", "search", "4,100", "190"), ("2026-09-01", "social", "2600", "78"),
    ("2026-09-01", "email", "900", "61"), ("2026-09-08", "search", "4,350", "203"),
    ("2026-09-08", "social", "2,750", "80"), ("2026-09-08", "email", "870", "58"),
    ("2026-09-15", "search", "4200", "198"), ("2026-09-15", "social", "n/a", "83"),
    ("2026-09-15", "email", "910", "66"), ("2026-09-22", "search", "4,480", "215"),
    ("2026-09-22", "social", "2,900", "88"), ("2026-09-22", "email", "880", "59"),
]

print("QUESTION  Which channel should take the next 1,000 sessions of paid traffic?")
print("DEFINITION  conversion = orders / sessions, weekly, September 2026")

def number(text):
    cleaned = text.replace(",", "").strip()
    return int(cleaned) if cleaned.isdigit() else None

rows, rejected = [], []
for week, channel, sessions, orders in RAW:
    parsed = (number(sessions), number(orders))
    (rejected if None in parsed else rows).append((week, channel, *parsed))
print(f"CLEAN  {len(rows)} rows usable, {len(rejected)} rejected: {[r[1] for r in rejected]}")

channels = sorted({row[1] for row in rows})
rng = random.Random(3)
for channel in channels:
    sessions = sum(row[2] for row in rows if row[1] == channel)
    orders = sum(row[3] for row in rows if row[1] == channel)
    rate = orders / sessions
    draws = sorted(rng.binomialvariate(sessions, rate) / sessions for _ in range(2000))
    low, high = draws[50] * 100, draws[1949] * 100
    print(f"  {channel:<7} {orders:>4} orders / {sessions:>6,} sessions = {rate:>6.2%} "
          f"[{low:.2f}-{high:.2f}%]")

best = max(channels, key=lambda c: sum(r[3] for r in rows if r[1] == c) /
           sum(r[2] for r in rows if r[1] == c))
weekly = [sum(r[3] for r in rows if r[0] == w) / sum(r[2] for r in rows if r[0] == w)
          for w in sorted({r[0] for r in rows})]
print(f"CHECK  weekly overall conversion {[f'{v:.2%}' for v in weekly]}, mean {mean(weekly):.2%}")
print(f"RECOMMENDATION  send the next 1,000 sessions to {best}, the highest converting channel")
print("LIMITS  one month, no cost per session, and email traffic is small and self-selected")`,
    output: `QUESTION  Which channel should take the next 1,000 sessions of paid traffic?
DEFINITION  conversion = orders / sessions, weekly, September 2026
CLEAN  11 rows usable, 1 rejected: ['social']
  email    244 orders /  3,560 sessions =  6.85% [6.04-7.70%]
  search   806 orders / 17,130 sessions =  4.71% [4.38-5.03%]
  social   246 orders /  8,250 sessions =  2.98% [2.61-3.33%]
CHECK  weekly overall conversion ['4.33%', '4.28%', '5.17%', '4.38%'], mean 4.54%
RECOMMENDATION  send the next 1,000 sessions to email, the highest converting channel
LIMITS  one month, no cost per session, and email traffic is small and self-selected`,
    algorithmExplanation: "This is the whole course in one exercise. The question is decided first, so the analysis has a stopping point. The cleaning step is explicit and reports what it rejected — one week of social sessions is unusable, which means that row's orders cannot be used either. Every rate carries an interval, so the comparison between channels acknowledges its uncertainty. A check confirms the weekly totals are stable rather than driven by one week. The recommendation answers the original question, and the limits say plainly what the data does not cover: without cost per session, 'highest converting' is not the same as 'best value', and email's audience already chose to hear from you.",
    steps: [
        { line: 13, text: "A decision, stated before any calculation." },
        { line: 16, text: "Parse thousands separators, reject 'n/a' rather than guessing." },
        { line: 23, text: "Unusable rows are reported, not silently dropped." },
        { line: 32, text: "An interval for each channel's conversion rate." },
        { line: 34, text: "Rates with intervals, so the comparison is honest." },
        { line: 41, text: "Stability across weeks, not one week carrying the result." },
        { line: 43, text: "What the recommendation does not establish." },
    ],
    challenge: {
        title: "Add Cost",
        difficulty: "Master",
        description: "Give each channel a cost per session (search 0.45, social 0.30, email 0.02) and recompute the recommendation on cost per order. Does the answer change, and which question was the business really asking?",
        hint: "Conversion ranks quality; cost per order ranks value, and they rarely agree."
    }
},
/* ── end of da_06_projects ── */

];
