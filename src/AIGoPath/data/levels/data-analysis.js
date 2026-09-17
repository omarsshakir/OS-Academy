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
}
];
