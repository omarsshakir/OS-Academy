/* ============================================================
   AlgoPath — Bug Bounty exercise data.
   Real, runnable Python exercises: each ships a buggyCode snippet
   with exactly one deliberate bug, a solutionCode reference fix,
   a hint, and a testCode block of plain assert statements that
   re-run the exercise's function(s) to grade the user's fix.
   Loaded before bug-bounty.js, which renders and runs all of this
   through a real Pyodide interpreter — nothing here is simulated.
   ============================================================ */
export default [

{
  id: 1,
  title: "The Short Countdown",
  difficulty: "Beginner",
  concepts: ["range()", "for loops", "off-by-one errors"],
  description: "This function is supposed to print every number from 1 up to and including n, but it stops one short. Find the off-by-one bug in the range() call and fix it.",
  buggyCode: `def print_numbers(n):
    for i in range(1, n):
        print(i)

print_numbers(5)`,
  solutionCode: `def print_numbers(n):
    for i in range(1, n + 1):
        print(i)

print_numbers(5)`,
  hint: "range(1, n) stops BEFORE n. If you want the loop to include n itself, the upper bound needs to be n + 1.",
  testCode: `import io, contextlib
buf = io.StringIO()
with contextlib.redirect_stdout(buf):
    print_numbers(5)
lines = buf.getvalue().split()
assert lines == ["1", "2", "3", "4", "5"], f"Expected 1 through 5, got {lines}"`
},

{
  id: 2,
  title: "The Birthday Boundary",
  difficulty: "Beginner",
  concepts: ["comparison operators", "boundary conditions", "if statements"],
  description: "is_adult(age) should treat exactly 18 as an adult, but right now turning 18 doesn't count. Fix the comparison so the boundary is included.",
  buggyCode: `def is_adult(age):
    if age > 18:
        return True
    return False

print(is_adult(18))`,
  solutionCode: `def is_adult(age):
    if age >= 18:
        return True
    return False

print(is_adult(18))`,
  hint: "age > 18 excludes 18 itself. You want 18 to count too — which comparison operator includes the boundary value?",
  testCode: `assert is_adult(18) == True, "age 18 should count as an adult"
assert is_adult(17) == False, "age 17 should not count as an adult"
assert is_adult(19) == True, "age 19 should count as an adult"`
},

{
  id: 3,
  title: "The Vanishing Result",
  difficulty: "Beginner",
  concepts: ["return statements", "functions", "None"],
  description: "add(a, b) computes the sum correctly but the caller always gets None back. Something the function calculates never makes it out of the function.",
  buggyCode: `def add(a, b):
    result = a + b

total = add(3, 4)
print(total)`,
  solutionCode: `def add(a, b):
    result = a + b
    return result

total = add(3, 4)
print(total)`,
  hint: "Computing a value with = doesn't send it back to the caller. A function needs an explicit return to hand a value back.",
  testCode: `assert add(3, 4) == 7, "add(3, 4) should return 7"
assert add(-2, 5) == 3, "add(-2, 5) should return 3"`
},

{
  id: 4,
  title: "The Crash on Concatenation",
  difficulty: "Beginner",
  concepts: ["type errors", "str()", "string concatenation"],
  description: "This one doesn't just give a wrong answer — it crashes. Read the real Python traceback the Run button produces, figure out which value has the wrong type, and convert it.",
  buggyCode: `def describe_age(name, age):
    print(name + " is " + age + " years old")

describe_age("Sam", 12)`,
  solutionCode: `def describe_age(name, age):
    print(name + " is " + str(age) + " years old")

describe_age("Sam", 12)`,
  hint: "Python's + operator won't silently combine a string and a number. age needs to become a string before it can be joined with the other text.",
  testCode: `import io, contextlib
buf = io.StringIO()
with contextlib.redirect_stdout(buf):
    describe_age("Sam", 12)
out = buf.getvalue().strip()
assert out == "Sam is 12 years old", f"Expected 'Sam is 12 years old', got {out!r}"`
},

{
  id: 5,
  title: "The Cart That Remembers",
  difficulty: "Intermediate",
  concepts: ["mutable default arguments", "function defaults", "shared state"],
  description: "Every call to add_item() is supposed to start from a fresh cart unless one is passed in — but somehow every customer's items are ending up in the same cart. This is one of Python's most infamous gotchas.",
  buggyCode: `def add_item(item, cart=[]):
    cart.append(item)
    return cart

cart1 = add_item("apple")
cart2 = add_item("banana")
print(cart1)
print(cart2)`,
  solutionCode: `def add_item(item, cart=None):
    if cart is None:
        cart = []
    cart.append(item)
    return cart

cart1 = add_item("apple")
cart2 = add_item("banana")
print(cart1)
print(cart2)`,
  hint: "A mutable default argument like [] is created ONCE, when the function is defined — every call that doesn't pass its own cart reuses that exact same list. Default to None and create a fresh list inside the function instead.",
  testCode: `cart1 = add_item("apple")
cart2 = add_item("banana")
assert cart1 == ["apple"], f"First cart should only contain apple, got {cart1}"
assert cart2 == ["banana"], f"Second cart should only contain banana (not accumulate), got {cart2}"`
},

{
  id: 6,
  title: "One Item Too Many",
  difficulty: "Intermediate",
  concepts: ["list slicing", "negative indexing", "off-by-one errors"],
  description: "last_three() should return exactly the final three items of a list, but it's grabbing four. Fix the slice boundary.",
  buggyCode: `def last_three(items):
    return items[-4:]

print(last_three([1, 2, 3, 4, 5]))`,
  solutionCode: `def last_three(items):
    return items[-3:]

print(last_three([1, 2, 3, 4, 5]))`,
  hint: "items[-4:] means 'the last four items, to the end.' Count carefully — how many items do you actually want?",
  testCode: `assert last_three([1,2,3,4,5]) == [3,4,5], f"Expected [3, 4, 5], got {last_three([1,2,3,4,5])}"
assert last_three([10,20,30]) == [10,20,30], "With only 3 items, should return all of them"`
},

{
  id: 7,
  title: "The Total That Forgets",
  difficulty: "Intermediate",
  concepts: ["accumulator pattern", "+= operator", "loops"],
  description: "total_price() should add up every price in the list, but it only ever remembers the last one. Something inside the loop is overwriting the running total instead of building on it.",
  buggyCode: `def total_price(prices):
    total = 0
    for price in prices:
        total = price
    return total

print(total_price([10, 20, 30]))`,
  solutionCode: `def total_price(prices):
    total = 0
    for price in prices:
        total += price
    return total

print(total_price([10, 20, 30]))`,
  hint: "total = price replaces the running total every time through the loop. To ACCUMULATE a sum you need to add to what's already there.",
  testCode: `assert total_price([10, 20, 30]) == 60, f"Expected 60, got {total_price([10, 20, 30])}"
assert total_price([5]) == 5, "Single-item list should just return that price"`
},

{
  id: 8,
  title: "The Overly Strict Ride Rule",
  difficulty: "Intermediate",
  concepts: ["boolean logic", "and vs or", "conditionals"],
  description: "The rule is: a rider qualifies if they're tall enough (120cm+) OR old enough (12+) — either one should be enough on its own. Right now a tall 10-year-old is being turned away because the code demands both at once.",
  buggyCode: `def can_ride(height_cm, age):
    if height_cm >= 120 and age >= 12:
        return True
    return False

print(can_ride(150, 10))`,
  solutionCode: `def can_ride(height_cm, age):
    if height_cm >= 120 or age >= 12:
        return True
    return False

print(can_ride(150, 10))`,
  hint: "'Either condition is enough' means you want at least one of them true — that's what `or` checks, not `and`.",
  testCode: `assert can_ride(150, 10) == True, "A tall 10-year-old (150cm) should qualify via height alone"
assert can_ride(100, 13) == True, "An older 13-year-old should qualify via age alone"
assert can_ride(90, 8) == False, "A short, young rider should not qualify"`
},

{
  id: 9,
  title: "The Factorial That's Always Zero",
  difficulty: "Advanced",
  concepts: ["recursion", "base cases", "factorial"],
  description: "factorial(5) should be 120, but this always returns 0 no matter what you pass in. The recursion itself is structured correctly — the base case is returning the wrong value entirely.",
  buggyCode: `def factorial(n):
    if n == 0:
        return 0
    return n * factorial(n - 1)

print(factorial(5))`,
  solutionCode: `def factorial(n):
    if n == 0:
        return 1
    return n * factorial(n - 1)

print(factorial(5))`,
  hint: "Every recursive call eventually multiplies by whatever the base case returns. If the base case returns 0, multiplying anything by that 0 poisons the entire chain. What is 0! actually equal to?",
  testCode: `assert factorial(0) == 1, "0! should be 1"
assert factorial(5) == 120, f"5! should be 120, got {factorial(5)}"
assert factorial(1) == 1, "1! should be 1"`
},

{
  id: 10,
  title: "The Lambdas That Forgot",
  difficulty: "Advanced",
  concepts: ["closures", "late binding", "lambda functions"],
  description: "This should build three multiplier functions — one that multiplies by 1, one by 2, one by 3. Instead, all three behave identically. This is Python's classic closure late-binding trap.",
  buggyCode: `def make_multipliers():
    multipliers = []
    for i in range(1, 4):
        multipliers.append(lambda x: x * i)
    return multipliers

funcs = make_multipliers()
print([f(10) for f in funcs])`,
  solutionCode: `def make_multipliers():
    multipliers = []
    for i in range(1, 4):
        multipliers.append(lambda x, i=i: x * i)
    return multipliers

funcs = make_multipliers()
print([f(10) for f in funcs])`,
  hint: "A lambda doesn't capture i's value at creation time — it looks i up in the enclosing scope every time it's CALLED, by which point the loop has already finished. Giving the lambda its own default-argument copy of i freezes the value at creation time instead.",
  testCode: `funcs = make_multipliers()
results = [f(10) for f in funcs]
assert results == [10, 20, 30], f"Expected [10, 20, 30], got {results}"`
},

{
  id: 11,
  title: "The Alphabetical Scoreboard",
  difficulty: "Advanced",
  concepts: ["sorted()", "key functions", "string vs numeric sorting"],
  description: "These scores are stored as strings, and sorted() is putting them in alphabetical order instead of numeric order — so '700' ends up before '80'. Tell sorted() how to actually compare them.",
  buggyCode: `def sort_scores(scores):
    return sorted(scores)

print(sort_scores(["9", "80", "700", "6"]))`,
  solutionCode: `def sort_scores(scores):
    return sorted(scores, key=int)

print(sort_scores(["9", "80", "700", "6"]))`,
  hint: "sorted() compares strings character by character by default — that's alphabetical, not numeric. The key= argument lets you tell it to compare by a converted value instead.",
  testCode: `result = sort_scores(["9", "80", "700", "6"])
assert result == ["6", "9", "80", "700"], f"Expected numeric order, got {result}"`
},

{
  id: 12,
  title: "The Except That Hides Everything",
  difficulty: "Advanced",
  concepts: ["exception handling", "bare except", "specific exceptions"],
  description: "safe_divide() should return None only when someone actually divides by zero. Right now, ANY error — including a genuine bug like passing the wrong type — gets silently swallowed and hidden as None instead of surfacing as a real error.",
  buggyCode: `def safe_divide(a, b):
    try:
        return a / b
    except:
        return None

print(safe_divide(10, 2))
print(safe_divide(10, 0))`,
  solutionCode: `def safe_divide(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return None

print(safe_divide(10, 2))
print(safe_divide(10, 0))`,
  hint: "A bare `except:` catches every kind of error, not just the one you meant to handle. Naming the specific exception (ZeroDivisionError) lets everything else — like a TypeError from bad input — surface normally instead of vanishing.",
  testCode: `assert safe_divide(10, 2) == 5, "10/2 should be 5"
assert safe_divide(10, 0) is None, "Dividing by zero should return None"
raised = False
try:
    safe_divide(10, "2")
except TypeError:
    raised = True
assert raised, "Passing a non-numeric divisor should raise a real TypeError, not be silently swallowed"`
},


{
  id: 13,
  title: "The Miscounted Average",
  difficulty: "Beginner",
  concepts: ["operator precedence", "integer division", "order of operations"],
  description: "average(5, 3) should be 4, but it's returning 6. Python evaluates // before +, so the parentheses you'd expect aren't actually there.",
  buggyCode: `def average(a, b):
    return a + b // 2

print(average(5, 3))`,
  solutionCode: `def average(a, b):
    return (a + b) // 2

print(average(5, 3))`,
  hint: "a + b // 2 is evaluated as a + (b // 2), because // binds tighter than +. You need parentheses to force (a + b) to happen first.",
  testCode: `assert average(5, 3) == 4, f"Expected 4, got {average(5, 3)}"
assert average(10, 10) == 10, f"Expected 10, got {average(10, 10)}"`
},

{
  id: 14,
  title: "The String That Wouldn't Multiply",
  difficulty: "Beginner",
  concepts: ["type conversion", "int()", "string repetition"],
  description: "double_value(\"5\") should numerically double to 10, but strings don't multiply the way numbers do — \"5\" * 2 just repeats the text.",
  buggyCode: `def double_value(value_str):
    return value_str * 2

print(double_value("5"))`,
  solutionCode: `def double_value(value_str):
    return int(value_str) * 2

print(double_value("5"))`,
  hint: "value_str is text, not a number. Convert it with int() before doing arithmetic on it.",
  testCode: `assert double_value("5") == 10, f"Expected 10, got {double_value('5')}"
assert double_value("21") == 42, f"Expected 42, got {double_value('21')}"`
},

{
  id: 15,
  title: "The Immutable Word",
  difficulty: "Beginner",
  concepts: ["string immutability", "type errors", "slicing"],
  description: "This crashes instantly. Python strings can't be changed in place — trying to assign to word[0] raises a real error. Build a new string instead.",
  buggyCode: `def censor_first_letter(word):
    word[0] = "*"
    return word

print(censor_first_letter("hello"))`,
  solutionCode: `def censor_first_letter(word):
    return "*" + word[1:]

print(censor_first_letter("hello"))`,
  hint: "Strings are immutable in Python — you can never assign to an index. Build the result by concatenating a new first character with the rest of the string (word[1:]).",
  testCode: `assert censor_first_letter("hello") == "*ello", f"Got {censor_first_letter('hello')!r}"
assert censor_first_letter("bye") == "*ye", f"Got {censor_first_letter('bye')!r}"`
},

{
  id: 16,
  title: "One Step Too Far",
  difficulty: "Beginner",
  concepts: ["IndexError", "list indexing", "off-by-one errors"],
  description: "This also crashes immediately — a list of length 3 has valid indices 0, 1, and 2, but this reaches for index 3.",
  buggyCode: `def get_last(items):
    return items[len(items)]

print(get_last([1, 2, 3]))`,
  solutionCode: `def get_last(items):
    return items[len(items) - 1]

print(get_last([1, 2, 3]))`,
  hint: "The last valid index of a list is always one less than its length (or just use -1 directly).",
  testCode: `assert get_last([1, 2, 3]) == 3, f"Expected 3, got {get_last([1, 2, 3])}"
assert get_last([42]) == 42, f"Expected 42, got {get_last([42])}"`
},

{
  id: 17,
  title: "The Wrong Kind of Equal",
  difficulty: "Beginner",
  concepts: ["in operator", "substring search", "== vs in"],
  description: "contains_word() should check whether a word appears ANYWHERE inside a sentence, but == only checks if the two are identical from start to end.",
  buggyCode: `def contains_word(sentence, word):
    return sentence == word

print(contains_word("the cat sat", "cat"))`,
  solutionCode: `def contains_word(sentence, word):
    return word in sentence

print(contains_word("the cat sat", "cat"))`,
  hint: "== checks for exact equality of the whole string. To check if one string appears anywhere inside another, use the in operator.",
  testCode: `assert contains_word("the cat sat", "cat") == True, "cat should be found inside the sentence"
assert contains_word("the cat sat", "dog") == False, "dog should not be found"
assert contains_word("cat", "cat") == True, "an exact match should still count"`
},

{
  id: 18,
  title: "The Sum That's Always Short",
  difficulty: "Beginner",
  concepts: ["range()", "loop bounds", "off-by-one errors"],
  description: "sum_all() should add up every number in the list, but it always misses the very last one.",
  buggyCode: `def sum_all(numbers):
    total = 0
    for i in range(len(numbers) - 1):
        total += numbers[i]
    return total

print(sum_all([1, 2, 3, 4]))`,
  solutionCode: `def sum_all(numbers):
    total = 0
    for i in range(len(numbers)):
        total += numbers[i]
    return total

print(sum_all([1, 2, 3, 4]))`,
  hint: "range(len(numbers) - 1) stops one index early. To visit every index including the last one, the range needs to go all the way to len(numbers).",
  testCode: `assert sum_all([1, 2, 3, 4]) == 10, f"Expected 10, got {sum_all([1, 2, 3, 4])}"
assert sum_all([5]) == 5, f"Expected 5, got {sum_all([5])}"`
},

{
  id: 19,
  title: "The Backwards Even Check",
  difficulty: "Beginner",
  concepts: ["modulo operator", "boolean logic", "conditionals"],
  description: "is_even() is checking for the wrong remainder entirely — right now it identifies odd numbers as even and even numbers as odd.",
  buggyCode: `def is_even(n):
    if n % 2 == 1:
        return True
    return False

print(is_even(4))`,
  solutionCode: `def is_even(n):
    if n % 2 == 0:
        return True
    return False

print(is_even(4))`,
  hint: "An even number divided by 2 leaves a remainder of 0, not 1. Check n % 2 == 0 instead.",
  testCode: `assert is_even(4) == True, "4 should be even"
assert is_even(3) == False, "3 should not be even"
assert is_even(0) == True, "0 should be even"`
},

{
  id: 20,
  title: "The Line That's One Dash Short",
  difficulty: "Beginner",
  concepts: ["string repetition", "off-by-one errors"],
  description: "draw_line(5) should draw exactly 5 dashes, but it's always one short.",
  buggyCode: `def draw_line(length):
    return "-" * (length - 1)

print(draw_line(5))`,
  solutionCode: `def draw_line(length):
    return "-" * length

print(draw_line(5))`,
  hint: "If you want exactly `length` dashes, multiply by length itself — don't subtract 1 first.",
  testCode: `assert draw_line(5) == "-----", f"Expected 5 dashes, got {draw_line(5)!r}"
assert draw_line(1) == "-", f"Expected 1 dash, got {draw_line(1)!r}"`
},

{
  id: 21,
  title: "The Grade Ladder Out of Order",
  difficulty: "Beginner",
  concepts: ["conditional order", "if statements", "early return"],
  description: "grade_letter(95) should return \"A\", but the checks are ordered loosest-first, so a 95 gets caught by the very first (least strict) condition.",
  buggyCode: `def grade_letter(score):
    if score >= 70:
        return "C"
    if score >= 80:
        return "B"
    if score >= 90:
        return "A"
    return "F"

print(grade_letter(95))`,
  solutionCode: `def grade_letter(score):
    if score >= 90:
        return "A"
    if score >= 80:
        return "B"
    if score >= 70:
        return "C"
    return "F"

print(grade_letter(95))`,
  hint: "Since each condition returns immediately, they need to be checked from the STRICTEST (highest) threshold down to the loosest — otherwise a high score gets caught by a lower bar first.",
  testCode: `assert grade_letter(95) == "A", f"Expected A, got {grade_letter(95)}"
assert grade_letter(85) == "B", f"Expected B, got {grade_letter(85)}"
assert grade_letter(75) == "C", f"Expected C, got {grade_letter(75)}"
assert grade_letter(50) == "F", f"Expected F, got {grade_letter(50)}"`
},

{
  id: 22,
  title: "The Names That Ran Together",
  difficulty: "Beginner",
  concepts: ["string building", "join()", "separators"],
  description: "join_names() should produce a nicely comma-separated list, but right now every name just gets mashed together with nothing between them.",
  buggyCode: `def join_names(names):
    result = ""
    for name in names:
        result += name
    return result

print(join_names(["Alice", "Bob", "Carol"]))`,
  solutionCode: `def join_names(names):
    return ", ".join(names)

print(join_names(["Alice", "Bob", "Carol"]))`,
  hint: "Rather than manually accumulating with += (and having to worry about trailing separators), Python's \", \".join(names) does this correctly in one call.",
  testCode: `assert join_names(["Alice", "Bob", "Carol"]) == "Alice, Bob, Carol", f"Got {join_names(['Alice', 'Bob', 'Carol'])!r}"
assert join_names(["Solo"]) == "Solo", f"Got {join_names(['Solo'])!r}"`
},

{
  id: 23,
  title: "The Missing Student",
  difficulty: "Intermediate",
  concepts: ["dictionaries", "KeyError", "dict.get()"],
  description: "Looking up a name that isn't in the dictionary crashes with a KeyError. get_score() should return 0 for anyone not found instead.",
  buggyCode: `def get_score(scores, name):
    return scores[name]

scores = {"Alice": 90, "Bob": 85}
print(get_score(scores, "Carol"))`,
  solutionCode: `def get_score(scores, name):
    return scores.get(name, 0)

scores = {"Alice": 90, "Bob": 85}
print(get_score(scores, "Carol"))`,
  hint: "dict[key] raises KeyError if the key is missing. dict.get(key, default) returns the default instead of crashing.",
  testCode: `assert get_score(scores, "Alice") == 90, "Alice's score should be 90"
assert get_score(scores, "Carol") == 0, "Missing names should default to 0"`
},

{
  id: 24,
  title: "The Cart That Wasn't Copied",
  difficulty: "Intermediate",
  concepts: ["list references", "aliasing", "list.copy()"],
  description: "add_bonus_level() should return a NEW list with a bonus level added, leaving the original untouched. Instead, it's silently mutating the caller's original list too.",
  buggyCode: `def add_bonus_level(levels):
    new_levels = levels
    new_levels.append("Bonus")
    return new_levels

original = ["Level 1", "Level 2"]
updated = add_bonus_level(original)
print(original)`,
  solutionCode: `def add_bonus_level(levels):
    new_levels = levels.copy()
    new_levels.append("Bonus")
    return new_levels

original = ["Level 1", "Level 2"]
updated = add_bonus_level(original)
print(original)`,
  hint: "new_levels = levels doesn't create a new list — it just gives the SAME list a second name. Use levels.copy() (or list(levels)) to actually duplicate it.",
  testCode: `original = ["Level 1", "Level 2"]
updated = add_bonus_level(original)
assert original == ["Level 1", "Level 2"], f"Original list should stay unchanged, got {original}"
assert updated == ["Level 1", "Level 2", "Bonus"], f"Updated list should include Bonus, got {updated}"`
},

{
  id: 25,
  title: "The Shifted Fibonacci",
  difficulty: "Intermediate",
  concepts: ["recursion", "base cases", "fibonacci sequence"],
  description: "The real Fibonacci sequence starts 0, 1, 1, 2, 3, 5… but this version's base case treats fibonacci(0) as 1 instead of 0, shifting every single result afterward.",
  buggyCode: `def fibonacci(n):
    if n <= 1:
        return 1
    return fibonacci(n - 1) + fibonacci(n - 2)

print(fibonacci(5))`,
  solutionCode: `def fibonacci(n):
    if n == 0:
        return 0
    if n == 1:
        return 1
    return fibonacci(n - 1) + fibonacci(n - 2)

print(fibonacci(5))`,
  hint: "fibonacci(0) and fibonacci(1) need DIFFERENT base-case values (0 and 1 respectively) — collapsing them into one 'n <= 1: return 1' check breaks the very first term.",
  testCode: `assert fibonacci(0) == 0, f"fibonacci(0) should be 0, got {fibonacci(0)}"
assert fibonacci(1) == 1, f"fibonacci(1) should be 1, got {fibonacci(1)}"
assert fibonacci(5) == 5, f"fibonacci(5) should be 5, got {fibonacci(5)}"
assert fibonacci(7) == 13, f"fibonacci(7) should be 13, got {fibonacci(7)}"`
},

{
  id: 26,
  title: "The Greeting That Forgot to Fill In",
  difficulty: "Intermediate",
  concepts: ["f-strings", "string interpolation"],
  description: "The curly braces are sitting right there in the output, completely unfilled — a plain string doesn't interpolate variables, only an f-string does.",
  buggyCode: `def greet(name, age):
    return "Hello {name}, you are {age} years old"

print(greet("Sam", 30))`,
  solutionCode: `def greet(name, age):
    return f"Hello {name}, you are {age} years old"

print(greet("Sam", 30))`,
  hint: "Curly braces only get filled in with variable values if the string has an f right before its opening quote.",
  testCode: `assert greet("Sam", 30) == "Hello Sam, you are 30 years old", f"Got {greet('Sam', 30)!r}"`
},

{
  id: 27,
  title: "The Comprehension That Forgot to Double",
  difficulty: "Intermediate",
  concepts: ["list comprehensions", "filtering", "transforming"],
  description: "get_doubled_evens() should filter for even numbers AND double them — but the comprehension only does the filtering half.",
  buggyCode: `def get_doubled_evens(numbers):
    return [n for n in numbers if n % 2 == 0]

print(get_doubled_evens([1, 2, 3, 4, 5, 6]))`,
  solutionCode: `def get_doubled_evens(numbers):
    return [n * 2 for n in numbers if n % 2 == 0]

print(get_doubled_evens([1, 2, 3, 4, 5, 6]))`,
  hint: "A list comprehension has two independent parts: the output expression (before 'for') and the filter condition (after 'if'). The filter is correct, but the output expression is still just n instead of n * 2.",
  testCode: `assert get_doubled_evens([1, 2, 3, 4, 5, 6]) == [4, 8, 12], f"Got {get_doubled_evens([1, 2, 3, 4, 5, 6])}"
assert get_doubled_evens([1, 3, 5]) == [], f"Got {get_doubled_evens([1, 3, 5])}"`
},

{
  id: 28,
  title: "The Average With a Hardcoded Divisor",
  difficulty: "Intermediate",
  concepts: ["sum()", "len()", "hardcoded values"],
  description: "This average() function was probably written and tested with exactly 3 numbers once, then never generalized — it divides by a fixed 3 no matter how many numbers are actually passed in.",
  buggyCode: `def average(numbers):
    return sum(numbers) / 3

print(average([10, 20, 30, 40]))`,
  solutionCode: `def average(numbers):
    return sum(numbers) / len(numbers)

print(average([10, 20, 30, 40]))`,
  hint: "The divisor should be however many numbers are actually in the list — that's exactly what len(numbers) gives you.",
  testCode: `assert average([10, 20, 30, 40]) == 25, f"Expected 25, got {average([10, 20, 30, 40])}"
assert average([5, 5]) == 5, f"Expected 5, got {average([5, 5])}"`
},

{
  id: 29,
  title: "The Wrong Split",
  difficulty: "Intermediate",
  concepts: ["string splitting", "split()", "list indexing"],
  description: "get_domain(\"user@example.com\") should return \"example.com\", but splitting on the wrong character grabs an entirely different piece of the email.",
  buggyCode: `def get_domain(email):
    return email.split(".")[0]

print(get_domain("user@example.com"))`,
  solutionCode: `def get_domain(email):
    return email.split("@")[1]

print(get_domain("user@example.com"))`,
  hint: "The domain comes after the @ symbol, not before the first dot. Split on \"@\" and take the second piece (index 1).",
  testCode: `assert get_domain("user@example.com") == "example.com", f"Got {get_domain('user@example.com')!r}"
assert get_domain("a@b.org") == "b.org", f"Got {get_domain('a@b.org')!r}"`
},

{
  id: 30,
  title: "The Dictionary That Changed Mid-Stride",
  difficulty: "Intermediate",
  concepts: ["dictionary iteration", "RuntimeError", "list(dict.keys())"],
  description: "This crashes with a real RuntimeError. Deleting keys from a dictionary WHILE looping over it directly is never safe in Python.",
  buggyCode: `def remove_low_scores(scores, threshold):
    for name in scores:
        if scores[name] < threshold:
            del scores[name]
    return scores

print(remove_low_scores({"Alice": 90, "Bob": 40, "Carol": 85}, 50))`,
  solutionCode: `def remove_low_scores(scores, threshold):
    for name in list(scores.keys()):
        if scores[name] < threshold:
            del scores[name]
    return scores

print(remove_low_scores({"Alice": 90, "Bob": 40, "Carol": 85}, 50))`,
  hint: "Loop over a snapshot of the keys instead of the live dictionary — list(scores.keys()) copies the keys up front, so deleting from the real dictionary during the loop is safe.",
  testCode: `result = remove_low_scores({"Alice": 90, "Bob": 40, "Carol": 85}, 50)
assert result == {"Alice": 90, "Carol": 85}, f"Expected only high scores to remain, got {result}"`
},

{
  id: 31,
  title: "Same Value, Different Object",
  difficulty: "Intermediate",
  concepts: ["is vs ==", "object identity", "value equality"],
  description: "is_same_value() should check whether two lists hold the SAME values, but `is` checks whether they're the exact same object in memory — and two separately created lists never are, even with identical contents.",
  buggyCode: `def is_same_value(a, b):
    return a is b

x = [1, 2, 3]
y = [1, 2, 3]
print(is_same_value(x, y))`,
  solutionCode: `def is_same_value(a, b):
    return a == b

x = [1, 2, 3]
y = [1, 2, 3]
print(is_same_value(x, y))`,
  hint: "`is` compares object identity (are these literally the same object?). `==` compares values. For 'do these hold the same data', you want ==.",
  testCode: `assert is_same_value([1, 2, 3], [1, 2, 3]) == True, "Equal-valued lists should compare equal with =="
assert is_same_value([1, 2], [1, 2, 3]) == False, "Different lists should not be equal"`
},

{
  id: 32,
  title: "The Except That Never Runs",
  difficulty: "Intermediate",
  concepts: ["exception handling", "except order", "dead code"],
  description: "The except ValueError: branch here can NEVER run — a broader except Exception above it catches everything first, silently swallowing the specific error you actually wanted to detect.",
  buggyCode: `def parse_number(text):
    try:
        return int(text)
    except Exception:
        return "error: general"
    except ValueError:
        return "error: not a number"

print(parse_number("abc"))`,
  solutionCode: `def parse_number(text):
    try:
        return int(text)
    except ValueError:
        return "error: not a number"

print(parse_number("abc"))`,
  hint: "except clauses are checked top to bottom, and the first matching one wins. A general except Exception before a specific except ValueError means the specific branch is unreachable dead code — remove the broad one, or put it last.",
  testCode: `assert parse_number("42") == 42, f"Expected 42, got {parse_number('42')}"
assert parse_number("abc") == "error: not a number", f"Got {parse_number('abc')!r}"`
},

{
  id: 33,
  title: "The Generator That Only Works Once",
  difficulty: "Advanced",
  concepts: ["generators", "generator exhaustion", "list comprehensions vs generator expressions"],
  description: "A generator expression can only be consumed ONCE. This code sums it (fully consuming it), then tries to count it again — but by then there's nothing left to iterate.",
  buggyCode: `def get_positive_numbers(numbers):
    return (n for n in numbers if n > 0)

positives = get_positive_numbers([-2, 3, -1, 5])
total = sum(positives)
count = sum(1 for _ in positives)
print(total, count)`,
  solutionCode: `def get_positive_numbers(numbers):
    return [n for n in numbers if n > 0]

positives = get_positive_numbers([-2, 3, -1, 5])
total = sum(positives)
count = sum(1 for _ in positives)
print(total, count)`,
  hint: "Once a generator has been iterated over (like by sum()), it's exhausted — iterating it again yields nothing. Returning a list instead of a generator expression lets it be reused as many times as needed.",
  testCode: `positives = get_positive_numbers([-2, 3, -1, 5])
total = sum(positives)
count = sum(1 for _ in positives)
assert total == 8, f"Expected total 8, got {total}"
assert count == 2, f"Expected count 2 (result should be reusable), got {count}"`
},

{
  id: 34,
  title: "The Shared Class Cart",
  difficulty: "Advanced",
  concepts: ["class attributes vs instance attributes", "OOP gotchas", "__init__"],
  description: "items = [] declared directly inside the class body is a CLASS attribute, shared by every single instance — just like a mutable default argument, every cart ends up pointing at the same underlying list.",
  buggyCode: `class ShoppingCart:
    items = []

    def add(self, item):
        self.items.append(item)

cart1 = ShoppingCart()
cart2 = ShoppingCart()
cart1.add("apple")
cart2.add("banana")
print(cart1.items)
print(cart2.items)`,
  solutionCode: `class ShoppingCart:
    def __init__(self):
        self.items = []

    def add(self, item):
        self.items.append(item)

cart1 = ShoppingCart()
cart2 = ShoppingCart()
cart1.add("apple")
cart2.add("banana")
print(cart1.items)
print(cart2.items)`,
  hint: "Move the list creation into __init__ so each instance gets its OWN fresh list assigned to self.items, instead of every instance sharing one list defined at the class level.",
  testCode: `cart1 = ShoppingCart()
cart2 = ShoppingCart()
cart1.add("apple")
cart2.add("banana")
assert cart1.items == ["apple"], f"cart1 should only have apple, got {cart1.items}"
assert cart2.items == ["banana"], f"cart2 should only have banana, got {cart2.items}"`
},

{
  id: 35,
  title: "Equal but Unhashable",
  difficulty: "Advanced",
  concepts: ["__eq__", "__hash__", "sets", "hashability"],
  description: "This crashes. Defining __eq__ on a class tells Python 'these might not be safely hashable by identity anymore' — and Python responds by removing the default __hash__ entirely, unless you provide your own.",
  buggyCode: `class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __eq__(self, other):
        return self.x == other.x and self.y == other.y

points = {Point(1, 2), Point(3, 4)}
print(len(points))`,
  solutionCode: `class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __eq__(self, other):
        return self.x == other.x and self.y == other.y

    def __hash__(self):
        return hash((self.x, self.y))

points = {Point(1, 2), Point(3, 4)}
print(len(points))`,
  hint: "Defining __eq__ without also defining __hash__ makes instances unhashable (Python sets __hash__ to None automatically). Add a __hash__ method — hashing a tuple of the fields you compare in __eq__ is the standard pattern.",
  testCode: `points = {Point(1, 2), Point(3, 4), Point(1, 2)}
assert len(points) == 2, f"Expected 2 unique points (the duplicate should collapse), got {len(points)}"`
},

{
  id: 36,
  title: "The Keyword-Only Wall",
  difficulty: "Advanced",
  concepts: ["keyword-only arguments", "function signatures", "* in parameter lists"],
  description: "The bare * in the function signature makes age and city keyword-only — they can never be passed positionally. This call crashes because it tries to anyway.",
  buggyCode: `def make_profile(name, *, age, city):
    return f"{name}, {age}, {city}"

print(make_profile("Sam", 30, "NYC"))`,
  solutionCode: `def make_profile(name, *, age, city):
    return f"{name}, {age}, {city}"

print(make_profile("Sam", age=30, city="NYC"))`,
  hint: "Everything after a bare * in a function definition MUST be passed by keyword at the call site — you can't fix this by changing the function, only the call: make_profile(\"Sam\", age=30, city=\"NYC\").",
  testCode: `assert make_profile("Sam", age=30, city="NYC") == "Sam, 30, NYC"
assert make_profile("Ana", age=25, city="LA") == "Ana, 25, LA"`
},

{
  id: 37,
  title: "Ranked by the Wrong Key",
  difficulty: "Advanced",
  concepts: ["sorted()", "key functions", "reverse sorting"],
  description: "sort_students() should rank students by grade, highest first — but it's actually sorting alphabetically by name, which has nothing to do with performance.",
  buggyCode: `def sort_students(students):
    return sorted(students, key=lambda s: s["name"])

students = [
    {"name": "Sam", "grade": 90},
    {"name": "Amy", "grade": 95},
    {"name": "Ben", "grade": 80},
]
print(sort_students(students))`,
  solutionCode: `def sort_students(students):
    return sorted(students, key=lambda s: s["grade"], reverse=True)

students = [
    {"name": "Sam", "grade": 90},
    {"name": "Amy", "grade": 95},
    {"name": "Ben", "grade": 80},
]
print(sort_students(students))`,
  hint: "The key function decides what sorted() actually compares. It needs to look at each student's 'grade', not their 'name' — and reverse=True puts the highest grade first.",
  testCode: `result = sort_students(students)
grades = [s["grade"] for s in result]
assert grades == [95, 90, 80], f"Expected grades sorted highest first, got {grades}"`
},

{
  id: 38,
  title: "The Decorator That Ate the Result",
  difficulty: "Advanced",
  concepts: ["decorators", "closures", "return values"],
  description: "The @logged decorator wraps add() but its inner wrapper() calls the original function and then just... discards whatever it returned. Every decorated function now silently returns None.",
  buggyCode: `def logged(func):
    def wrapper(*args, **kwargs):
        func(*args, **kwargs)
    return wrapper

@logged
def add(a, b):
    return a + b

print(add(2, 3))`,
  solutionCode: `def logged(func):
    def wrapper(*args, **kwargs):
        return func(*args, **kwargs)
    return wrapper

@logged
def add(a, b):
    return a + b

print(add(2, 3))`,
  hint: "wrapper() calls func(*args, **kwargs) but never returns its result — the return value evaporates. Add 'return' in front of that call.",
  testCode: `assert add(2, 3) == 5, f"Expected 5, got {add(2, 3)}"
assert add(10, 20) == 30, f"Expected 30, got {add(10, 20)}"`
},

{
  id: 39,
  title: "The Processor Stuck Busy",
  difficulty: "Advanced",
  concepts: ["try/finally", "exception safety", "cleanup code"],
  description: "process_batch() sets busy = True, then busy = False at the very end — but if an exception happens partway through the loop, that final line never executes, leaving the processor stuck 'busy' forever.",
  buggyCode: `class Processor:
    def __init__(self):
        self.busy = False
        self.log = []
    def process(self, item):
        self.log.append(item)

def process_batch(items, processor):
    processor.busy = True
    for item in items:
        if item is None:
            raise ValueError("Cannot process None")
        processor.process(item)
    processor.busy = False

p = Processor()
try:
    process_batch([1, None, 3], p)
except ValueError:
    pass
print(p.busy)`,
  solutionCode: `class Processor:
    def __init__(self):
        self.busy = False
        self.log = []
    def process(self, item):
        self.log.append(item)

def process_batch(items, processor):
    processor.busy = True
    try:
        for item in items:
            if item is None:
                raise ValueError("Cannot process None")
            processor.process(item)
    finally:
        processor.busy = False

p = Processor()
try:
    process_batch([1, None, 3], p)
except ValueError:
    pass
print(p.busy)`,
  hint: "Wrap the loop in try/finally — code in a finally block always runs, whether the try block finished normally or raised an exception, guaranteeing the cleanup happens.",
  testCode: `p = Processor()
try:
    process_batch([1, None, 3], p)
except ValueError:
    pass
assert p.busy == False, "processor.busy should be reset to False even when an error occurs"`
},

{
  id: 40,
  title: "All, Not Any",
  difficulty: "Advanced",
  concepts: ["all()", "any()", "boolean logic"],
  description: "all_positive() is named for what it claims to check, but any() only requires ONE number to be positive — it should require every single one to be.",
  buggyCode: `def all_positive(numbers):
    return any(n > 0 for n in numbers)

print(all_positive([1, 2, -3]))`,
  solutionCode: `def all_positive(numbers):
    return all(n > 0 for n in numbers)

print(all_positive([1, 2, -3]))`,
  hint: "any() passes if AT LEAST ONE element satisfies the condition. all() requires EVERY element to satisfy it. The function's own name is the hint here.",
  testCode: `assert all_positive([1, 2, 3]) == True, "All positive numbers should return True"
assert all_positive([1, 2, -3]) == False, "One negative number should return False"
assert all_positive([]) == True, "An empty list should vacuously be all positive"`
},

{
  id: 41,
  title: "The Dog That Forgot Its Parent",
  difficulty: "Advanced",
  concepts: ["inheritance", "super()", "__init__ overriding"],
  description: "Dog overrides __init__ completely, which means Animal's __init__ never runs — so self.name is never actually set, and this crashes trying to read it.",
  buggyCode: `class Animal:
    def __init__(self, name):
        self.name = name
        self.sound = "..."

class Dog(Animal):
    def __init__(self, name):
        self.sound = "Woof"

d = Dog("Rex")
print(d.name)`,
  solutionCode: `class Animal:
    def __init__(self, name):
        self.name = name
        self.sound = "..."

class Dog(Animal):
    def __init__(self, name):
        super().__init__(name)
        self.sound = "Woof"

d = Dog("Rex")
print(d.name)`,
  hint: "When a subclass defines its own __init__, the parent class's __init__ is NOT called automatically. Call super().__init__(name) first to let Animal set up self.name, then add Dog's own logic.",
  testCode: `d = Dog("Rex")
assert d.name == "Rex", "Dog should inherit name-setting from Animal via super()"
assert d.sound == "Woof", "Dog should still set its own sound"`
},

{
  id: 42,
  title: "The Search That Kept Going",
  difficulty: "Advanced",
  concepts: ["early return", "break", "loop control flow"],
  description: "find_first_negative() should stop at the FIRST negative number it finds, but it keeps overwriting result with every negative it sees, ending up with the LAST one instead.",
  buggyCode: `def find_first_negative(numbers):
    result = None
    for n in numbers:
        if n < 0:
            result = n
    return result

print(find_first_negative([3, -1, 5, -7, 2]))`,
  solutionCode: `def find_first_negative(numbers):
    for n in numbers:
        if n < 0:
            return n
    return None

print(find_first_negative([3, -1, 5, -7, 2]))`,
  hint: "As soon as you find the first negative number, stop looking — return it immediately instead of storing it and continuing to loop over the rest.",
  testCode: `assert find_first_negative([3, -1, 5, -7, 2]) == -1, f"Expected -1, got {find_first_negative([3, -1, 5, -7, 2])}"
assert find_first_negative([1, 2, 3]) is None, "Should return None when there are no negatives"`
},

/* ── expansion: debugging practice ──────────────────────────────
   Exercises 43-60: floating point, copying, mutation during
   iteration, silent truncation, scope, dates, regular expressions, streams,
   rounding, slice assignment, ordering and partial failure. Every buggy
   version was executed and fails its own tests; every fix was executed
   and passes them. */

{
  id: 43,
  title: "The Total That Never Matches",
  difficulty: "Beginner",
  concepts: ["floating point", "== comparison", "math.isclose()"],
  description: "check_total() compares a sum of prices against the expected total and keeps reporting a mismatch, even when the numbers look identical. Binary floating point cannot represent 0.1 exactly. Compare with a tolerance instead.",
  buggyCode: `def check_total(prices, expected):
    return sum(prices) == expected

print(check_total([0.1, 0.2], 0.3))`,
  solutionCode: `import math

def check_total(prices, expected):
    return math.isclose(sum(prices), expected, rel_tol=1e-9, abs_tol=1e-9)

print(check_total([0.1, 0.2], 0.3))`,
  hint: "0.1 + 0.2 is 0.30000000000000004 in binary floating point. Use math.isclose() with a small tolerance rather than ==.",
  testCode: `assert check_total([0.1, 0.2], 0.3) is True, "0.1 + 0.2 should count as 0.3"
assert check_total([1.0, 2.0], 3.0) is True, "exact values must still match"
assert check_total([0.1, 0.2], 0.4) is False, "a real mismatch must still be reported"`
},

{
  id: 44,
  title: "The Copy That Shared a Row",
  difficulty: "Intermediate",
  concepts: ["shallow copy", "copy.deepcopy()", "nested lists"],
  description: "duplicate_board() should return an independent copy of a grid, but editing the copy also changes the original. list() copies only the outer list; the inner rows are still the same objects.",
  buggyCode: `def duplicate_board(board):
    return list(board)

original = [[0, 0], [0, 0]]
copy_of = duplicate_board(original)
copy_of[0][0] = 9
print(original)`,
  solutionCode: `import copy

def duplicate_board(board):
    return copy.deepcopy(board)

original = [[0, 0], [0, 0]]
copy_of = duplicate_board(original)
copy_of[0][0] = 9
print(original)`,
  hint: "list(board) makes a new outer list holding the SAME inner lists. You need a copy of every level: copy.deepcopy(), or [row[:] for row in board].",
  testCode: `board = [[1, 2], [3, 4]]
clone = duplicate_board(board)
clone[0][0] = 99
assert board[0][0] == 1, f"the original row was modified: {board}"
assert clone[0][0] == 99, "the copy should have changed"
assert clone == [[99, 2], [3, 4]], f"unexpected copy contents: {clone}"`
},

{
  id: 45,
  title: "The Sort That Returned Nothing",
  difficulty: "Beginner",
  concepts: ["list.sort()", "sorted()", "None return value"],
  description: "ranked() should return the scores in descending order, but it returns None. list.sort() sorts in place and returns nothing.",
  buggyCode: `def ranked(scores):
    return scores.sort(reverse=True)

print(ranked([3, 1, 2]))`,
  solutionCode: `def ranked(scores):
    return sorted(scores, reverse=True)

print(ranked([3, 1, 2]))`,
  hint: "list.sort() changes the list and returns None. sorted() returns a new sorted list, which is what a function like this should hand back.",
  testCode: `assert ranked([3, 1, 2]) == [3, 2, 1], "scores should come back sorted, highest first"
original = [5, 9, 1]
assert ranked(original) == [9, 5, 1]
assert original == [5, 9, 1], f"the caller's list should not be reordered: {original}"`
},

{
  id: 46,
  title: "The Filter That Skipped Every Other One",
  difficulty: "Intermediate",
  concepts: ["mutation during iteration", "list.remove()", "list comprehensions"],
  description: "remove_empty() should drop every blank entry, but some blanks survive. Removing items from a list while looping over it shifts the remaining items under the loop's feet.",
  buggyCode: `def remove_empty(rows):
    for row in rows:
        if row.strip() == "":
            rows.remove(row)
    return rows

print(remove_empty(["a", "", "", "b", ""]))`,
  solutionCode: `def remove_empty(rows):
    return [row for row in rows if row.strip() != ""]

print(remove_empty(["a", "", "", "b", ""]))`,
  hint: "When you remove an item, everything after it moves down one position, so the loop skips the next item. Build a new list instead of mutating while iterating.",
  testCode: `assert remove_empty(["a", "", "", "b", ""]) == ["a", "b"], "every blank should be removed"
assert remove_empty(["", "", ""]) == [], "an all-blank list should come back empty"
assert remove_empty(["x", " ", "y"]) == ["x", "y"], "whitespace-only rows count as blank"`
},

{
  id: 47,
  title: "The Search That Found Position Zero",
  difficulty: "Beginner",
  concepts: ["str.find()", "truthiness", "-1 sentinel"],
  description: "contains_word() uses find() and treats any non-zero result as a match, so a word at the very start is reported as missing and a missing word is reported as found. find() returns -1 when there is no match.",
  buggyCode: `def contains_word(text, word):
    return bool(text.find(word))

print(contains_word("python rules", "python"))`,
  solutionCode: `def contains_word(text, word):
    return text.find(word) != -1

print(contains_word("python rules", "python"))`,
  hint: "find() returns the index, which is 0 for a match at the start, and -1 for no match. Both 0 and -1 are truthy or falsy in misleading ways: compare with -1 explicitly.",
  testCode: `assert contains_word("python rules", "python") is True, "a match at index 0 counts"
assert contains_word("python rules", "java") is False, "a missing word must be False"
assert contains_word("learn python", "python") is True, "a match later in the string counts"`
},

{
  id: 48,
  title: "The Pairs That Lost a Row",
  difficulty: "Intermediate",
  concepts: ["zip()", "silent truncation", "input validation"],
  description: "pair_up() zips names with scores, but when the two lists have different lengths zip() silently stops at the shorter one and a row disappears without any error. Refuse mismatched input instead.",
  buggyCode: `def pair_up(names, scores):
    return dict(zip(names, scores))

print(pair_up(["a", "b", "c"], [1, 2]))`,
  solutionCode: `def pair_up(names, scores):
    if len(names) != len(scores):
        raise ValueError(f"{len(names)} names but {len(scores)} scores")
    return dict(zip(names, scores))

print(pair_up(["a", "b"], [1, 2]))`,
  hint: "zip() stops at the shortest input and says nothing. Check the lengths first and raise, or use zip(..., strict=True) on Python 3.10 and later.",
  testCode: `assert pair_up(["a", "b"], [1, 2]) == {"a": 1, "b": 2}, "equal lengths should pair up"
try:
    pair_up(["a", "b", "c"], [1, 2])
    raise AssertionError("mismatched lengths should raise, not drop a row")
except ValueError:
    pass`
},

{
  id: 49,
  title: "The Numbering That Started at Zero",
  difficulty: "Beginner",
  concepts: ["enumerate()", "start parameter", "off-by-one errors"],
  description: "numbered_list() should print a human-friendly list starting at 1, but the first item is numbered 0. enumerate() counts from zero unless you tell it otherwise.",
  buggyCode: `def numbered_list(items):
    return [f"{index}. {item}" for index, item in enumerate(items)]

print(numbered_list(["first", "second"]))`,
  solutionCode: `def numbered_list(items):
    return [f"{index}. {item}" for index, item in enumerate(items, start=1)]

print(numbered_list(["first", "second"]))`,
  hint: "enumerate(items) starts at 0. It takes a start argument: enumerate(items, start=1).",
  testCode: `assert numbered_list(["a", "b"]) == ["1. a", "2. b"], "numbering should start at 1"
assert numbered_list([]) == [], "an empty list stays empty"
assert numbered_list(["only"])[0] == "1. only"`
},

{
  id: 50,
  title: "The Case-Sensitive Sort",
  difficulty: "Intermediate",
  concepts: ["sorted()", "key functions", "string comparison"],
  description: "alphabetical() sorts names, but a capitalised name lands before every lowercase one, because comparing strings compares character codes and all capitals sort before all lowercase letters.",
  buggyCode: `def alphabetical(names):
    return sorted(names)

print(alphabetical(["bilal", "Zoe", "adam"]))`,
  solutionCode: `def alphabetical(names):
    return sorted(names, key=str.casefold)

print(alphabetical(["bilal", "Zoe", "adam"]))`,
  hint: "'Z' < 'a' because capitals have lower character codes. Sort with a key that ignores case: key=str.casefold.",
  testCode: `assert alphabetical(["bilal", "Zoe", "adam"]) == ["adam", "bilal", "Zoe"]
assert alphabetical(["zoe", "Adam"]) == ["Adam", "zoe"], "case must not decide the order"
assert alphabetical([]) == []`
},

{
  id: 51,
  title: "The Counter That Forgot Its Total",
  difficulty: "Intermediate",
  concepts: ["scope", "global variables", "return values"],
  description: "record_sale() tries to add to a module-level total, but Python treats any assigned name as local, so the function raises UnboundLocalError. Return the new total instead of relying on a global.",
  buggyCode: `total = 0

def record_sale(amount):
    total = total + amount
    return total

print(record_sale(10))`,
  solutionCode: `def record_sale(total, amount):
    return total + amount

total = 0
total = record_sale(total, 10)
print(total)`,
  hint: "Assigning to a name inside a function makes it local for the whole function, so reading it first fails. Pass the running total in and return the new one.",
  testCode: `assert record_sale(0, 10) == 10, "adding to zero should give the amount"
assert record_sale(10, 5) == 15, "the running total should accumulate"
assert record_sale(100, 0) == 100, "adding nothing should change nothing"`
},

{
  id: 52,
  title: "The Date That Lost Its Minutes",
  difficulty: "Intermediate",
  concepts: ["datetime.strptime()", "format codes", "%m vs %M"],
  description: "parse_stamp() should read '2026-09-21 14:30', but the format string uses %M where it means the month and %m where it means minutes. The two codes are different and the parse fails.",
  buggyCode: `from datetime import datetime

def parse_stamp(text):
    return datetime.strptime(text, "%Y-%M-%d %H:%m")

print(parse_stamp("2026-09-21 14:30"))`,
  solutionCode: `from datetime import datetime

def parse_stamp(text):
    return datetime.strptime(text, "%Y-%m-%d %H:%M")

print(parse_stamp("2026-09-21 14:30"))`,
  hint: "%m is the month (01-12) and %M is minutes (00-59). Swapping them makes 30 an impossible month.",
  testCode: `stamp = parse_stamp("2026-09-21 14:30")
assert (stamp.year, stamp.month, stamp.day) == (2026, 9, 21), f"wrong date: {stamp}"
assert (stamp.hour, stamp.minute) == (14, 30), f"wrong time: {stamp}"`
},

{
  id: 53,
  title: "The Greedy Tag Stripper",
  difficulty: "Advanced",
  concepts: ["regular expressions", "greedy matching", "lazy quantifiers"],
  description: "strip_tags() should remove each HTML tag, but a greedy .* swallows everything between the first < and the last >, taking the text with it.",
  buggyCode: `import re

def strip_tags(html):
    return re.sub(r"<.*>", "", html)

print(strip_tags("<b>bold</b> and <i>italic</i>"))`,
  solutionCode: `import re

def strip_tags(html):
    return re.sub(r"<[^>]*>", "", html)

print(strip_tags("<b>bold</b> and <i>italic</i>"))`,
  hint: ".* matches as much as possible, so it runs from the first < to the final >. Match 'anything that is not a closing bracket' instead: [^>]*.",
  testCode: `assert strip_tags("<b>bold</b>") == "bold", "the text between the tags must survive"
assert strip_tags("<b>bold</b> and <i>italic</i>") == "bold and italic"
assert strip_tags("no tags here") == "no tags here"`
},

{
  id: 54,
  title: "The Login That Rejected the Right Answer",
  difficulty: "Beginner",
  concepts: ["str.strip()", "case folding", "input normalisation"],
  description: "matches_code() compares a code the user typed against the expected one, but a trailing space or a capital letter makes it fail. Normalise both sides before comparing.",
  buggyCode: `def matches_code(typed, expected):
    return typed == expected

print(matches_code(" abc123 ", "abc123"))`,
  solutionCode: `def matches_code(typed, expected):
    return typed.strip().casefold() == expected.strip().casefold()

print(matches_code(" abc123 ", "abc123"))`,
  hint: "Anything a human types may carry stray spaces and unexpected capitals. Strip and casefold both values before comparing.",
  testCode: `assert matches_code(" abc123 ", "abc123") is True, "surrounding spaces should not matter"
assert matches_code("ABC123", "abc123") is True, "case should not matter"
assert matches_code("abc124", "abc123") is False, "a genuinely different code must fail"`
},

{
  id: 55,
  title: "The File Read Twice",
  difficulty: "Advanced",
  concepts: ["file objects", "exhausted iterators", "seek()"],
  description: "summarise() reads a stream twice: once to count the lines and once to find the longest. The second pass sees nothing, because the first pass consumed the stream.",
  buggyCode: `def summarise(stream):
    count = sum(1 for _ in stream)
    longest = max((line.strip() for line in stream), key=len, default="")
    return count, longest

import io
print(summarise(io.StringIO("one\\ntwo\\nthree\\n")))`,
  solutionCode: `def summarise(stream):
    lines = [line.strip() for line in stream]
    longest = max(lines, key=len, default="")
    return len(lines), longest

import io
print(summarise(io.StringIO("one\\ntwo\\nthree\\n")))`,
  hint: "A file or stream is an iterator: once you have read to the end, a second loop yields nothing. Read it into a list once, or seek(0) before reading again.",
  testCode: `import io
count, longest = summarise(io.StringIO("one\\ntwo\\nthree\\n"))
assert count == 3, f"expected 3 lines, got {count}"
assert longest == "three", f"expected the longest line, got {longest!r}"
assert summarise(io.StringIO("")) == (0, ""), "an empty stream should not crash"`
},

{
  id: 56,
  title: "The Price That Rounded Down",
  difficulty: "Intermediate",
  concepts: ["int() truncation", "round()", "money handling"],
  description: "to_cents() converts a price in dollars to whole cents, but int() truncates towards zero, so 19.99 becomes 1998 because of binary floating point. Round instead of truncating.",
  buggyCode: `def to_cents(dollars):
    return int(dollars * 100)

print(to_cents(19.99))`,
  solutionCode: `def to_cents(dollars):
    return round(dollars * 100)

print(to_cents(19.99))`,
  hint: "19.99 * 100 is 1998.9999999999998 in binary floating point, and int() throws away the fraction. round() gives the nearest whole number.",
  testCode: `assert to_cents(19.99) == 1999, "19.99 dollars is 1999 cents"
assert to_cents(0.1) == 10, "0.1 dollars is 10 cents"
assert to_cents(5) == 500, "whole dollars should still work"`
},

{
  id: 57,
  title: "The Insert That Replaced",
  difficulty: "Intermediate",
  concepts: ["slice assignment", "list.insert()", "indexing"],
  description: "insert_after() should add a value after the given position, but it overwrites the next item instead. Assigning to a single index replaces; inserting needs insert() or an empty slice.",
  buggyCode: `def insert_after(items, index, value):
    items[index + 1] = value
    return items

print(insert_after(["a", "b", "c"], 0, "NEW"))`,
  solutionCode: `def insert_after(items, index, value):
    items.insert(index + 1, value)
    return items

print(insert_after(["a", "b", "c"], 0, "NEW"))`,
  hint: "items[i] = value replaces what is at position i. To add without removing, use items.insert(i, value) or items[i:i] = [value].",
  testCode: `assert insert_after(["a", "b", "c"], 0, "NEW") == ["a", "NEW", "b", "c"]
assert insert_after(["x"], 0, "y") == ["x", "y"], "inserting at the end should append"
assert len(insert_after(["a", "b"], 0, "z")) == 3, "the list should grow by one"`
},

{
  id: 58,
  title: "The Winner That Was a Name",
  difficulty: "Beginner",
  concepts: ["max()", "dictionaries", "key functions"],
  description: "top_seller() should return the product with the highest sales, but max() on a dictionary compares the keys, so it returns whichever name sorts last.",
  buggyCode: `def top_seller(sales):
    return max(sales)

print(top_seller({"mug": 120, "poster": 45, "zebra sticker": 3}))`,
  solutionCode: `def top_seller(sales):
    return max(sales, key=sales.get)

print(top_seller({"mug": 120, "poster": 45, "zebra sticker": 3}))`,
  hint: "Iterating a dictionary gives its keys, so max() compares names alphabetically. Tell it what to compare by: key=sales.get.",
  testCode: `assert top_seller({"mug": 120, "poster": 45}) == "mug", "the highest value should win"
assert top_seller({"a": 1, "z": 99}) == "z"
assert top_seller({"zebra": 3, "mug": 120}) == "mug", "alphabetical order must not decide"`
},

{
  id: 59,
  title: "The Set That Scrambled the Order",
  difficulty: "Intermediate",
  concepts: ["sets", "ordering", "deduplication"],
  description: "unique_sorted() removes duplicates with a set and returns it directly, but a set has no order, so the caller gets an unpredictable sequence. Sort the result before returning it.",
  buggyCode: `def unique_sorted(values):
    return list(set(values))

print(unique_sorted([3, 1, 2, 3, 1]))`,
  solutionCode: `def unique_sorted(values):
    return sorted(set(values))

print(unique_sorted([3, 1, 2, 3, 1]))`,
  hint: "set() removes duplicates but keeps no order. If the caller expects a sorted list, say so explicitly with sorted().",
  testCode: `assert unique_sorted([3, 1, 2, 3, 1]) == [1, 2, 3], "duplicates removed and sorted"
assert unique_sorted([]) == []
assert unique_sorted(["b", "a", "b"]) == ["a", "b"]`
},

{
  id: 60,
  title: "The Batch That Stopped at the First Bad Row",
  difficulty: "Advanced",
  concepts: ["exception handling", "partial failure", "try inside a loop"],
  description: "process_all() should process every row and report the ones that failed, but one bad row aborts the entire batch because the try block wraps the whole loop instead of each iteration.",
  buggyCode: `def process_all(rows):
    done, failed = [], []
    try:
        for row in rows:
            done.append(int(row))
    except ValueError:
        failed.append(row)
    return done, failed

print(process_all(["1", "x", "3"]))`,
  solutionCode: `def process_all(rows):
    done, failed = [], []
    for row in rows:
        try:
            done.append(int(row))
        except ValueError:
            failed.append(row)
    return done, failed

print(process_all(["1", "x", "3"]))`,
  hint: "The try block surrounds the whole loop, so the first failure exits it. Move the try inside the loop so each row succeeds or fails on its own.",
  testCode: `done, failed = process_all(["1", "x", "3"])
assert done == [1, 3], f"good rows should all be processed, got {done}"
assert failed == ["x"], f"only the bad row should be reported, got {failed}"
assert process_all([]) == ([], []), "an empty batch should not crash"`
}

];
