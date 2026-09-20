/* ============================================================
   AlgoPath level data — Concept Clarity (AI)
   ------------------------------------------------------------
   Concept Clarity for Artificial Intelligence: a concept library, not a course.
   Every level is a short, SELF-CONTAINED example of exactly one
   idea, with nothing carried over from the level before it and
   nothing left dangling for the level after it. A learner who
   does not understand one concept can open that concept alone
   and read it, without working through anything numbered below.

   These levels are never locked (data/lesson-order.js lists this
   track in CLARITY_TRACKS). There is no `newLines` field on
   purpose: the UI's "new vs. old code" highlighting does not
   apply when nothing is ever old.

   56 levels, ids 3001-3056. Every codeExample runs on its
   own, top to bottom, on the standard library alone; `output` is
   the real, verified stdout of running that exact code.
   ============================================================ */

export default [

{
  id: 3001,
  title: "Artificial Intelligence",
  category: "ai-clarity",
  tag: "Clarity 1 • Artificial Intelligence",
  description: "A program that decides from rules a person wrote, versus one that decides from patterns found in data.",
  concepts: ["rules", "learning", "decision"],
  codeExample: `# Rule-based: a person wrote the threshold.
def by_rule(minutes):
    return "late" if minutes > 10 else "on time"

# Learned: the threshold came from past data.
past = [(2, "on time"), (5, "on time"), (9, "on time"), (14, "late"), (20, "late")]
latest_on_time = max(m for m, label in past if label == "on time")
threshold = latest_on_time

def by_learning(minutes):
    return "late" if minutes > threshold else "on time"

print("rule threshold:   ", 10)
print("learned threshold:", threshold)
print("10 minutes ->", by_rule(10), "(rule) /", by_learning(10), "(learned)")`,
  output: `rule threshold:    10
learned threshold: 9
10 minutes -> on time (rule) / late (learned)`,
  algorithmExplanation: "Artificial intelligence, in the sense this course uses, is a program whose behaviour comes from data rather than from rules someone typed out. Both functions here answer the same question; only the source of the threshold differs. The rule was chosen by a person, the learned one was derived from examples. That is the whole distinction, and everything else in the course is a more capable way of deriving it.",
  steps: [
    { line: 2, text: "A human picked 10. Change it and you have changed the program." },
    { line: 6, text: "Five past observations, each with the answer attached." },
    { line: 7, text: "The threshold is derived from the data, not typed in." },
    { line: 15, text: "The same input, two thresholds, two different answers." },
  ],
  challenge: {
    title: "Change the Data",
    difficulty: "Beginner",
    description: "Add (11, \"on time\") to the past data and rerun. The rule answer does not move; the learned answer does. Which behaviour do you want when the world changes?",
    hint: "That difference is the reason to learn from data at all."
  }
},

{
  id: 3002,
  title: "Machine Learning",
  category: "ai-clarity",
  tag: "Clarity 2 • Machine Learning",
  description: "Fitting a rule to examples, then applying that rule to an example the program has never seen.",
  concepts: ["fitting", "prediction", "examples"],
  codeExample: `# Examples: hours studied -> exam score.
hours  = [1, 2, 3, 4, 5]
scores = [52, 58, 66, 71, 78]

# Fit the simplest possible rule: score = a + b * hours.
n = len(hours)
mean_h = sum(hours) / n
mean_s = sum(scores) / n
b = sum((h - mean_h) * (s - mean_s) for h, s in zip(hours, scores)) / \\
    sum((h - mean_h) ** 2 for h in hours)
a = mean_s - b * mean_h

print(f"learned rule: score = {a:.1f} + {b:.1f} * hours")
print("prediction for 6 hours:", round(a + b * 6, 1))`,
  output: `learned rule: score = 45.5 + 6.5 * hours
prediction for 6 hours: 84.5`,
  algorithmExplanation: "Machine learning is this loop: take examples where the answer is known, find the rule that fits them best, then use that rule on a new case. Here the rule is a straight line and 'best' means the smallest squared error, but the shape never changes — a model is fitted to data and then asked about something it has not seen. Six hours was never in the data; the prediction comes from the rule, not from a lookup.",
  steps: [
    { line: 2, text: "The inputs the program learns from." },
    { line: 3, text: "The known answers that go with them." },
    { line: 9, text: "Fitting: computing the slope that best matches the examples." },
    { line: 14, text: "Applying the rule to a case that was never in the data." },
  ],
  challenge: {
    title: "Predict Backwards",
    difficulty: "Beginner",
    description: "Use the same rule to answer 'how many hours for a score of 85?' by solving for hours instead of score.",
    hint: "Rearrange score = a + b * hours; a fitted rule works in either direction."
  }
},

{
  id: 3003,
  title: "Dataset",
  category: "ai-clarity",
  tag: "Clarity 3 • Dataset",
  description: "A table of examples: one row per thing observed, one column per thing recorded.",
  concepts: ["rows", "columns", "examples"],
  codeExample: `dataset = [
    {"weight_g": 150, "colour": "red",    "fruit": "apple"},
    {"weight_g": 170, "colour": "red",    "fruit": "apple"},
    {"weight_g": 120, "colour": "yellow", "fruit": "lemon"},
    {"weight_g": 130, "colour": "yellow", "fruit": "lemon"},
]

print("rows:   ", len(dataset))
print("columns:", list(dataset[0]))
print("one row:", dataset[0])
print("the weight column:", [row["weight_g"] for row in dataset])`,
  output: `rows:    4
columns: ['weight_g', 'colour', 'fruit']
one row: {'weight_g': 150, 'colour': 'red', 'fruit': 'apple'}
the weight column: [150, 170, 120, 130]`,
  algorithmExplanation: "A dataset is the raw material of every model in this course, and it is just a table. Each row is one observation — one fruit that was actually weighed. Each column is one property recorded about every observation. Almost every later idea is a statement about rows (how many, how representative) or about columns (which ones the model may look at, which one it must predict).",
  steps: [
    { line: 1, text: "Four rows, each one complete observation." },
    { line: 2, text: "One row: three columns recorded about one fruit." },
    { line: 9, text: "The column names are the same for every row." },
    { line: 11, text: "A column read across all rows." },
  ],
  challenge: {
    title: "Add a Row",
    difficulty: "Beginner",
    description: "Add a 140g green fruit called 'pear' and print the row count and the colour column. What has to be true of a new row for the table to stay usable?",
    hint: "Every row needs the same columns, or the model cannot read it."
  }
},

{
  id: 3004,
  title: "Feature",
  category: "ai-clarity",
  tag: "Clarity 4 • Feature",
  description: "An input column the model is allowed to look at when it makes a prediction.",
  concepts: ["input", "columns", "representation"],
  codeExample: `row = {"weight_g": 150, "colour": "red", "picked_on": "2026-09-14", "fruit": "apple"}

# The model predicts "fruit", so that column is not an input.
features = {k: v for k, v in row.items() if k != "fruit"}
print("available features:", list(features))

# Not every column is useful. The date says nothing about which fruit it is.
chosen = ["weight_g", "colour"]
print("chosen features:  ", chosen)
print("what the model sees:", [row[name] for name in chosen])`,
  output: `available features: ['weight_g', 'colour', 'picked_on']
chosen features:   ['weight_g', 'colour']
what the model sees: [150, 'red']`,
  algorithmExplanation: "A feature is one input the model may use. Choosing features is a decision, not a formality: the model can only find patterns in what you hand it, and it will happily find a meaningless one if you hand it a meaningless column. Here the picking date is available but excluded, because the date a fruit was picked carries no information about whether it is an apple. Fewer, better features usually beat more.",
  steps: [
    { line: 1, text: "One observation with four recorded columns." },
    { line: 4, text: "Everything except the answer is a candidate input." },
    { line: 8, text: "A decision: only these two are worth using." },
    { line: 10, text: "The model receives exactly this, and nothing else." },
  ],
  challenge: {
    title: "Add a Leaky Feature",
    difficulty: "Beginner",
    description: "Add a column 'shop_label' that already contains the answer. What would the model's accuracy look like, and why is that worthless?",
    hint: "A feature that encodes the answer is the subject of the Data Leakage concept."
  }
},

{
  id: 3005,
  title: "Label",
  category: "ai-clarity",
  tag: "Clarity 5 • Label",
  description: "The answer attached to an example — the column the model is asked to predict.",
  concepts: ["target", "ground truth", "supervision"],
  codeExample: `examples = [
    ({"weight_g": 150, "colour": "red"},    "apple"),
    ({"weight_g": 120, "colour": "yellow"}, "lemon"),
    ({"weight_g": 170, "colour": "red"},    "apple"),
]

for features, label in examples:
    print(f"features {features}  ->  label {label!r}")

labels = [label for _, label in examples]
print("\\ndistinct labels:", sorted(set(labels)))
print("a new fruit arrives with features but no label:", {"weight_g": 160, "colour": "red"})`,
  output: `features {'weight_g': 150, 'colour': 'red'}  ->  label 'apple'
features {'weight_g': 120, 'colour': 'yellow'}  ->  label 'lemon'
features {'weight_g': 170, 'colour': 'red'}  ->  label 'apple'

distinct labels: ['apple', 'lemon']
a new fruit arrives with features but no label: {'weight_g': 160, 'colour': 'red'}`,
  algorithmExplanation: "The label is the known answer. It is what makes an example teachable: the model can compare its guess against the truth and adjust. Labels usually come from a person, which makes them expensive and imperfect — every mislabelled row teaches the model something false. At prediction time the label is exactly what is missing, which is the whole reason the model exists.",
  steps: [
    { line: 1, text: "Each example is a pair: inputs, and the answer for those inputs." },
    { line: 7, text: "During training both halves are available." },
    { line: 10, text: "The set of possible answers defines the task." },
    { line: 12, text: "At prediction time only the left half exists." },
  ],
  challenge: {
    title: "Mislabel One",
    difficulty: "Beginner",
    description: "Change the first label to 'lemon' and think through what a model would learn from three examples where one is wrong.",
    hint: "Label quality caps model quality; no algorithm recovers from bad answers."
  }
},

{
  id: 3006,
  title: "Model",
  category: "ai-clarity",
  tag: "Clarity 6 • Model",
  description: "The thing produced by training: parameters plus a rule for turning inputs into a prediction.",
  concepts: ["parameters", "prediction", "state"],
  codeExample: `# A model is data (what it learned) plus a function (how it uses it).
model = {"threshold_g": 135}

def predict(model, weight_g):
    return "apple" if weight_g > model["threshold_g"] else "lemon"

print("model:", model)
print("150g ->", predict(model, 150))
print("120g ->", predict(model, 120))

# Same function, different learned state, different behaviour.
other = {"threshold_g": 160}
print("150g with a different model ->", predict(other, 150))`,
  output: `model: {'threshold_g': 135}
150g -> apple
120g -> lemon
150g with a different model -> lemon`,
  algorithmExplanation: "A trained model is not a program you wrote line by line; it is a small amount of learned state plus a fixed way of applying it. Here the state is one number. In a neural network it is millions of numbers, but the shape is identical: the code is the same for every model of that kind, and what distinguishes one model from another is the parameters training left behind.",
  steps: [
    { line: 2, text: "Everything the model learned, in one place." },
    { line: 4, text: "The rule for using that state — the same for every model of this kind." },
    { line: 8, text: "A prediction: state plus rule applied to a new input." },
    { line: 12, text: "Change only the learned state and the behaviour changes." },
  ],
  challenge: {
    title: "Save and Load",
    difficulty: "Beginner",
    description: "Write the model to a JSON file and read it back, then predict with the loaded copy. What exactly needs saving for a model to be reusable?",
    hint: "The parameters; the prediction rule lives in the code."
  }
},

{
  id: 3007,
  title: "Training",
  category: "ai-clarity",
  tag: "Clarity 7 • Training",
  description: "The search for the parameter values that make the model fit the examples best.",
  concepts: ["search", "error", "parameters"],
  codeExample: `examples = [(150, "apple"), (170, "apple"), (120, "lemon"), (130, "lemon")]

def mistakes(threshold):
    wrong = 0
    for weight, truth in examples:
        guess = "apple" if weight > threshold else "lemon"
        if guess != truth:
            wrong += 1
    return wrong

for threshold in (110, 125, 135, 145, 160):
    print(f"threshold {threshold}: {mistakes(threshold)} mistake(s)")

best = min((110, 125, 135, 145, 160), key=mistakes)
print("training picked:", best)`,
  output: `threshold 110: 2 mistake(s)
threshold 125: 1 mistake(s)
threshold 135: 0 mistake(s)
threshold 145: 0 mistake(s)
threshold 160: 1 mistake(s)
training picked: 135`,
  algorithmExplanation: "Training is a search. The model has parameters, some choices of those parameters make more mistakes than others, and training is the process of finding a good choice. This example searches by trying five candidates and counting errors; real training searches far larger spaces far more cleverly, usually by following a gradient. But the idea does not change: propose parameters, measure how wrong they are, move towards less wrong.",
  steps: [
    { line: 3, text: "A way to score any candidate: how many examples it gets wrong." },
    { line: 6, text: "The model's prediction under that candidate." },
    { line: 11, text: "Trying candidates and scoring each." },
    { line: 14, text: "Training's output: the parameter that scored best." },
  ],
  challenge: {
    title: "Ties",
    difficulty: "Beginner",
    description: "Several thresholds score 0 mistakes here. Which one would you choose, and what would you want to know about future fruit to decide?",
    hint: "A value in the middle of the gap generalises better than one touching an example."
  }
},

{
  id: 3008,
  title: "Inference",
  category: "ai-clarity",
  tag: "Clarity 8 • Inference",
  description: "Using a trained model on new input — the part that runs in production, over and over.",
  concepts: ["prediction", "deployment", "cost"],
  codeExample: `model = {"threshold_g": 135}          # produced once, by training

def predict(weight_g):
    return "apple" if weight_g > model["threshold_g"] else "lemon"

incoming = [148, 131, 155, 118, 162]
calls = 0
for weight in incoming:
    calls += 1
    print(f"request {calls}: {weight}g -> {predict(weight)}")

print("\\ntraining ran once; inference ran", calls, "times")`,
  output: `request 1: 148g -> apple
request 2: 131g -> lemon
request 3: 155g -> apple
request 4: 118g -> lemon
request 5: 162g -> apple

training ran once; inference ran 5 times`,
  algorithmExplanation: "Training and inference are different jobs with different costs. Training happens occasionally, takes a long time, and needs the labelled data. Inference happens on every request, must be fast, and needs only the parameters. That asymmetry drives most engineering decisions around models: a model that takes a day to train and a millisecond to answer is usually fine; the reverse never is.",
  steps: [
    { line: 1, text: "The output of training, loaded once." },
    { line: 3, text: "Inference needs the parameters, not the training data." },
    { line: 8, text: "Every request runs this path." },
    { line: 12, text: "The asymmetry that shapes how models are deployed." },
  ],
  challenge: {
    title: "Batch It",
    difficulty: "Beginner",
    description: "Change predict to take a list and return a list. Why does batching matter more for inference than for training?",
    hint: "Inference cost is per request, and requests arrive constantly."
  }
},

{
  id: 3009,
  title: "Supervised Learning",
  category: "ai-clarity",
  tag: "Clarity 9 • Supervised Learning",
  description: "Learning from examples where the right answer is attached to every one.",
  concepts: ["labels", "training pairs", "supervision"],
  codeExample: `# Every example carries its answer.
labelled = [("free money now", "spam"), ("meeting at three", "ham"),
            ("claim your prize", "spam"), ("lunch tomorrow?", "ham")]

spam_words = set()
ham_words = set()
for text, label in labelled:
    (spam_words if label == "spam" else ham_words).update(text.split())

only_spam = spam_words - ham_words
print("words seen only in spam:", sorted(only_spam))

def classify(text):
    return "spam" if only_spam & set(text.split()) else "ham"

print("'claim your free lunch' ->", classify("claim your free lunch"))`,
  output: `words seen only in spam: ['claim', 'free', 'money', 'now', 'prize', 'your']
'claim your free lunch' -> spam`,
  algorithmExplanation: "Supervised learning is the setting where every training example comes with the correct answer, so the model can be corrected. It covers most of what is deployed in practice: spam filters, credit decisions, medical triage, demand forecasts. The cost is the labels — somebody has to decide, for thousands of examples, what the right answer was.",
  steps: [
    { line: 2, text: "Each example is text plus the answer for that text." },
    { line: 8, text: "Learning uses the label to sort evidence." },
    { line: 10, text: "What the model learned: words that appeared only in spam." },
    { line: 16, text: "A new message, no label, one prediction." },
  ],
  challenge: {
    title: "Unseen Words",
    difficulty: "Beginner",
    description: "Classify 'urgent transfer request'. None of those words appeared in training. What does the model do, and is that reasonable?",
    hint: "A model can only recognise evidence it has seen before."
  }
},

{
  id: 3010,
  title: "Unsupervised Learning",
  category: "ai-clarity",
  tag: "Clarity 10 • Unsupervised Learning",
  description: "Finding structure in data that carries no answers at all, so the groups come from the data itself.",
  concepts: ["no labels", "structure", "grouping"],
  codeExample: `# No labels anywhere -- just measurements.
points = [2, 3, 4, 20, 21, 23, 40, 41]

groups = []
for value in points:
    if groups and value - groups[-1][-1] <= 5:
        groups[-1].append(value)
    else:
        groups.append([value])

for index, group in enumerate(groups, start=1):
    print(f"group {index}: {group}")
print("\\nnobody said how many groups there were, or what they mean")`,
  output: `group 1: [2, 3, 4]
group 2: [20, 21, 23]
group 3: [40, 41]

nobody said how many groups there were, or what they mean`,
  algorithmExplanation: "Unsupervised learning works on data with no answers attached. It cannot tell you what a group means — only that the data falls into groups at all. That is genuinely useful when labels do not exist: customer segments, document topics, unusual network traffic. It is also harder to evaluate, because with no ground truth there is nothing to be right or wrong against.",
  steps: [
    { line: 2, text: "Measurements with no labels of any kind." },
    { line: 6, text: "The only rule: things close together belong together." },
    { line: 11, text: "Three groups emerge from the data itself." },
    { line: 13, text: "The structure is found; the meaning is not." },
  ],
  challenge: {
    title: "Change the Gap",
    difficulty: "Intermediate",
    description: "Set the gap to 20 instead of 5 and count the groups. Who decides the right answer when there are no labels?",
    hint: "You do — which is why unsupervised results need human interpretation."
  }
},

{
  id: 3011,
  title: "Classification",
  category: "ai-clarity",
  tag: "Clarity 11 • Classification",
  description: "Predicting which category an example belongs to, out of a fixed set.",
  concepts: ["categories", "discrete output", "decision"],
  codeExample: `def classify(temperature_c):
    if temperature_c < 0:
        return "freezing"
    if temperature_c < 15:
        return "cold"
    if temperature_c < 26:
        return "mild"
    return "hot"

for temperature in (-4, 8, 21, 33):
    print(f"{temperature:>3}C -> {classify(temperature)}")

print("\\npossible outputs:", ["freezing", "cold", "mild", "hot"])
print("the output is one of a fixed set -- never 17.4")`,
  output: ` -4C -> freezing
  8C -> cold
 21C -> mild
 33C -> hot

possible outputs: ['freezing', 'cold', 'mild', 'hot']
the output is one of a fixed set -- never 17.4`,
  algorithmExplanation: "Classification predicts a category. The set of categories is decided in advance and the model must choose one of them, which is what separates it from regression. Two categories is binary classification (spam or not), more is multi-class (which of four weather bands). The output being discrete is what makes accuracy, precision and recall the natural ways to measure it.",
  steps: [
    { line: 1, text: "One input, one category out." },
    { line: 4, text: "Boundaries between categories are what the model has to get right." },
    { line: 10, text: "Four inputs, four categorical answers." },
    { line: 14, text: "The defining property of classification." },
  ],
  challenge: {
    title: "Near the Boundary",
    difficulty: "Beginner",
    description: "What does this return for 14.9 and 15.0? Why are examples near a boundary the ones worth looking at when a classifier underperforms?",
    hint: "Most classification errors live within a hair of a decision boundary."
  }
},

{
  id: 3012,
  title: "Regression",
  category: "ai-clarity",
  tag: "Clarity 12 • Regression",
  description: "Predicting a number on a continuous scale rather than choosing a category.",
  concepts: ["continuous output", "error", "prediction"],
  codeExample: `def predict_price(square_metres):
    return 20_000 + 1_450 * square_metres

for size in (45, 62, 80):
    print(f"{size} m2 -> {predict_price(size):,} USD")

actual = 135_000
predicted = predict_price(80)
print("\\nactual:   ", f"{actual:,}")
print("predicted:", f"{predicted:,}")
print("error:    ", f"{predicted - actual:,}")`,
  output: `45 m2 -> 85,250 USD
62 m2 -> 109,900 USD
80 m2 -> 136,000 USD

actual:    135,000
predicted: 136,000
error:     1,000`,
  algorithmExplanation: "Regression predicts a quantity: a price, a temperature, a delivery time. Because the output is continuous, being 'right' is a matter of degree — the useful question is how far off the prediction was, not whether it was correct. That is why regression is measured with errors (mean absolute error, root mean squared error) and classification is measured with counts.",
  steps: [
    { line: 1, text: "A continuous output: any number, not a category." },
    { line: 4, text: "Three predictions, none of them from a fixed list." },
    { line: 8, text: "A prediction to compare against a known truth." },
    { line: 11, text: "Regression is judged by how far off it was." },
  ],
  challenge: {
    title: "Absolute or Squared?",
    difficulty: "Beginner",
    description: "Compute the error for three predictions using both the absolute difference and the squared difference. Which one punishes a single large miss harder?",
    hint: "Squaring makes one big error dominate many small ones."
  }
},

{
  id: 3013,
  title: "Clustering",
  category: "ai-clarity",
  tag: "Clarity 13 • Clustering",
  description: "Grouping examples by similarity when nobody has said what the groups are.",
  concepts: ["similarity", "centroid", "groups"],
  codeExample: `points = [1.0, 1.5, 2.0, 8.0, 8.5, 9.0]
centres = [1.0, 8.0]                       # two starting guesses

for _ in range(3):                         # assign, then move the centres
    groups = {c: [] for c in centres}
    for value in points:
        nearest = min(centres, key=lambda c: abs(value - c))
        groups[nearest].append(value)
    centres = [sum(members) / len(members) for members in groups.values()]

for centre, members in zip(centres, groups.values()):
    print(f"centre {centre:.2f} holds {members}")`,
  output: `centre 1.50 holds [1.0, 1.5, 2.0]
centre 8.50 holds [8.0, 8.5, 9.0]`,
  algorithmExplanation: "Clustering assigns examples to groups so that members of a group are more like each other than like members of other groups. The loop here is k-means in miniature: assign every point to its nearest centre, move each centre to the average of the points assigned to it, repeat. The algorithm finds the split; deciding that one cluster means 'high-value customers' is a human job.",
  steps: [
    { line: 2, text: "The number of clusters is chosen by you, not found." },
    { line: 7, text: "Assign: each point joins its closest centre." },
    { line: 9, text: "Move: each centre becomes the average of its members." },
    { line: 11, text: "Two clean groups, discovered without labels." },
  ],
  challenge: {
    title: "Three Centres",
    difficulty: "Intermediate",
    description: "Run it with three starting centres on the same six points. Does the extra cluster describe anything real?",
    hint: "k-means always returns k clusters, whether or not the data has k groups."
  }
},

{
  id: 3014,
  title: "Train/Test Split",
  category: "ai-clarity",
  tag: "Clarity 14 • Train/Test Split",
  description: "Holding examples back from training so the model can be measured on data it has never seen.",
  concepts: ["held-out data", "honest evaluation", "split"],
  codeExample: `data = [(1, 52), (2, 58), (3, 66), (4, 71), (5, 78), (6, 84)]

train = data[:4]
test = data[4:]
print("train:", train)
print("test: ", test)

mean_score = sum(s for _, s in train) / len(train)
print("\\nmodel learned from train only:", round(mean_score, 1))
for hours, truth in test:
    print(f"  {hours}h: predicted {mean_score:.1f}, actual {truth}")`,
  output: `train: [(1, 52), (2, 58), (3, 66), (4, 71)]
test:  [(5, 78), (6, 84)]

model learned from train only: 61.8
  5h: predicted 61.8, actual 78
  6h: predicted 61.8, actual 84`,
  algorithmExplanation: "A model can always reproduce the examples it was fitted to, so measuring it on those examples tells you nothing about whether it will work. Splitting the data solves this: the model sees the training part only, and the test part is used once, to estimate how it behaves on data it has never met. Every honest accuracy figure in machine learning comes from data the model did not train on.",
  steps: [
    { line: 3, text: "What the model is allowed to learn from." },
    { line: 4, text: "Held back entirely — the model never sees these rows." },
    { line: 8, text: "Training uses the training rows alone." },
    { line: 10, text: "Evaluation happens on rows the model has not met." },
  ],
  challenge: {
    title: "Split at Random",
    difficulty: "Beginner",
    description: "Shuffle with a fixed seed before splitting. Why is splitting in order dangerous when the data is sorted by date or by class?",
    hint: "An ordered split can put every example of one kind on one side."
  }
},

{
  id: 3015,
  title: "Generalisation",
  category: "ai-clarity",
  tag: "Clarity 15 • Generalisation",
  description: "Performing well on new data, which is the only performance that matters.",
  concepts: ["unseen data", "memorisation", "evaluation"],
  codeExample: `train = [(1, 10), (2, 20), (3, 30)]
new = [(4, 40), (5, 50)]

lookup = dict(train)                       # memorises every training pair
rule = lambda x: 10 * x                    # a rule that extends beyond them

print("on training data:")
for x, truth in train:
    print(f"  x={x}: lookup {lookup.get(x)}, rule {rule(x)}, truth {truth}")

print("on new data:")
for x, truth in new:
    print(f"  x={x}: lookup {lookup.get(x)}, rule {rule(x)}, truth {truth}")`,
  output: `on training data:
  x=1: lookup 10, rule 10, truth 10
  x=2: lookup 20, rule 20, truth 20
  x=3: lookup 30, rule 30, truth 30
on new data:
  x=4: lookup None, rule 40, truth 40
  x=5: lookup None, rule 50, truth 50`,
  algorithmExplanation: "Both approaches are perfect on the training data and only one of them has learned anything. The lookup table memorised; the rule generalised. Generalisation is the entire point — a model is deployed on data that did not exist when it was trained, and a model that only reproduces its training set is an expensive way to store a table.",
  steps: [
    { line: 4, text: "Perfect recall of what it has seen." },
    { line: 5, text: "A pattern that applies past the examples." },
    { line: 7, text: "Both look identical here — which is why this view misleads." },
    { line: 11, text: "The lookup returns None; the rule still works." },
  ],
  challenge: {
    title: "Which Is Your Model?",
    difficulty: "Intermediate",
    description: "A model scores 99% on training data and 61% on test data. Which of these two is it behaving like, and what would you try next?",
    hint: "That gap has a name, and it is the next concept."
  }
},

{
  id: 3016,
  title: "Overfitting",
  category: "ai-clarity",
  tag: "Clarity 16 • Overfitting",
  description: "Fitting the noise in the training data so closely that performance on new data gets worse.",
  concepts: ["variance", "noise", "complexity"],
  codeExample: `train = [(1, 2.1), (2, 3.9), (3, 6.2), (4, 7.8)]
test  = [(5, 10.1), (6, 11.9)]

simple = lambda x: 2 * x                                  # a straight line
wiggly = {1: 2.1, 2: 3.9, 3: 6.2, 4: 7.8}                 # exact on training

def error(predict, rows):
    return round(sum(abs(predict(x) - y) for x, y in rows) / len(rows), 2)

print("training error  simple:", error(simple, train),
      "| wiggly:", error(lambda x: wiggly.get(x, 0), train))
print("test error      simple:", error(simple, test),
      "| wiggly:", error(lambda x: wiggly.get(x, 0), test))`,
  output: `training error  simple: 0.15 | wiggly: 0.0
test error      simple: 0.1 | wiggly: 11.0`,
  algorithmExplanation: "The wiggly model is perfect on the training data and useless on anything else. That is overfitting: the model had enough freedom to describe the particular examples it was given, including their noise, instead of the pattern underneath. The signature is always the same — training error far lower than test error. The cures are more data, fewer parameters, or regularisation.",
  steps: [
    { line: 4, text: "Two parameters' worth of freedom." },
    { line: 5, text: "Enough freedom to hit every training point exactly." },
    { line: 10, text: "On training data the wiggly model looks perfect." },
    { line: 12, text: "On new data it collapses — the gap is the diagnosis." },
  ],
  challenge: {
    title: "Spot It Early",
    difficulty: "Intermediate",
    description: "You can only see training error. What would you add to your workflow to catch overfitting before deployment?",
    hint: "A held-out set, checked during training rather than after it."
  }
},

{
  id: 3017,
  title: "Underfitting",
  category: "ai-clarity",
  tag: "Clarity 17 • Underfitting",
  description: "A model too simple to capture the pattern, so it is wrong on training and new data alike.",
  concepts: ["bias", "capacity", "diagnosis"],
  codeExample: `rows = [(1, 1), (2, 4), (3, 9), (4, 16), (5, 25)]     # y = x squared

flat = lambda x: 11                                    # one number for everything
curve = lambda x: x ** 2

def error(predict):
    return round(sum(abs(predict(x) - y) for x, y in rows) / len(rows), 2)

print("mean absolute error, flat model: ", error(flat))
print("mean absolute error, curve model:", error(curve))
print("\\nthe flat model is wrong on the training data itself")`,
  output: `mean absolute error, flat model:  7.6
mean absolute error, curve model: 0.0

the flat model is wrong on the training data itself`,
  algorithmExplanation: "Underfitting is the opposite failure to overfitting: the model does not have enough capacity to represent the pattern, so it is poor everywhere, including on the data it was trained on. It is the easier of the two to detect — high training error is immediately visible — and the usual fixes are a richer model, better features, or training for longer.",
  steps: [
    { line: 1, text: "The pattern is a curve." },
    { line: 3, text: "A model with no capacity to bend." },
    { line: 9, text: "Large error on the training data itself." },
    { line: 11, text: "That is the tell-tale sign of underfitting." },
  ],
  challenge: {
    title: "Two Numbers, Two Diagnoses",
    difficulty: "Intermediate",
    description: "Write the rule: given training error and test error, when do you call it underfitting, overfitting, or fine?",
    hint: "Both high: underfitting. Training low and test high: overfitting."
  }
},

{
  id: 3018,
  title: "Baseline",
  category: "ai-clarity",
  tag: "Clarity 18 • Baseline",
  description: "The dumbest reasonable answer, which every real model must beat before it is worth anything.",
  concepts: ["comparison", "majority class", "sanity check"],
  codeExample: `labels = ["healthy"] * 95 + ["ill"] * 5

always_healthy = ["healthy"] * len(labels)
correct = sum(1 for guess, truth in zip(always_healthy, labels) if guess == truth)
print(f"baseline that never thinks: {correct}/{len(labels)} = {correct / len(labels):.0%}")

print("a model reporting 94% accuracy here is worse than guessing")
print("it would also miss every single ill patient")`,
  output: `baseline that never thinks: 95/100 = 95%
a model reporting 94% accuracy here is worse than guessing
it would also miss every single ill patient`,
  algorithmExplanation: "A baseline is the score you get without a model at all — predict the most common class, or the average value. It exists to make accuracy figures meaningful. On imbalanced data the baseline can be very high: here, always saying 'healthy' is 95% accurate and medically useless. Report the baseline next to the model, or the number does not mean anything.",
  steps: [
    { line: 1, text: "Ninety-five to five: an imbalanced problem." },
    { line: 3, text: "The baseline: one answer, no thinking." },
    { line: 5, text: "95% accuracy from a model with no inputs." },
    { line: 8, text: "Which is why accuracy alone is the wrong measure here." },
  ],
  challenge: {
    title: "Beat It Meaningfully",
    difficulty: "Beginner",
    description: "What accuracy would a genuinely useful model need here, and which measure would show it is useful even at 90% accuracy?",
    hint: "Recall on the rare class, which the next concepts cover."
  }
},

{
  id: 3019,
  title: "Loss Function",
  category: "ai-clarity",
  tag: "Clarity 19 • Loss Function",
  description: "A single number saying how wrong the model currently is — the thing training tries to make smaller.",
  concepts: ["error", "objective", "optimisation target"],
  codeExample: `truth = [3.0, 5.0, 7.0]

def squared_loss(predictions):
    return sum((p - t) ** 2 for p, t in zip(predictions, truth)) / len(truth)

for predictions in ([3.0, 5.0, 7.0], [3.5, 4.5, 7.5], [0.0, 0.0, 0.0]):
    print(f"{str(predictions):<22} loss {squared_loss(predictions):.2f}")

print("\\nperfect predictions give loss 0; training walks downhill from wherever it starts")`,
  output: `[3.0, 5.0, 7.0]        loss 0.00
[3.5, 4.5, 7.5]        loss 0.25
[0.0, 0.0, 0.0]        loss 27.67

perfect predictions give loss 0; training walks downhill from wherever it starts`,
  algorithmExplanation: "A loss function turns 'how wrong is this model' into one number, which is what makes training an optimisation problem rather than a guess. The choice of loss defines what the model will care about: squared error punishes large mistakes disproportionately, absolute error treats them proportionally, and cross-entropy is used when the output is a probability. Changing the loss changes the model you end up with.",
  steps: [
    { line: 1, text: "The known answers to measure against." },
    { line: 3, text: "Square the errors, then average: one number for the whole set." },
    { line: 6, text: "Three candidate models, three losses." },
    { line: 9, text: "Lower is better, and zero is perfect." },
  ],
  challenge: {
    title: "Swap the Loss",
    difficulty: "Intermediate",
    description: "Write an absolute-error loss and score the same three candidates. Which candidate's ranking changes, and why?",
    hint: "Squaring changes how much a single large error counts."
  }
},

{
  id: 3020,
  title: "Gradient Descent",
  category: "ai-clarity",
  tag: "Clarity 20 • Gradient Descent",
  description: "Improving a parameter by repeatedly stepping in the direction that reduces the loss.",
  concepts: ["gradient", "step", "iteration"],
  codeExample: `# Minimise loss(w) = (w - 4) ** 2. The slope is 2 * (w - 4).
w = 0.0
rate = 0.3

for step in range(1, 6):
    gradient = 2 * (w - 4)
    w = w - rate * gradient
    print(f"step {step}: w = {w:.3f}, loss = {(w - 4) ** 2:.4f}")

print("\\nthe minimum is at w = 4, and each step moves towards it")`,
  output: `step 1: w = 2.400, loss = 2.5600
step 2: w = 3.360, loss = 0.4096
step 3: w = 3.744, loss = 0.0655
step 4: w = 3.898, loss = 0.0105
step 5: w = 3.959, loss = 0.0017

the minimum is at w = 4, and each step moves towards it`,
  algorithmExplanation: "Gradient descent is how almost every modern model is trained. The gradient says which way the loss increases; stepping the other way makes the loss smaller. Repeat, and the parameters walk downhill. The only inputs are the current parameters, the gradient at that point, and the step size — which means the same handful of lines trains a one-parameter model or a billion-parameter one.",
  steps: [
    { line: 2, text: "Start anywhere; training will move it." },
    { line: 6, text: "Which way is uphill, and how steeply." },
    { line: 7, text: "Step the opposite way: downhill." },
    { line: 10, text: "Five steps take it most of the way there." },
  ],
  challenge: {
    title: "Too Big a Step",
    difficulty: "Intermediate",
    description: "Set the rate to 1.2 and watch what happens over five steps. What does divergence look like, and what would you do about it?",
    hint: "The step overshoots the minimum and grows each time."
  }
},

{
  id: 3021,
  title: "Learning Rate",
  category: "ai-clarity",
  tag: "Clarity 21 • Learning Rate",
  description: "How far each training step moves — too small and nothing happens, too large and it diverges.",
  concepts: ["step size", "convergence", "divergence"],
  codeExample: `def train(rate, steps=6):
    w = 0.0
    for _ in range(steps):
        w = w - rate * 2 * (w - 4)
    return w

for rate in (0.01, 0.1, 0.5, 1.5):
    final = train(rate)
    if abs(final) > 100:
        verdict = "diverging"
    elif abs(final - 4) < 0.1:
        verdict = "converged"
    else:
        verdict = "still crawling"
    print(f"rate {rate:<5} -> w = {final:>12.3f}   {verdict}")`,
  output: `rate 0.01  -> w =        0.457   still crawling
rate 0.1   -> w =        2.951   still crawling
rate 0.5   -> w =        4.000   converged
rate 1.5   -> w =     -252.000   diverging`,
  algorithmExplanation: "The learning rate is the single most important number to get right when training. Too small and the model creeps: it will get there eventually, but not within your budget. Too large and each step overshoots the minimum by more than it gained, so the loss grows instead of shrinking. There is no universally correct value — it depends on the loss surface — which is why it is the first thing people tune.",
  steps: [
    { line: 1, text: "The same training loop, only the step size changes." },
    { line: 4, text: "One gradient step, scaled by the rate." },
    { line: 7, text: "Four rates over identical training." },
    { line: 14, text: "Two failure modes -- too slow, and too far -- around one healthy middle." },
  ],
  challenge: {
    title: "Decay It",
    difficulty: "Intermediate",
    description: "Start at 0.5 and multiply the rate by 0.8 after each step. Why do real training runs usually reduce the rate over time?",
    hint: "Big steps early to travel, small steps late to settle."
  }
},

{
  id: 3022,
  title: "Feature Scaling",
  category: "ai-clarity",
  tag: "Clarity 22 • Feature Scaling",
  description: "Putting features on comparable ranges so that one column does not dominate purely because its numbers are bigger.",
  concepts: ["normalisation", "distance", "units"],
  codeExample: `# Two people: age in years, salary in dollars.
a = {"age": 25, "salary": 50_000}
b = {"age": 45, "salary": 52_000}

raw = ((a["age"] - b["age"]) ** 2 + (a["salary"] - b["salary"]) ** 2) ** 0.5
print("raw distance:", round(raw, 1), "-- salary decides everything")

def scale(value, low, high):
    return (value - low) / (high - low)

age_a, age_b = scale(a["age"], 18, 70), scale(b["age"], 18, 70)
sal_a, sal_b = scale(a["salary"], 20_000, 200_000), scale(b["salary"], 20_000, 200_000)
scaled = ((age_a - age_b) ** 2 + (sal_a - sal_b) ** 2) ** 0.5
print("scaled distance:", round(scaled, 3), "-- the age gap is now visible")`,
  output: `raw distance: 2000.1 -- salary decides everything
scaled distance: 0.385 -- the age gap is now visible`,
  algorithmExplanation: "Any model that measures distance or sums weighted inputs is sensitive to the units of its features. A salary difference of 2,000 swamps an age difference of 20 simply because dollars produce larger numbers than years, not because salary matters more. Scaling every feature to a comparable range — often 0 to 1, or mean 0 with unit variance — removes that accident. Tree-based models are the notable exception, since they split on order rather than magnitude.",
  steps: [
    { line: 5, text: "The age difference is invisible next to the salary difference." },
    { line: 8, text: "Map each feature onto the same 0-to-1 range." },
    { line: 11, text: "Twenty years is now a large fraction of the range." },
    { line: 14, text: "Twenty years out of fifty-two now outweighs 2,000 out of 180,000 -- which is the honest comparison." },
  ],
  challenge: {
    title: "Scale With Training Data Only",
    difficulty: "Intermediate",
    description: "Where should the low and high values come from — the whole dataset, or the training split? Explain what goes wrong with the other choice.",
    hint: "Using test data to compute them leaks information; see Data Leakage."
  }
},

{
  id: 3023,
  title: "One-Hot Encoding",
  category: "ai-clarity",
  tag: "Clarity 23 • One-Hot Encoding",
  description: "Turning a category into numbers without inventing an order that does not exist.",
  concepts: ["categorical data", "encoding", "false ordering"],
  codeExample: `colours = ["red", "green", "blue"]

# Wrong: numbering implies red < green < blue and that blue - red = 2.
as_numbers = {name: index for index, name in enumerate(colours)}
print("numbered: ", as_numbers)

# Right: one column per category, exactly one of them set.
def one_hot(value):
    return {name: int(name == value) for name in colours}

for colour in colours:
    print(f"{colour:<6} -> {one_hot(colour)}")`,
  output: `numbered:  {'red': 0, 'green': 1, 'blue': 2}
red    -> {'red': 1, 'green': 0, 'blue': 0}
green  -> {'red': 0, 'green': 1, 'blue': 0}
blue   -> {'red': 0, 'green': 0, 'blue': 1}`,
  algorithmExplanation: "Models compute with numbers, so categories have to become numbers — but the obvious encoding lies. Numbering red 0, green 1 and blue 2 tells the model that green sits between the other two and that blue is twice red, neither of which means anything. One-hot encoding gives each category its own column, so no ordering is implied. The cost is width: a thousand categories become a thousand columns.",
  steps: [
    { line: 4, text: "Compact, and it invents an order the data never had." },
    { line: 8, text: "One column per category instead of one number." },
    { line: 9, text: "Exactly one column is 1; the rest are 0." },
    { line: 11, text: "No category is closer to another than any third." },
  ],
  challenge: {
    title: "When Numbering Is Right",
    difficulty: "Intermediate",
    description: "Give an example of a categorical column where numbering IS appropriate, and say what makes it different.",
    hint: "Ordered categories — small, medium, large — carry a real order."
  }
},

{
  id: 3024,
  title: "Sigmoid",
  category: "ai-clarity",
  tag: "Clarity 24 • Sigmoid",
  description: "A function that squashes any number into the range 0 to 1, so a score can be read as a probability.",
  concepts: ["squashing", "probability", "activation"],
  codeExample: `import math

def sigmoid(x):
    return 1 / (1 + math.exp(-x))

for score in (-6, -2, 0, 2, 6):
    print(f"score {score:>3} -> {sigmoid(score):.4f}")

print("\\nalways between 0 and 1; sigmoid(0) is exactly 0.5")
print("large positive scores saturate near 1, large negative near 0")`,
  output: `score  -6 -> 0.0025
score  -2 -> 0.1192
score   0 -> 0.5000
score   2 -> 0.8808
score   6 -> 0.9975

always between 0 and 1; sigmoid(0) is exactly 0.5
large positive scores saturate near 1, large negative near 0`,
  algorithmExplanation: "A model's raw output is an unbounded number, which cannot be read as a probability. The sigmoid maps the whole real line into (0, 1), turning a score into something that can be interpreted as confidence and compared against a threshold. Its flat tails are also its weakness: once a score is very large or very small, big changes in the score barely move the output, which slows learning.",
  steps: [
    { line: 3, text: "One line, and it never leaves the range 0 to 1." },
    { line: 6, text: "Five raw scores, five probabilities." },
    { line: 9, text: "Zero maps to the midpoint — total uncertainty." },
    { line: 10, text: "The tails flatten, which matters when training." },
  ],
  challenge: {
    title: "Find the Score",
    difficulty: "Intermediate",
    description: "What score gives a probability of about 0.9? Solve it or search for it, and say what a probability of 0.9 actually claims.",
    hint: "It claims that about nine in ten such cases are positive."
  }
},

{
  id: 3025,
  title: "Decision Boundary",
  category: "ai-clarity",
  tag: "Clarity 25 • Decision Boundary",
  description: "The line where a model changes its mind — everything about a classifier lives at that edge.",
  concepts: ["threshold", "separation", "classifier"],
  codeExample: `def score(weight_g, red):
    return 0.05 * weight_g + 2.0 * red - 7.0      # positive means "apple"

grid = [(120, 0), (145, 0), (90, 1), (130, 1)]
for weight, red in grid:
    value = score(weight, red)
    print(f"{weight}g red={red}: score {value:+.2f} -> {'apple' if value > 0 else 'lemon'}")

print("\\nthe boundary is where score == 0:")
print("  not red: 0.05 * w = 7.0  -> w =", 7.0 / 0.05, "g")
print("  red:     0.05 * w = 5.0  -> w =", 5.0 / 0.05, "g")`,
  output: `120g red=0: score -1.00 -> lemon
145g red=0: score +0.25 -> apple
90g red=1: score -0.50 -> lemon
130g red=1: score +1.50 -> apple

the boundary is where score == 0:
  not red: 0.05 * w = 7.0  -> w = 140.0 g
  red:     0.05 * w = 5.0  -> w = 100.0 g`,
  algorithmExplanation: "A classifier divides its input space into regions, and the surface between them is the decision boundary. Everything the model knows is expressed by where that boundary sits. Points far from it are classified confidently; points near it are where errors cluster and where an extra feature usually helps. Adding the 'red' feature here shifts the boundary by 40 grams, which is exactly what a useful feature does.",
  steps: [
    { line: 1, text: "A weighted sum: positive means one class, negative the other." },
    { line: 5, text: "Four points, each on one side of the boundary." },
    { line: 10, text: "Solving score = 0 gives the boundary." },
    { line: 11, text: "A second feature moves the boundary." },
  ],
  challenge: {
    title: "Draw It",
    difficulty: "Intermediate",
    description: "Sketch the boundary on paper with weight on one axis and red on the other. Why is it a straight line, and what kind of model would give a curved one?",
    hint: "A weighted sum can only produce a straight boundary."
  }
},

{
  id: 3026,
  title: "Accuracy",
  category: "ai-clarity",
  tag: "Clarity 26 • Accuracy",
  description: "The share of predictions that were right — the simplest score, and the easiest one to be misled by.",
  concepts: ["correct predictions", "proportion", "limits"],
  codeExample: `truth   = ["spam", "ham", "ham", "spam", "ham", "ham", "spam", "ham"]
guesses = ["spam", "ham", "spam", "spam", "ham", "ham", "ham", "ham"]

correct = sum(1 for g, t in zip(guesses, truth) if g == t)
print(f"correct: {correct} of {len(truth)}")
print(f"accuracy: {correct / len(truth):.1%}")

wrong = [(i, g, t) for i, (g, t) in enumerate(zip(guesses, truth)) if g != t]
for index, guess, actual in wrong:
    print(f"  item {index}: guessed {guess}, was {actual}")`,
  output: `correct: 6 of 8
accuracy: 75.0%
  item 2: guessed spam, was ham
  item 6: guessed ham, was spam`,
  algorithmExplanation: "Accuracy counts how many predictions matched the truth, divided by how many there were. It is the right first question and almost never the last one, because it treats every kind of mistake as equally bad. Calling a safe email spam and letting real spam through both cost one point here, and in practice they cost very different things. The two errors are worth naming separately, which the next concept does.",
  steps: [
    { line: 4, text: "Count the predictions that matched." },
    { line: 6, text: "One number for the whole set." },
    { line: 8, text: "Accuracy hides which mistakes were made." },
    { line: 9, text: "Two errors, and they are not the same kind of error." },
  ],
  challenge: {
    title: "Same Score, Different Model",
    difficulty: "Beginner",
    description: "Construct a different set of guesses with the same accuracy but where every mistake is of one kind. Would you deploy both?",
    hint: "Accuracy cannot tell those two models apart, which is why it is not enough."
  }
},

{
  id: 3027,
  title: "Confusion Matrix",
  category: "ai-clarity",
  tag: "Clarity 27 • Confusion Matrix",
  description: "A four-cell table splitting predictions into right and wrong for each class, so every mistake is visible.",
  concepts: ["true positive", "false positive", "false negative"],
  codeExample: `truth   = ["spam", "ham", "ham", "spam", "ham", "ham", "spam", "ham"]
guesses = ["spam", "ham", "spam", "spam", "ham", "ham", "ham", "ham"]

tp = sum(1 for g, t in zip(guesses, truth) if g == "spam" and t == "spam")
fp = sum(1 for g, t in zip(guesses, truth) if g == "spam" and t == "ham")
fn = sum(1 for g, t in zip(guesses, truth) if g == "ham" and t == "spam")
tn = sum(1 for g, t in zip(guesses, truth) if g == "ham" and t == "ham")

print("                 actually spam   actually ham")
print(f"predicted spam        {tp}               {fp}")
print(f"predicted ham         {fn}               {tn}")`,
  output: `                 actually spam   actually ham
predicted spam        2               1
predicted ham         1               4`,
  algorithmExplanation: "The confusion matrix is the complete picture of a classifier's behaviour, and every other classification metric is computed from its four cells. A false positive here is a real email sent to the spam folder; a false negative is spam that reached the inbox. Naming them separately is what lets a team say which one they can tolerate, which is a business decision rather than a mathematical one.",
  steps: [
    { line: 4, text: "True positive: predicted spam, and it was." },
    { line: 5, text: "False positive: a real email was flagged." },
    { line: 6, text: "False negative: spam got through." },
    { line: 9, text: "Four cells that account for every prediction." },
  ],
  challenge: {
    title: "Which Cell Hurts?",
    difficulty: "Intermediate",
    description: "For a cancer screening test, which cell would you most want to shrink, and what would you accept growing in exchange?",
    hint: "Missing a real case usually costs far more than a false alarm."
  }
},

{
  id: 3028,
  title: "Precision",
  category: "ai-clarity",
  tag: "Clarity 28 • Precision",
  description: "Of everything the model flagged, how much of it was really positive.",
  concepts: ["false positives", "trust", "ratio"],
  codeExample: `flagged = [("a", True), ("b", False), ("c", True), ("d", False), ("e", True)]

true_positives = sum(1 for _, was_positive in flagged if was_positive)
precision = true_positives / len(flagged)

print(f"the model flagged {len(flagged)} items")
print(f"{true_positives} of them were genuinely positive")
print(f"precision = {true_positives}/{len(flagged)} = {precision:.0%}")
print("\\ntwo out of five alerts were false alarms")`,
  output: `the model flagged 5 items
3 of them were genuinely positive
precision = 3/5 = 60%

two out of five alerts were false alarms`,
  algorithmExplanation: "Precision answers a question the person acting on the alerts cares about: when this model says yes, how often should I believe it? Low precision means wasted work and alert fatigue — every false alarm costs someone time and, eventually, their attention. Precision says nothing about what the model missed, which is why it is always read alongside recall.",
  steps: [
    { line: 1, text: "Only the items the model flagged; the rest are irrelevant here." },
    { line: 3, text: "How many alerts were real." },
    { line: 4, text: "Right alerts divided by all alerts." },
    { line: 9, text: "That is the cost precision measures." },
  ],
  challenge: {
    title: "Perfect Precision, Useless Model",
    difficulty: "Intermediate",
    description: "A model flags exactly one item and is right about it. Precision is 100%. Why is that not good news?",
    hint: "It says nothing about the hundreds it did not flag."
  }
},

{
  id: 3029,
  title: "Recall",
  category: "ai-clarity",
  tag: "Clarity 29 • Recall",
  description: "Of everything that really was positive, how much the model actually found.",
  concepts: ["false negatives", "coverage", "ratio"],
  codeExample: `# Every genuinely positive case, and whether the model caught it.
real_cases = [("p1", True), ("p2", True), ("p3", False), ("p4", True), ("p5", False)]

caught = sum(1 for _, found in real_cases if found)
recall = caught / len(real_cases)

print(f"there were {len(real_cases)} real positive cases")
print(f"the model found {caught}")
print(f"recall = {caught}/{len(real_cases)} = {recall:.0%}")
print("\\ntwo real cases were missed entirely")`,
  output: `there were 5 real positive cases
the model found 3
recall = 3/5 = 60%

two real cases were missed entirely`,
  algorithmExplanation: "Recall answers the opposite question to precision: of everything that mattered, how much did the model catch? It is the metric that dominates when a miss is expensive — undetected fraud, an intrusion nobody noticed, a disease left untreated. Precision and recall pull against each other: flagging more cases catches more real ones and raises the false alarms too. Which side to favour is a decision about consequences, not about models.",
  steps: [
    { line: 2, text: "Only the genuinely positive cases matter here." },
    { line: 4, text: "How many of them the model flagged." },
    { line: 5, text: "Found divided by everything there was to find." },
    { line: 10, text: "Those misses are invisible to precision." },
  ],
  challenge: {
    title: "Perfect Recall, Useless Model",
    difficulty: "Intermediate",
    description: "A model flags every single item, so it misses nothing and recall is 100%. What is its precision likely to be?",
    hint: "Flagging everything guarantees recall and destroys precision."
  }
},

{
  id: 3030,
  title: "F1 Score",
  category: "ai-clarity",
  tag: "Clarity 30 • F1 Score",
  description: "One number combining precision and recall, built so that being poor at either one drags it down.",
  concepts: ["harmonic mean", "trade-off", "single metric"],
  codeExample: `def f1(precision, recall):
    if precision + recall == 0:
        return 0.0
    return 2 * precision * recall / (precision + recall)

for precision, recall in [(0.9, 0.9), (1.0, 0.1), (0.5, 0.5), (0.8, 0.6)]:
    average = (precision + recall) / 2
    print(f"P={precision:.1f} R={recall:.1f}  mean={average:.2f}  F1={f1(precision, recall):.2f}")

print("\\nthe plain mean forgives a terrible recall; F1 does not")`,
  output: `P=0.9 R=0.9  mean=0.90  F1=0.90
P=1.0 R=0.1  mean=0.55  F1=0.18
P=0.5 R=0.5  mean=0.50  F1=0.50
P=0.8 R=0.6  mean=0.70  F1=0.69

the plain mean forgives a terrible recall; F1 does not`,
  algorithmExplanation: "F1 is the harmonic mean of precision and recall, and the choice of harmonic rather than ordinary mean is the whole point. A model with perfect precision and 10% recall averages 0.55, which flatters it badly; F1 scores it 0.18, which is closer to how useless it is. F1 is a good default when both errors matter roughly equally — and the wrong choice when they do not, because it hides which side is weak.",
  steps: [
    { line: 1, text: "The harmonic mean, not the ordinary one." },
    { line: 6, text: "Four models, including one that is lopsided." },
    { line: 7, text: "The ordinary mean, shown for comparison." },
    { line: 10, text: "Row two is the case that separates them." },
  ],
  challenge: {
    title: "When Not to Use It",
    difficulty: "Intermediate",
    description: "Name a task where you would deliberately ignore F1 and optimise recall alone, and say why.",
    hint: "Any task where a miss is far more costly than a false alarm."
  }
},

{
  id: 3031,
  title: "Cross-Validation",
  category: "ai-clarity",
  tag: "Clarity 31 • Cross-Validation",
  description: "Rotating which slice of the data is held out, so the score does not depend on one lucky split.",
  concepts: ["folds", "rotation", "stable estimate"],
  codeExample: `data = [10, 12, 11, 13, 40, 12, 11, 10]      # one unusual value at index 4
folds = [data[i::4] for i in range(4)]        # four interleaved slices

scores = []
for index, held_out in enumerate(folds):
    train = [x for f_i, f in enumerate(folds) if f_i != index for x in f]
    predicted = sum(train) / len(train)
    error = sum(abs(predicted - x) for x in held_out) / len(held_out)
    scores.append(error)
    print(f"fold {index}: held out {held_out}, error {error:.2f}")

print(f"\\naverage error across folds: {sum(scores) / len(scores):.2f}")`,
  output: `fold 0: held out [10, 40], error 15.00
fold 1: held out [12, 12], error 3.83
fold 2: held out [11, 11], error 5.17
fold 3: held out [13, 10], error 4.50

average error across folds: 7.12`,
  algorithmExplanation: "A single train/test split gives one score, and that score depends on which rows happened to land in the test set. Cross-validation runs the split several times over, holding out a different slice each round, and averages the results. It costs more compute and buys a more trustworthy estimate — especially on small datasets, where one unusual row landing in the test set can move the score dramatically.",
  steps: [
    { line: 2, text: "Four slices; each takes a turn being held out." },
    { line: 6, text: "Train on the other three, every round." },
    { line: 10, text: "Fold 0 holds the unusual value and scores far worse." },
    { line: 12, text: "Averaging keeps one unlucky split from deciding the verdict." },
  ],
  challenge: {
    title: "How Many Folds?",
    difficulty: "Intermediate",
    description: "What changes if you use 8 folds on 8 rows instead of 4? What do you gain and what does it cost?",
    hint: "More folds means more training data per round and more rounds to run."
  }
},

{
  id: 3032,
  title: "Data Leakage",
  category: "ai-clarity",
  tag: "Clarity 32 • Data Leakage",
  description: "Information from the answer sneaking into the inputs, producing scores that cannot survive production.",
  concepts: ["leakage", "false confidence", "feature hygiene"],
  codeExample: `rows = [
    {"age": 34, "claim_paid": 1, "fraud": 1},
    {"age": 52, "claim_paid": 0, "fraud": 0},
    {"age": 41, "claim_paid": 1, "fraud": 1},
    {"age": 29, "claim_paid": 0, "fraud": 0},
]

# "claim_paid" is only recorded AFTER the fraud investigation finishes.
leaky = sum(1 for r in rows if r["claim_paid"] == r["fraud"])
print(f"using claim_paid: {leaky}/{len(rows)} correct -- looks perfect")

print("\\nbut at prediction time the claim has not been decided yet:")
print("  incoming case:", {"age": 37, "claim_paid": None})
print("  the best feature is simply missing")`,
  output: `using claim_paid: 4/4 correct -- looks perfect

but at prediction time the claim has not been decided yet:
  incoming case: {'age': 37, 'claim_paid': None}
  the best feature is simply missing`,
  algorithmExplanation: "Leakage is when a feature carries information that would not exist at the moment the prediction has to be made. The model looks excellent in evaluation and fails the day it is deployed, because the column it relied on is not available yet. The test is always the same question, asked of every feature: at the instant I need this prediction, would this value already be known? Anything answered 'no' has to go.",
  steps: [
    { line: 2, text: "claim_paid and fraud move together in every row." },
    { line: 9, text: "Perfect accuracy from one column." },
    { line: 12, text: "The timing is what makes it leakage." },
    { line: 14, text: "The model's whole advantage disappears in production." },
  ],
  challenge: {
    title: "Audit the Columns",
    difficulty: "Advanced",
    description: "For a model predicting whether a customer will cancel next month, list three columns that would leak. What do they have in common?",
    hint: "Each one is recorded only after the outcome is known."
  }
},

{
  id: 3033,
  title: "k-Nearest Neighbours",
  category: "ai-clarity",
  tag: "Clarity 33 • k-Nearest Neighbours",
  description: "Classify a new point by looking at the k training points closest to it and taking a vote.",
  concepts: ["distance", "voting", "lazy learning"],
  codeExample: `training = [(1.0, "cat"), (1.2, "cat"), (1.5, "cat"),
            (4.0, "dog"), (4.3, "dog"), (3.8, "dog")]

def knn(value, k):
    nearest = sorted(training, key=lambda pair: abs(pair[0] - value))[:k]
    votes = {}
    for _, label in nearest:
        votes[label] = votes.get(label, 0) + 1
    return max(votes, key=votes.get), nearest

for value in (1.3, 3.9, 2.6):
    label, nearest = knn(value, 3)
    print(f"{value} -> {label}   neighbours: {[n[1] for n in nearest]}")`,
  output: `1.3 -> cat   neighbours: ['cat', 'cat', 'cat']
3.9 -> dog   neighbours: ['dog', 'dog', 'dog']
2.6 -> dog   neighbours: ['cat', 'dog', 'dog']`,
  algorithmExplanation: "k-nearest neighbours does no training at all: it keeps the examples and, when asked, finds the closest ones and lets them vote. That makes it easy to understand and easy to explain — you can always point at the neighbours that decided an answer. The costs are real too: every prediction searches the whole dataset, and the notion of 'close' depends entirely on your features being scaled sensibly.",
  steps: [
    { line: 1, text: "There is no model beyond the stored examples." },
    { line: 5, text: "Find the k closest training points." },
    { line: 8, text: "Each neighbour votes for its own label." },
    { line: 11, text: "The last value sits between the groups, and the vote is close." },
  ],
  challenge: {
    title: "Change k",
    difficulty: "Intermediate",
    description: "Run 2.6 with k=1 and k=5. Why does an even k cause trouble, and what does a very large k converge to?",
    hint: "With k equal to the dataset size, every prediction is the majority label."
  }
},

{
  id: 3034,
  title: "Decision Tree",
  category: "ai-clarity",
  tag: "Clarity 34 • Decision Tree",
  description: "A chain of yes/no questions on the features, ending in a prediction you can read off the path.",
  concepts: ["splits", "branches", "interpretability"],
  codeExample: `def classify(row, trace):
    if row["income"] < 30_000:
        trace.append("income < 30000")
        return "decline"
    trace.append("income >= 30000")
    if row["years_employed"] < 2:
        trace.append("years_employed < 2")
        return "review"
    trace.append("years_employed >= 2")
    return "approve"

for applicant in ({"income": 24_000, "years_employed": 5},
                  {"income": 48_000, "years_employed": 1},
                  {"income": 62_000, "years_employed": 7}):
    path = []
    decision = classify(applicant, path)
    print(f"{decision:<8} because {' and '.join(path)}")`,
  output: `decline  because income < 30000
review   because income >= 30000 and years_employed < 2
approve  because income >= 30000 and years_employed >= 2`,
  algorithmExplanation: "A decision tree splits the data one feature at a time, and each split is chosen during training to separate the classes as cleanly as possible. Its great virtue is that the reasoning is legible: every prediction comes with the exact chain of conditions that produced it, which matters enormously in lending, hiring and medicine. Its weakness is that a deep enough tree can carve out a branch for every training row, which is overfitting in its purest form.",
  steps: [
    { line: 2, text: "The first split: one feature, one threshold." },
    { line: 6, text: "A second split, only for rows that passed the first." },
    { line: 16, text: "The prediction and the reason come out together." },
    { line: 17, text: "Every decision is explainable by the path it took." },
  ],
  challenge: {
    title: "Too Deep",
    difficulty: "Intermediate",
    description: "What would a tree with one branch per training row score on training data, and what would it score on new data?",
    hint: "This is overfitting, and the usual fix is to limit the tree's depth."
  }
},

{
  id: 3035,
  title: "Naive Bayes",
  category: "ai-clarity",
  tag: "Clarity 35 • Naive Bayes",
  description: "Combining the evidence from each feature independently, using how often each one appeared in each class.",
  concepts: ["probability", "independence", "evidence"],
  codeExample: `import math

spam = ["win money now", "claim your prize now", "free money"]
ham  = ["meeting at three", "lunch tomorrow", "the report is ready"]

def counts(docs):
    table = {}
    for doc in docs:
        for word in doc.split():
            table[word] = table.get(word, 0) + 1
    return table, sum(len(d.split()) for d in docs)

spam_counts, spam_total = counts(spam)
ham_counts, ham_total = counts(ham)
vocab = set(spam_counts) | set(ham_counts)

def log_score(message, table, total):
    score = 0.0
    for word in message.split():                    # +1 smoothing for unseen words
        score += math.log((table.get(word, 0) + 1) / (total + len(vocab)))
    return score

message = "claim free money"
print(f"spam score: {log_score(message, spam_counts, spam_total):.3f}")
print(f"ham score:  {log_score(message, ham_counts, ham_total):.3f}")
print("verdict:", "spam" if log_score(message, spam_counts, spam_total) >
      log_score(message, ham_counts, ham_total) else "ham")`,
  output: `spam score: -7.172
ham score:  -9.657
verdict: spam`,
  algorithmExplanation: "Naive Bayes scores a message by asking, for each word separately, how surprising that word would be in each class, then adding the surprises up. It is 'naive' because it pretends the words are independent, which they plainly are not — yet it works remarkably well on text and trains in a single pass over the data. The +1 smoothing exists so that one unseen word cannot multiply the whole score to zero.",
  steps: [
    { line: 13, text: "Training is just counting words per class." },
    { line: 20, text: "Log turns a product of probabilities into a sum." },
    { line: 23, text: "Three words, each contributing evidence independently." },
    { line: 26, text: "The higher score wins." },
  ],
  challenge: {
    title: "Why Logs?",
    difficulty: "Advanced",
    description: "Multiply thirty probabilities of around 0.01 together and print the result. What happens, and how do logs avoid it?",
    hint: "The product underflows towards zero; adding logs does not."
  }
},

{
  id: 3036,
  title: "Regularisation",
  category: "ai-clarity",
  tag: "Clarity 36 • Regularisation",
  description: "Adding a penalty for large parameters, so the model prefers a simpler fit over an exact one.",
  concepts: ["penalty", "simplicity", "overfitting control"],
  codeExample: `rows = [(1.0, 2.1), (2.0, 3.9), (3.0, 6.2)]

def fit_error(slope):
    return sum((slope * x - y) ** 2 for x, y in rows) / len(rows)

def total(slope, strength):
    return fit_error(slope) + strength * slope ** 2

for strength in (0.0, 0.5, 2.0):
    best = min((s / 100 for s in range(0, 400)), key=lambda s: total(s, strength))
    print(f"penalty {strength}: best slope {best:.2f}, fit error {fit_error(best):.3f}")

print("\\nstronger penalties pull the slope towards zero and away from an exact fit")`,
  output: `penalty 0.0: best slope 2.04, fit error 0.014
penalty 0.5: best slope 1.84, fit error 0.193
penalty 2.0: best slope 1.43, fit error 1.726

stronger penalties pull the slope towards zero and away from an exact fit`,
  algorithmExplanation: "Regularisation adds a term to the loss that grows with the size of the parameters, so training has to trade fitting the data against keeping the model small. That trade is exactly what stops a flexible model from contorting itself around noise. The strength is a dial you choose: zero means fit the data at any cost, too high means the model is pulled towards predicting nothing at all.",
  steps: [
    { line: 3, text: "How badly this slope misses the data." },
    { line: 7, text: "The penalty term grows with the size of the parameter." },
    { line: 9, text: "Three settings of the dial." },
    { line: 13, text: "The fit gets worse and the model gets simpler." },
  ],
  challenge: {
    title: "Choose the Dial",
    difficulty: "Advanced",
    description: "How would you pick the strength without looking at the test set?",
    hint: "A validation split, or cross-validation over candidate strengths."
  }
},

{
  id: 3037,
  title: "Neuron",
  category: "ai-clarity",
  tag: "Clarity 37 • Neuron",
  description: "A weighted sum of inputs plus a bias, passed through one function — the whole unit, and nothing more.",
  concepts: ["weights", "bias", "activation"],
  codeExample: `weights = [0.5, -1.2, 0.8]
bias = 0.3
inputs = [1.0, 2.0, 3.0]

weighted = sum(w * x for w, x in zip(weights, inputs))
total = weighted + bias
output = max(0.0, total)                       # ReLU

print("weighted sum:", round(weighted, 2))
print("plus bias:   ", round(total, 2))
print("after ReLU:  ", round(output, 2))`,
  output: `weighted sum: 0.5
plus bias:    0.8
after ReLU:   0.8`,
  algorithmExplanation: "A neuron is three lines of arithmetic: multiply each input by its weight, add them up, add a bias, and pass the result through an activation function. That is the entire unit. What makes networks powerful is not any cleverness inside a neuron but the number of them and how they are wired together — the weights and biases are the parameters that training adjusts, and there are a great many of them.",
  steps: [
    { line: 1, text: "One weight per input; these are learned." },
    { line: 5, text: "Multiply and add: the whole computation." },
    { line: 6, text: "The bias shifts the output up or down regardless of input." },
    { line: 7, text: "The activation function, which is the only non-linear part." },
  ],
  challenge: {
    title: "Kill the Activation",
    difficulty: "Intermediate",
    description: "Remove the ReLU and stack two neurons. Show that the result is still a single weighted sum — why does that make the activation essential?",
    hint: "Composing linear functions gives another linear function."
  }
},

{
  id: 3038,
  title: "Activation Function",
  category: "ai-clarity",
  tag: "Clarity 38 • Activation Function",
  description: "The non-linear step after the weighted sum, without which a deep network collapses into a single line.",
  concepts: ["non-linearity", "ReLU", "depth"],
  codeExample: `def relu(x):
    return max(0.0, x)

print("ReLU:", [relu(x) for x in (-2.0, -0.5, 0.0, 0.5, 2.0)])

# Two linear layers with no activation collapse into one.
def layer(x, w, b):
    return w * x + b

stacked = lambda x: layer(layer(x, 2.0, 1.0), 3.0, -1.0)
print("stacked linear layers at x=4:", stacked(4.0))
print("one equivalent line 6x + 2 :", 6.0 * 4.0 + 2.0)
print("\\nwith ReLU between them, that collapse is impossible")`,
  output: `ReLU: [0.0, 0.0, 0.0, 0.5, 2.0]
stacked linear layers at x=4: 26.0
one equivalent line 6x + 2 : 26.0

with ReLU between them, that collapse is impossible`,
  algorithmExplanation: "Without an activation function, stacking layers gains you nothing: two linear layers are algebraically identical to one, so a hundred of them would still only draw a straight boundary. The activation introduces a bend, and bends compose into arbitrarily complicated shapes. ReLU is the usual choice because it is trivially cheap and, unlike sigmoid, does not flatten out for large positive inputs.",
  steps: [
    { line: 1, text: "Negative in, zero out; positive in, unchanged." },
    { line: 7, text: "One linear layer: multiply and shift." },
    { line: 10, text: "Two layers in a row, no activation between them." },
    { line: 12, text: "Identical to a single line — the depth bought nothing." },
  ],
  challenge: {
    title: "Dead Neurons",
    difficulty: "Intermediate",
    description: "A neuron whose total is always negative outputs zero for every input. What does that mean for its gradient, and hence for its training?",
    hint: "A zero gradient means the weights stop updating."
  }
},

{
  id: 3039,
  title: "Layers & Forward Pass",
  category: "ai-clarity",
  tag: "Clarity 39 • Layers & Forward Pass",
  description: "Pushing an input through each layer in turn until a prediction comes out the other end.",
  concepts: ["layers", "forward pass", "composition"],
  codeExample: `def relu(x):
    return max(0.0, x)

layer1 = [([0.5, -0.2], 0.1), ([0.3, 0.8], -0.4)]      # two neurons, two inputs each
layer2 = [([1.0, -1.0], 0.2)]                           # one output neuron

def forward(inputs, layer, activate):
    return [activate(sum(w * x for w, x in zip(weights, inputs)) + bias)
            for weights, bias in layer]

inputs = [2.0, 3.0]
hidden = forward(inputs, layer1, relu)
output = forward(hidden, layer2, lambda x: x)

print("inputs:", inputs)
print("hidden:", [round(h, 3) for h in hidden])
print("output:", [round(o, 3) for o in output])`,
  output: `inputs: [2.0, 3.0]
hidden: [0.5, 2.6]
output: [-1.9]`,
  algorithmExplanation: "A forward pass is just this: the outputs of one layer become the inputs of the next, repeated until the final layer produces the prediction. Nothing else happens during inference. Every layer is the same operation — weighted sums followed by an activation — so the code above is, structurally, what runs in a network with a hundred layers, only with far larger lists and matrix arithmetic doing the multiplying.",
  steps: [
    { line: 4, text: "A layer is a list of neurons." },
    { line: 7, text: "One function runs any layer of any size." },
    { line: 12, text: "The first layer's output becomes the second layer's input." },
    { line: 13, text: "The last layer usually has no activation for a regression output." },
  ],
  challenge: {
    title: "Count the Parameters",
    difficulty: "Intermediate",
    description: "How many weights and biases does this network have in total? Generalise the count to a network with layer sizes 2, 8, 8, 1.",
    hint: "Each neuron holds one weight per input, plus one bias."
  }
},

{
  id: 3040,
  title: "Backpropagation",
  category: "ai-clarity",
  tag: "Clarity 40 • Backpropagation",
  description: "Working backwards from the error to find how much each weight contributed, so each one can be corrected.",
  concepts: ["chain rule", "blame", "gradients"],
  codeExample: `# One neuron, no activation: prediction = w * x + b.
w, b, x, target = 0.5, 0.0, 2.0, 3.0
rate = 0.05

for step in range(1, 6):
    prediction = w * x + b
    error = prediction - target
    # Chain rule: d(error squared)/dw = 2 * error * x, and /db = 2 * error.
    grad_w = 2 * error * x
    grad_b = 2 * error
    w -= rate * grad_w
    b -= rate * grad_b
    print(f"step {step}: prediction {prediction:.3f}, error {error:+.3f}, w {w:.3f}, b {b:.3f}")`,
  output: `step 1: prediction 1.000, error -2.000, w 0.900, b 0.200
step 2: prediction 2.000, error -1.000, w 1.100, b 0.300
step 3: prediction 2.500, error -0.500, w 1.200, b 0.350
step 4: prediction 2.750, error -0.250, w 1.250, b 0.375
step 5: prediction 2.875, error -0.125, w 1.275, b 0.388`,
  algorithmExplanation: "Backpropagation is the chain rule applied to a network. The forward pass produces a prediction and an error; the backward pass asks, layer by layer from the output towards the input, how much each weight contributed to that error. Each weight then moves against its own gradient. The reason it scales to billions of parameters is that the backward pass reuses the work of the layer above it rather than recomputing anything.",
  steps: [
    { line: 6, text: "Forward: compute the prediction." },
    { line: 7, text: "Compare it with the truth." },
    { line: 9, text: "Backward: how much this weight contributed to the error." },
    { line: 11, text: "Correct the weight against its own gradient." },
  ],
  challenge: {
    title: "Two Layers",
    difficulty: "Advanced",
    description: "Why does the gradient for a weight in the first layer depend on the weights in the second?",
    hint: "Its effect on the error travels through everything downstream of it."
  }
},

{
  id: 3041,
  title: "Epoch & Batch",
  category: "ai-clarity",
  tag: "Clarity 41 • Epoch & Batch",
  description: "How many examples each update sees, and how many times training walks through the whole dataset.",
  concepts: ["epoch", "batch size", "updates"],
  codeExample: `data = list(range(1, 13))          # twelve training examples
batch_size = 4
epochs = 3

batches = [data[i:i + batch_size] for i in range(0, len(data), batch_size)]
print("batches:", batches)

updates = 0
for epoch in range(1, epochs + 1):
    for batch in batches:
        updates += 1
    print(f"epoch {epoch}: {len(batches)} batches -> {updates} updates so far")

print(f"\\n{len(data)} examples, batch size {batch_size}, {epochs} epochs")
print(f"total weight updates: {updates}")`,
  output: `batches: [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]
epoch 1: 3 batches -> 3 updates so far
epoch 2: 3 batches -> 6 updates so far
epoch 3: 3 batches -> 9 updates so far

12 examples, batch size 4, 3 epochs
total weight updates: 9`,
  algorithmExplanation: "An epoch is one pass over the whole training set; a batch is the group of examples averaged together before each weight update. The two numbers decide how many updates training performs and how noisy each one is. Small batches update often on noisy estimates, which can escape shallow traps; large batches update rarely on steadier estimates and use hardware better. Neither is universally right.",
  steps: [
    { line: 2, text: "Four examples contribute to each update." },
    { line: 5, text: "Twelve examples split into three batches." },
    { line: 11, text: "One weight update per batch, not per example." },
    { line: 15, text: "Three epochs times three batches: nine updates." },
  ],
  challenge: {
    title: "Batch of One",
    difficulty: "Intermediate",
    description: "Set the batch size to 1 and to 12. How many updates does each produce, and which would you expect to be noisier?",
    hint: "Fewer examples per update means a noisier estimate of the gradient."
  }
},

{
  id: 3042,
  title: "Tokenisation",
  category: "ai-clarity",
  tag: "Clarity 42 • Tokenisation",
  description: "Cutting text into the small pieces a model actually works with, which are not always whole words.",
  concepts: ["tokens", "vocabulary", "splitting"],
  codeExample: `import re

text = "Don't split hairs -- tokenising isn't trivial."

print("by whitespace:", text.split())
print("by word chars:", re.findall(r"[A-Za-z']+", text))

# Sub-word style: keep known words whole, break unknown ones into pieces.
known = {"token", "ising", "is", "n't", "trivial"}
def sub_word(word):
    pieces, rest = [], word
    while rest:
        for size in range(len(rest), 0, -1):
            if rest[:size] in known or size == 1:
                pieces.append(rest[:size])
                rest = rest[size:]
                break
    return pieces

print("sub-word 'tokenising':", sub_word("tokenising"))`,
  output: `by whitespace: ["Don't", 'split', 'hairs', '--', 'tokenising', "isn't", 'trivial.']
by word chars: ["Don't", 'split', 'hairs', 'tokenising', "isn't", 'trivial']
sub-word 'tokenising': ['token', 'ising']`,
  algorithmExplanation: "A model cannot read characters directly; text is first cut into tokens and each token is looked up as a number. How you cut matters. Whitespace splitting keeps punctuation glued to words and cannot handle a word it has never seen. Sub-word schemes, which is what large language models use, break unknown words into known fragments, so nothing is ever out of vocabulary — at the cost of tokens that do not line up with words, which is why token counts and word counts never match.",
  steps: [
    { line: 5, text: "Punctuation stays stuck to the words." },
    { line: 6, text: "Cleaner, but it throws the punctuation away." },
    { line: 9, text: "A small vocabulary of known pieces." },
    { line: 20, text: "An unseen word becomes two known fragments." },
  ],
  challenge: {
    title: "Count the Difference",
    difficulty: "Intermediate",
    description: "Count the words and the sub-word tokens in one paragraph. Why does that gap matter when a service charges per token?",
    hint: "Tokens are usually more numerous than words, and the ratio varies by language."
  }
},

{
  id: 3043,
  title: "Bag of Words",
  category: "ai-clarity",
  tag: "Clarity 43 • Bag of Words",
  description: "Turning a document into a vector of word counts, deliberately forgetting the order.",
  concepts: ["counts", "vector", "lost order"],
  codeExample: `docs = ["the cat sat on the mat", "the dog sat on the log",
        "the dog bites the man", "the man bites the dog"]
vocab = sorted({word for doc in docs for word in doc.split()})
print("vocabulary:", vocab)

def vectorise(doc):
    words = doc.split()
    return [words.count(term) for term in vocab]

for doc in docs:
    print(f"{doc!r:<26} -> {vectorise(doc)}")

print("\\nthe last two say opposite things and have the same vector")`,
  output: `vocabulary: ['bites', 'cat', 'dog', 'log', 'man', 'mat', 'on', 'sat', 'the']
'the cat sat on the mat'   -> [0, 1, 0, 0, 0, 1, 1, 1, 2]
'the dog sat on the log'   -> [0, 0, 1, 1, 0, 0, 1, 1, 2]
'the dog bites the man'    -> [1, 0, 1, 0, 1, 0, 0, 0, 2]
'the man bites the dog'    -> [1, 0, 1, 0, 1, 0, 0, 0, 2]

the last two say opposite things and have the same vector`,
  algorithmExplanation: "Bag of words is the simplest way to turn text into numbers: fix a vocabulary, then count how often each term appears. It is fast, transparent, and surprisingly effective for topic-level tasks like spam filtering. The name is honest about its weakness — the words go into a bag and the order is gone, so two sentences with opposite meanings can produce identical vectors. Everything from n-grams to transformers exists to recover what the bag discards.",
  steps: [
    { line: 3, text: "One fixed position per term, shared by every document." },
    { line: 8, text: "A document becomes a list of counts." },
    { line: 10, text: "Two documents, two vectors of the same length." },
    { line: 13, text: "Order is gone, so sentences with opposite meanings collide." },
  ],
  challenge: {
    title: "Keep Some Order",
    difficulty: "Intermediate",
    description: "Count pairs of adjacent words instead of single words. Do 'dog bites man' and 'man bites dog' still collide?",
    hint: "Pairs are called bigrams, and they recover a little of the lost order."
  }
},

{
  id: 3044,
  title: "TF-IDF",
  category: "ai-clarity",
  tag: "Clarity 44 • TF-IDF",
  description: "Weighting a word by how often it appears here and how rare it is everywhere else.",
  concepts: ["term frequency", "rarity", "weighting"],
  codeExample: `import math

docs = ["the cat sat on the mat",
        "the dog sat on the log",
        "the cat chased the dog"]
terms = ["the", "cat", "chased"]

def tf(term, doc):
    words = doc.split()
    return words.count(term) / len(words)

def idf(term):
    appearing = sum(1 for doc in docs if term in doc.split())
    return math.log(len(docs) / appearing)

target = docs[2]
for term in terms:
    print(f"{term:<8} tf={tf(term, target):.3f}  idf={idf(term):.3f}  "
          f"tf-idf={tf(term, target) * idf(term):.4f}")`,
  output: `the      tf=0.400  idf=0.000  tf-idf=0.0000
cat      tf=0.200  idf=0.405  tf-idf=0.0811
chased   tf=0.200  idf=1.099  tf-idf=0.2197`,
  algorithmExplanation: "Raw counts make 'the' the most important word in every document, which is plainly wrong. TF-IDF fixes that by multiplying how often a term appears in this document by how rare it is across the collection. A term in every document has an IDF of zero and drops out entirely; a term appearing in one document out of three gets a large weight. The result is a vector where the high numbers are the words that actually distinguish this document.",
  steps: [
    { line: 8, text: "Term frequency: how much of this document is this word." },
    { line: 12, text: "Inverse document frequency: how rare the word is overall." },
    { line: 13, text: "A word in every document scores log(1), which is zero." },
    { line: 17, text: "'the' is frequent and worthless; 'chased' is rare and decisive." },
  ],
  challenge: {
    title: "Add a Document",
    difficulty: "Advanced",
    description: "Add a fourth document containing 'chased'. What happens to its IDF, and what does that say about rarity?",
    hint: "The more documents a term appears in, the less it distinguishes any of them."
  }
},

{
  id: 3045,
  title: "Embedding",
  category: "ai-clarity",
  tag: "Clarity 45 • Embedding",
  description: "Representing a word or a document as a short list of numbers where closeness means similar meaning.",
  concepts: ["vectors", "meaning", "dense representation"],
  codeExample: `# A tiny hand-built embedding: two axes, chosen so nearby vectors mean
# similar things. Real embeddings are learned and have hundreds of axes.
embedding = {                 # (is_animal, is_vehicle)
    "cat":   [0.9, 0.0],
    "dog":   [0.95, 0.05],
    "car":   [0.0, 0.9],
    "truck": [0.05, 0.95],
}

def distance(a, b):
    return sum((x - y) ** 2 for x, y in zip(a, b)) ** 0.5

pairs = [("cat", "dog"), ("cat", "car"), ("car", "truck")]
for left, right in pairs:
    print(f"{left:<6} to {right:<6} distance {distance(embedding[left], embedding[right]):.3f}")

print("\\nanimals sit near animals; vehicles sit near vehicles")`,
  output: `cat    to dog    distance 0.071
cat    to car    distance 1.273
car    to truck  distance 0.071

animals sit near animals; vehicles sit near vehicles`,
  algorithmExplanation: "A bag-of-words vector has one slot per vocabulary word and no notion that 'cat' and 'dog' are related — they are simply different slots. An embedding is a short dense vector where position carries meaning, so related things end up near each other. Real embeddings are learned from how words are used, and their axes have no tidy names; the two labelled axes here exist only to make the geometry visible.",
  steps: [
    { line: 3, text: "Each word is a point in the same small space." },
    { line: 10, text: "Straight-line distance between two points." },
    { line: 14, text: "Related words are close; unrelated words are far." },
    { line: 17, text: "Meaning has become geometry, which is the whole idea." },
  ],
  challenge: {
    title: "Place a New Word",
    difficulty: "Advanced",
    description: "Add 'bicycle' and 'hamster' with plausible coordinates, then check the distances match your intuition. What would break if the axes were random?",
    hint: "The geometry is only useful if position actually encodes meaning."
  }
},

{
  id: 3046,
  title: "Cosine Similarity",
  category: "ai-clarity",
  tag: "Clarity 46 • Cosine Similarity",
  description: "Comparing two vectors by the angle between them, ignoring how long either one is.",
  concepts: ["angle", "normalisation", "similarity"],
  codeExample: `def dot(a, b):
    return sum(x * y for x, y in zip(a, b))

def cosine(a, b):
    return dot(a, b) / ((dot(a, a) ** 0.5) * (dot(b, b) ** 0.5))

short = [1, 2, 1]          # a short document
long_version = [10, 20, 10]  # the same mix of words, ten times as much text
different = [5, 0, 0]

print("short vs long_version:", round(cosine(short, long_version), 4))
print("short vs different:   ", round(cosine(short, different), 4))
print("\\nEuclidean distance would call the first pair far apart:")
print("  distance:", round(sum((a - b) ** 2 for a, b in zip(short, long_version)) ** 0.5, 2))`,
  output: `short vs long_version: 1.0
short vs different:    0.4082

Euclidean distance would call the first pair far apart:
  distance: 22.05`,
  algorithmExplanation: "Two documents about the same topic can have very different lengths, and raw distance treats that difference as disagreement. Cosine similarity measures only the angle between the vectors, so a document and a ten-times-longer version of itself score a perfect 1.0. That is why it is the default for comparing text embeddings, and why vector search rankings are usually cosine scores rather than distances.",
  steps: [
    { line: 4, text: "Dot product divided by both lengths: the cosine of the angle." },
    { line: 8, text: "Same direction, ten times the magnitude." },
    { line: 11, text: "Exactly 1.0 — identical direction, length ignored." },
    { line: 14, text: "Straight-line distance calls them far apart, which is misleading here." },
  ],
  challenge: {
    title: "Opposite Directions",
    difficulty: "Advanced",
    description: "What cosine do you get for [1, 0] and [-1, 0]? What does a negative similarity mean for word counts, which are never negative?",
    hint: "Count vectors live in one corner of the space, so cosine there stays between 0 and 1."
  }
},

{
  id: 3047,
  title: "Language Model",
  category: "ai-clarity",
  tag: "Clarity 47 • Language Model",
  description: "A model that predicts the next token, one at a time, using everything written so far.",
  concepts: ["next token", "probability", "generation"],
  codeExample: `# A toy model: learn which word follows which, from three sentences.
corpus = "the cat sat the cat ran the dog sat".split()

following = {}
for current, nxt in zip(corpus, corpus[1:]):
    following.setdefault(current, {})
    following[current][nxt] = following[current].get(nxt, 0) + 1

print("after 'the':", following["the"])
print("after 'cat':", following["cat"])

word, produced = "the", ["the"]
for _ in range(3):
    options = following.get(word, {".": 1})
    word = max(options, key=options.get)
    produced.append(word)
print("\\ngenerated:", " ".join(produced))`,
  output: `after 'the': {'cat': 2, 'dog': 1}
after 'cat': {'sat': 1, 'ran': 1}

generated: the cat sat the`,
  algorithmExplanation: "A language model does exactly one thing: given the tokens so far, it produces a probability for every possible next token. Generation is that single step repeated, with each produced token appended and fed back in. The toy here counts which word followed which and always takes the most common; a large model computes those probabilities with billions of learned parameters instead of a count table, but the loop it sits inside is this one.",
  steps: [
    { line: 5, text: "Training: count what followed what." },
    { line: 9, text: "The model's knowledge is a distribution over next words." },
    { line: 13, text: "Generation is one prediction, repeated." },
    { line: 17, text: "Each word produced becomes the context for the next." },
  ],
  challenge: {
    title: "Two Words of Context",
    difficulty: "Intermediate",
    description: "Key the table on pairs of words instead of single words. Why does more context produce better continuations, and what does it cost?",
    hint: "The table grows quickly, and most pairs are never seen."
  }
},

{
  id: 3048,
  title: "Prompt",
  category: "ai-clarity",
  tag: "Clarity 48 • Prompt",
  description: "The text handed to a language model, which is the only thing steering what comes back.",
  concepts: ["instruction", "context", "specificity"],
  codeExample: `def build_prompt(instruction, context, question):
    parts = [f"Instruction: {instruction}"]
    if context:
        parts.append("Context:\\n" + "\\n".join(f"- {c}" for c in context))
    parts.append(f"Question: {question}")
    return "\\n\\n".join(parts)

vague = build_prompt("Answer the question.", [], "Is the order late?")
precise = build_prompt(
    "Answer using only the context. If the context does not say, reply 'unknown'.",
    ["Order 812 shipped on 2026-03-02.", "Standard delivery takes 3 working days."],
    "Is order 812 late as of 2026-03-10?")

print(vague)
print("\\n" + "-" * 40 + "\\n")
print(precise)`,
  output: `Instruction: Answer the question.

Question: Is the order late?

----------------------------------------

Instruction: Answer using only the context. If the context does not say, reply 'unknown'.

Context:
- Order 812 shipped on 2026-03-02.
- Standard delivery takes 3 working days.

Question: Is order 812 late as of 2026-03-10?`,
  algorithmExplanation: "A prompt is not a question, it is the entire input: the instruction, whatever context you supply, and the actual request. Everything the model will use has to be in there, because it has no access to your database, your previous conversation, or today's date unless you put them in. The difference between the two prompts here is not politeness — the second one states what to do when the answer is not available, which is the single most useful line in most prompts.",
  steps: [
    { line: 1, text: "A prompt is assembled from parts, like any other input." },
    { line: 4, text: "Facts the model cannot otherwise know must be supplied." },
    { line: 8, text: "No context, no date, no order number: nothing to work with." },
    { line: 9, text: "Instruction, facts, and what to do when the answer is missing." },
  ],
  challenge: {
    title: "Write the Refusal",
    difficulty: "Intermediate",
    description: "Add one line to the instruction telling the model what to do if the context contradicts itself. Why is that worth specifying in advance?",
    hint: "Unspecified cases are where unpredictable answers come from."
  }
},

{
  id: 3049,
  title: "Context Window",
  category: "ai-clarity",
  tag: "Clarity 49 • Context Window",
  description: "The hard limit on how many tokens a model can consider at once, and what happens when you exceed it.",
  concepts: ["token limit", "truncation", "budget"],
  codeExample: `LIMIT = 20                                   # tokens, kept small to see the effect

system = "Answer only from the notes.".split()
notes = ("Order 812 shipped on 2026-03-02 . "
         "Order 813 shipped on 2026-03-05 . "
         "Standard delivery takes 3 working days .").split()
question = "When did order 812 ship ?".split()

budget = LIMIT - len(system) - len(question)
kept = notes[:budget]
print(f"limit {LIMIT}: system {len(system)}, question {len(question)}, notes budget {budget}")
print("notes kept:   ", " ".join(kept))
print("notes dropped:", " ".join(notes[budget:]))
print("\\nthe answer to the question is still present -- this time")`,
  output: `limit 20: system 5, question 6, notes budget 9
notes kept:    Order 812 shipped on 2026-03-02 . Order 813 shipped
notes dropped: on 2026-03-05 . Standard delivery takes 3 working days .

the answer to the question is still present -- this time`,
  algorithmExplanation: "Every model has a maximum number of tokens it can attend to, and the instruction, the context and the question all come out of the same budget. When the input is too long something must be dropped, and the dangerous part is that dropping is silent: the model answers confidently from whatever survived. Deciding what to keep — the most recent turns, the most relevant documents, a summary of the rest — is the main engineering problem in building on top of these models.",
  steps: [
    { line: 1, text: "A fixed ceiling on the whole input." },
    { line: 9, text: "The instruction and question are charged against the same budget." },
    { line: 13, text: "Something had to go, and nothing warned you." },
    { line: 14, text: "Order matters: put the relevant material first." },
  ],
  challenge: {
    title: "Ask About 813",
    difficulty: "Intermediate",
    description: "Change the question to ask about order 813 and rerun. Where did the answer go, and what would you change about how the notes are selected?",
    hint: "Selecting notes by relevance to the question is what retrieval does."
  }
},

{
  id: 3050,
  title: "Temperature & Sampling",
  category: "ai-clarity",
  tag: "Clarity 50 • Temperature & Sampling",
  description: "Choosing how the next token is picked from the model's probabilities: always the top one, or sampled.",
  concepts: ["greedy", "sampling", "randomness"],
  codeExample: `import math, random

scores = {"sat": 3.0, "ran": 2.4, "slept": 1.1, "exploded": -1.0}

def softmax(temperature):
    scaled = {w: math.exp(s / temperature) for w, s in scores.items()}
    total = sum(scaled.values())
    return {w: v / total for w, v in scaled.items()}

for temperature in (0.2, 1.0, 2.0):
    probabilities = softmax(temperature)
    shown = {w: round(p, 3) for w, p in probabilities.items()}
    print(f"temperature {temperature}: {shown}")

rng = random.Random(18)
for temperature in (0.2, 2.0):
    probabilities = softmax(temperature)
    picks = rng.choices(list(probabilities), weights=list(probabilities.values()), k=8)
    print(f"\\neight samples at temperature {temperature}: {picks}")
print("\\ngreedy would always pick:", max(scores, key=scores.get))`,
  output: `temperature 0.2: {'sat': 0.953, 'ran': 0.047, 'slept': 0.0, 'exploded': 0.0}
temperature 1.0: {'sat': 0.583, 'ran': 0.32, 'slept': 0.087, 'exploded': 0.011}
temperature 2.0: {'sat': 0.442, 'ran': 0.327, 'slept': 0.171, 'exploded': 0.06}

eight samples at temperature 0.2: ['sat', 'sat', 'sat', 'sat', 'sat', 'sat', 'sat', 'sat']

eight samples at temperature 2.0: ['sat', 'sat', 'ran', 'sat', 'ran', 'slept', 'slept', 'exploded']

greedy would always pick: sat`,
  algorithmExplanation: "The model gives scores for every possible next token; temperature decides how sharply those scores become probabilities. Low temperature concentrates almost all the weight on the top token, so output is near-deterministic and repetitive. High temperature flattens the distribution, so unlikely tokens start appearing — more varied, and more likely to be wrong. Greedy decoding is the limit as temperature approaches zero, and it is what you want when there is one correct answer.",
  steps: [
    { line: 5, text: "Scores become probabilities, scaled by temperature." },
    { line: 10, text: "Low temperature sharpens; high temperature flattens." },
    { line: 18, text: "Sampling draws from the distribution rather than taking the top." },
    { line: 20, text: "Greedy is deterministic, which is sometimes exactly what you want." },
  ],
  challenge: {
    title: "Pick a Setting",
    difficulty: "Advanced",
    description: "Which temperature would you use for extracting a date from an invoice, and which for brainstorming names? Say why.",
    hint: "Randomness is a feature for one of those tasks and a defect for the other."
  }
},

{
  id: 3051,
  title: "Hallucination",
  category: "ai-clarity",
  tag: "Clarity 51 • Hallucination",
  description: "Fluent output that is simply false, produced because the model is completing text rather than looking anything up.",
  concepts: ["fabrication", "grounding", "verification"],
  codeExample: `# A toy generator that always completes the pattern, even with no evidence.
facts = {"812": "2026-03-02"}

def ungrounded(order_id):
    return f"Order {order_id} shipped on 2026-03-0{len(order_id)}."   # always answers

def grounded(order_id):
    if order_id not in facts:
        return f"I have no record of order {order_id}."
    return f"Order {order_id} shipped on {facts[order_id]}."

for order_id in ("812", "999"):
    print(f"ungrounded: {ungrounded(order_id)}")
    print(f"grounded:   {grounded(order_id)}")
    print()`,
  output: `ungrounded: Order 812 shipped on 2026-03-03.
grounded:   Order 812 shipped on 2026-03-02.

ungrounded: Order 999 shipped on 2026-03-03.
grounded:   I have no record of order 999.`,
  algorithmExplanation: "A language model produces the most plausible continuation, and a plausible continuation of 'Order 999 shipped on' is a date — whether or not such an order exists. Nothing in the mechanism checks anything against the world, which is why the false answers look exactly as confident as the true ones. The defences are structural rather than stylistic: supply the facts in the prompt, require citations back to that supplied text, and let the system say it does not know.",
  steps: [
    { line: 2, text: "One real record; everything else is unknown." },
    { line: 5, text: "A pattern-completer never refuses, so it never signals doubt." },
    { line: 8, text: "Grounding means checking before answering." },
    { line: 12, text: "The ungrounded line is just as confident about an order that does not exist." },
  ],
  challenge: {
    title: "Cite the Source",
    difficulty: "Advanced",
    description: "Change grounded() to return the answer together with the record it came from. Why does a citation help a reader more than a confidence score?",
    hint: "A citation can be checked; a confidence number cannot."
  }
},

{
  id: 3052,
  title: "Retrieval-Augmented Generation",
  category: "ai-clarity",
  tag: "Clarity 52 • Retrieval-Augmented Generation",
  description: "Fetching the relevant documents first, then answering only from what was fetched.",
  concepts: ["retrieval", "grounding", "pipeline"],
  codeExample: `documents = [
    "Refunds are issued within 14 days of delivery.",
    "Order 812 was delivered on 2026-03-05.",
    "Our office is closed on public holidays.",
]

def retrieve(question, k=2):
    words = set(question.lower().replace("?", "").split())
    scored = sorted(documents,
                    key=lambda d: len(words & set(d.lower().replace(".", "").split())),
                    reverse=True)
    return scored[:k]

question = "When was order 812 delivered?"
found = retrieve(question)
print("retrieved:")
for doc in found:
    print(" -", doc)

prompt = "Answer using only these facts:\\n" + "\\n".join(found) + f"\\n\\nQuestion: {question}"
print("\\nprompt sent to the model:\\n" + prompt)`,
  output: `retrieved:
 - Order 812 was delivered on 2026-03-05.
 - Refunds are issued within 14 days of delivery.

prompt sent to the model:
Answer using only these facts:
Order 812 was delivered on 2026-03-05.
Refunds are issued within 14 days of delivery.

Question: When was order 812 delivered?`,
  algorithmExplanation: "Retrieval-augmented generation splits the work in two: a search step finds the handful of documents that bear on the question, and the model is then asked to answer using only those. It is how a general model answers questions about your private data without being retrained, and it turns a hallucination problem into a search problem — if the retrieval brings back the wrong documents, the answer will be wrong no matter how good the model is.",
  steps: [
    { line: 7, text: "Step one is search, and it happens before the model is involved." },
    { line: 12, text: "Only the top few documents make it into the prompt." },
    { line: 15, text: "The delivery record ranks above the holiday notice." },
    { line: 20, text: "Step two: the model sees the question and the retrieved facts, nothing else." },
  ],
  challenge: {
    title: "Break the Retrieval",
    difficulty: "Advanced",
    description: "Ask 'What is the refund window for order 812?' and look at what comes back. What happens to the answer when retrieval returns the wrong documents?",
    hint: "The generation step can only be as good as what the search step found."
  }
},

{
  id: 3053,
  title: "Bias in Training Data",
  category: "ai-clarity",
  tag: "Clarity 53 • Bias in Training Data",
  description: "A model trained on unrepresentative examples reproduces the gap, and reports high accuracy while doing it.",
  concepts: ["representation", "skew", "harm"],
  codeExample: `# Historical hiring decisions: one group is barely represented.
history = ([("group A", "hired")] * 60 + [("group A", "rejected")] * 20 +
           [("group B", "hired")] * 2  + [("group B", "rejected")] * 18)

def rate(group):
    rows = [outcome for g, outcome in history if g == group]
    return sum(1 for o in rows if o == "hired") / len(rows), len(rows)

for group in ("group A", "group B"):
    hired, total = rate(group)
    print(f"{group}: {total:>3} records, hired {hired:.0%}")

model_says = lambda group: "hired" if rate(group)[0] > 0.5 else "rejected"
correct = sum(1 for g, o in history if model_says(g) == o)
print(f"\\nmodel accuracy: {correct}/{len(history)} = {correct / len(history):.0%}")
print("it reproduces the historical gap exactly, and scores well for doing so")`,
  output: `group A:  80 records, hired 75%
group B:  20 records, hired 10%

model accuracy: 78/100 = 78%
it reproduces the historical gap exactly, and scores well for doing so`,
  algorithmExplanation: "A model learns the patterns in its training data, including the ones nobody intended it to learn. Here the historical records contain a large gap between two groups, so the model predicts that gap and is rewarded by its accuracy score for doing so. No amount of algorithmic care fixes this, because the algorithm is working correctly — the problem is in the data and in the decision to treat past outcomes as ground truth. Measuring performance per group, rather than overall, is what makes it visible.",
  steps: [
    { line: 2, text: "Eighty records for one group, twenty for the other." },
    { line: 7, text: "The hiring rates differ sharply." },
    { line: 14, text: "Overall accuracy looks respectable." },
    { line: 16, text: "A good score and an unacceptable model are compatible." },
  ],
  challenge: {
    title: "Per-Group Metrics",
    difficulty: "Advanced",
    description: "Compute accuracy separately for each group. Which of the two numbers would a single overall figure have hidden?",
    hint: "Aggregate metrics average away exactly the disparities that matter."
  }
},

{
  id: 3054,
  title: "Explainability",
  category: "ai-clarity",
  tag: "Clarity 54 • Explainability",
  description: "Being able to say which inputs drove a particular decision, not just what the decision was.",
  concepts: ["attribution", "transparency", "accountability"],
  codeExample: `weights = {"income": 0.6, "years_employed": 0.3, "postcode_score": -0.4}
applicant = {"income": 0.8, "years_employed": 0.2, "postcode_score": 0.9}

contributions = {k: round(weights[k] * applicant[k], 3) for k in weights}
total = round(sum(contributions.values()), 3)

print("decision score:", total, "->", "approve" if total > 0 else "decline")
print("\\nwhy:")
for name, value in sorted(contributions.items(), key=lambda kv: -abs(kv[1])):
    print(f"  {name:<16} {value:+.3f}")
print("\\nthe postcode pushed hardest towards a decline")`,
  output: `decision score: 0.18 -> approve

why:
  income           +0.480
  postcode_score   -0.360
  years_employed   +0.060

the postcode pushed hardest towards a decline`,
  algorithmExplanation: "An explanation attributes a decision to its inputs. For a weighted sum it is immediate — each contribution is the weight times the value — and for complex models it has to be approximated, which is what techniques like SHAP do. It matters for two separate reasons: people affected by automated decisions are often legally entitled to a reason, and attributions are how a team notices that a model is leaning on a feature it should not be using, such as the postcode here.",
  steps: [
    { line: 4, text: "Each input's contribution, separately." },
    { line: 7, text: "The decision on its own explains nothing." },
    { line: 9, text: "Ranked by how much each input moved the result." },
    { line: 11, text: "Which raises a question the accuracy score never would." },
  ],
  challenge: {
    title: "Remove the Feature",
    difficulty: "Advanced",
    description: "Set the postcode weight to zero and see whether the decision flips. If a feature is a proxy for something you may not use, is dropping it enough?",
    hint: "Other features can carry the same information indirectly."
  }
},

{
  id: 3055,
  title: "Human in the Loop",
  category: "ai-clarity",
  tag: "Clarity 55 • Human in the Loop",
  description: "Routing the uncertain cases to a person instead of forcing the model to decide everything.",
  concepts: ["confidence", "escalation", "coverage"],
  codeExample: `cases = [("a", 0.97), ("b", 0.55), ("c", 0.02), ("d", 0.48), ("e", 0.88)]
HIGH, LOW = 0.85, 0.15

auto, review = [], []
for name, confidence in cases:
    if confidence >= HIGH or confidence <= LOW:
        auto.append((name, "approve" if confidence >= HIGH else "decline"))
    else:
        review.append((name, confidence))

print("decided automatically:", auto)
print("sent to a person:     ", review)
print(f"\\ncoverage: {len(auto)}/{len(cases)} handled by the model")`,
  output: `decided automatically: [('a', 'approve'), ('c', 'decline'), ('e', 'approve')]
sent to a person:      [('b', 0.55), ('d', 0.48)]

coverage: 3/5 handled by the model`,
  algorithmExplanation: "A model does not have to answer every case. Setting thresholds so that only confident predictions are acted on, and everything in between goes to a person, trades coverage for reliability — and that trade is usually worth making wherever a wrong answer is costly. It also produces exactly the right training data over time, because the cases a person reviews are the ones the model found hardest.",
  steps: [
    { line: 2, text: "Two thresholds, not one: confident yes, confident no, and everything between." },
    { line: 7, text: "Only confident cases are decided automatically." },
    { line: 9, text: "The uncertain middle goes to a person." },
    { line: 13, text: "Coverage is a dial, and the thresholds set it." },
  ],
  challenge: {
    title: "Move the Thresholds",
    difficulty: "Intermediate",
    description: "Widen the review band to 0.7 and 0.3. What happens to coverage, and who pays for that change?",
    hint: "More cases reviewed means fewer mistakes and more human work."
  }
},

{
  id: 3056,
  title: "Model Drift",
  category: "ai-clarity",
  tag: "Clarity 56 • Model Drift",
  description: "A model that was accurate at launch degrading as the world it was trained on changes.",
  concepts: ["monitoring", "distribution shift", "retraining"],
  codeExample: `# Trained when the average order was about 40.
threshold = 40.0

months = {"launch": [38, 41, 39, 42], "six months later": [58, 61, 57, 63]}
for label, orders in months.items():
    above = sum(1 for value in orders if value > threshold)
    average = sum(orders) / len(orders)
    print(f"{label:<18} average {average:.1f}, flagged as large: {above}/{len(orders)}")

print("\\nthe rule never changed; the incoming data did")
print("a threshold that once split the data evenly now flags every order")`,
  output: `launch             average 40.0, flagged as large: 2/4
six months later   average 59.8, flagged as large: 4/4

the rule never changed; the incoming data did
a threshold that once split the data evenly now flags every order`,
  algorithmExplanation: "Drift is the quiet failure mode. Nothing in the model changes and no error is raised — the data arriving simply stops resembling the data the model was fitted to, and the predictions degrade. Because there is no crash, drift is only found by monitoring: track the distribution of the inputs and the model's outputs over time, compare against the training period, and retrain when they separate.",
  steps: [
    { line: 2, text: "A parameter fitted to how the world looked at the time." },
    { line: 4, text: "The same measurement, six months apart." },
    { line: 6, text: "The rule is unchanged; its behaviour is not." },
    { line: 10, text: "No error is raised, which is what makes drift dangerous." },
  ],
  challenge: {
    title: "Alert on It",
    difficulty: "Advanced",
    description: "Write a check that compares this month's average against the training average and warns past a set gap. What gap would you pick, and why not zero?",
    hint: "Normal month-to-month variation would otherwise fire the alert constantly."
  }
}

];
