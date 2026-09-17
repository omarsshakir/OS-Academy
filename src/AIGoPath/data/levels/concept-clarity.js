/* ============================================================
   AlgoPath level data — Concept Clarity
   ------------------------------------------------------------
   The same 83-topic curriculum as Concept Fusion, taught the
   opposite way. Concept Fusion is ONE continuously growing
   program — every level's code is the previous level's code plus
   more. Concept Clarity is the deliberate counter-design: every
   level is a short, SELF-CONTAINED example that shows exactly one
   idea (or one small, tightly related group of ideas) in
   isolation, with nothing carried over from the level before it
   and nothing left dangling for the level after it. No story, no
   running "station" narrative, no `newLines` diff-highlighting —
   just one clean, focused snippet per level, so a learner reading
   any single level never has to hold the weight of 30 previous
   levels' code in their head to understand it.

   Each level's codeExample is written to be genuinely runnable on
   its own, top to bottom, using only the standard library and
   whatever that level's own concept requires. `output` is the
   real, verified stdout of running that exact code. There is no
   `newLines` field on these levels on purpose (the UI's "new vs.
   old code" highlighting simply doesn't apply when nothing is
   ever old).

   83 levels, ids 783-865 (concept-fusion occupies 700-782; this
   range does not collide with any other category — see
   levels/README or ask before reusing ids elsewhere).

   Loaded before script.js, which stitches all categories together.
   ============================================================ */
export default [
{
  id: 783,
  title: "Variables & print()",
  category: "concept-clarity",
  tag: "Clarity 1 • Variables & print()",
  description: "Store values and print them out",
  concepts: ["variables","print()","str"],
  codeExample: `username = "maria_dev"
followers = 1280
rating = 4.8
is_verified = True

print("User:", username)
print("Followers:", followers)
print("Rating:", rating)
print("Verified:", is_verified)`,
  output: `User: maria_dev
Followers: 1280
Rating: 4.8
Verified: True`,
  algorithmExplanation: "Four variables hold four different types of data: a string, an int, a float, and a bool. print() can take several values separated by commas -- it prints each one, separated by a space, on the same line.",
  steps: [
    { line: 1, text: "A string variable -- text goes in quotes." },
    { line: 2, text: "An int -- a whole number, no quotes." },
    { line: 3, text: "A float -- has a decimal point." },
    { line: 4, text: "A bool -- either True or False, capitalized, no quotes." },
    { line: 6, text: "print() with two arguments -- a label and a variable -- prints them on one line, separated by a space." },
    { line: 7, text: "Same pattern: a label, then the followers variable." },
    { line: 8, text: "The float prints exactly as stored: 4.8." },
    { line: 9, text: "The bool prints as True, capitalized -- not \"true\" or 1." }
  ],
  challenge: {
    title: "Profile Card",
    difficulty: "Beginner",
    description: "Create four variables for a different user profile -- name, post_count, avg_likes, is_verified -- then print all four with clear labels.",
    hint: "print() can take as many comma-separated values as you want."
  }
},

{
  id: 784,
  title: "Comments",
  category: "concept-clarity",
  tag: "Clarity 2 • Comments",
  description: "Add notes the interpreter ignores",
  concepts: ["comments","#","multi-line comment"],
  codeExample: `# This program calculates a simple discount
price = 50          # original price in dollars
discount = 0.20      # 20% off

# Calculate the discount amount first
discount_amount = price * discount

"""
This is a multi-line comment
often used for longer notes or explanations.
It does not run as code.
"""

final_price = price - discount_amount  # subtract the discount

print("Original price:", price)
print("You save:", discount_amount)
print("Final price:", final_price)`,
  output: `Original price: 50
You save: 10.0
Final price: 40.0`,
  algorithmExplanation: "Everything after a # on a line is ignored by Python, and so is a triple-quoted string that isn't assigned or printed -- both exist purely for humans reading the code, not for the computer running it.",
  steps: [
    { line: 1, text: "A full-line comment starting with # -- Python skips this entire line." },
    { line: 2, text: "price is set to 50; the trailing # comment explains the value without changing the code." },
    { line: 3, text: "discount is set to 0.20 (20%), documented the same way with an inline comment." },
    { line: 6, text: "discount_amount multiplies price by discount to find the amount being taken off." },
    { line: 8, text: "A triple-quoted string on its own, not assigned to anything, acts as a multi-line comment -- Python builds it and immediately throws it away, so it never affects the output." },
    { line: 14, text: "final_price subtracts discount_amount from price; the comment after the line explains why, right where the code lives." },
    { line: 16, text: "Prints the original price." },
    { line: 17, text: "Prints how much is being saved." },
    { line: 18, text: "Prints the final price after the discount." }
  ],
  challenge: {
    title: "Comment the Calculation",
    difficulty: "Beginner",
    description: "Write a short script that converts a temperature from Celsius to Fahrenheit, adding a # comment above each line explaining what it does, plus one multi-line triple-quoted comment describing the whole program.",
    hint: "The formula is fahrenheit = celsius * 9 / 5 + 32 -- comments go above or beside the line they explain."
  }
},

{
  id: 785,
  title: "f-strings",
  category: "concept-clarity",
  tag: "Clarity 3 • f-strings",
  description: "Embed variables directly inside a string",
  concepts: ["f-strings", "string formatting", "string interpolation"],
  codeExample: `name = "Alex"
age = 29
score = 87.5

greeting = f"Hi, {name}! You are {age} years old."
math_result = f"Doubled score: {score * 2}"

print(greeting)
print(math_result)
print(f"{name.upper()} scored {score} points")
print(f"Next year {name} will be {age + 1}")`,
  output: `Hi, Alex! You are 29 years old.
Doubled score: 175.0
ALEX scored 87.5 points
Next year Alex will be 30`,
  algorithmExplanation: "Prefixing a string with f turns any {expression} inside it into a placeholder -- Python evaluates the expression and drops the result straight into the string, which is shorter and clearer than concatenating pieces with +.",
  steps: [
    { line: 1, text: "name is a string." },
    { line: 2, text: "age is an int." },
    { line: 3, text: "score is a float." },
    { line: 5, text: "An f-string embeds name and age directly inside {} placeholders -- no commas or + needed." },
    { line: 6, text: "Braces can hold a full expression, not just a variable name -- {score * 2} runs the multiplication first, then inserts the result." },
    { line: 8, text: "Prints the greeting built above." },
    { line: 9, text: "Prints the math_result string." },
    { line: 10, text: "Calls .upper() on name right inside the braces, and drops score in plainly." },
    { line: 11, text: "Adds 1 to age inside the braces before the string is printed." }
  ],
  challenge: {
    title: "Receipt Line",
    difficulty: "Beginner",
    description: "Given item = \"Coffee\" and price = 4.5, use one f-string to print a line like: Coffee costs 4.5, or 9.0 for two.",
    hint: "You can put price * 2 directly inside a second pair of curly braces in the same f-string."
  }
},

{
  id: 786,
  title: "int & float",
  category: "concept-clarity",
  tag: "Clarity 4 • int & float",
  description: "Tell whole numbers from decimals",
  concepts: ["int","float","numeric types"],
  codeExample: `whole_number = 12
decimal_number = 12.0
temperature = -5

print(whole_number)
print(decimal_number)
print(temperature)
print(whole_number + 8)
print(decimal_number + 8)
print(whole_number / 4)
print(7 / 2)`,
  output: `12
12.0
-5
20
20.0
3.0
3.5`,
  algorithmExplanation: "An int has no decimal point and a float always does, even for a whole value like 12.0; combining an int with a float in an operation always produces a float, and the / operator always returns a float in Python, even when the division comes out even.",
  steps: [
    { line: 1, text: "whole_number is an int -- a whole number, no decimal point." },
    { line: 2, text: "decimal_number is a float -- the same value, but written with a decimal point." },
    { line: 3, text: "temperature is a negative int; ints can be negative just as easily as positive." },
    { line: 5, text: "Prints the int as-is: 12." },
    { line: 6, text: "Prints the float as-is: 12.0 -- the trailing .0 stays even though the value is whole." },
    { line: 7, text: "Prints the negative int." },
    { line: 8, text: "int + int gives an int: 20." },
    { line: 9, text: "float + int gives a float: 20.0 -- mixing the two types upgrades the result to float." },
    { line: 10, text: "/ always produces a float, even here where 12 divides evenly by 4: the result is 3.0, not 3." },
    { line: 11, text: "Same rule: 7 / 2 gives 3.5." }
  ],
  challenge: {
    title: "Mix and Match",
    difficulty: "Beginner",
    description: "Create an int called quantity and a float called unit_price, then print quantity * unit_price and note whether the result is an int or a float.",
    hint: "Multiplying an int by a float always produces a float, the same way adding them does."
  }
},

{
  id: 787,
  title: "str, bool, None & type()",
  category: "concept-clarity",
  tag: "Clarity 5 • str, bool, None & type()",
  description: "Check a value's type with type()",
  concepts: ["str","bool","None"],
  codeExample: `username = "nova_87"
is_active = True
last_login = None
signup_year = 2024

print(type(username))
print(type(is_active))
print(type(last_login))
print(type(signup_year))
print(last_login)
print(is_active)`,
  output: `<class 'str'>
<class 'bool'>
<class 'NoneType'>
<class 'int'>
None
True`,
  algorithmExplanation: "type() returns the exact type of any value; strings report as str, True/False values report as bool, and None -- Python's placeholder for the absence of a value -- has its own type called NoneType.",
  steps: [
    { line: 1, text: "username is a str -- text in quotes." },
    { line: 2, text: "is_active is a bool -- True or False." },
    { line: 3, text: "last_login is set to None -- Python's way of saying nothing here yet, not zero or an empty string." },
    { line: 4, text: "signup_year is a plain int." },
    { line: 6, text: "type() on a string reports <class 'str'>." },
    { line: 7, text: "type() on a bool reports <class 'bool'>." },
    { line: 8, text: "None has its own type, reported as <class 'NoneType'>." },
    { line: 9, text: "type() on an int reports <class 'int'>." },
    { line: 10, text: "Printing last_login directly shows the word None -- a distinct value, not text." },
    { line: 11, text: "Printing is_active shows True, capitalized." }
  ],
  challenge: {
    title: "Type Detective",
    difficulty: "Beginner",
    description: "Create four variables holding a str, a bool, a None, and an int, then print type() of each one to confirm what you expect.",
    hint: "type(value) always returns the type, which shows up as <class '...'> when printed."
  }
},

{
  id: 788,
  title: "Type Casting & Truthiness",
  category: "concept-clarity",
  tag: "Clarity 6 • Type Casting & Truthiness",
  description: "Convert types and test what counts as true",
  concepts: ["type casting","int()","float()"],
  codeExample: `age_text = "34"
age_number = int(age_text)
price_text = "19.99"
price_number = float(price_text)
count = 7
count_text = str(count)

print(age_number + 1)
print(price_number * 2)
print("Count is " + count_text)

print(bool(0))
print(bool(1))
print(bool(""))
print(bool("hello"))
print(bool([]))`,
  output: `35
39.98
Count is 7
False
True
False
True
False`,
  algorithmExplanation: "int(), float(), and str() convert a value from one type to another so it can be used in a different kind of expression, like turning the text 34 into the number 34 before adding to it; bool() reveals truthiness -- zero, empty strings, and empty containers are all falsy, while nonzero numbers and non-empty strings are truthy.",
  steps: [
    { line: 1, text: "age_text is a string that looks like a number: 34." },
    { line: 2, text: "int(age_text) converts that string into the actual int 34." },
    { line: 3, text: "price_text is a string that looks like a decimal: 19.99." },
    { line: 4, text: "float(price_text) converts it into the actual float 19.99." },
    { line: 6, text: "str(count) converts the int 7 into the string 7 so it can be joined with other text." },
    { line: 8, text: "age_number + 1 works because it is now a real int: 35." },
    { line: 9, text: "price_number * 2 works the same way now that it is a float: 39.98." },
    { line: 10, text: "count_text can be joined with + because it is a string, not an int." },
    { line: 12, text: "bool(0) is False -- zero is falsy." },
    { line: 13, text: "bool(1) is True -- any nonzero number is truthy." },
    { line: 14, text: "bool of an empty string is False -- an empty string is falsy." },
    { line: 15, text: "bool of a non-empty string is True." },
    { line: 16, text: "bool of an empty list is False too, just like an empty string." }
  ],
  challenge: {
    title: "Convert and Combine",
    difficulty: "Beginner",
    description: "Given user_input = \"25\" (a string), convert it to an int, add 5 to it, then use bool() to check whether that original string and an empty string are truthy.",
    hint: "int(user_input) turns the text into a number you can do math with; bool() on any non-empty string is always True."
  }
},

{
  id: 789,
  title: "Escapes, Raw Strings & Format Specs",
  category: "concept-clarity",
  tag: "Clarity 7 • Escapes, Raw Strings & Format Specs",
  description: "Escape characters and format numbers",
  concepts: ["escape sequences", "raw strings", "format specs"],
  codeExample: `message = "Line one\\nLine two\\tTabbed"
path = r"C:\\Users\\nova\\Documents"
quote = "She said \\"hello\\" to me"

pi = 3.14159265
price = 7.5

print(message)
print(path)
print(quote)
print(f"Pi rounded: {pi:.2f}")
print(f"Price: {price:>8.2f}")
print(f"As percent: {0.256:.1%}")`,
  output: `Line one
Line two	Tabbed
C:\\Users\\nova\\Documents
She said "hello" to me
Pi rounded: 3.14
Price:     7.50
As percent: 25.6%`,
  algorithmExplanation: "A backslash inside a normal string starts an escape sequence: backslash-n inserts a line break and backslash-t inserts a tab. An r-prefixed raw string turns escaping off entirely, so backslashes print exactly as typed, which is handy for file paths. A format spec after a colon inside an f-string placeholder, like :.2f or :.1%, controls how a number is displayed.",
  steps: [
    { line: 1, text: "message uses a backslash-n to insert a line break and a backslash-t to insert a tab, both inside one normal string." },
    { line: 2, text: "The r right before the opening quote makes this a raw string -- backslashes are kept literally instead of starting escape sequences." },
    { line: 3, text: "A backslash before an inner double quote lets that quote appear inside a double-quoted string without ending it early." },
    { line: 5, text: "pi is a float with several decimal places." },
    { line: 6, text: "price is a plain float." },
    { line: 8, text: "Printing message shows the line break and tab actually take effect." },
    { line: 9, text: "Printing path shows every backslash exactly as typed, thanks to the raw string." },
    { line: 10, text: "Printing quote shows the escaped inner quotes appearing as normal quote characters, with no leftover backslashes." },
    { line: 11, text: ":.2f rounds pi to exactly two decimal places." },
    { line: 12, text: ":>8.2f right-aligns the formatted number inside a field 8 characters wide." },
    { line: 13, text: ":.1% turns 0.256 into a percentage with one decimal place: 25.6%." }
  ],
  challenge: {
    title: "Format the Report",
    difficulty: "Beginner",
    description: "Given windows_path = r\"C:\\Data\\logs\" and ratio = 0.4567, print the raw path unchanged, then print ratio formatted as a percentage with one decimal place using a format spec.",
    hint: "A raw string only needs the r prefix once, right before the opening quote."
  }
},

{
  id: 790,
  title: "Arithmetic Operators",
  category: "concept-clarity",
  tag: "Clarity 8 • Arithmetic Operators",
  description: "Add, divide, floor-divide and take a remainder",
  concepts: ["arithmetic operators","floor division","modulo"],
  codeExample: `a = 17
b = 5

print(a + b)
print(a - b)
print(a * b)
print(a / b)
print(a // b)
print(a % b)
print(a ** b)
print(-a // b)`,
  output: `22
12
85
3.4
3
2
1419857
-4`,
  algorithmExplanation: "/ always returns a float with the exact result, // (floor division) rounds the result down to the nearest whole number, % returns the remainder left over after floor division, and ** raises a number to a power; floor division on a negative number rounds toward negative infinity, not toward zero.",
  steps: [
    { line: 1, text: "a is 17." },
    { line: 2, text: "b is 5." },
    { line: 4, text: "+ adds: 17 + 5 = 22." },
    { line: 5, text: "- subtracts: 17 - 5 = 12." },
    { line: 6, text: "* multiplies: 17 * 5 = 85." },
    { line: 7, text: "/ divides and always returns a float: 17 / 5 = 3.4." },
    { line: 8, text: "// floor-divides, keeping only the whole number part rounded down: 17 // 5 = 3." },
    { line: 9, text: "% gives the remainder after floor division: 17 % 5 = 2." },
    { line: 10, text: "** raises to a power: 17 ** 5 = 1419857." },
    { line: 11, text: "Floor division rounds toward negative infinity, not toward zero, so -17 // 5 is -4, not -3." }
  ],
  challenge: {
    title: "Split the Bill",
    difficulty: "Beginner",
    description: "Given total_cents = 733 and people = 4, use // to find how many whole cents each person owes and % to find the leftover cents that cannot be split evenly.",
    hint: "total_cents // people gives the even share; total_cents % people gives what is left over."
  }
},

{
  id: 791,
  title: "Comparison & Logical Operators",
  category: "concept-clarity",
  tag: "Clarity 9 • Comparison & Logical Operators",
  description: "Compare values and combine the results",
  concepts: ["comparison operators","logical operators","and"],
  codeExample: `age = 20
has_id = True
has_ticket = False

print(age >= 18)
print(age == 21)
print(age != 21)
print(has_id and has_ticket)
print(has_id or has_ticket)
print(not has_ticket)
print(age >= 18 and has_id)`,
  output: `True
False
True
False
True
True
True`,
  algorithmExplanation: "Comparison operators like >=, ==, and != each evaluate to a bool; and requires both sides to be True, or requires at least one side to be True, and not flips a bool to its opposite -- they can all be combined to build more complex conditions.",
  steps: [
    { line: 1, text: "age is 20." },
    { line: 2, text: "has_id is True." },
    { line: 3, text: "has_ticket is False." },
    { line: 5, text: ">= checks greater than or equal to: 20 >= 18 is True." },
    { line: 6, text: "== checks equality: 20 == 21 is False." },
    { line: 7, text: "!= checks not equal: 20 != 21 is True." },
    { line: 8, text: "and needs both sides True; has_ticket is False, so the whole thing is False." },
    { line: 9, text: "or needs just one side True; has_id is True, so the whole thing is True." },
    { line: 10, text: "not flips has_ticket (False) to True." },
    { line: 11, text: "Comparisons and logical operators combine freely: age >= 18 and has_id is True." }
  ],
  challenge: {
    title: "Login Check",
    difficulty: "Beginner",
    description: "Given username_ok = True and password_ok = False, write one expression using and that decides whether login succeeds, and another using or that decides whether at least one check passed.",
    hint: "login_success = username_ok and password_ok requires both to be True."
  }
},

{
  id: 792,
  title: "Assignment Operators & in",
  category: "concept-clarity",
  tag: "Clarity 10 • Assignment Operators & in",
  description: "Update a variable in place and test membership",
  concepts: ["assignment operators","+=","-="],
  codeExample: `score = 10
score += 5
score -= 2
score *= 3
score //= 4
print(score)

cart = ["apple", "bread", "milk"]
print("milk" in cart)
print("eggs" in cart)
print("eggs" not in cart)

name = "nova"
print("no" in name)`,
  output: `9
True
False
True
True`,
  algorithmExplanation: "score += 5 is shorthand for score = score + 5, and the same pattern works for -=, *=, and //=; the in operator checks whether a value appears inside a list or as a substring of a string, and not in is its exact opposite.",
  steps: [
    { line: 1, text: "score starts at 10." },
    { line: 2, text: "+= 5 adds 5 in place: score becomes 15." },
    { line: 3, text: "-= 2 subtracts 2 in place: score becomes 13." },
    { line: 4, text: "*= 3 multiplies in place: score becomes 39." },
    { line: 5, text: "//= 4 floor-divides in place: 39 // 4 is 9." },
    { line: 6, text: "Prints the final score, 9." },
    { line: 8, text: "cart is a list of three strings." },
    { line: 9, text: "in checks membership: milk is in cart, so this is True." },
    { line: 10, text: "eggs is not in cart, so this is False." },
    { line: 11, text: "not in is the opposite check: True, since eggs really is not there." },
    { line: 14, text: "in also works on strings, checking for a substring: no is inside nova, so this is True." }
  ],
  challenge: {
    title: "Inventory Check",
    difficulty: "Beginner",
    description: "Given stock = 50, use -= to remove 12 units sold, then given items = [\"pen\", \"pencil\", \"eraser\"], use in to check whether marker is in the list.",
    hint: "stock -= 12 is shorthand for stock = stock - 12."
  }
},

{
  id: 793,
  title: "The is Operator",
  category: "concept-clarity",
  tag: "Clarity 11 • The is Operator",
  description: "Tell identity apart from equality",
  concepts: ["is","==","identity vs equality"],
  codeExample: `a = [1, 2, 3]
b = [1, 2, 3]
c = a

print(a == b)
print(a is b)
print(a is c)

c.append(4)
print(a)
print(b)

value = None
print(value is None)
print(value == None)`,
  output: `True
False
True
[1, 2, 3, 4]
[1, 2, 3]
True
True`,
  algorithmExplanation: "== asks whether two values are equal, while is asks whether two variables point to the exact same object in memory; c = a makes c and a refer to the same list, so changing one through .append() shows up in the other, while b is a separate list that happens to hold equal values -- and is None is the standard, recommended way to check for None, rather than == None.",
  steps: [
    { line: 1, text: "a is a list." },
    { line: 2, text: "b is a separate list with the same contents." },
    { line: 3, text: "c = a makes c point to the exact same list object as a, not a copy." },
    { line: 5, text: "== compares values: a and b hold equal contents, so this is True." },
    { line: 6, text: "is compares identity: a and b are two different list objects, so this is False even though they are equal." },
    { line: 7, text: "a and c are the same object, so is reports True." },
    { line: 9, text: "c.append(4) mutates the shared list object." },
    { line: 10, text: "Printing a shows the new 4 too, since a and c are the same object." },
    { line: 11, text: "Printing b shows it is untouched -- it was always a separate object." },
    { line: 14, text: "is None is the standard way to check for None." },
    { line: 15, text: "== None also happens to work here, but is is the recommended style for None checks." }
  ],
  challenge: {
    title: "Same List or a Copy?",
    difficulty: "Intermediate",
    description: "Create a list original, set alias = original and copy = original.copy(), then use is to prove alias is the same object as original while copy is not, even though both are == to it.",
    hint: ".copy() creates a brand-new list with equal contents, not a shared reference."
  }
},

{
  id: 794,
  title: "if / elif / else",
  category: "concept-clarity",
  tag: "Clarity 12 • if / elif / else",
  description: "Branch between two or more paths",
  concepts: ["if","elif","else"],
  codeExample: `score = 72

if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
elif score >= 70:
    grade = "C"
else:
    grade = "F"

print("Score:", score)
print("Grade:", grade)

temperature = 15

if temperature > 30:
    print("It's hot")
elif temperature > 10:
    print("It's mild")
else:
    print("It's cold")`,
  output: `Score: 72
Grade: C
It's mild`,
  algorithmExplanation: "Python checks each condition in order from top to bottom and runs the first block whose condition is True, skipping the rest; else catches everything that did not match any earlier condition.",
  steps: [
    { line: 1, text: "score is 72." },
    { line: 3, text: "The first condition checked is score >= 90, which is False for 72, so this block is skipped." },
    { line: 5, text: "elif score >= 80 is also False, so this is skipped too." },
    { line: 7, text: "elif score >= 70 is True for 72, so grade is set to C and every later branch is skipped." },
    { line: 12, text: "Prints the score." },
    { line: 13, text: "Prints the grade that was assigned." },
    { line: 17, text: "temperature is 15, so temperature > 30 is False." },
    { line: 19, text: "elif temperature > 10 is True for 15, so this message prints and else is skipped." }
  ],
  challenge: {
    title: "Shipping Cost",
    difficulty: "Beginner",
    description: "Given order_total = 42, write if / elif / else that prints Free shipping for totals of 50 or more, a $5 shipping message for totals of 20 or more, and an $8 shipping message otherwise.",
    hint: "Check the highest threshold first with if, then work downward with elif."
  }
},

{
  id: 795,
  title: "Ternary Expressions & pass",
  category: "concept-clarity",
  tag: "Clarity 13 • Ternary Expressions & pass",
  description: "Choose a value inline and skip a block",
  concepts: ["ternary expression", "conditional expression", "pass"],
  codeExample: `age = 16
status = "adult" if age >= 18 else "minor"
print(status)

score = 45
result = "pass" if score >= 50 else "fail"
print(result)

def check_number(n):
    if n < 0:
        pass  # negative numbers are not handled yet
    elif n == 0:
        print("zero")
    else:
        print("positive")

check_number(-5)
check_number(0)
check_number(8)`,
  output: `minor
fail
zero
positive`,
  algorithmExplanation: "value_if_true if condition else value_if_false evaluates to one of two values on a single line, which is handy for short assignments; pass is a statement that does absolutely nothing, used to satisfy Python's rule that a block cannot be left empty while a branch is unfinished.",
  steps: [
    { line: 2, text: "A ternary expression picks adult or minor based on the condition, all on one line." },
    { line: 3, text: "Prints the result: since age is 16, status is minor." },
    { line: 6, text: "Same pattern: result becomes fail since score is below 50." },
    { line: 7, text: "Prints fail." },
    { line: 9, text: "check_number is a function that takes one number, n." },
    { line: 10, text: "If n is negative, the code is not ready to handle it yet." },
    { line: 11, text: "pass does nothing at all -- it is a placeholder so the if block is not empty, so check_number(-5) prints nothing." },
    { line: 12, text: "elif n == 0 prints zero when the number is exactly zero." },
    { line: 15, text: "else prints positive for any number greater than zero." },
    { line: 17, text: "check_number(-5) hits the pass branch and prints nothing." },
    { line: 18, text: "check_number(0) hits the elif branch and prints zero." },
    { line: 19, text: "check_number(8) hits the else branch and prints positive." }
  ],
  challenge: {
    title: "One-Line Discount",
    difficulty: "Beginner",
    description: "Given is_member = True and price = 40, write a ternary expression that sets final_price to price * 0.9 if is_member else price, then print it.",
    hint: "The pattern is value = a if condition else b, all in a single line."
  }
},

{
  id: 796,
  title: "match / case",
  category: "concept-clarity",
  tag: "Clarity 14 • match / case",
  description: "Match a value against several patterns",
  concepts: ["match","case","structural pattern matching"],
  codeExample: `def describe(command):
    match command:
        case "start":
            return "Starting up"
        case "stop":
            return "Shutting down"
        case "pause" | "hold":
            return "Pausing"
        case _:
            return "Unknown command"

print(describe("start"))
print(describe("hold"))
print(describe("dance"))

point = (0, 5)

match point:
    case (0, 0):
        print("Origin")
    case (0, y):
        print("On the y-axis at", y)
    case (x, 0):
        print("On the x-axis at", x)
    case (x, y):
        print("Point at", x, y)`,
  output: `Starting up
Pausing
Unknown command
On the y-axis at 5`,
  algorithmExplanation: "match compares a value against a series of case patterns from top to bottom and runs the first one that fits; a | between patterns means match either one, _ is a wildcard that matches anything not caught above, and a pattern like (0, y) both checks the tuple's shape and pulls a value out into y at the same time.",
  steps: [
    { line: 1, text: "describe is a function that takes one command string." },
    { line: 2, text: "match command checks command against each case below, in order." },
    { line: 3, text: "case \"start\" matches only the exact string start." },
    { line: 6, text: "case \"pause\" | \"hold\" matches either of two strings with one pattern." },
    { line: 8, text: "case _ is a wildcard -- it matches anything that did not match an earlier case." },
    { line: 11, text: "describe(\"start\") hits the first case and returns Starting up." },
    { line: 12, text: "describe(\"hold\") hits the combined pause/hold case and returns Pausing." },
    { line: 13, text: "describe(\"dance\") matches nothing specific, so it falls through to the wildcard." },
    { line: 15, text: "point is a tuple, (0, 5)." },
    { line: 18, text: "case (0, 0) would match only the exact origin point; point is not (0, 0), so this is skipped." },
    { line: 20, text: "case (0, y) matches any tuple whose first element is 0, and binds the second element to y -- point matches this, with y set to 5." }
  ],
  challenge: {
    title: "Traffic Light",
    difficulty: "Intermediate",
    description: "Write a function light_action(color) that uses match/case to return Stop for red, Slow down for yellow, Go for green, and Unknown light for anything else.",
    hint: "Use case _: as the final pattern to catch any color that is not red, yellow, or green."
  }
},

{
  id: 797,
  title: "for Loops & range()",
  category: "concept-clarity",
  tag: "Clarity 15 • for Loops & range()",
  description: "Repeat a block a known number of times",
  concepts: ["for loop", "range()", "iteration"],
  codeExample: `fruits = ["apple", "banana", "cherry"]

for fruit in fruits:
    print(fruit)

for i in range(5):
    print("Count:", i)

for i in range(2, 10, 2):
    print("Even:", i)

total = 0
for num in [4, 8, 15]:
    total += num
print("Total:", total)`,
  output: `apple
banana
cherry
Count: 0
Count: 1
Count: 2
Count: 3
Count: 4
Even: 2
Even: 4
Even: 6
Even: 8
Total: 27`,
  algorithmExplanation: "A for loop runs its body once for each item in whatever it is iterating over; range(5) counts 0 up to but not including 5, range(2, 10, 2) starts at 2, stops before 10, and steps by 2 each time, and a running total can be built up by adding to a variable inside the loop body.",
  steps: [
    { line: 1, text: "fruits is a list of three strings." },
    { line: 3, text: "for fruit in fruits runs the loop body once per item, with fruit taking each value in turn." },
    { line: 4, text: "Prints each fruit on its own line." },
    { line: 6, text: "range(5) produces 0, 1, 2, 3, 4 -- five numbers starting at 0, stopping before 5." },
    { line: 7, text: "Prints Count: followed by each number from range(5)." },
    { line: 9, text: "range(2, 10, 2) starts at 2, stops before 10, and steps by 2 each time: 2, 4, 6, 8." },
    { line: 10, text: "Prints Even: followed by each of those numbers." },
    { line: 12, text: "total starts at 0 before the next loop runs." },
    { line: 13, text: "for num in [4, 8, 15] loops directly over a list written right in the loop line." },
    { line: 14, text: "total += num adds each number to the running total." },
    { line: 15, text: "Prints the final total, 27, after the loop finishes." }
  ],
  challenge: {
    title: "Countdown",
    difficulty: "Beginner",
    description: "Use range() with a negative step to print the numbers 10 down to 1, one per line, followed by a final print of Liftoff!",
    hint: "range(10, 0, -1) starts at 10, stops before 0, and steps backward by 1."
  }
},

{
  id: 798,
  title: "while Loops & break",
  category: "concept-clarity",
  tag: "Clarity 16 • while Loops & break",
  description: "Repeat until a condition changes",
  concepts: ["while loop", "break", "infinite loop"],
  codeExample: `count = 0
while count < 5:
    print("Count:", count)
    count += 1

number = 1
while True:
    print("Number:", number)
    if number >= 3:
        break
    number += 1

attempts = 0
correct = "sunny"
guesses = ["rainy", "cloudy", "sunny"]

while attempts < len(guesses):
    password = guesses[attempts]
    attempts += 1
    if password == correct:
        print("Access granted after", attempts, "tries")
        break`,
  output: `Count: 0
Count: 1
Count: 2
Count: 3
Count: 4
Number: 1
Number: 2
Number: 3
Access granted after 3 tries`,
  algorithmExplanation: "A while loop keeps running its body as long as its condition stays True, checking the condition again before every pass; while True never becomes False on its own, so break is what actually stops it, immediately exiting the loop the moment it runs.",
  steps: [
    { line: 1, text: "count starts at 0." },
    { line: 2, text: "while count < 5 keeps looping as long as count is below 5." },
    { line: 3, text: "Prints the current count each pass." },
    { line: 4, text: "count += 1 moves count closer to the point where the condition becomes False." },
    { line: 6, text: "number starts at 1." },
    { line: 7, text: "while True has a condition that is always True -- without something inside to stop it, this loop would never end on its own." },
    { line: 9, text: "Once number reaches 3, this condition is met." },
    { line: 10, text: "break exits the loop immediately, skipping everything after it." },
    { line: 17, text: "while attempts < len(guesses) loops once per item in the guesses list, at most." },
    { line: 20, text: "When password matches correct, this if catches it." },
    { line: 22, text: "break stops the loop right there, before checking the remaining guesses." }
  ],
  challenge: {
    title: "Guess Limit",
    difficulty: "Beginner",
    description: "Given a target number of 7 and a list of guesses [3, 9, 7, 2], use a while loop with break to stop and print Found it! as soon as a guess matches the target.",
    hint: "Check each guess with an if inside the while loop, and break the moment it matches."
  }
},

{
  id: 799,
  title: "continue & Nested Loops",
  category: "concept-clarity",
  tag: "Clarity 17 • continue & Nested Loops",
  description: "Skip an iteration and nest two loops",
  concepts: ["continue", "nested loops", "for loop"],
  codeExample: `for i in range(1, 6):
    if i % 2 == 0:
        continue
    print("Odd:", i)

for row in range(1, 4):
    for col in range(1, 4):
        if col == 2:
            continue
        print(f"({row}, {col})")

for n in range(10):
    if n == 5:
        break
    if n % 2 == 0:
        continue
    print("Value:", n)`,
  output: `Odd: 1
Odd: 3
Odd: 5
(1, 1)
(1, 3)
(2, 1)
(2, 3)
(3, 1)
(3, 3)
Value: 1
Value: 3`,
  algorithmExplanation: "continue immediately jumps back to the top of the loop for the next item, skipping whatever code comes after it in that pass -- unlike break, the loop keeps going; a nested loop runs its entire inner loop to completion for every single pass of the outer loop, which is how every row/col combination gets visited.",
  steps: [
    { line: 1, text: "for i in range(1, 6) visits 1 through 5." },
    { line: 2, text: "if i % 2 == 0 checks whether i is even." },
    { line: 3, text: "continue skips straight to the next i for even numbers, without reaching the print below." },
    { line: 4, text: "Only odd numbers reach this line: 1, 3, 5." },
    { line: 6, text: "The outer loop runs row through 1, 2, 3." },
    { line: 7, text: "For every single row, the inner loop runs col through 1, 2, 3 all over again." },
    { line: 8, text: "When col is 2, continue skips just that inner pass." },
    { line: 10, text: "So only (row, 1) and (row, 3) ever get printed for each row." },
    { line: 12, text: "The last loop visits n from 0 up to but not reaching 10." },
    { line: 14, text: "break stops the entire loop the moment n reaches 5, so 5 through 9 are never visited." },
    { line: 16, text: "continue skips even numbers before reaching n's print, same as in the first loop." }
  ],
  challenge: {
    title: "Multiplication Table",
    difficulty: "Intermediate",
    description: "Use two nested for loops, each over range(1, 4), to print every product like 1 x 1 = 1 through 3 x 3 = 9, but use continue to skip printing whenever the row and column are equal.",
    hint: "The inner loop's if row == col: continue skips just that one pairing, not the whole row."
  }
},

{
  id: 800,
  title: "loop-else",
  category: "concept-clarity",
  tag: "Clarity 18 • loop-else",
  description: "Run a block only if a loop was never broken",
  concepts: ["loop-else","for-else","while-else"],
  codeExample: `numbers = [4, 8, 15, 16, 23, 42]
target = 99

for n in numbers:
    if n == target:
        print("Found it!")
        break
else:
    print("Not found in the list")

for n in numbers:
    if n == 15:
        print("Found 15!")
        break
else:
    print("Not found in the list")

count = 2
while count < 5:
    print("Checking:", count)
    count += 1
else:
    print("Loop finished normally")`,
  output: `Not found in the list
Found 15!
Checking: 2
Checking: 3
Checking: 4
Loop finished normally`,
  algorithmExplanation: "The else clause on a loop runs once, after the loop finishes, but only if the loop was never stopped by a break; if break does run, the else block is skipped entirely -- which makes it useful for search loops that need to know whether they found something or ran out of items.",
  steps: [
    { line: 1, text: "numbers is a list of six values." },
    { line: 2, text: "target is 99, a value that does not appear in numbers." },
    { line: 4, text: "The first for loop checks every number against target." },
    { line: 7, text: "break would immediately exit the loop if a match were found, but no number ever equals 99, so this line never runs." },
    { line: 8, text: "else on a for loop runs only when the loop completes without ever hitting break." },
    { line: 9, text: "Since the loop finished normally, the else block runs and prints this message." },
    { line: 11, text: "The second for loop searches the same list for 15 instead." },
    { line: 14, text: "This time 15 is found, so break runs and exits the loop immediately." },
    { line: 15, text: "Because break ran, this else block is skipped entirely -- it does not print anything." },
    { line: 19, text: "A while loop can have an else too, which runs once the condition finally becomes False." },
    { line: 22, text: "Since this loop never hit a break, its else runs and prints the final message." }
  ],
  challenge: {
    title: "Search With a Twist",
    difficulty: "Beginner",
    description: "Given ids = [12, 45, 78, 90] and target_id = 78, write a for loop with an else clause that prints Found the id! when a break happens, and prints Id not in the list when the loop completes without breaking.",
    hint: "The else block only runs when the for loop never executes a break."
  }
},

{
  id: 801,
  title: "Tuples & Unpacking",
  category: "concept-clarity",
  tag: "Clarity 19 • Tuples & Unpacking",
  description: "Group values and unpack them into names",
  concepts: ["tuple","tuple unpacking","star unpacking"],
  codeExample: `point = (3, 7)
x, y = point
print(x)
print(y)

person = ("Maria", 29, "Lisbon")
name, age, city = person
print(name, "is", age, "and lives in", city)

coordinates = (10, 20, 30)
first, *rest = coordinates
print(first)
print(rest)

single = (5,)
print(type(single))
print(type((5)))`,
  output: `3
7
Maria is 29 and lives in Lisbon
10
[20, 30]
<class 'tuple'>
<class 'int'>`,
  algorithmExplanation: "A tuple groups several values together with parentheses and commas; unpacking assigns each element to its own variable in one line, and a starred name like *rest scoops up every remaining value into a list, whatever its length -- meanwhile a single-element tuple needs a trailing comma, or Python just treats the parentheses as grouping, not a tuple at all.",
  steps: [
    { line: 1, text: "point is a tuple holding two values, grouped with parentheses." },
    { line: 2, text: "Unpacking assigns the first element to x and the second to y in a single line." },
    { line: 3, text: "Prints x, which is 3." },
    { line: 4, text: "Prints y, which is 7." },
    { line: 6, text: "person is a tuple with three different types of values." },
    { line: 7, text: "Unpacking a 3-element tuple needs exactly three variable names on the left, one per value." },
    { line: 8, text: "Prints all three unpacked values inside one message." },
    { line: 11, text: "first grabs the first value from coordinates; the starred *rest gathers every remaining value into a list." },
    { line: 13, text: "Prints rest as a list, [20, 30], even though coordinates itself was a tuple." },
    { line: 15, text: "single is a one-element tuple -- the trailing comma is what makes it a tuple, not the parentheses alone." },
    { line: 17, text: "Without that comma, (5) is just the int 5 in parentheses, so its type is int, not tuple." }
  ],
  challenge: {
    title: "Unpack the Order",
    difficulty: "Beginner",
    description: "Given order = (\"Book\", 3, 12.99), unpack it into item, quantity, and price in one line, then print an f-string showing all three.",
    hint: "The number of variable names on the left must match the number of values in the tuple."
  }
},

{
  id: 802,
  title: "Lists, len() & append()",
  category: "concept-clarity",
  tag: "Clarity 20 • Lists, len() & append()",
  description: "Build a list, measure it and add to it",
  concepts: ["list", "len()", "list.append()"],
  codeExample: `groceries = ["bread", "milk", "eggs"]
print(groceries)
print(len(groceries))

groceries.append("butter")
print(groceries)
print(len(groceries))

empty = []
print(len(empty))
empty.append("first item")
print(empty)`,
  output: `['bread', 'milk', 'eggs']
3
['bread', 'milk', 'eggs', 'butter']
4
0
['first item']`,
  algorithmExplanation: "A list is an ordered, changeable collection written with square brackets; len() reports how many items it currently holds, and .append() adds one new item to the end, growing the list's length by exactly one each time it is called.",
  steps: [
    { line: 1, text: "groceries is a list of three strings." },
    { line: 2, text: "Printing a list shows all its items inside square brackets." },
    { line: 3, text: "len() reports the number of items: 3." },
    { line: 5, text: ".append() adds \"butter\" to the end of the list, in place." },
    { line: 6, text: "Printing groceries now shows four items." },
    { line: 7, text: "len() now reports 4." },
    { line: 9, text: "empty is a list with no items at all." },
    { line: 10, text: "len() on an empty list is 0." },
    { line: 11, text: ".append() works the same way even on a list that starts empty." },
    { line: 12, text: "Printing empty now shows the one item that was just added." }
  ],
  challenge: {
    title: "Build a Playlist",
    difficulty: "Beginner",
    description: "Start with an empty list called playlist, use .append() to add three song titles one at a time, then print the list and its length with len().",
    hint: ".append() only adds one item per call, so you need to call it three times."
  }
},

{
  id: 803,
  title: "Looping With enumerate()",
  category: "concept-clarity",
  tag: "Clarity 21 • Looping With enumerate()",
  description: "Loop with the index and the value together",
  concepts: ["for loop", "enumerate()", "index"],
  codeExample: `colors = ["red", "green", "blue"]

for color in colors:
    print(color)

for index, color in enumerate(colors):
    print(index, color)

for index, color in enumerate(colors, start=1):
    print(f"{index}: {color}")`,
  output: `red
green
blue
0 red
1 green
2 blue
1: red
2: green
3: blue`,
  algorithmExplanation: "A plain for loop over a list only gives you each value; enumerate() wraps the list so the loop also gets an automatic index alongside each value, starting at 0 by default, or at whatever number is passed as start.",
  steps: [
    { line: 1, text: "colors is a list of three strings." },
    { line: 3, text: "A plain for loop over a list gives just the value each time, with no index." },
    { line: 4, text: "Prints each color on its own line, in the list's order." },
    { line: 6, text: "enumerate(colors) produces pairs of (index, value), with the index starting at 0 by default." },
    { line: 7, text: "Prints the index and the color together for every pair." },
    { line: 9, text: "Passing start=1 tells enumerate() to begin counting from 1 instead of 0." },
    { line: 10, text: "An f-string formats each pair as index: color, now numbered starting from 1." }
  ],
  challenge: {
    title: "Numbered List",
    difficulty: "Beginner",
    description: "Given tasks = [\"Wake up\", \"Code\", \"Sleep\"], use enumerate() with start=1 to print each task as a numbered line like 1. Wake up.",
    hint: "f\"{index}. {task}\" combines the index and value from enumerate() into one formatted line."
  }
},

{
  id: 804,
  title: "String Indexing & Slicing",
  category: "concept-clarity",
  tag: "Clarity 22 • String Indexing & Slicing",
  description: "Read a character or slice out of a string",
  concepts: ["string indexing", "string slicing", "step"],
  codeExample: `word = "Python"

print(word[0])
print(word[3])
print(word[-1])
print(word[1:4])
print(word[:3])
print(word[3:])
print(word[::2])
print(word[::-1])`,
  output: `P
h
n
yth
Pyt
hon
Pto
nohtyP`,
  algorithmExplanation: "Indexing with word[i] returns a single character at position i, counting from 0; slicing with word[start:stop] returns a substring from start up to but not including stop, and adding a third number as word[start:stop:step] controls how many characters to skip -- a step of -1 walks backward through the whole string, reversing it.",
  steps: [
    { line: 1, text: "word is a six-character string." },
    { line: 3, text: "word[0] is the first character: P." },
    { line: 4, text: "word[3] is the fourth character (counting from 0): h." },
    { line: 5, text: "word[-1] is the last character: n." },
    { line: 6, text: "word[1:4] slices from index 1 up to but not including index 4: yth." },
    { line: 7, text: "word[:3] slices from the start up to index 3: Pyt." },
    { line: 8, text: "word[3:] slices from index 3 to the end: hon." },
    { line: 9, text: "word[::2] takes every second character, starting from the beginning: Pto." },
    { line: 10, text: "word[::-1] uses a step of -1 to walk backward through the whole string, reversing it: nohtyP." }
  ],
  challenge: {
    title: "First and Last",
    difficulty: "Beginner",
    description: "Given word = \"clarity\", print its first three characters using slicing, its last three characters using slicing, and the whole word reversed.",
    hint: "word[:3], word[-3:], and word[::-1] cover all three."
  }
},

{
  id: 805,
  title: "split(), strip() & join()",
  category: "concept-clarity",
  tag: "Clarity 23 • split(), strip() & join()",
  description: "Split, clean and rejoin text",
  concepts: ["str.split()", "str.strip()", "str.join()"],
  codeExample: `sentence = "  the quick brown fox  "

cleaned = sentence.strip()
print(cleaned)

words = cleaned.split()
print(words)

csv_line = "apple,banana,cherry"
items = csv_line.split(",")
print(items)

joined = " - ".join(words)
print(joined)

joined_csv = ",".join(items)
print(joined_csv)`,
  output: `the quick brown fox
['the', 'quick', 'brown', 'fox']
['apple', 'banana', 'cherry']
the - quick - brown - fox
apple,banana,cherry`,
  algorithmExplanation: ".strip() removes leading and trailing whitespace (or other characters) from a string; .split() breaks a string into a list of pieces around whitespace by default or around a given separator; and .join() does the reverse, gluing a list of strings together with a separator string placed between each piece.",
  steps: [
    { line: 1, text: "sentence has extra spaces at both the start and the end." },
    { line: 3, text: ".strip() removes that leading and trailing whitespace, but leaves the spaces between words alone." },
    { line: 4, text: "Prints the cleaned sentence with no leading or trailing spaces." },
    { line: 6, text: ".split() with no arguments splits on any whitespace, producing a list of words." },
    { line: 7, text: "Prints the list of four words." },
    { line: 10, text: ".split(\",\") splits specifically on the comma character instead of whitespace." },
    { line: 11, text: "Prints the resulting list of three items." },
    { line: 13, text: "\" - \".join(words) glues the list back into one string, placing \" - \" between every pair of words." },
    { line: 14, text: "Prints the joined string." },
    { line: 16, text: "\",\".join(items) rebuilds the original comma-separated line from the list of items." },
    { line: 17, text: "Prints the rebuilt csv line, matching the original csv_line." }
  ],
  challenge: {
    title: "Tag Cleanup",
    difficulty: "Beginner",
    description: "Given raw = \"  python, code, learn  \", strip the outer whitespace, split it on the comma, then join the resulting list back together with \" | \" as the separator.",
    hint: "Chain .strip() and .split(\",\") one after another, then use \" | \".join(...) on the result."
  }
},

{
  id: 806,
  title: "replace(), find(), count() & startswith()",
  category: "concept-clarity",
  tag: "Clarity 24 • replace(), find(), count() & startswith()",
  description: "Search and replace inside a string",
  concepts: ["str.replace()","str.find()","str.count()"],
  codeExample: `text = "the cat sat on the mat"

print(text.replace("at", "og"))
print(text.find("sat"))
print(text.find("dog"))
print(text.count("at"))
print(text.count("the"))
print(text.startswith("the"))
print(text.startswith("cat"))
print(text.endswith("mat"))`,
  output: `the cog sog on the mog
8
-1
3
2
True
False
True`,
  algorithmExplanation: ".replace(old, new) returns a new string with every occurrence of old swapped for new; .find(sub) returns the index where sub first appears, or -1 if it is not found at all; .count(sub) tallies how many times sub occurs; and .startswith()/.endswith() check whether the string begins or ends with a given piece of text.",
  steps: [
    { line: 1, text: "text is a sentence with several repeating three-letter chunks ending in at." },
    { line: 3, text: ".replace(\"at\", \"og\") swaps every occurrence of \"at\" for \"og\", turning cat, sat, and mat into cog, sog, and mog." },
    { line: 4, text: ".find(\"sat\") returns the index where \"sat\" starts, which is 8." },
    { line: 5, text: ".find(\"dog\") returns -1 because \"dog\" never appears in text at all." },
    { line: 6, text: ".count(\"at\") counts every occurrence of \"at\", found inside cat, sat, and mat: 3." },
    { line: 7, text: ".count(\"the\") counts both times \"the\" appears in the sentence: 2." },
    { line: 8, text: ".startswith(\"the\") is True because the sentence really does begin with \"the\"." },
    { line: 9, text: ".startswith(\"cat\") is False -- the sentence starts with \"the\", not \"cat\"." },
    { line: 10, text: ".endswith(\"mat\") is True because the sentence really does end with \"mat\"." }
  ],
  challenge: {
    title: "Log Scanner",
    difficulty: "Beginner",
    description: "Given log = \"error: file not found, error: timeout\", use .count() to count how many times \"error\" appears, and .replace() to change every \"error\" into \"WARNING\".",
    hint: "log.count(\"error\") and log.replace(\"error\", \"WARNING\") each do one job."
  }
},

{
  id: 807,
  title: "Negative Indexing",
  category: "concept-clarity",
  tag: "Clarity 25 • Negative Indexing",
  description: "Count backwards from the end",
  concepts: ["negative indexing","negative slicing","string indexing"],
  codeExample: `word = "python"
print(word[-1])
print(word[-2])
print(word[-6])
print(word[-3:])
print(word[:-3])
print(word[-4:-1])

numbers = [10, 20, 30, 40, 50]
print(numbers[-1])
print(numbers[-2])
print(numbers[-3:])
print(numbers[:-2])`,
  output: `n
o
p
hon
pyt
tho
50
40
[30, 40, 50]
[10, 20, 30]`,
  algorithmExplanation: "Negative indexes count backward from the end of a sequence: -1 is always the last item, -2 the second-to-last, and so on; negative numbers work inside slices too, so word[-3:] takes the last three characters and word[:-3] takes everything except the last three -- the same rules apply identically to lists.",
  steps: [
    { line: 1, text: "word is a six-character string." },
    { line: 2, text: "word[-1] is the last character: n." },
    { line: 3, text: "word[-2] is the second-to-last character: o." },
    { line: 4, text: "word[-6] reaches all the way back to the first character: p." },
    { line: 5, text: "word[-3:] slices from three characters before the end to the end: hon." },
    { line: 6, text: "word[:-3] slices from the start up to (but not including) the last three characters: pyt." },
    { line: 7, text: "word[-4:-1] slices from the fourth-from-last character up to, but not including, the last one: tho." },
    { line: 9, text: "numbers is a list of five integers." },
    { line: 10, text: "numbers[-1] is the last item: 50." },
    { line: 11, text: "numbers[-2] is the second-to-last item: 40." },
    { line: 12, text: "numbers[-3:] takes the last three items: [30, 40, 50]." },
    { line: 13, text: "numbers[:-2] takes everything except the last two items: [10, 20, 30]." }
  ],
  challenge: {
    title: "Last Three Digits",
    difficulty: "Beginner",
    description: "Given code = \"AX820917\", use negative slicing to print just the last three characters, and negative indexing to print only the very first character.",
    hint: "code[-3:] grabs the last three; a negative index like code[-8] reaches all the way back to the first character."
  }
},

{
  id: 808,
  title: "insert(), pop(), extend(), sort() & reverse()",
  category: "concept-clarity",
  tag: "Clarity 26 • insert(), pop(), extend(), sort() & reverse()",
  description: "Insert, remove, extend, sort and reverse a list",
  concepts: ["list.insert()","list.pop()","list.extend()"],
  codeExample: `numbers = [5, 2, 9]

numbers.insert(1, 100)
print(numbers)

removed = numbers.pop()
print(removed)
print(numbers)

removed_first = numbers.pop(0)
print(removed_first)
print(numbers)

numbers.extend([7, 3])
print(numbers)

numbers.sort()
print(numbers)

numbers.reverse()
print(numbers)`,
  output: `[5, 100, 2, 9]
9
[5, 100, 2]
5
[100, 2]
[100, 2, 7, 3]
[2, 3, 7, 100]
[100, 7, 3, 2]`,
  algorithmExplanation: ".insert(index, value) places a new value at a specific position, shifting later items right; .pop() with no argument removes and returns the last item, while .pop(index) removes and returns the item at that index; .extend() appends every item from another list onto the end; .sort() rearranges the list in place from smallest to largest; and .reverse() flips the current order end to end.",
  steps: [
    { line: 1, text: "numbers starts as a list of three integers: 5, 2, 9." },
    { line: 3, text: ".insert(1, 100) places 100 at index 1, pushing 2 and 9 one position to the right." },
    { line: 4, text: "Prints the list after the insert: [5, 100, 2, 9]." },
    { line: 6, text: ".pop() with no index removes and returns the last item, 9, shrinking the list." },
    { line: 8, text: "Prints the list with the last item now gone: [5, 100, 2]." },
    { line: 10, text: ".pop(0) removes and returns the item at index 0, which is 5." },
    { line: 12, text: "Prints the list with the first item now gone too: [100, 2]." },
    { line: 14, text: ".extend([7, 3]) appends every item from another list onto the end, one item at a time." },
    { line: 17, text: ".sort() rearranges the list in place from smallest to largest: [2, 3, 7, 100]." },
    { line: 20, text: ".reverse() flips the current order end to end, in place, producing [100, 7, 3, 2]." }
  ],
  challenge: {
    title: "Queue Simulator",
    difficulty: "Beginner",
    description: "Given a list queue = [\"Ann\", \"Ben\"], use .insert() to cut \"Cid\" in at index 1, .pop(0) to serve the first person in line, and .extend() to add [\"Dee\", \"Eli\"] to the back.",
    hint: "Each method changes the list in place -- print queue after each step to watch it change."
  }
},

{
  id: 809,
  title: "copy(), Aliasing, del, index() & count()",
  category: "concept-clarity",
  tag: "Clarity 27 • copy(), Aliasing, del, index() & count()",
  description: "Copy a list safely instead of aliasing it",
  concepts: ["list.copy()","aliasing","mutability"],
  codeExample: `original = [1, 2, 3]
alias = original
copy = original.copy()

alias.append(4)
print(original)
print(alias)
print(copy)

numbers = [10, 20, 30, 20, 40]
print(numbers.index(20))
print(numbers.count(20))

del numbers[1]
print(numbers)

del numbers[0:2]
print(numbers)`,
  output: `[1, 2, 3, 4]
[1, 2, 3, 4]
[1, 2, 3]
1
2
[10, 30, 20, 40]
[20, 40]`,
  algorithmExplanation: "alias = original does not create a new list -- it makes alias point at the exact same list object as original, so changing one through .append() changes what both names see; .copy() instead builds a genuinely separate list with equal contents; del removes an item (or a whole slice) by position; .index() finds where a value first appears, and .count() tallies how many times it shows up.",
  steps: [
    { line: 1, text: "original is a list of three integers." },
    { line: 2, text: "alias = original does not copy the list -- it makes alias refer to the exact same object as original." },
    { line: 3, text: ".copy() builds a brand-new, separate list with the same contents." },
    { line: 5, text: "alias.append(4) mutates the shared list object." },
    { line: 6, text: "Printing original shows the new 4 too, because original and alias are the same object." },
    { line: 8, text: "Printing copy shows it is untouched -- it was always a separate list." },
    { line: 10, text: "numbers is a list where the value 20 appears twice." },
    { line: 11, text: ".index(20) returns the position of the first matching item: 1." },
    { line: 12, text: ".count(20) tallies every occurrence of 20 in the list: 2." },
    { line: 14, text: "del numbers[1] removes the item at index 1 by position, not by value." },
    { line: 17, text: "del numbers[0:2] removes an entire slice -- indexes 0 and 1 -- in a single step." }
  ],
  challenge: {
    title: "Shared or Separate?",
    difficulty: "Intermediate",
    description: "Create a list team = [\"Ann\", \"Ben\"], set backup = team and clone = team.copy(), append \"Cid\" to backup, then print team, backup, and clone to see which ones changed.",
    hint: "backup and team are the same object; clone is not, so only clone stays at two names."
  }
},

{
  id: 810,
  title: "List Comprehensions",
  category: "concept-clarity",
  tag: "Clarity 28 • List Comprehensions",
  description: "Build a list in a single expression",
  concepts: ["list comprehension", "filtering", "conditional expression"],
  codeExample: `numbers = [1, 2, 3, 4, 5, 6]

squares = [n ** 2 for n in numbers]
print(squares)

evens = [n for n in numbers if n % 2 == 0]
print(evens)

labels = ["even" if n % 2 == 0 else "odd" for n in numbers]
print(labels)

words = ["hi", "python", "ok", "code"]
lengths = [len(w) for w in words if len(w) > 2]
print(lengths)`,
  output: `[1, 4, 9, 16, 25, 36]
[2, 4, 6]
['odd', 'even', 'odd', 'even', 'odd', 'even']
[6, 4]`,
  algorithmExplanation: "A list comprehension builds a new list in one line: [expression for item in iterable] transforms every item, adding if condition at the end filters out items that don't match, and putting a full if/else before the for turns the expression itself into a conditional choice for every item.",
  steps: [
    { line: 1, text: "numbers is a list of six integers." },
    { line: 3, text: "[n ** 2 for n in numbers] builds a new list by squaring every item -- this is the transform form." },
    { line: 4, text: "Prints every number in numbers, squared." },
    { line: 6, text: "[n for n in numbers if n % 2 == 0] keeps only the items where the condition after if is True -- this is the filter form." },
    { line: 7, text: "Prints only the even numbers from the original list." },
    { line: 9, text: "Putting a full if/else before the for turns every item into one label or the other -- nothing gets filtered out this time." },
    { line: 10, text: "Prints a label for every single number, in order." },
    { line: 12, text: "words is a list of four strings of different lengths." },
    { line: 13, text: "This comprehension combines both ideas: it transforms each word into its length, but only for words longer than two characters." },
    { line: 14, text: "Prints the lengths of just the words that passed the filter: python and code." }
  ],
  challenge: {
    title: "Filter and Transform",
    difficulty: "Intermediate",
    description: "Given prices = [12, 45, 8, 99, 23], use one list comprehension to build a new list containing only the prices greater than 20, doubled.",
    hint: "The pattern is [expression for item in prices if condition] -- put price * 2 as the expression."
  }
},

{
  id: 811,
  title: "Dictionaries",
  category: "concept-clarity",
  tag: "Clarity 29 • Dictionaries",
  description: "Store values against keys",
  concepts: ["dict","key-value pairs","dictionary access"],
  codeExample: `user = {
    "name": "Nova",
    "age": 27,
    "is_admin": False
}

print(user)
print(user["name"])
print(user["age"])

user["email"] = "nova@example.com"
print(user)

print(len(user))
print("age" in user)
print("phone" in user)`,
  output: `{'name': 'Nova', 'age': 27, 'is_admin': False}
Nova
27
{'name': 'Nova', 'age': 27, 'is_admin': False, 'email': 'nova@example.com'}
4
True
False`,
  algorithmExplanation: "A dictionary stores data as key-value pairs inside curly braces; a value is read back out with square brackets and its key, a new key is added simply by assigning to a key that doesn't exist yet, and dictionaries remember the order keys were inserted in -- in checks whether a given key exists, without needing to know its value.",
  steps: [
    { line: 1, text: "user is a dictionary literal, spread across several lines for readability." },
    { line: 2, text: "\"name\" maps to the string \"Nova\"." },
    { line: 3, text: "\"age\" maps to the int 27." },
    { line: 4, text: "\"is_admin\" maps to the bool False." },
    { line: 7, text: "Printing a dict shows every key-value pair, in the order they were inserted." },
    { line: 8, text: "user[\"name\"] looks up the value stored under the key \"name\"." },
    { line: 9, text: "user[\"age\"] looks up the value stored under \"age\"." },
    { line: 11, text: "Assigning to a key that does not exist yet adds it as a brand-new key-value pair." },
    { line: 12, text: "Printing user again shows the new email key at the end, after the original three." },
    { line: 14, text: "len() on a dict counts its key-value pairs, not characters: 4." },
    { line: 15, text: "in checks whether a key exists in the dict -- \"age\" does, so this is True." },
    { line: 16, text: "\"phone\" was never added as a key, so this is False." }
  ],
  challenge: {
    title: "Build a Profile",
    difficulty: "Beginner",
    description: "Create a dictionary profile with keys \"username\", \"followers\", and \"verified\", then print the value for \"followers\", add a new key \"bio\", and check whether \"followers\" is in profile using in.",
    hint: "Reading a value uses square brackets with the key inside; adding a key is just an assignment to a new key."
  }
},

{
  id: 812,
  title: "keys(), values() & items()",
  category: "concept-clarity",
  tag: "Clarity 30 • keys(), values() & items()",
  description: "Loop a dictionary's keys, values and pairs",
  concepts: ["dict.keys()", "dict.values()", "dict.items()"],
  codeExample: `prices = {"apple": 1.5, "bread": 3.0, "milk": 2.25}

print(prices.keys())
print(prices.values())
print(prices.items())

for key in prices.keys():
    print(key)

for value in prices.values():
    print(value)

for key, value in prices.items():
    print(key, "->", value)`,
  output: `dict_keys(['apple', 'bread', 'milk'])
dict_values([1.5, 3.0, 2.25])
dict_items([('apple', 1.5), ('bread', 3.0), ('milk', 2.25)])
apple
bread
milk
1.5
3.0
2.25
apple -> 1.5
bread -> 3.0
milk -> 2.25`,
  algorithmExplanation: ".keys() returns a view of every key in a dict, .values() a view of every value, and .items() a view of every (key, value) pair as a tuple; all three can be looped over directly with a for loop, and .items() is what makes it possible to unpack the key and value together in a single loop.",
  steps: [
    { line: 1, text: "prices is a dict mapping three item names to their prices." },
    { line: 3, text: ".keys() returns a view containing every key, in insertion order." },
    { line: 4, text: ".values() returns a view containing every value, in the same order as the keys." },
    { line: 5, text: ".items() returns a view of (key, value) tuples, one for each pair." },
    { line: 7, text: "Looping over .keys() directly visits each key, one at a time." },
    { line: 8, text: "Prints each key on its own line." },
    { line: 10, text: "Looping over .values() directly visits each value instead." },
    { line: 11, text: "Prints each value on its own line." },
    { line: 13, text: "Looping over .items() unpacks each (key, value) tuple into two variables in one line." },
    { line: 14, text: "Prints the key and value together for every pair." }
  ],
  challenge: {
    title: "Inventory Report",
    difficulty: "Beginner",
    description: "Given stock = {\"pens\": 40, \"pencils\": 25, \"erasers\": 60}, loop over .items() to print each item and quantity as a line like pens: 40.",
    hint: "for key, value in stock.items(): unpacks both parts in a single loop."
  }
},

{
  id: 813,
  title: "get(), update(), pop() & setdefault()",
  category: "concept-clarity",
  tag: "Clarity 31 • get(), update(), pop() & setdefault()",
  description: "Read and update a dictionary safely",
  concepts: ["dict.get()","dict.update()","dict.pop()"],
  codeExample: `settings = {"volume": 70, "brightness": 50}

print(settings.get("volume"))
print(settings.get("contrast"))
print(settings.get("contrast", 100))

settings.update({"brightness": 80, "contrast": 60})
print(settings)

removed = settings.pop("volume")
print(removed)
print(settings)

settings.setdefault("volume", 40)
settings.setdefault("brightness", 999)
print(settings)`,
  output: `70
None
100
{'volume': 70, 'brightness': 80, 'contrast': 60}
70
{'brightness': 80, 'contrast': 60}
{'brightness': 80, 'contrast': 60, 'volume': 40}`,
  algorithmExplanation: ".get(key) looks up a value like square brackets do, but returns None instead of crashing when the key is missing, or a chosen fallback if one is given as a second argument; .update() merges another dict's keys and values in, overwriting any keys that already exist; .pop(key) removes a key and returns its value; and .setdefault(key, value) only inserts value if key is not already present, leaving an existing value untouched either way.",
  steps: [
    { line: 1, text: "settings starts with two keys." },
    { line: 3, text: ".get(\"volume\") returns the value for an existing key, just like square brackets would." },
    { line: 4, text: ".get(\"contrast\") returns None for a missing key instead of raising an error." },
    { line: 5, text: ".get(\"contrast\", 100) returns the fallback 100 since \"contrast\" still is not there yet." },
    { line: 7, text: ".update() merges a new dict in: \"brightness\" gets overwritten and \"contrast\" is added as brand new." },
    { line: 8, text: "Prints settings with brightness changed and contrast newly added." },
    { line: 10, text: ".pop(\"volume\") removes the key and returns its value in one step." },
    { line: 12, text: "Prints settings with \"volume\" now gone." },
    { line: 14, text: ".setdefault(\"volume\", 40) adds \"volume\" back since it is currently missing." },
    { line: 15, text: ".setdefault(\"brightness\", 999) does nothing to the existing value, since \"brightness\" is already present." },
    { line: 16, text: "Prints the final settings -- brightness stayed at 80, and volume came back as 40." }
  ],
  challenge: {
    title: "Safe Lookup",
    difficulty: "Beginner",
    description: "Given config = {\"theme\": \"dark\"}, use .get() with a fallback to safely read a missing \"language\" key as \"en\", then use .setdefault() to actually add \"language\": \"en\" into config.",
    hint: ".get() never changes the dict; .setdefault() is the one that actually inserts a value when the key is missing."
  }
},

{
  id: 814,
  title: "Sets, add() & remove()",
  category: "concept-clarity",
  tag: "Clarity 32 • Sets, add() & remove()",
  description: "Store unique values in a set",
  concepts: ["set","set.add()","set.remove()"],
  codeExample: `fruits = {"apple", "banana", "cherry"}

fruits.add("date")
print(len(fruits))
print("date" in fruits)
print("kiwi" in fruits)

fruits.remove("banana")
print(len(fruits))
print("banana" in fruits)

print(sorted(fruits))

numbers = [1, 2, 2, 3, 3, 3, 4]
unique_numbers = set(numbers)
print(sorted(unique_numbers))
print(len(unique_numbers))`,
  output: `4
True
False
3
False
['apple', 'cherry', 'date']
[1, 2, 3, 4]
4`,
  algorithmExplanation: "A set holds only unique values, written inside curly braces; .add() inserts a new value (and does nothing if it's already there), .remove() deletes a value, and converting any list to a set with set() automatically collapses every duplicate down to one copy -- since a set's own printing order is not guaranteed, sorted() is used here to show its contents predictably.",
  steps: [
    { line: 1, text: "fruits is a set of three unique strings." },
    { line: 3, text: ".add(\"date\") inserts a new value into the set." },
    { line: 4, text: "len() now reports 4 items." },
    { line: 5, text: "in checks membership: \"date\" was just added, so this is True." },
    { line: 6, text: "\"kiwi\" was never added, so this is False." },
    { line: 8, text: ".remove(\"banana\") deletes that value from the set." },
    { line: 9, text: "len() now reports 3 items." },
    { line: 10, text: "\"banana\" is gone, so checking membership now returns False." },
    { line: 12, text: "sorted() turns the set into a sorted list just for printing, since a set's own order is not guaranteed." },
    { line: 15, text: "set(numbers) converts a list with repeated values into a set, automatically dropping every duplicate." },
    { line: 17, text: "len() confirms only four unique values remain, even though the original list had seven items." }
  ],
  challenge: {
    title: "Unique Visitors",
    difficulty: "Beginner",
    description: "Given a list visitor_ids = [101, 102, 101, 103, 102, 104], convert it into a set to find the unique visitors, then use .add() to record a new visitor, 105.",
    hint: "set(visitor_ids) removes duplicates automatically; .add() then inserts one more value."
  }
},

{
  id: 815,
  title: "Set Difference, Intersection, Union & frozenset",
  category: "concept-clarity",
  tag: "Clarity 33 • Set Difference, Intersection, Union & frozenset",
  description: "Combine sets with union and intersection",
  concepts: ["set difference","set intersection","set union"],
  codeExample: `python_devs = {"Alice", "Bob", "Chen", "Dana"}
js_devs = {"Bob", "Dana", "Evan"}

print(sorted(python_devs - js_devs))
print(sorted(js_devs - python_devs))
print(sorted(python_devs & js_devs))
print(sorted(python_devs | js_devs))

frozen = frozenset(["red", "green", "blue"])
print(sorted(frozen))
print(type(frozen))

try:
    frozen.add("yellow")
except AttributeError as e:
    print("Error:", e)`,
  output: `['Alice', 'Chen']
['Evan']
['Bob', 'Dana']
['Alice', 'Bob', 'Chen', 'Dana', 'Evan']
['blue', 'green', 'red']
<class 'frozenset'>
Error: 'frozenset' object has no attribute 'add'`,
  algorithmExplanation: "- returns items in the left set but not the right, & returns items present in both sets, and | returns every item from either set combined with no duplicates; frozenset() builds an immutable version of a set that supports the same lookups and set operations, but has no .add() or .remove() -- attempting to mutate one raises an AttributeError.",
  steps: [
    { line: 1, text: "python_devs is a set of four names." },
    { line: 2, text: "js_devs is a set of three names, two of which overlap with python_devs." },
    { line: 4, text: "- finds items only in python_devs: Alice and Chen are not in js_devs." },
    { line: 5, text: "- again, but the other direction: Evan is the only name unique to js_devs." },
    { line: 6, text: "& finds items in both sets: Bob and Dana appear in each." },
    { line: 7, text: "| combines every item from both sets with no duplicates: all five names." },
    { line: 9, text: "frozenset() builds an immutable set from a list of strings." },
    { line: 10, text: "sorted() prints its contents in a predictable order." },
    { line: 11, text: "type() confirms it really is a frozenset, not a regular set." },
    { line: 14, text: "Calling .add() on a frozenset fails, because frozensets cannot be changed after creation." },
    { line: 16, text: "The except block catches that AttributeError and prints its message instead of crashing the program." }
  ],
  challenge: {
    title: "Team Overlap",
    difficulty: "Intermediate",
    description: "Given backend = {\"Sam\", \"Lee\", \"Amir\"} and frontend = {\"Lee\", \"Amir\", \"Zoe\"}, use & to find who is on both teams, - to find who is backend-only, and | to find everyone across both teams.",
    hint: "sorted(backend & frontend) keeps the printed result in a predictable order."
  }
},

{
  id: 816,
  title: "Dict & Set Comprehensions",
  category: "concept-clarity",
  tag: "Clarity 34 • Dict & Set Comprehensions",
  description: "Build dicts and sets in one expression",
  concepts: ["dict comprehension", "set comprehension"],
  codeExample: `numbers = [1, 2, 3, 4, 5]

squares = {n: n ** 2 for n in numbers}
print(squares)

evens_squared = {n: n ** 2 for n in numbers if n % 2 == 0}
print(evens_squared)

words = ["hi", "python", "ok", "hi", "code", "ok"]
lengths = {len(w) for w in words}
print(sorted(lengths))

first_letters = {w[0] for w in words}
print(sorted(first_letters))`,
  output: `{1: 1, 2: 4, 3: 9, 4: 16, 5: 25}
{2: 4, 4: 16}
[2, 4, 6]
['c', 'h', 'o', 'p']`,
  algorithmExplanation: "A dict comprehension, {key: value for item in iterable}, builds a dictionary in one line, and an if clause at the end filters which items make it in, just like a list comprehension; a set comprehension, {expression for item in iterable}, builds a set the same way, and since a set only keeps unique values, any duplicate results collapse down to a single copy automatically.",
  steps: [
    { line: 1, text: "numbers is a list of five integers." },
    { line: 3, text: "{n: n ** 2 for n in numbers} builds a dict mapping every number to its square, in one line." },
    { line: 4, text: "Prints the full dict of numbers to squares." },
    { line: 6, text: "Adding if n % 2 == 0 filters the comprehension down to only even numbers before building the dict." },
    { line: 7, text: "Prints a smaller dict containing only the even numbers and their squares." },
    { line: 9, text: "words is a list where some values repeat, like \"hi\" and \"ok\"." },
    { line: 10, text: "{len(w) for w in words} is a set comprehension -- it computes each word's length, and duplicate lengths automatically collapse into one." },
    { line: 11, text: "sorted() prints the unique lengths in a predictable order: 2, 4, 6." },
    { line: 13, text: "{w[0] for w in words} builds a set of each word's first letter, again dropping any duplicates." },
    { line: 14, text: "sorted() prints the unique first letters in order: c, h, o, p." }
  ],
  challenge: {
    title: "Squared and Unique",
    difficulty: "Intermediate",
    description: "Given scores = [85, 90, 85, 78, 90, 100], use a dict comprehension to map each unique score to itself divided by 10, then use a set comprehension to find the unique tens-digit categories (score // 10) present.",
    hint: "Loop over set(scores) first if you want each unique score to only appear once in the dict comprehension."
  }
},

{
  id: 817,
  title: "max(), min(), sum(), abs() & round()",
  category: "concept-clarity",
  tag: "Clarity 35 • max(), min(), sum(), abs() & round()",
  description: "Summarise numbers with built-in functions",
  concepts: ["max()","min()","sum()"],
  codeExample: `scores = [78, 92, 65, 88, 71]

print(max(scores))
print(min(scores))
print(sum(scores))
print(abs(-42))
print(abs(42))
print(round(3.14159, 2))
print(round(7.5))
print(round(2.5))`,
  output: `92
65
394
42
42
3.14
8
2`,
  algorithmExplanation: "max(), min(), and sum() work on any list of numbers to find the largest value, smallest value, and total; abs() strips the sign off a number, and round() rounds to the nearest whole number by default, or to a given number of decimal places -- note that round() uses banker's rounding, so exact .5 values round to the nearest even digit rather than always rounding up.",
  steps: [
    { line: 1, text: "scores is a list of five integers." },
    { line: 3, text: "max() returns the largest value in the list: 92." },
    { line: 4, text: "min() returns the smallest value in the list: 65." },
    { line: 5, text: "sum() adds every value in the list together: 394." },
    { line: 6, text: "abs() on a negative number returns its positive magnitude: 42." },
    { line: 7, text: "abs() on an already-positive number leaves it unchanged: 42." },
    { line: 8, text: "round(3.14159, 2) rounds to two decimal places: 3.14." },
    { line: 9, text: "round(7.5) rounds to the nearest whole number -- Python's round() rounds an exact .5 to the nearest even digit, so 7.5 rounds up to 8." },
    { line: 10, text: "round(2.5) rounds down to 2 for the same reason -- 2 is the nearest even digit." }
  ],
  challenge: {
    title: "Class Average",
    difficulty: "Beginner",
    description: "Given temps = [68, 72, 65, 80, 74], use sum() and len() to compute the average temperature, then use round() to round it to one decimal place.",
    hint: "round(sum(temps) / len(temps), 1) combines all three ideas in one line."
  }
},

{
  id: 818,
  title: "sorted() and reversed()",
  category: "concept-clarity",
  tag: "Clarity 36 • sorted() and reversed()",
  description: "Order values without changing the original",
  concepts: ["sorted()", "reversed()", "key parameter"],
  codeExample: `names = ["Chen", "amir", "Zoe", "bob"]

print(sorted(names))
print(sorted(names, key=str.lower))
print(sorted(names, reverse=True))

numbers = [5, 1, 4, 2, 3]
print(list(reversed(numbers)))
print(numbers)`,
  output: `['Chen', 'Zoe', 'amir', 'bob']
['amir', 'bob', 'Chen', 'Zoe']
['bob', 'amir', 'Zoe', 'Chen']
[3, 2, 4, 1, 5]
[5, 1, 4, 2, 3]`,
  algorithmExplanation: "sorted() returns a brand-new sorted list, leaving the original untouched, and accepts a key function to control how items compare, or reverse=True to flip the order; reversed() returns an iterator that walks a sequence backward, usually wrapped in list() to see or use the result directly -- neither function ever changes the list it was given.",
  steps: [
    { line: 1, text: "names is a list of four strings mixing uppercase and lowercase first letters." },
    { line: 3, text: "sorted() returns a new, sorted list without changing the original -- by default it compares by character code, so uppercase letters sort before lowercase ones." },
    { line: 4, text: "key=str.lower tells sorted() to compare a lowercase version of each string, giving a case-insensitive alphabetical order." },
    { line: 5, text: "reverse=True sorts in descending order instead of ascending." },
    { line: 7, text: "numbers is a list of five integers, out of order." },
    { line: 8, text: "reversed() returns an iterator that walks the list backward; wrapping it in list() turns that into an actual list." },
    { line: 9, text: "Printing numbers again shows it is completely unchanged -- neither sorted() nor reversed() modify the original list." }
  ],
  challenge: {
    title: "Leaderboard Order",
    difficulty: "Beginner",
    description: "Given scores = [88, 42, 95, 67, 71], print scores sorted from highest to lowest using sorted() with reverse=True, then print the original list reversed using reversed().",
    hint: "sorted(scores, reverse=True) sorts by value; list(reversed(scores)) just flips the existing order."
  }
},

{
  id: 819,
  title: "zip(), map(), filter() & Materializing Results",
  category: "concept-clarity",
  tag: "Clarity 37 • zip(), map(), filter() & Materializing Results",
  description: "Pair, map and filter across sequences",
  concepts: ["zip()","map()","filter()"],
  codeExample: `names = ["Ann", "Ben", "Cid"]
scores = [90, 75, 60]

pairs = list(zip(names, scores))
print(pairs)

score_map = dict(zip(names, scores))
print(score_map)

doubled = list(map(lambda s: s * 2, scores))
print(doubled)

passing = list(filter(lambda s: s >= 70, scores))
print(passing)`,
  output: `[('Ann', 90), ('Ben', 75), ('Cid', 60)]
{'Ann': 90, 'Ben': 75, 'Cid': 60}
[180, 150, 120]
[90, 75]`,
  algorithmExplanation: "zip(), map(), and filter() all return lazy iterators rather than lists, so they are normally wrapped in list() (or dict(), for zip() pairs) to materialize their results; zip() pairs up items from two or more sequences by position, map() applies a function to every item, and filter() keeps only the items where a function returns a truthy result.",
  steps: [
    { line: 1, text: "names is a list of three strings." },
    { line: 2, text: "scores is a list of three ints, matched up by position with names." },
    { line: 4, text: "zip() pairs up items from both lists by position, producing tuples; list() materializes the resulting iterator into an actual list." },
    { line: 5, text: "Prints the list of (name, score) tuples." },
    { line: 7, text: "dict() can turn that same kind of pairs iterator directly into a dictionary, using each tuple's first item as the key and second as the value." },
    { line: 8, text: "Prints the resulting dictionary." },
    { line: 10, text: "map() applies a function to every item in scores, here doubling each one; list() turns the resulting iterator into a list." },
    { line: 11, text: "Prints every score doubled." },
    { line: 13, text: "filter() keeps only the items for which the function returns True, here scores of 70 or higher; list() turns the result into a list." },
    { line: 14, text: "Prints just the passing scores, 90 and 75." }
  ],
  challenge: {
    title: "Match and Filter",
    difficulty: "Intermediate",
    description: "Given ids = [1, 2, 3, 4] and amounts = [12.50, 0, 8.00, 0], use zip() and dict() to build a dictionary mapping each id to its amount, then use filter() and list() to keep only the ids whose amount is greater than 0.",
    hint: "dict(zip(ids, amounts)) builds the mapping; filter(lambda pair: pair[1] > 0, zip(ids, amounts)) can find the nonzero pairs."
  }
},

{
  id: 820,
  title: "any(), all(), isinstance(), chr() & ord()",
  category: "concept-clarity",
  tag: "Clarity 38 • any(), all(), isinstance(), chr() & ord()",
  description: "Test conditions and convert characters",
  concepts: ["any()","all()","isinstance()"],
  codeExample: `grades = [55, 70, 82, 40]

print(any(g >= 90 for g in grades))
print(any(g >= 70 for g in grades))
print(all(g >= 40 for g in grades))
print(all(g >= 50 for g in grades))

value = 42
print(isinstance(value, int))
print(isinstance(value, str))

print(chr(65))
print(ord("A"))
print(chr(ord("a") + 1))`,
  output: `False
True
True
False
True
False
A
65
b`,
  algorithmExplanation: "any() returns True if at least one item in an iterable satisfies a condition, while all() requires every item to satisfy it; isinstance() checks whether a value belongs to a given type, and chr()/ord() convert back and forth between a character and its numeric Unicode code point.",
  steps: [
    { line: 1, text: "grades is a list of four ints." },
    { line: 3, text: "any() checks whether at least one item makes the condition True; no grade reaches 90 or above, so this is False." },
    { line: 4, text: "70 and 82 both reach 70 or above, so any() here is True." },
    { line: 5, text: "all() checks whether every single item makes the condition True; every grade is 40 or above, so this is True." },
    { line: 6, text: "Not every grade is 50 or above -- 40 fails that check -- so all() here is False." },
    { line: 9, text: "isinstance() checks whether a value belongs to a given type; 42 really is an int, so this is True." },
    { line: 10, text: "42 is not a str, so this is False." },
    { line: 12, text: "chr() converts a numeric code point into its character: 65 becomes the letter A." },
    { line: 13, text: "ord() does the reverse, converting a character into its numeric code point: A becomes 65." },
    { line: 14, text: "ord(\"a\") gives 97; adding 1 and converting back with chr() gives the next letter, b." }
  ],
  challenge: {
    title: "Grade Checks",
    difficulty: "Beginner",
    description: "Given results = [45, 60, 78, 92], use any() to check if any score is a perfect 100, use all() to check if every score is a passing 40 or above, then use chr() and ord() to print the letter that comes right after 'z'.",
    hint: "chr(ord('z') + 1) shifts one character forward in the alphabet."
  }
},

{
  id: 821,
  title: "def, Parameters & return",
  category: "concept-clarity",
  tag: "Clarity 39 • def, Parameters & return",
  description: "Define a function and return a value",
  concepts: ["def","parameters","return"],
  codeExample: `def add(a, b):
    return a + b

def greet(name):
    return "Hello, " + name + "!"

def square(n):
    result = n * n
    return result

print(add(3, 4))
print(greet("Nova"))
print(square(6))`,
  output: `7
Hello, Nova!
36`,
  algorithmExplanation: "def defines a reusable block of code; the names inside the parentheses are parameters that receive whatever values are passed in when the function is called, and return sends a value back out to the caller, ending the function immediately -- a function with no return implicitly returns None.",
  steps: [
    { line: 1, text: "def starts a function definition; add takes two parameters, a and b." },
    { line: 2, text: "return sends a value back to wherever the function was called, ending the function immediately." },
    { line: 4, text: "greet is a function with one parameter, name." },
    { line: 5, text: "This function builds and returns a greeting string using its parameter." },
    { line: 7, text: "square takes one parameter, n." },
    { line: 8, text: "result is a local variable computed inside the function, holding n multiplied by itself." },
    { line: 9, text: "return sends result back out to the caller." },
    { line: 11, text: "Calling add(3, 4) runs the function with a=3 and b=4, and print() displays whatever it returns: 7." },
    { line: 12, text: "Calling greet(\"Nova\") returns the built string, which print() displays." },
    { line: 13, text: "Calling square(6) returns 36, which is what gets printed." }
  ],
  challenge: {
    title: "Area Calculator",
    difficulty: "Beginner",
    description: "Write a function rectangle_area(width, height) that returns width times height, then call it with a couple of different pairs of numbers and print each result.",
    hint: "The function body just needs one line: return width * height."
  }
},

{
  id: 822,
  title: "Default Arguments, *args & **kwargs",
  category: "concept-clarity",
  tag: "Clarity 40 • Default Arguments, *args & **kwargs",
  description: "Accept optional and variable arguments",
  concepts: ["default arguments", "*args", "**kwargs"],
  codeExample: `def greet(name, greeting="Hello"):
    return f"{greeting}, {name}!"

def total(*args):
    return sum(args)

def describe(**kwargs):
    for key, value in kwargs.items():
        print(f"{key}: {value}")

print(greet("Sam"))
print(greet("Sam", "Hey"))
print(total(1, 2, 3))
print(total(4, 5, 6, 7))
describe(name="Nova", age=27)`,
  output: `Hello, Sam!
Hey, Sam!
6
22
name: Nova
age: 27`,
  algorithmExplanation: "A default argument like greeting=\"Hello\" is used whenever the caller doesn't supply that argument; *args collects any number of extra positional arguments into a tuple, and **kwargs collects any number of extra keyword arguments into a dictionary, which makes a function flexible about exactly how many arguments it receives.",
  steps: [
    { line: 1, text: "greeting=\"Hello\" gives that parameter a default value, so callers only need to supply it when they want something other than Hello." },
    { line: 4, text: "*args collects any number of positional arguments into a single tuple called args." },
    { line: 5, text: "sum(args) adds up every value that was passed in, however many there were." },
    { line: 7, text: "**kwargs collects any number of keyword arguments into a single dictionary called kwargs." },
    { line: 8, text: "Looping over kwargs.items() visits every keyword argument that was passed in, as key-value pairs." },
    { line: 9, text: "Prints each keyword and its value." },
    { line: 11, text: "greet(\"Sam\") uses the default greeting since none was supplied: Hello, Sam!." },
    { line: 12, text: "greet(\"Sam\", \"Hey\") overrides the default with Hey." },
    { line: 13, text: "total(1, 2, 3) packs the three arguments into args and sums them: 6." },
    { line: 14, text: "total(4, 5, 6, 7) works the same way with four arguments: 22." },
    { line: 15, text: "describe(name=\"Nova\", age=27) passes two keyword arguments, which get collected into kwargs and printed one per line." }
  ],
  challenge: {
    title: "Flexible Greeter",
    difficulty: "Intermediate",
    description: "Write a function order_summary(customer, *items, **details) that prints the customer name, every item passed in through *items, and every key-value pair passed in through **details.",
    hint: "Loop over items directly and over details.items() to print each part."
  }
},

{
  id: 823,
  title: "Local Scope & global",
  category: "concept-clarity",
  tag: "Clarity 41 • Local Scope & global",
  description: "See where a name lives and rebind it",
  concepts: ["local scope", "global scope", "global keyword"],
  codeExample: `counter = 0

def show_local():
    local_value = 100
    print("Inside function, local_value:", local_value)

def increment_global():
    global counter
    counter += 1

show_local()
increment_global()
increment_global()
print("Counter:", counter)

try:
    print(local_value)
except NameError as e:
    print("Error:", e)`,
  output: `Inside function, local_value: 100
Counter: 2
Error: name 'local_value' is not defined`,
  algorithmExplanation: "A variable created inside a function only exists in that function's local scope and disappears once the function returns; global tells Python that an assignment inside a function should modify a variable from the outer, module-level scope instead of creating a new local one.",
  steps: [
    { line: 3, text: "show_local defines a function." },
    { line: 4, text: "local_value is created inside the function -- it only exists in this function's local scope." },
    { line: 5, text: "Prints local_value from inside the function, where it is visible." },
    { line: 7, text: "increment_global defines a function that changes the module-level counter." },
    { line: 8, text: "The global keyword tells Python that counter here refers to the variable defined outside the function, not a new local one." },
    { line: 9, text: "Without global, this line would create a brand-new local variable instead of changing the outer counter." },
    { line: 12, text: "The first call to increment_global() changes counter from 0 to 1." },
    { line: 13, text: "The second call changes it from 1 to 2." },
    { line: 14, text: "Prints the updated global counter: 2." },
    { line: 17, text: "Trying to print local_value out here fails, because it only ever existed inside show_local's local scope." },
    { line: 19, text: "The except block catches that NameError and prints a clean message instead of crashing." }
  ],
  challenge: {
    title: "Score Tracker",
    difficulty: "Intermediate",
    description: "Given a global variable high_score = 0, write a function check_score(points) that uses global to update high_score whenever points is greater than the current high_score, then call it a few times with different values and print high_score.",
    hint: "Without the global keyword, comparing points > high_score would still work, but assigning to high_score inside the function would create a separate local variable instead."
  }
},

{
  id: 824,
  title: "Closures & nonlocal",
  category: "concept-clarity",
  tag: "Clarity 42 • Closures & nonlocal",
  description: "Capture state inside a nested function",
  concepts: ["closures", "nonlocal", "nested functions"],
  codeExample: `def make_counter():
    count = 0
    def counter():
        nonlocal count
        count += 1
        return count
    return counter

c1 = make_counter()
print(c1())
print(c1())
print(c1())

c2 = make_counter()
print(c2())`,
  output: `1
2
3
1`,
  algorithmExplanation: "A closure is a function defined inside another function that remembers variables from its enclosing scope even after that outer function has returned; nonlocal lets the inner function actually modify one of those enclosing variables, rather than just read it or accidentally create a new local one -- each call to make_counter() builds a brand-new, independent closure with its own private count.",
  steps: [
    { line: 2, text: "count is a local variable inside make_counter, starting at 0." },
    { line: 3, text: "counter is a function defined inside make_counter -- this inner function is a closure, since it uses a variable from the function that contains it." },
    { line: 4, text: "nonlocal tells Python that count here refers to the variable from the enclosing make_counter scope, not a new local variable." },
    { line: 5, text: "Without nonlocal, this line would fail to modify the enclosed count at all." },
    { line: 7, text: "make_counter returns the inner counter function itself, not the result of calling it." },
    { line: 9, text: "c1 = make_counter() creates one closure, with its own private count starting at 0." },
    { line: 10, text: "Calling c1() increments and returns its own count: 1." },
    { line: 11, text: "Calling c1() again continues from where it left off: 2." },
    { line: 12, text: "A third call continues the same sequence: 3." },
    { line: 14, text: "c2 = make_counter() creates a completely separate closure, with its own independent count." },
    { line: 15, text: "c2()'s count starts fresh at 0 and becomes 1 -- proving each closure keeps its own private state." }
  ],
  challenge: {
    title: "Running Total",
    difficulty: "Intermediate",
    description: "Write a function make_accumulator() that returns an inner function add(amount) which keeps a running nonlocal total and returns it every time it's called, then create two separate accumulators and show they track independent totals.",
    hint: "nonlocal total lets add() update the total variable captured from make_accumulator's scope."
  }
},

{
  id: 825,
  title: "Recursion",
  category: "concept-clarity",
  tag: "Clarity 43 • Recursion",
  description: "Solve a problem by calling the function again",
  concepts: ["recursion", "base case", "recursive case"],
  codeExample: `def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)

for i in range(1, 6):
    print(f"{i}! = {factorial(i)}")

def countdown(n):
    if n == 0:
        print("Liftoff!")
        return
    print(n)
    countdown(n - 1)

countdown(3)`,
  output: `1! = 1
2! = 2
3! = 6
4! = 24
5! = 120
3
2
1
Liftoff!`,
  algorithmExplanation: "A recursive function calls itself with a smaller version of the same problem until it reaches a base case that stops the recursion; factorial(n) keeps multiplying n by factorial(n - 1) until n is 1 or less, and countdown(n) keeps printing and calling itself with n - 1 until n reaches 0.",
  steps: [
    { line: 1, text: "factorial calls itself, so it needs a base case to eventually stop." },
    { line: 2, text: "The base case: once n drops to 1 or below, there is nothing left to multiply." },
    { line: 3, text: "Returning 1 here stops the chain of recursive calls from going any further." },
    { line: 4, text: "The recursive case multiplies n by the result of calling factorial on n - 1, one step smaller each time." },
    { line: 6, text: "Loops i from 1 through 5." },
    { line: 7, text: "Calls factorial(i) fresh for each i and prints the result." },
    { line: 9, text: "countdown is a recursive function that counts down to zero." },
    { line: 10, text: "Once n reaches 0, this is the base case that stops the recursion." },
    { line: 13, text: "For any n above 0, this prints the current number first." },
    { line: 14, text: "Then countdown calls itself with n - 1, one step closer to the base case." },
    { line: 16, text: "countdown(3) prints 3, 2, 1, then hits the base case and prints Liftoff!." }
  ],
  challenge: {
    title: "Sum Down to Zero",
    difficulty: "Intermediate",
    description: "Write a recursive function sum_to(n) that returns the sum of every whole number from n down to 1, with a base case for n <= 0, then call sum_to(5) and print the result.",
    hint: "The recursive case is return n + sum_to(n - 1); the base case returns 0 when n is 0 or less."
  }
},

{
  id: 826,
  title: "lambda",
  category: "concept-clarity",
  tag: "Clarity 44 • lambda",
  description: "Write a one-line anonymous function",
  concepts: ["lambda", "anonymous functions"],
  codeExample: `square = lambda x: x ** 2
add = lambda a, b: a + b

print(square(5))
print(add(3, 4))

numbers = [5, 3, 8, 1, 9]
sorted_desc = sorted(numbers, key=lambda n: -n)
print(sorted_desc)

names = ["Bob", "Al", "Chandra"]
by_length = sorted(names, key=lambda n: len(n))
print(by_length)`,
  output: `25
7
[9, 8, 5, 3, 1]
['Al', 'Bob', 'Chandra']`,
  algorithmExplanation: "lambda argument: expression creates a small, unnamed function in a single line, with the expression's result automatically returned -- lambdas are most useful as short, throwaway functions passed directly into something like sorted()'s key argument, to control exactly how items are compared.",
  steps: [
    { line: 1, text: "lambda x: x ** 2 defines a small, anonymous function with one parameter, assigned to the name square." },
    { line: 2, text: "lambda a, b: a + b takes two parameters and returns their sum, all in one line with no def or return keyword needed." },
    { line: 4, text: "Calling square(5) runs the lambda just like a normal function: 25." },
    { line: 5, text: "Calling add(3, 4) returns 7." },
    { line: 7, text: "numbers is a list of five ints, out of order." },
    { line: 8, text: "Passing a lambda as the key tells sorted() to sort by -n instead of n, which produces descending order." },
    { line: 9, text: "Prints the numbers sorted from highest to lowest." },
    { line: 11, text: "names is a list of strings of different lengths." },
    { line: 12, text: "This lambda returns each name's length, so sorted() orders the names from shortest to longest." },
    { line: 13, text: "Prints the names sorted by length." }
  ],
  challenge: {
    title: "Custom Sort",
    difficulty: "Beginner",
    description: "Given words = [\"kiwi\", \"fig\", \"banana\", \"pear\"], use sorted() with a lambda as the key to sort the list by string length, shortest to longest.",
    hint: "sorted(words, key=lambda w: len(w)) does the job in one line."
  }
},

{
  id: 827,
  title: "try / except & ValueError",
  category: "concept-clarity",
  tag: "Clarity 45 • try / except & ValueError",
  description: "Catch an error instead of crashing",
  concepts: ["try","except","ValueError"],
  codeExample: `def to_int(text):
    try:
        return int(text)
    except ValueError:
        return None

print(to_int("42"))
print(to_int("abc"))

values = ["10", "20", "oops", "5"]
total = 0
for v in values:
    try:
        total += int(v)
    except ValueError:
        print("Skipping invalid value:", v)

print("Total:", total)`,
  output: `42
None
Skipping invalid value: oops
Total: 35`,
  algorithmExplanation: "A try block runs code that might raise an error; if a ValueError happens inside it, the matching except ValueError block runs instead of letting the program crash, which makes it possible to skip bad input and keep going rather than stopping the whole program.",
  steps: [
    { line: 3, text: "int(text) raises a ValueError if text does not look like a whole number." },
    { line: 4, text: "except ValueError catches just that specific kind of error, not every possible error." },
    { line: 5, text: "Instead of crashing, the function returns None when the conversion fails." },
    { line: 7, text: "to_int(\"42\") converts cleanly and returns 42." },
    { line: 8, text: "to_int(\"abc\") fails to convert, is caught, and returns None instead of crashing the program." },
    { line: 10, text: "values is a list where one entry is not a valid number." },
    { line: 13, text: "The try block here wraps just the risky conversion inside the loop." },
    { line: 14, text: "int(v) raises a ValueError specifically when v is \"oops\"." },
    { line: 16, text: "The except block catches that error, prints a message, and lets the loop continue with the next value instead of stopping the whole program." },
    { line: 18, text: "Prints the total of the three values that did convert successfully: 10 + 20 + 5 = 35." }
  ],
  challenge: {
    title: "Safe Average",
    difficulty: "Intermediate",
    description: "Given readings = [\"12\", \"9\", \"bad\", \"15\", \"n/a\"], loop through them with a try/except ValueError that skips any value that can't convert to an int, and print the average of the ones that did.",
    hint: "Keep a running total and a count of successful conversions inside the try block, then divide after the loop."
  }
},

{
  id: 828,
  title: "raise & Custom Exception Classes",
  category: "concept-clarity",
  tag: "Clarity 46 • raise & Custom Exception Classes",
  description: "Raise your own exception type",
  concepts: ["raise", "custom exceptions", "Exception subclass"],
  codeExample: `class NegativeAmountError(Exception):
    pass

def withdraw(balance, amount):
    if amount < 0:
        raise NegativeAmountError("Amount cannot be negative")
    if amount > balance:
        raise ValueError("Insufficient funds")
    return balance - amount

print(withdraw(100, 30))

try:
    withdraw(100, -10)
except NegativeAmountError as e:
    print("Error:", e)

try:
    withdraw(100, 500)
except ValueError as e:
    print("Error:", e)`,
  output: `70
Error: Amount cannot be negative
Error: Insufficient funds`,
  algorithmExplanation: "A custom exception class, defined by inheriting from Exception, lets a program raise and catch its own specific, named error conditions instead of relying only on generic built-in exceptions; raise triggers an exception on purpose wherever a problem is detected, and a matching except block further down catches it by type.",
  steps: [
    { line: 1, text: "class NegativeAmountError(Exception) defines a brand-new, custom exception type by inheriting from Python's built-in Exception class." },
    { line: 5, text: "Checks whether amount is negative." },
    { line: 6, text: "raise triggers an exception on purpose, here the custom NegativeAmountError, with a message describing what went wrong." },
    { line: 7, text: "Checks whether amount is more than what's available." },
    { line: 8, text: "raise can also trigger any built-in exception, like ValueError, when that fits better." },
    { line: 9, text: "If neither problem occurred, the function returns the new balance normally." },
    { line: 11, text: "withdraw(100, 30) succeeds normally and returns 70." },
    { line: 14, text: "withdraw(100, -10) triggers the custom exception defined above." },
    { line: 16, text: "except NegativeAmountError catches it specifically and prints its message." },
    { line: 19, text: "withdraw(100, 500) triggers the built-in ValueError instead." },
    { line: 21, text: "except ValueError catches that one and prints its message." }
  ],
  challenge: {
    title: "Custom Validation",
    difficulty: "Intermediate",
    description: "Define a custom exception class InvalidAgeError(Exception), then write a function register(age) that raises InvalidAgeError with a message if age is below 0 or above 120, and returns age otherwise. Call it with a bad value inside a try/except that prints the error message.",
    hint: "raise InvalidAgeError(\"some message\") both creates and throws the exception in one line."
  }
},

{
  id: 829,
  title: "finally & assert",
  category: "concept-clarity",
  tag: "Clarity 47 • finally & assert",
  description: "Always clean up and assert an invariant",
  concepts: ["finally", "assert", "AssertionError"],
  codeExample: `def divide(a, b):
    try:
        result = a / b
    except ZeroDivisionError:
        print("Cannot divide by zero")
        return None
    finally:
        print("Division attempt finished")
    return result

print(divide(10, 2))
print(divide(5, 0))

def set_age(age):
    assert age >= 0, "Age cannot be negative"
    return age

print(set_age(25))

try:
    set_age(-5)
except AssertionError as e:
    print("Assertion failed:", e)`,
  output: `Division attempt finished
5.0
Cannot divide by zero
Division attempt finished
None
25
Assertion failed: Age cannot be negative`,
  algorithmExplanation: "finally introduces a block that always executes after a try, whether an exception was raised, caught, or not raised at all -- even when a return statement already fired inside try or except -- which makes it useful for cleanup that must happen no matter what; assert checks that a condition holds and raises an AssertionError with a given message if it does not, normally used to catch programmer mistakes rather than expected, everyday errors.",
  steps: [
    { line: 3, text: "a / b raises a ZeroDivisionError specifically when b is 0." },
    { line: 4, text: "except ZeroDivisionError catches just that specific error type." },
    { line: 7, text: "finally marks a block that always runs, whether or not an exception happened -- even after a return inside try or except." },
    { line: 8, text: "Prints this message no matter which path was taken above it." },
    { line: 9, text: "If no exception happened, this line runs after finally and returns the actual division result." },
    { line: 11, text: "divide(10, 2) succeeds: finally still runs first, then the function returns 5.0, which gets printed." },
    { line: 12, text: "divide(5, 0) fails: the except message and the finally message both print, in that order, before None gets printed." },
    { line: 15, text: "assert checks a condition and raises an AssertionError with the given message if that condition turns out False." },
    { line: 18, text: "set_age(25) passes the assertion and simply returns 25." },
    { line: 21, text: "set_age(-5) fails the assertion, raising an AssertionError." },
    { line: 23, text: "The except block catches it and prints the assertion's message." }
  ],
  challenge: {
    title: "Guarded Deposit",
    difficulty: "Intermediate",
    description: "Write a function deposit(amount) that uses assert to require amount > 0, prints \"Processing deposit\" inside a finally block no matter what, and returns the amount if the assertion passes.",
    hint: "Put the assert as the first line inside a try, and the print(\"Processing deposit\") inside a finally block below it."
  }
},

{
  id: 830,
  title: "import & from-import",
  category: "concept-clarity",
  tag: "Clarity 48 • import & from-import",
  description: "Bring another module into your file",
  concepts: ["import","from-import","standard library"],
  codeExample: `import math
from math import sqrt, pi

print(math.sqrt(64))
print(sqrt(64))
print(math.pi)
print(round(pi, 2))
print(math.ceil(4.2))
print(math.floor(4.8))
print(math.factorial(5))`,
  output: `8.0
8.0
3.141592653589793
3.14
5
4
120`,
  algorithmExplanation: "import module brings in an entire module, whose contents are accessed with a module.name prefix; from module import name pulls specific names out directly so they can be used on their own -- both forms load the exact same standard library code, just made available under different names.",
  steps: [
    { line: 1, text: "import math loads the entire math module, so anything in it must be accessed as math.something." },
    { line: 2, text: "from math import sqrt, pi pulls just those two names out of the module directly, so they can be used on their own, without the math. prefix." },
    { line: 4, text: "math.sqrt() takes the square root of a number, using the module prefix." },
    { line: 5, text: "sqrt() does the exact same thing, but without a prefix, since it was imported directly by name." },
    { line: 6, text: "math.pi is a constant built into the module, accurate to many decimal places." },
    { line: 7, text: "round(pi, 2) rounds that constant to 2 decimal places, using the directly-imported pi." },
    { line: 8, text: "math.ceil() rounds a number up to the next whole number." },
    { line: 9, text: "math.floor() rounds a number down to the previous whole number." },
    { line: 10, text: "math.factorial() multiplies every whole number from 1 up to the given number together." }
  ],
  challenge: {
    title: "Circle Stats",
    difficulty: "Beginner",
    description: "Given radius = 5, use import math to compute and print the circle's area (math.pi * radius ** 2) rounded to two decimal places, and use math.sqrt() to print the square root of the radius.",
    hint: "round(math.pi * radius ** 2, 2) combines the constant, the exponent, and the rounding in one expression."
  }
},

{
  id: 831,
  title: "The random Module & random.seed()",
  category: "concept-clarity",
  tag: "Clarity 49 • The random Module & random.seed()",
  description: "Generate reproducible random values",
  concepts: ["random module", "random.seed()", "reproducibility"],
  codeExample: `import random

random.seed(42)

print(random.randint(1, 100))
print(random.randint(1, 100))
print(random.choice(["red", "green", "blue"]))
print(round(random.random(), 4))

numbers = [1, 2, 3, 4, 5]
random.shuffle(numbers)
print(numbers)`,
  output: `82
15
red
0.7416
[4, 3, 1, 5, 2]`,
  algorithmExplanation: "random.seed(n) fixes the starting point of Python's pseudo-random number generator, so every function called afterward -- randint(), choice(), random(), shuffle() -- produces the exact same sequence of values on every run, which makes randomness reproducible for testing or teaching.",
  steps: [
    { line: 1, text: "import random loads Python's built-in module for generating pseudo-random values." },
    { line: 3, text: "random.seed(42) fixes the internal starting point of the random number generator, so every run produces the exact same sequence of values instead of a different one each time." },
    { line: 5, text: "random.randint(1, 100) returns a random whole number between 1 and 100, inclusive." },
    { line: 6, text: "Calling it again continues from the same seeded sequence, producing the next number in that fixed sequence." },
    { line: 7, text: "random.choice() picks one random item from the list -- with this seed, it lands on \"red\"." },
    { line: 8, text: "random.random() returns a random float between 0 and 1; round() trims it to four decimal places for a clean, exact printed value." },
    { line: 10, text: "numbers is a plain list, still in its original order." },
    { line: 11, text: "random.shuffle() rearranges the list's items in place, using the same seeded sequence." },
    { line: 12, text: "Prints the shuffled list -- with seed 42, this exact order is reproducible every time." }
  ],
  challenge: {
    title: "Reproducible Dice",
    difficulty: "Beginner",
    description: "Use random.seed(7) and then random.randint(1, 6) three times in a row to roll a reproducible sequence of three dice, and confirm the same three numbers would come out every time it's run again.",
    hint: "The seed only needs to be set once, before the first random call, to lock in the whole sequence that follows."
  }
},

{
  id: 832,
  title: "datetime, os & sys Modules",
  category: "concept-clarity",
  tag: "Clarity 50 • datetime, os & sys Modules",
  description: "Read the clock, the files and the interpreter",
  concepts: ["datetime module", "os module", "sys module"],
  codeExample: `import datetime
import os
import sys

today = datetime.date(2024, 3, 15)
print(today)
print(today.strftime("%B %d, %Y"))

next_week = today + datetime.timedelta(days=7)
print(next_week)

filename = "reports/summary.csv"
print(os.path.basename(filename))
print(os.path.dirname(filename))
name, ext = os.path.splitext(filename)
print(name, ext)

print(sys.version_info.major)
print(f"Python {sys.version_info.major}.{sys.version_info.minor}")`,
  output: `2024-03-15
March 15, 2024
2024-03-22
summary.csv
reports
reports/summary .csv
3
Python 3.11`,
  algorithmExplanation: "datetime represents and does arithmetic on calendar dates (and times), os.path handles file path pieces like the filename, folder, and extension without caring what operating system it's running on, and sys exposes details about the running Python interpreter itself, like its version number.",
  steps: [
    { line: 5, text: "datetime.date() builds a specific calendar date from a year, month, and day." },
    { line: 6, text: "Printing a date shows it in ISO format, YYYY-MM-DD, by default." },
    { line: 7, text: "strftime() formats a date using a custom pattern -- %B is the full month name, %d the day, %Y the four-digit year." },
    { line: 9, text: "timedelta(days=7) represents a span of time; adding it to a date shifts that date forward by exactly that much." },
    { line: 10, text: "Prints the new date, one week later." },
    { line: 13, text: "os.path.basename() extracts just the filename part of a path, dropping any folders." },
    { line: 14, text: "os.path.dirname() extracts just the folder part, dropping the filename." },
    { line: 15, text: "os.path.splitext() splits a path into its name and its file extension as a two-item tuple." },
    { line: 16, text: "Prints both pieces -- the space between them comes from print()'s default separator between its two arguments." },
    { line: 19, text: "An f-string combines the interpreter's major and minor version numbers into a readable string like Python 3.11." }
  ],
  challenge: {
    title: "File Report",
    difficulty: "Intermediate",
    description: "Given a date of birth using datetime.date(1998, 6, 20), print it formatted as \"June 20, 1998\" with strftime(), then given path = \"data/backup/archive.zip\", use os.path functions to print just the file's extension.",
    hint: "strftime(\"%B %d, %Y\") gives the month name, day, and year; os.path.splitext(path)[1] isolates just the extension."
  }
},

{
  id: 833,
  title: "copy.deepcopy()",
  category: "concept-clarity",
  tag: "Clarity 51 • copy.deepcopy()",
  description: "Copy nested structures all the way down",
  concepts: ["copy.deepcopy()", "shallow copy", "aliasing"],
  codeExample: `import copy

original = {"name": "Nova", "scores": [90, 85, 78]}

alias = original
shallow = original.copy()
deep = copy.deepcopy(original)

alias["name"] = "Alex"
shallow["scores"].append(100)

print(original)
print(shallow)
print(deep)

deep["scores"].append(999)
print(original["scores"])
print(deep["scores"])`,
  output: `{'name': 'Alex', 'scores': [90, 85, 78, 100]}
{'name': 'Nova', 'scores': [90, 85, 78, 100]}
{'name': 'Nova', 'scores': [90, 85, 78]}
[90, 85, 78, 100]
[90, 85, 78, 999]`,
  algorithmExplanation: "alias = original just gives an existing object a second name -- both point to the same thing in memory; a shallow copy made with .copy() builds a new top-level container but still shares any nested objects, like a list inside a dict, with the original; copy.deepcopy() instead recursively copies every nested object too, producing a completely independent structure with nothing shared at all.",
  steps: [
    { line: 3, text: "original is a dictionary holding a string and a nested list." },
    { line: 5, text: "alias = original does not copy anything -- it just gives the same dictionary object a second name." },
    { line: 6, text: ".copy() makes a shallow copy: a new top-level dictionary, but any nested object inside it -- like the scores list -- still points to the exact same object as original." },
    { line: 7, text: "copy.deepcopy() makes a fully independent copy, recursively copying every nested object too, so nothing inside deep is shared with original at any level." },
    { line: 9, text: "Changing alias[\"name\"] also changes original, since alias and original are literally the same dictionary object." },
    { line: 10, text: "Appending to shallow[\"scores\"] also changes original[\"scores\"], because the shallow copy's scores list was never actually copied -- both still point to the same list." },
    { line: 12, text: "Printing original shows both changes: the new name (from alias) and the new score (from shallow)." },
    { line: 14, text: "deep shows neither change -- it was never connected to original at all." },
    { line: 16, text: "Appending to deep[\"scores\"] only affects deep's own independent list this time." },
    { line: 17, text: "original[\"scores\"] is untouched by that last append, since deep never shared anything with it." },
    { line: 18, text: "deep[\"scores\"] shows the new 999, proving it truly is an independent copy." }
  ],
  challenge: {
    title: "Truly Independent",
    difficulty: "Intermediate",
    description: "Given nested = {\"items\": [1, 2, 3]}, create shallow = nested.copy() and deep = copy.deepcopy(nested), append 4 to nested[\"items\"], then print shallow[\"items\"] and deep[\"items\"] to see which one changed too.",
    hint: "shallow shares the inner list with nested, so it changes; deepcopy makes a completely separate inner list, so it does not."
  }
},

{
  id: 834,
  title: "Files -- open(), write(), read() & with",
  category: "concept-clarity",
  tag: "Clarity 52 • Files -- open(), write(), read() & with",
  description: "Read and write a file safely with 'with'",
  concepts: ["open()","with statement","file.write()"],
  codeExample: `import os

filename = "clarity_notes.txt"

with open(filename, "w") as f:
    f.write("First line\\n")
    f.write("Second line\\n")

with open(filename, "a") as f:
    f.write("Third line (appended)\\n")

with open(filename, "r") as f:
    contents = f.read()

print(contents.strip())

os.remove(filename)`,
  output: `First line
Second line
Third line (appended)`,
  algorithmExplanation: "open() with a mode string controls whether a file is created for writing (\"w\"), added to (\"a\"), or read from (\"r\"); wrapping it in a with statement guarantees the file gets closed automatically once the block finishes, which is why with is the standard way to work with files in Python.",
  steps: [
    { line: 1, text: "import os brings in the os module, used later to delete the file." },
    { line: 3, text: "filename holds the name of the file this example will create, then read back." },
    { line: 5, text: "open(filename, \"w\") opens the file in write mode inside a with block, which automatically closes the file when the block ends, even if an error happens." },
    { line: 6, text: "write() adds text to the file -- since write() never adds a line break on its own, the string itself must end with a newline character." },
    { line: 7, text: "Writes a second line the same way." },
    { line: 9, text: "Reopening the file in \"a\" (append) mode adds new content to the end of the file without erasing what is already there." },
    { line: 10, text: "Writes a third line onto the end of the existing file content." },
    { line: 12, text: "Opening the file in \"r\" (read) mode prepares it to be read from." },
    { line: 13, text: "read() pulls the file's entire contents in as one string." },
    { line: 15, text: ".strip() removes the trailing newline left over from the last write, so print() shows a clean final line." },
    { line: 17, text: "os.remove() deletes the file, cleaning up after the example." }
  ],
  challenge: {
    title: "Log Appender",
    difficulty: "Beginner",
    description: "Write the text \"Log started\" (ending with a newline) to a new file using \"w\" mode, then open it again in \"a\" mode and write \"Log ended\" (also ending with a newline), then read the whole file back and print it.",
    hint: "Use a separate with open(...) block for each mode -- write mode first to create the file, then append mode to add more without erasing it."
  }
},

{
  id: 835,
  title: "os.path.join(), os.makedirs() & pickle",
  category: "concept-clarity",
  tag: "Clarity 53 • os.path.join(), os.makedirs() & pickle",
  description: "Build paths, make folders and pickle objects",
  concepts: ["os.path.join()","os.makedirs()","binary file mode"],
  codeExample: `import os
import pickle

folder = os.path.join("clarity_data", "backups")
os.makedirs(folder, exist_ok=True)
print("Folder created:", os.path.isdir(folder))

filepath = os.path.join(folder, "scores.pkl")
scores = {"alice": 92, "ben": 87, "cleo": 95}

with open(filepath, "wb") as f:
    pickle.dump(scores, f)

with open(filepath, "rb") as f:
    loaded = pickle.load(f)

print(loaded)
print(loaded == scores)
print(type(loaded))

os.remove(filepath)
os.removedirs(folder)`,
  output: `Folder created: True
{'alice': 92, 'ben': 87, 'cleo': 95}
True
<class 'dict'>`,
  algorithmExplanation: "os.path.join() and os.makedirs() build file paths and folders in a way that works on any operating system; pickle.dump() serializes a Python object -- here a dictionary -- into a binary file, and pickle.load() reads that binary file back and reconstructs the exact same object, including its type.",
  steps: [
    { line: 1, text: "import os brings in tools for building file paths and folders." },
    { line: 2, text: "import pickle brings in Python's module for saving objects to a binary file and loading them back." },
    { line: 4, text: "os.path.join() builds a file path piece by piece, using whatever separator the current operating system expects." },
    { line: 5, text: "os.makedirs() creates the folder (and any missing parent folders); exist_ok=True stops it from raising an error if the folder already exists." },
    { line: 6, text: "os.path.isdir() checks that the folder now actually exists." },
    { line: 8, text: "Joins the folder path with a filename to build the full path to the pickle file." },
    { line: 9, text: "scores is a plain dictionary -- the object that will get saved to disk." },
    { line: 11, text: "\"wb\" opens the file in binary write mode, which pickle requires." },
    { line: 12, text: "pickle.dump() serializes the scores dictionary and writes it into the open binary file." },
    { line: 14, text: "\"rb\" opens the same file in binary read mode." },
    { line: 15, text: "pickle.load() reads the binary data back and rebuilds the original Python object from it." },
    { line: 17, text: "Prints the object that pickle rebuilt." },
    { line: 18, text: "Confirms the loaded dictionary is equal to the original one." },
    { line: 19, text: "Confirms pickle rebuilt it as an actual dict, not some other type." },
    { line: 21, text: "os.remove() deletes the pickle file." },
    { line: 22, text: "os.removedirs() removes the now-empty folder, cleaning up after the example." }
  ],
  challenge: {
    title: "Pickle Roundtrip",
    difficulty: "Intermediate",
    description: "Given a list numbers = [3, 1, 4, 1, 5], use pickle.dump() to save it to a file opened in \"wb\" mode, then use pickle.load() to load it back from a file opened in \"rb\" mode, and print whether the loaded list equals the original.",
    hint: "Binary file modes always need a \"b\" in the mode string, like \"wb\" or \"rb\", since pickle stores data as raw bytes, not text."
  }
},

{
  id: 836,
  title: "Defining a Class -- __init__ & self",
  category: "concept-clarity",
  tag: "Clarity 54 • Defining a Class -- __init__ & self",
  description: "Define a class with its own data",
  concepts: ["class","__init__","self"],
  codeExample: `class Book:
    def __init__(self, title, author, pages):
        self.title = title
        self.author = author
        self.pages = pages

    def summary(self):
        return f"{self.title} by {self.author} ({self.pages} pages)"

book1 = Book("Dune", "Frank Herbert", 412)
book2 = Book("Emma", "Jane Austen", 474)

print(book1.summary())
print(book2.summary())
print(book1.title)
print(book2.pages)`,
  output: `Dune by Frank Herbert (412 pages)
Emma by Jane Austen (474 pages)
Dune
474`,
  algorithmExplanation: "A class is a blueprint for creating objects; __init__ runs once per object, right when it's created, to set up that object's own attributes, and self is how every method refers back to the specific object it was called on, keeping each object's data separate from every other object's.",
  steps: [
    { line: 1, text: "class Book: starts defining a new, custom type." },
    { line: 2, text: "__init__ is the constructor -- it runs automatically whenever a new Book is created, and self refers to the specific object being built." },
    { line: 3, text: "Stores the title argument onto this object as an attribute, so it can be accessed later as book.title." },
    { line: 4, text: "Stores the author the same way." },
    { line: 5, text: "Stores the pages the same way." },
    { line: 7, text: "summary() is a method -- a function that belongs to the class and always takes self as its first parameter so it can read that object's own attributes." },
    { line: 8, text: "Builds and returns a formatted string using this object's own title, author, and pages." },
    { line: 10, text: "Creates one Book object, running __init__ with these three values." },
    { line: 11, text: "Creates a second, completely separate Book object with its own values." },
    { line: 13, text: "Calls summary() on book1, which builds its string using book1's own attributes." },
    { line: 14, text: "Calls summary() on book2 -- same method, but it works with book2's own separate attributes." },
    { line: 15, text: "Attributes can be read directly with dot notation, without calling a method." },
    { line: 16, text: "Same for book2's pages attribute." }
  ],
  challenge: {
    title: "Build a Car Class",
    difficulty: "Beginner",
    description: "Define a class Car with __init__(self, make, model, year) that stores all three as attributes, plus a method description() that returns a string like \"2020 Toyota Corolla\", then create one Car and print its description().",
    hint: "Inside description(), build the string with an f-string using self.year, self.make, and self.model in that order."
  }
},

{
  id: 837,
  title: "Class Variables vs Instance Variables & @classmethod",
  category: "concept-clarity",
  tag: "Clarity 55 • Class Variables vs Instance Variables & @classmethod",
  description: "Share data across instances of a class",
  concepts: ["class variables","instance variables","@classmethod"],
  codeExample: `class Employee:
    company = "Nimbus Corp"
    employee_count = 0

    def __init__(self, name, salary):
        self.name = name
        self.salary = salary
        Employee.employee_count += 1

    @classmethod
    def from_string(cls, data):
        name, salary = data.split("-")
        return cls(name, int(salary))

emp1 = Employee("Rita", 65000)
emp2 = Employee.from_string("Sam-72000")

print(emp1.company, emp2.company)
print(emp1.name, emp1.salary)
print(emp2.name, emp2.salary)
print(Employee.employee_count)`,
  output: `Nimbus Corp Nimbus Corp
Rita 65000
Sam 72000
2`,
  algorithmExplanation: "Class variables are defined directly on the class and shared by every instance, while instance variables are set inside __init__ using self and belong to just one object; @classmethod marks a method that receives the class itself (conventionally named cls) instead of an instance, which makes it useful for building objects in alternate ways.",
  steps: [
    { line: 2, text: "company is a class variable -- one shared value that lives on the class itself, not copied per object." },
    { line: 3, text: "employee_count is also a class variable, used here as a shared counter across every Employee." },
    { line: 5, text: "__init__ sets up each individual object's own instance variables." },
    { line: 6, text: "name is an instance variable -- every Employee object gets its own separate copy." },
    { line: 7, text: "salary is also an instance variable, unique to each object." },
    { line: 8, text: "Employee.employee_count += 1 updates the single shared class variable, so every object's creation adds to the same running total." },
    { line: 10, text: "@classmethod marks the next method as one that receives the class itself, not a specific object, as its first argument." },
    { line: 11, text: "cls stands in for the class (Employee here) -- this method is an alternative way to build an Employee, from a differently formatted piece of data." },
    { line: 12, text: "Splits a string like \"Sam-72000\" into its name and salary parts." },
    { line: 13, text: "cls(name, int(salary)) calls the class like a function, which runs __init__ and returns a brand-new Employee object." },
    { line: 15, text: "Builds an Employee normally, through __init__ directly." },
    { line: 16, text: "Builds a second Employee using the classmethod instead, starting from a single string." },
    { line: 18, text: "Both objects see the exact same company value, since it's a class variable, not stored separately per object." },
    { line: 19, text: "Reads emp1's own instance variables." },
    { line: 20, text: "Reads emp2's own instance variables, built by the classmethod." },
    { line: 21, text: "employee_count reflects both objects being created, since __init__ ran for both, whether called directly or through from_string()." }
  ],
  challenge: {
    title: "Alternate Constructor",
    difficulty: "Intermediate",
    description: "Define a class Rectangle with a class variable shape_type = \"quadrilateral\" and __init__(self, width, height); add a classmethod square(cls, side) that returns cls(side, side), then use it to build a 4x4 rectangle and print its width and height.",
    hint: "square() should call cls(side, side) so both width and height are set to the same value, using whichever class it was called on."
  }
},

{
  id: 838,
  title: "Inheritance & super()",
  category: "concept-clarity",
  tag: "Clarity 56 • Inheritance & super()",
  description: "Build a subclass on top of a parent",
  concepts: ["inheritance","super()","subclass"],
  codeExample: `class Animal:
    def __init__(self, name):
        self.name = name

    def speak(self):
        return f"{self.name} makes a sound"

class Dog(Animal):
    def __init__(self, name, breed):
        super().__init__(name)
        self.breed = breed

    def speak(self):
        base = super().speak()
        return f"{base} -- specifically, {self.name} barks"

generic = Animal("Creature")
rex = Dog("Rex", "Labrador")

print(generic.speak())
print(rex.speak())
print(rex.breed)
print(isinstance(rex, Animal))`,
  output: `Creature makes a sound
Rex makes a sound -- specifically, Rex barks
Labrador
True`,
  algorithmExplanation: "A subclass written as class Dog(Animal) inherits everything from its parent class Animal, and can override methods like speak() with its own version; super() lets an overriding method still call the parent class's original version of that method, so its logic can be reused instead of duplicated.",
  steps: [
    { line: 1, text: "Animal is the parent (base) class." },
    { line: 2, text: "Its __init__ sets up one attribute, name." },
    { line: 5, text: "speak() is a method that any Animal, or anything inheriting from it, has access to." },
    { line: 8, text: "class Dog(Animal): makes Dog a subclass -- it inherits everything Animal has, and can add or override parts of it." },
    { line: 9, text: "Dog's own __init__ takes an extra argument, breed, that plain Animal objects don't have." },
    { line: 10, text: "super().__init__(name) calls Animal's own __init__ to handle setting up name, instead of repeating that logic here." },
    { line: 11, text: "Sets breed, an attribute that only Dog objects have." },
    { line: 13, text: "Dog overrides speak() with its own version, replacing Animal's." },
    { line: 14, text: "super().speak() calls the parent class's original speak() method, reusing its logic instead of rewriting it." },
    { line: 15, text: "Builds on top of that reused result, adding Dog-specific text." },
    { line: 17, text: "Creates a plain Animal object." },
    { line: 18, text: "Creates a Dog object, which runs Dog's own __init__." },
    { line: 20, text: "Calls Animal's own speak()." },
    { line: 21, text: "Calls Dog's overridden speak(), which itself calls Animal's original version through super()." },
    { line: 22, text: "breed only exists on Dog objects, not on Animal." },
    { line: 23, text: "isinstance() confirms a Dog object still counts as an Animal too, since Dog inherits from it." }
  ],
  challenge: {
    title: "Vehicle Family",
    difficulty: "Intermediate",
    description: "Define a class Vehicle with __init__(self, wheels) and a method info() returning f\"{self.wheels} wheels\"; define a subclass Motorcycle(Vehicle) whose __init__ calls super().__init__(2) with no extra arguments, then create a Motorcycle and print its info().",
    hint: "Motorcycle's __init__ can hardcode the wheel count by calling super().__init__(2) directly, since every motorcycle has exactly two wheels."
  }
},

{
  id: 839,
  title: "Encapsulation, @property & @x.setter",
  category: "concept-clarity",
  tag: "Clarity 57 • Encapsulation, @property & @x.setter",
  description: "Guard attributes behind a property",
  concepts: ["encapsulation","@property","@property.setter"],
  codeExample: `class BankAccount:
    def __init__(self, owner, balance):
        self.owner = owner
        self._balance = balance

    @property
    def balance(self):
        return self._balance

    @balance.setter
    def balance(self, amount):
        if amount < 0:
            raise ValueError("Balance cannot be negative")
        self._balance = amount

account = BankAccount("Priya", 500)
print(account.balance)

account.balance = 750
print(account.balance)

try:
    account.balance = -100
except ValueError as e:
    print("Error:", e)

print(account.balance)`,
  output: `500
750
Error: Balance cannot be negative
750`,
  algorithmExplanation: "@property turns a method into something read like a plain attribute, and pairing it with @x.setter lets writing to that same name run validation logic before actually storing the value -- this is encapsulation: the real data lives in a protected _balance attribute, and all access to it is filtered through controlled getter and setter methods instead of being open to direct, unchecked changes.",
  steps: [
    { line: 4, text: "_balance is stored with a leading underscore, a convention signaling it's meant to be treated as internal, not accessed directly from outside the class." },
    { line: 6, text: "@property turns the next method into something that can be read like a plain attribute, without parentheses." },
    { line: 7, text: "balance() (the getter) just returns the internal _balance value." },
    { line: 10, text: "@balance.setter attaches a second method, also named balance, that runs whenever someone writes account.balance = something." },
    { line: 11, text: "The setter receives the new value as amount." },
    { line: 12, text: "Before storing it, the setter checks the value is valid." },
    { line: 13, text: "If it isn't, the setter refuses the change by raising an error instead of silently accepting bad data." },
    { line: 14, text: "Only a valid amount actually gets stored into the internal _balance attribute." },
    { line: 16, text: "Creates an account with a starting balance." },
    { line: 17, text: "Reading account.balance looks like reading a plain attribute, but it's actually calling the getter method." },
    { line: 19, text: "Writing account.balance = 750 looks like a plain assignment, but it actually calls the setter method with amount=750." },
    { line: 20, text: "The getter confirms the balance updated." },
    { line: 23, text: "Assigning a negative amount triggers the setter's validation check." },
    { line: 24, text: "The raised ValueError is caught here instead of crashing the program." },
    { line: 25, text: "Prints the error message from the exception." },
    { line: 27, text: "Confirms the invalid assignment never actually changed the balance -- it's still 750." }
  ],
  challenge: {
    title: "Guarded Age",
    difficulty: "Intermediate",
    description: "Define a class Person with __init__(self, age) storing self._age, a @property age that returns self._age, and an @age.setter that raises ValueError if the new age is less than 0, otherwise stores it; test it by setting a valid age and then attempting an invalid one inside a try/except.",
    hint: "The setter's check and raise should happen before the line that actually assigns self._age = value."
  }
},

{
  id: 840,
  title: "Polymorphism, Abstraction & ABC",
  category: "concept-clarity",
  tag: "Clarity 58 • Polymorphism, Abstraction & ABC",
  description: "Give different classes the same interface",
  concepts: ["polymorphism","abstraction","@abstractmethod"],
  codeExample: `from abc import ABC, abstractmethod

class Shape(ABC):
    @abstractmethod
    def area(self):
        pass

class Circle(Shape):
    def __init__(self, radius):
        self.radius = radius

    def area(self):
        return round(3.14159 * self.radius ** 2, 2)

class Square(Shape):
    def __init__(self, side):
        self.side = side

    def area(self):
        return self.side ** 2

shapes = [Circle(4), Square(5)]

for shape in shapes:
    print(type(shape).__name__, shape.area())

try:
    generic = Shape()
except TypeError as e:
    print("Error:", e)`,
  output: `Circle 50.27
Square 25
Error: Can't instantiate abstract class Shape with abstract method area`,
  algorithmExplanation: "ABC and @abstractmethod define an abstraction -- a required interface every subclass must fill in before it can be created -- and Python enforces this by refusing to instantiate any class, including Shape itself, that still has unimplemented abstract methods. Because every subclass shares the same area() method name but implements it differently, calling shape.area() in a loop demonstrates polymorphism: the exact same call produces different behavior depending on each object's real type.",
  steps: [
    { line: 1, text: "ABC and abstractmethod come from the standard library's abc module, used to define abstract base classes." },
    { line: 3, text: "class Shape(ABC): makes Shape an abstract base class -- a blueprint that itself can never be directly instantiated." },
    { line: 4, text: "@abstractmethod marks area() as a method every concrete subclass is required to implement." },
    { line: 6, text: "pass -- Shape provides no actual implementation; it only declares that area() must exist." },
    { line: 8, text: "Circle(Shape) is a concrete subclass -- one that actually implements every abstract method, so it can be created." },
    { line: 12, text: "Circle provides its own required implementation of area()." },
    { line: 15, text: "Square is a second, independent concrete subclass of the same abstract base." },
    { line: 19, text: "Square implements area() completely differently from Circle, using its own formula." },
    { line: 22, text: "A single list can hold different shape types, since both fulfill the same Shape interface." },
    { line: 24, text: "Looping over mixed shape types still works the same way for each one." },
    { line: 25, text: "shape.area() calls whichever version of area() belongs to that specific object's actual class -- this is polymorphism: the same method call behaves differently depending on the object's real type." },
    { line: 28, text: "Attempting to create a Shape() directly fails, since it never implemented the required area() method." },
    { line: 29, text: "Catches the resulting TypeError instead of letting the program crash." },
    { line: 30, text: "Prints Python's own explanation of exactly why the abstract class couldn't be instantiated." }
  ],
  challenge: {
    title: "Abstract Payment",
    difficulty: "Intermediate",
    description: "Define an abstract class Payment(ABC) with an abstractmethod process(self), then two subclasses CardPayment and CashPayment that each implement process() to return a different string; put one of each in a list and print process() for both in a loop.",
    hint: "Every subclass needs its own process() method with an actual body -- only the abstract base class is allowed to leave it unimplemented."
  }
},

{
  id: 841,
  title: "Dunder Methods -- __str__, __eq__ & __lt__",
  category: "concept-clarity",
  tag: "Clarity 59 • Dunder Methods -- __str__, __eq__ & __lt__",
  description: "Teach a class Python's own operators",
  concepts: ["dunder methods","__str__","__eq__"],
  codeExample: `class Money:
    def __init__(self, amount):
        self.amount = amount

    def __str__(self):
        return f"\${self.amount:.2f}"

    def __eq__(self, other):
        return self.amount == other.amount

    def __lt__(self, other):
        return self.amount < other.amount

a = Money(19.99)
b = Money(25.50)
c = Money(19.99)

print(a)
print(b)
print(a == c)
print(a == b)
print(a < b)

amounts = sorted([b, a, c])
print([str(m) for m in amounts])`,
  output: `$19.99
$25.50
True
False
True
['$19.99', '$19.99', '$25.50']`,
  algorithmExplanation: "Dunder (double-underscore) methods let a custom class plug into Python's own built-in syntax: __str__ controls how an object looks when printed, __eq__ controls what == means for it, and __lt__ controls what < means -- which sorted() also relies on to decide the correct order -- so overriding these few methods makes a custom class behave like a built-in type almost everywhere it's used.",
  steps: [
    { line: 1, text: "Money is a plain class -- without dunder methods, printing or comparing it would fall back on Python's unhelpful defaults." },
    { line: 5, text: "__str__ controls what print() and str() show for an object -- without it, print(a) would show something like a raw memory reference instead." },
    { line: 6, text: "Formats the amount as a dollar string with exactly two decimal places." },
    { line: 8, text: "__eq__ controls what == means for this class -- without it, == would only check whether two variables point to the literal same object." },
    { line: 9, text: "Two Money objects are considered equal here if their amounts match, even though they're different objects." },
    { line: 11, text: "__lt__ controls what < means, which is also what sorted() uses to decide ordering." },
    { line: 12, text: "One Money is \"less than\" another simply based on comparing their amounts." },
    { line: 14, text: "Three separate Money objects -- a and c happen to share the same amount." },
    { line: 18, text: "print(a) automatically calls __str__ behind the scenes, showing a clean dollar string instead of a raw object reference." },
    { line: 20, text: "a == c calls __eq__, and returns True since both amounts are 19.99, even though a and c are different objects." },
    { line: 21, text: "a == b is False, since their amounts differ." },
    { line: 22, text: "a < b calls __lt__ and compares their amounts directly." },
    { line: 24, text: "sorted() uses __lt__ repeatedly behind the scenes to work out the correct order." },
    { line: 25, text: "Converts each sorted Money object back to a clean dollar string for printing." }
  ],
  challenge: {
    title: "Comparable Cards",
    difficulty: "Intermediate",
    description: "Define a class Card with __init__(self, rank) storing self.rank, a __str__ returning f\"Card({self.rank})\", and an __lt__ comparing self.rank < other.rank; create three Card objects with different ranks and print the result of sorted() on a list of them, converted to strings.",
    hint: "sorted() will call __lt__ automatically on pairs of Card objects to figure out the correct order -- you only need to define the comparison logic once."
  }
},

{
  id: 842,
  title: "MRO & __slots__",
  category: "concept-clarity",
  tag: "Clarity 60 • MRO & __slots__",
  description: "Control attribute lookup and storage",
  concepts: ["MRO", "multiple inheritance", "__slots__"],
  codeExample: `class A:
    def greet(self):
        return "Hello from A"

class B(A):
    def greet(self):
        return "Hello from B"

class C(A):
    def greet(self):
        return "Hello from C"

class D(B, C):
    pass

d = D()
print(d.greet())
print([cls.__name__ for cls in D.__mro__])

class Point:
    __slots__ = ("x", "y")

    def __init__(self, x, y):
        self.x = x
        self.y = y

p = Point(3, 4)
print(p.x, p.y)

try:
    p.z = 10
except AttributeError as e:
    print("Error:", e)`,
  output: `Hello from B
['D', 'B', 'C', 'A', 'object']
3 4
Error: 'Point' object has no attribute 'z'`,
  algorithmExplanation: "When a class inherits from multiple parents, as class D(B, C) does, Python needs one consistent rule to decide which inherited method actually runs -- that rule is the Method Resolution Order (MRO), a specific left-to-right, depth-first search order visible through D.__mro__. Separately, __slots__ lets a class declare exactly which attributes its objects are allowed to have, refusing any others and skipping the usual per-object dictionary, which trades a bit of flexibility for lower memory use.",
  steps: [
    { line: 1, text: "A is the top of a small class hierarchy, with its own greet() method." },
    { line: 5, text: "B inherits from A and overrides greet() with its own version." },
    { line: 9, text: "C also inherits from A, independently, with a different override." },
    { line: 13, text: "D(B, C) inherits from both B and C -- this is multiple inheritance, and it's not immediately obvious whose greet() wins." },
    { line: 16, text: "Creates a D object." },
    { line: 17, text: "d.greet() resolves to B's version, because Python searches parent classes left to right, and B was listed first in class D(B, C)." },
    { line: 18, text: "D.__mro__ (Method Resolution Order) is the exact search order Python follows to look up a method -- D itself, then B, then C, then their shared parent A, then object." },
    { line: 20, text: "A separate, unrelated class demonstrating a different feature: __slots__." },
    { line: 21, text: "__slots__ = (\"x\", \"y\") explicitly limits this class to only ever having an x and a y attribute -- no others can be added later, and no per-object dictionary is created, which saves memory." },
    { line: 23, text: "__init__ sets both of the two attributes __slots__ allows." },
    { line: 27, text: "Creates a Point object with x and y set." },
    { line: 28, text: "Reads both attributes normally -- __slots__ doesn't change how existing attributes are accessed." },
    { line: 31, text: "Attempting to set a brand-new attribute, z, that wasn't declared in __slots__, is rejected." },
    { line: 32, text: "Catches the resulting AttributeError instead of crashing." },
    { line: 33, text: "Prints Python's own explanation that Point objects simply have no attribute called z." }
  ],
  challenge: {
    title: "Locked Attributes",
    difficulty: "Advanced",
    description: "Define a class Coordinate with __slots__ = (\"lat\", \"lon\") and an __init__ that sets both, create one instance, then attempt to set a third attribute called \"alt\" on it inside a try/except AttributeError and print whether it was blocked.",
    hint: "Only attribute names listed inside __slots__ can ever be assigned on that object -- everything else raises AttributeError, even from outside any method."
  }
},

{
  id: 843,
  title: "Generator Functions, yield & Generator Expressions",
  category: "concept-clarity",
  tag: "Clarity 61 • Generator Functions, yield & Generator Expressions",
  description: "Produce values lazily with yield",
  concepts: ["generator functions", "yield", "generator expressions"],
  codeExample: `def countdown(n):
    while n > 0:
        yield n
        n -= 1
    yield "Liftoff!"

for value in countdown(3):
    print(value)

squares = (x * x for x in range(5))
print(list(squares))
print(sum(x for x in range(10) if x % 2 == 0))`,
  output: `3
2
1
Liftoff!
[0, 1, 4, 9, 16]
20`,
  algorithmExplanation: "A function containing yield becomes a generator function: calling it returns a generator object that produces values lazily, one at a time, pausing its execution at each yield and resuming right where it left off the next time a value is requested. A generator expression, written with parentheses instead of square brackets, works the same lazy way without needing a full function definition.",
  steps: [
    { line: 1, text: "countdown is a generator function -- because it contains yield, calling it doesn't run the function immediately; it returns a generator object instead." },
    { line: 2, text: "The loop runs as long as n is still positive." },
    { line: 3, text: "yield n pauses the function right here and hands out n, without losing any of the function's local state." },
    { line: 4, text: "Execution resumes from exactly this line the next time a value is requested, decrementing n." },
    { line: 5, text: "After the loop ends, one final value is yielded before the generator is exhausted." },
    { line: 7, text: "A for loop pulls values from the generator one at a time, running the function's body only as far as the next yield each time." },
    { line: 8, text: "Prints each value as it's produced -- 3, 2, 1, then finally the string." },
    { line: 10, text: "A generator expression -- the parenthesis version of a list comprehension -- builds values lazily, one at a time, instead of all at once." },
    { line: 11, text: "list() forces the generator to actually produce every value, collecting them into a real list." },
    { line: 12, text: "sum() consumes a generator expression directly, adding up only the even numbers from 0 through 9 without ever building a full list in memory." }
  ],
  challenge: {
    title: "Even Squares Generator",
    difficulty: "Intermediate",
    description: "Write a generator function even_squares(limit) that yields x * x for every even x from 0 up to (but not including) limit, then loop over even_squares(10) and print each value.",
    hint: "Use yield inside a for loop over range(limit), guarded by an if x % 2 == 0 check, instead of building and returning a list."
  }
},

{
  id: 844,
  title: "The Iterator Protocol -- __iter__, __next__ & StopIteration",
  category: "concept-clarity",
  tag: "Clarity 62 • The Iterator Protocol -- __iter__, __next__ & StopIteration",
  description: "Make an object usable in a for loop",
  concepts: ["iterator protocol","__iter__","__next__"],
  codeExample: `class Countdown:
    def __init__(self, start):
        self.current = start

    def __iter__(self):
        return self

    def __next__(self):
        if self.current <= 0:
            raise StopIteration
        value = self.current
        self.current -= 1
        return value

for number in Countdown(4):
    print(number)

it = iter(Countdown(2))
print(next(it))
print(next(it))
try:
    print(next(it))
except StopIteration:
    print("No more values")`,
  output: `4
3
2
1
2
1
No more values`,
  algorithmExplanation: "The iterator protocol is the pair of methods -- __iter__, which returns an iterator, and __next__, which produces one value at a time and raises StopIteration when there's nothing left -- that both for loops and the built-in next() function rely on behind the scenes. Writing these two methods by hand shows exactly what a generator function, using yield, is doing automatically under the hood.",
  steps: [
    { line: 1, text: "Countdown implements the iterator protocol itself, from scratch, instead of using yield." },
    { line: 2, text: "Stores the starting value as an instance attribute." },
    { line: 5, text: "__iter__ must return an object that has a __next__ method -- here, the object simply returns itself, since it implements __next__ directly." },
    { line: 8, text: "__next__ defines what happens each time the next value is requested." },
    { line: 9, text: "Checks whether the countdown has already reached zero." },
    { line: 10, text: "raise StopIteration is the required signal that tells any for loop, or next(), that there are no more values left." },
    { line: 11, text: "Saves the current value before it changes." },
    { line: 12, text: "Decrements current, so the next call produces a smaller value." },
    { line: 13, text: "Returns the value that was current before it was decremented." },
    { line: 15, text: "A for loop automatically calls __iter__ once, then __next__ repeatedly, stopping cleanly the moment StopIteration is raised." },
    { line: 18, text: "iter() explicitly calls __iter__ to get an iterator object, stored here to call next() on manually." },
    { line: 19, text: "next() manually calls __next__ once, pulling exactly one value." },
    { line: 20, text: "Calling next() again continues from where the previous call left off." },
    { line: 22, text: "A third call finds current is no longer greater than 0." },
    { line: 23, text: "Catches the StopIteration that __next__ raised, instead of letting it crash the program." },
    { line: 24, text: "Confirms the iterator is now exhausted." }
  ],
  challenge: {
    title: "Manual Range",
    difficulty: "Advanced",
    description: "Write a class EvenNumbers with __init__(self, limit) storing self.current = 0 and self.limit, an __iter__ returning self, and a __next__ that returns the next even number and raises StopIteration once self.current exceeds self.limit; use it in a for loop up to limit=10.",
    hint: "Inside __next__, check the stopping condition first, then compute and return the value, then advance self.current by 2 for next time."
  }
},

{
  id: 845,
  title: "Decorators",
  category: "concept-clarity",
  tag: "Clarity 63 • Decorators",
  description: "Wrap a function to extend its behaviour",
  concepts: ["decorators","@syntax","functools.wraps"],
  codeExample: `import functools

def shout(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        result = func(*args, **kwargs)
        return result.upper()
    return wrapper

@shout
def greet(name):
    return f"hello, {name}"

print(greet("mira"))
print(greet.__name__)

def repeat(times):
    def decorator(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            for _ in range(times):
                func(*args, **kwargs)
        return wrapper
    return decorator

@repeat(3)
def wave():
    print("wave!")

wave()`,
  output: `HELLO, MIRA
greet
wave!
wave!
wave!`,
  algorithmExplanation: "A decorator is a function that takes another function and returns a replacement for it, letting extra behavior wrap around the original without changing its own code; the @decorator syntax right above a function definition is shorthand for reassigning that function to the decorator's return value, and functools.wraps keeps the wrapped function's original name intact.",
  steps: [
    { line: 3, text: "shout is a decorator -- a function that takes another function and returns a new, wrapped version of it." },
    { line: 4, text: "functools.wraps(func) copies func's original name and docstring onto wrapper, so the wrapped function doesn't lose its identity." },
    { line: 5, text: "wrapper accepts any arguments, so it can stand in for any function shout is applied to." },
    { line: 6, text: "Calls the original function with whatever arguments were passed in." },
    { line: 7, text: "Modifies the result before returning it -- this is where the decorator's extra behavior actually happens." },
    { line: 8, text: "Returns the wrapper function itself, which will replace the original." },
    { line: 10, text: "@shout is shorthand for greet = shout(greet) -- applying the decorator right above the function definition." },
    { line: 11, text: "greet's plain, undecorated logic -- it has no idea it's being wrapped." },
    { line: 14, text: "Calling greet() now actually runs wrapper(), which calls the original greet() and then uppercases its result." },
    { line: 15, text: "Thanks to functools.wraps, greet.__name__ is still \"greet\", not \"wrapper\"." },
    { line: 17, text: "repeat(times) is a decorator factory -- a function that returns a decorator, letting the decorator itself be configured with an argument." },
    { line: 18, text: "decorator is the actual decorator, closed over the times value from the enclosing call." },
    { line: 20, text: "wrapper again accepts any arguments so it can wrap any function." },
    { line: 21, text: "Calls the original function times separate times." },
    { line: 26, text: "@repeat(3) first calls repeat(3), which returns decorator, and that decorator is then applied to wave -- so wave = repeat(3)(wave)." },
    { line: 27, text: "wave's own simple, undecorated behavior." },
    { line: 30, text: "Calling wave() now runs the wrapped version, printing \"wave!\" three times in a row." }
  ],
  challenge: {
    title: "Announce Decorator",
    difficulty: "Advanced",
    description: "Write a decorator called announce that prints \"Calling\" followed by the wrapped function's name before running it, and returns its result unchanged; apply @announce to a simple function add(a, b) that returns a + b, and call it once.",
    hint: "Inside wrapper, print the message using func.__name__ before calling func(*args, **kwargs), then return whatever that call produces."
  }
},

{
  id: 846,
  title: "functools.lru_cache & Memoization",
  category: "concept-clarity",
  tag: "Clarity 64 • functools.lru_cache & Memoization",
  description: "Cache results so work is never repeated",
  concepts: ["functools.lru_cache","memoization","recursion"],
  codeExample: `import functools

calls = 0

@functools.lru_cache(maxsize=None)
def fibonacci(n):
    global calls
    calls += 1
    if n < 2:
        return n
    return fibonacci(n - 1) + fibonacci(n - 2)

print(fibonacci(10))
print("Calls made:", calls)

print(fibonacci(10))
print("Calls made after cached call:", calls)

print(fibonacci.cache_info())`,
  output: `55
Calls made: 11
55
Calls made after cached call: 11
CacheInfo(hits=9, misses=11, maxsize=None, currsize=11)`,
  algorithmExplanation: "functools.lru_cache automatically memoizes a function: it remembers the result for every distinct set of arguments it has already been called with, and returns that cached result instantly instead of recomputing it, which turns a naive recursive Fibonacci function from exponential-time into linear-time, since every value from 0 through 10 only ever gets truly computed once.",
  steps: [
    { line: 1, text: "functools contains lru_cache, a built-in memoization decorator." },
    { line: 3, text: "calls tracks how many times the function body actually runs, to make the caching effect visible." },
    { line: 5, text: "@functools.lru_cache(maxsize=None) wraps fibonacci so any input it has already computed is returned instantly from a cache instead of being recomputed." },
    { line: 6, text: "A plain recursive Fibonacci function -- without caching, this would recompute the same values over and over." },
    { line: 8, text: "Increments the counter every time the real function body runs, which only happens on a cache miss." },
    { line: 9, text: "The base case for n less than 2." },
    { line: 11, text: "Recursively calls itself twice -- normally explosive, but lru_cache means each unique n is only ever actually computed once." },
    { line: 13, text: "The first call to fibonacci(10) computes every needed value from scratch and caches each one along the way." },
    { line: 14, text: "Shows how many times the function body actually ran to compute fibonacci(10) the first time." },
    { line: 16, text: "Calling fibonacci(10) again hits the cache immediately -- the whole recursive computation is skipped entirely." },
    { line: 17, text: "The call count is unchanged, proving the second call never re-ran the function body at all." },
    { line: 19, text: "cache_info() reports how many cache hits and misses have happened, plus the cache's size limit and current size." }
  ],
  challenge: {
    title: "Cached Factorial",
    difficulty: "Advanced",
    description: "Write a recursive function factorial(n) decorated with @functools.lru_cache(maxsize=None), call factorial(6) twice, and print factorial.cache_info() afterward to confirm the second call was served entirely from cache.",
    hint: "The function's own body only needs a simple recursive definition -- lru_cache handles all the remembering automatically once it's applied as a decorator."
  }
},

{
  id: 847,
  title: "Context Managers -- @contextmanager & with",
  category: "concept-clarity",
  tag: "Clarity 65 • Context Managers -- @contextmanager & with",
  description: "Guarantee setup and teardown with 'with'",
  concepts: ["context managers","@contextmanager","with statement"],
  codeExample: `from contextlib import contextmanager

@contextmanager
def timer_log(label):
    print(f"Starting {label}")
    try:
        yield label
    finally:
        print(f"Finished {label}")

with timer_log("data load") as name:
    print(f"Working on {name}")

class Resource:
    def __enter__(self):
        print("Resource opened")
        return self

    def __exit__(self, exc_type, exc_value, traceback):
        print("Resource closed")
        return False

with Resource() as r:
    print("Using resource")`,
  output: `Starting data load
Working on data load
Finished data load
Resource opened
Using resource
Resource closed`,
  algorithmExplanation: "A context manager guarantees some setup code runs before a with block and some cleanup code runs after it, no matter how the block exits; @contextmanager turns a single generator function -- with its yield marking the handoff point -- into a full context manager, while writing __enter__ and __exit__ directly on a class is the lower-level, more explicit way to get the exact same guarantee.",
  steps: [
    { line: 1, text: "contextmanager comes from the standard library's contextlib module, used to build a context manager from a plain function." },
    { line: 3, text: "@contextmanager turns the generator function below it into something usable in a with statement." },
    { line: 4, text: "timer_log is written as a generator function, using yield exactly once." },
    { line: 5, text: "Runs first, before control is handed to the with block's body." },
    { line: 6, text: "Wrapping the yield in try/finally guarantees the cleanup code still runs even if the with block's body raises an error." },
    { line: 7, text: "yield label pauses here and hands label to the with statement's as variable -- this is the point where the with block's own code actually runs." },
    { line: 9, text: "Runs after the with block finishes, whether it finished normally or via an exception -- this is the guaranteed cleanup step." },
    { line: 11, text: "The with statement calls timer_log(), running everything up to its yield, and binds the yielded value to name." },
    { line: 12, text: "This line is the body of the with block, running between the setup and cleanup code." },
    { line: 14, text: "Resource shows the other way to write a context manager: as a class with __enter__ and __exit__ methods, instead of a decorated generator function." },
    { line: 15, text: "__enter__ runs when the with block starts." },
    { line: 17, text: "Returning self makes this same object available as the with statement's as variable." },
    { line: 19, text: "__exit__ always runs when the with block ends, and receives details about any exception that occurred." },
    { line: 21, text: "Returning False means any exception that happened inside the block should still propagate normally, rather than being silently swallowed." },
    { line: 23, text: "Using Resource() in a with statement calls __enter__ automatically, then __exit__ automatically once the block ends." }
  ],
  challenge: {
    title: "Custom Logger Context",
    difficulty: "Advanced",
    description: "Using @contextmanager, write a function silence(label) that prints \"Entering\" followed by label before yielding nothing, and prints \"Exiting\" followed by label in a finally block afterward, then use it in a with silence(\"task\"): block whose body prints \"Doing work\".",
    hint: "The yield line can just say yield on its own with nothing after it if the with block doesn't need an as variable."
  }
},

{
  id: 848,
  title: "Type Hints -- Parameter & Return Annotations",
  category: "concept-clarity",
  tag: "Clarity 66 • Type Hints -- Parameter & Return Annotations",
  description: "Annotate parameters and return values",
  concepts: ["type hints","parameter annotations","return type annotations"],
  codeExample: `def add(a: int, b: int) -> int:
    return a + b

def greet(name: str, excited: bool = False) -> str:
    message = f"Hello, {name}"
    return message + "!" if excited else message

def average(numbers: list[float]) -> float:
    return sum(numbers) / len(numbers)

print(add(3, 4))
print(greet("Tom"))
print(greet("Tom", excited=True))
print(average([1.0, 2.0, 3.0, 4.0]))
print(add.__annotations__)`,
  output: `7
Hello, Tom
Hello, Tom!
2.5
{'a': <class 'int'>, 'b': <class 'int'>, 'return': <class 'int'>}`,
  algorithmExplanation: "Type hints -- written after a parameter name with a colon, and after -> for a return value -- document the expected types a function works with, but Python never actually enforces them at runtime; they exist purely to help readers, editors, and separate type-checking tools catch mistakes, and Python stores them automatically in a function's __annotations__ dictionary.",
  steps: [
    { line: 1, text: "a: int and b: int are parameter annotations, documenting the expected type of each argument; -> int is the return type annotation." },
    { line: 2, text: "Type hints are not enforced at runtime -- this still works exactly like a normal, unannotated function." },
    { line: 4, text: "excited: bool = False combines a type hint with a default value -- the hint comes first, then the default." },
    { line: 5, text: "Builds a greeting string." },
    { line: 6, text: "Returns one of two strings depending on excited, still matching the declared -> str return type." },
    { line: 8, text: "list[float] hints that numbers should be a list containing floats -- this is a parameterized generic type hint." },
    { line: 9, text: "Computes the average, matching the declared -> float return type." },
    { line: 11, text: "Calls add() normally -- type hints don't change how the function is called." },
    { line: 12, text: "Calls greet() using its default value for excited." },
    { line: 13, text: "Calls greet() again, passing excited explicitly as a keyword argument." },
    { line: 14, text: "Calls average() with a list of floats." },
    { line: 15, text: "__annotations__ is a dictionary Python builds automatically from a function's type hints, holding each parameter's expected type plus the return type under the key \"return\"." }
  ],
  challenge: {
    title: "Annotated Divider",
    difficulty: "Beginner",
    description: "Write a function divide(a: float, b: float) -> float that returns a / b, call it with two float arguments, then print divide.__annotations__ to see the resulting dictionary.",
    hint: "The annotation dictionary's keys will be \"a\", \"b\", and \"return\", each mapped to the float type."
  }
},

{
  id: 849,
  title: "@dataclass",
  category: "concept-clarity",
  tag: "Clarity 67 • @dataclass",
  description: "Generate a data class from its fields",
  concepts: ["@dataclass","auto-generated __init__","auto-generated __repr__"],
  codeExample: `from dataclasses import dataclass

@dataclass
class Point:
    x: int
    y: int

@dataclass
class Product:
    name: str
    price: float
    in_stock: bool = True

p1 = Point(3, 4)
p2 = Point(3, 4)
p3 = Point(5, 6)

print(p1)
print(p1 == p2)
print(p1 == p3)

item = Product("Mouse", 19.99)
print(item)`,
  output: `Point(x=3, y=4)
True
False
Product(name='Mouse', price=19.99, in_stock=True)`,
  algorithmExplanation: "@dataclass reads a class's type-annotated fields and automatically generates the boilerplate methods -- __init__ to set them all as attributes, __repr__ to print them all in a clean, readable format, and __eq__ to compare two instances field by field -- that would otherwise need to be written by hand every time.",
  steps: [
    { line: 1, text: "dataclass comes from the standard library's dataclasses module." },
    { line: 3, text: "@dataclass automatically generates several methods -- including __init__, __repr__, and __eq__ -- based on the class's annotated fields, so they never need to be written by hand." },
    { line: 4, text: "Point declares its fields with type annotations instead of writing a manual __init__." },
    { line: 5, text: "x is a required field of type int." },
    { line: 6, text: "y is a second required field." },
    { line: 9, text: "Product is a second, independent dataclass." },
    { line: 10, text: "name is a required string field." },
    { line: 11, text: "price is a required float field." },
    { line: 12, text: "in_stock has a default value, making it optional when creating a Product." },
    { line: 14, text: "Creates a Point using the automatically generated __init__, just by passing the field values positionally." },
    { line: 15, text: "Creates a second Point with the same field values as p1." },
    { line: 16, text: "Creates a third Point with different values." },
    { line: 18, text: "Printing p1 uses the automatically generated __repr__, which shows the class name and every field's value -- no __str__ or __repr__ was written by hand." },
    { line: 19, text: "The automatically generated __eq__ compares two dataclass instances field by field, so p1 == p2 is True even though they're different objects, since every field matches." },
    { line: 20, text: "p1 == p3 is False, since their field values differ." },
    { line: 22, text: "Creates a Product, relying on in_stock's default value since it wasn't provided." },
    { line: 23, text: "The generated __repr__ shows every field, including the one that used its default." }
  ],
  challenge: {
    title: "Dataclass Inventory",
    difficulty: "Intermediate",
    description: "Define a dataclass Item with fields name: str, quantity: int, and price: float, create two Item instances with identical values, and print both the object itself and whether the two instances are equal.",
    hint: "Just declare the annotated fields under @dataclass -- no __init__ needs to be written, and == will already compare every field automatically."
  }
},

{
  id: 850,
  title: "The re Module -- findall, search, sub & match",
  category: "concept-clarity",
  tag: "Clarity 68 • The re Module -- findall, search, sub & match",
  description: "Find and replace text with patterns",
  concepts: ["re module","re.findall()","re.search()"],
  codeExample: `import re

text = "Contact us at support@algopath.com or sales@algopath.com"

emails = re.findall(r"[\\w.]+@[\\w.]+", text)
print(emails)

match = re.search(r"\\d+", "Order number: 4821")
print(match.group())

cleaned = re.sub(r"\\s+", " ", "too    many     spaces")
print(cleaned)

result = re.match(r"Hello", "Hello, world")
print(result is not None)

result2 = re.match(r"world", "Hello, world")
print(result2 is not None)`,
  output: `['support@algopath.com', 'sales@algopath.com']
4821
too many spaces
True
False`,
  algorithmExplanation: "The re module works with regular expressions -- pattern-matching rules for text. re.findall() collects every match in a string, re.search() finds the first match anywhere in a string, re.sub() replaces every match with something else, and re.match() only checks for a match anchored at the very start of the string, returning None if the start doesn't fit the pattern even when a match exists further along.",
  steps: [
    { line: 1, text: "re is Python's standard library module for regular expressions." },
    { line: 3, text: "text contains two email addresses embedded in a normal sentence." },
    { line: 5, text: "re.findall() scans the whole string and returns every non-overlapping match of the pattern as a list." },
    { line: 6, text: "Both email addresses were found and returned in the order they appear." },
    { line: 8, text: "re.search() scans a string and returns a match object for the first occurrence anywhere in it, or None if there isn't one." },
    { line: 9, text: ".group() pulls the actual matched text out of the match object." },
    { line: 11, text: "re.sub() replaces every match of a pattern with a replacement string, here collapsing any run of whitespace down to a single space." },
    { line: 12, text: "Shows the cleaned-up string with consistent single spaces." },
    { line: 14, text: "re.match() only checks for a match starting at the very beginning of the string, unlike search()." },
    { line: 15, text: "Since the string does start with \"Hello\", a match object is returned instead of None." },
    { line: 17, text: "\"world\" does not appear at the very start of the string, even though it does appear later." },
    { line: 18, text: "re.match() returns None here, since match() only looks at the very start of the string, ignoring whatever comes later." }
  ],
  challenge: {
    title: "Phone Number Finder",
    difficulty: "Intermediate",
    description: "Given text = \"Call 555-1234 or 555-5678\", use re.findall() with the pattern r\"\\d{3}-\\d{4}\" to extract both phone numbers as a list and print it.",
    hint: "\\d{3}-\\d{4} matches exactly three digits, a hyphen, then exactly four digits -- the same shape as both numbers in the text."
  }
},

{
  id: 851,
  title: "The json Module -- dumps() & loads()",
  category: "concept-clarity",
  tag: "Clarity 69 • The json Module -- dumps() & loads()",
  description: "Convert between Python objects and JSON",
  concepts: ["json module","json.dumps()","json.loads()"],
  codeExample: `import json

user = {
    "name": "Priya",
    "age": 29,
    "skills": ["Python", "SQL"],
    "active": True
}

json_text = json.dumps(user, indent=2)
print(json_text)

parsed = json.loads(json_text)
print(type(parsed))
print(parsed["name"], "-", parsed["skills"][0])`,
  output: `{
  "name": "Priya",
  "age": 29,
  "skills": [
    "Python",
    "SQL"
  ],
  "active": true
}
<class 'dict'>
Priya - Python`,
  algorithmExplanation: "json.dumps() serializes a Python object into a JSON-formatted string, translating Python's True/False and other types into JSON's own syntax along the way; json.loads() does the reverse, parsing a JSON string back into native Python objects like dicts, lists, strings, numbers, and bools.",
  steps: [
    { line: 1, text: "import json brings in the standard library module for converting between Python objects and JSON text." },
    { line: 3, text: "user is a plain dictionary mixing several different value types." },
    { line: 4, text: "\"name\" maps to a string." },
    { line: 5, text: "\"age\" maps to an int." },
    { line: 6, text: "\"skills\" maps to a list of strings." },
    { line: 7, text: "\"active\" maps to a bool." },
    { line: 10, text: "json.dumps() turns the dict into a JSON string; indent=2 pretty-prints it with two-space indentation." },
    { line: 11, text: "Prints the JSON text -- notice True became the lowercase true, since JSON has no capitalized booleans." },
    { line: 13, text: "json.loads() parses a JSON string back into native Python objects." },
    { line: 14, text: "parsed is an ordinary dict again, not some special JSON-only type." },
    { line: 15, text: "Values inside parsed are read exactly like any normal dict and list." }
  ],
  challenge: {
    title: "Round-Trip a List",
    difficulty: "Intermediate",
    description: "Given scores = [95, 88, 76], use json.dumps() to convert it to a JSON string and print it, then use json.loads() to parse that string back into a list and print whether it equals the original.",
    hint: "json.dumps() on a list produces text like \"[95, 88, 76]\", and json.loads() turns that text straight back into a Python list."
  }
},

{
  id: 852,
  title: "The csv Module -- writer, reader & DictReader",
  category: "concept-clarity",
  tag: "Clarity 70 • The csv Module -- writer, reader & DictReader",
  description: "Read and write CSV rows and dictionaries",
  concepts: ["csv module","csv.writer()","csv.reader()"],
  codeExample: `import csv
import io

buffer = io.StringIO()
writer = csv.writer(buffer)
writer.writerow(["name", "score"])
writer.writerow(["Ana", 91])
writer.writerow(["Ben", 85])

csv_text = buffer.getvalue()
print(csv_text)

reader = csv.reader(io.StringIO(csv_text))
for row in reader:
    print(row)

dict_reader = csv.DictReader(io.StringIO(csv_text))
for row in dict_reader:
    print(row["name"], "scored", row["score"])`,
  output: `name,score
Ana,91
Ben,85

['name', 'score']
['Ana', '91']
['Ben', '85']
Ana scored 91
Ben scored 85`,
  algorithmExplanation: "csv.writer() turns rows of Python values into properly formatted, comma-separated text; csv.reader() reads that text back as a list of string fields per row; csv.DictReader() does the same but uses the first row as field names, so each row comes back as a dictionary instead of a plain list.",
  steps: [
    { line: 1, text: "import csv brings in the standard library module for reading and writing CSV data." },
    { line: 2, text: "import io is used here so the example can write to an in-memory buffer instead of a real file." },
    { line: 4, text: "io.StringIO() creates an in-memory text stream that behaves like an open file." },
    { line: 5, text: "csv.writer() wraps the buffer so rows can be written to it in CSV format." },
    { line: 6, text: "writerow() writes the header row." },
    { line: 7, text: "writerow() writes the first data row." },
    { line: 8, text: "writerow() writes the second data row." },
    { line: 10, text: "getvalue() reads back everything written to the buffer so far, as one string." },
    { line: 11, text: "Prints the raw CSV text, with its commas and newlines exactly as csv.writer() produced them." },
    { line: 13, text: "csv.reader() reads CSV text back out, row by row." },
    { line: 15, text: "Every row from csv.reader() comes back as a plain list of strings." },
    { line: 17, text: "csv.DictReader() reads the same text but uses its first row as field names." },
    { line: 19, text: "Every row from DictReader() comes back as a dict, so a field is read by name instead of position." }
  ],
  challenge: {
    title: "Two-Column Report",
    difficulty: "Intermediate",
    description: "Using csv.writer() on an io.StringIO() buffer, write a header row of item and qty followed by one data row of Apples and 12, then read the text back with csv.DictReader() and print the item and qty fields from that row.",
    hint: "getvalue() on the StringIO buffer gives you the CSV text to feed into a fresh io.StringIO() for reading."
  }
},

{
  id: 853,
  title: "urllib.parse -- Building a Query String",
  category: "concept-clarity",
  tag: "Clarity 71 • urllib.parse -- Building a Query String",
  description: "Build and parse a URL query string",
  concepts: ["urllib.parse","urlencode()","urlparse()"],
  codeExample: `from urllib.parse import urlencode, urlparse, parse_qs

params = {"q": "python tutorials", "page": 2, "sort": "relevance"}
query_string = urlencode(params)
print(query_string)

base_url = "https://api.example.com/search"
full_url = f"{base_url}?{query_string}"
print(full_url)

parsed = urlparse(full_url)
print(parsed.scheme, parsed.netloc, parsed.path)
print(parse_qs(parsed.query))`,
  output: `q=python+tutorials&page=2&sort=relevance
https://api.example.com/search?q=python+tutorials&page=2&sort=relevance
https api.example.com /search
{'q': ['python tutorials'], 'page': ['2'], 'sort': ['relevance']}`,
  algorithmExplanation: "urlencode() converts a dictionary of parameters into a properly escaped query string (spaces become +, keys are joined to values with =, and pairs are joined with &); urlparse() splits a full URL into its pieces like scheme, host, and path, and parse_qs() turns a query string back into a dictionary of lists of values.",
  steps: [
    { line: 1, text: "urlencode, urlparse, and parse_qs come from urllib.parse, the standard library module for building and taking apart URLs." },
    { line: 3, text: "params holds the query parameters as a plain dict, mixing a string, an int, and another string." },
    { line: 4, text: "urlencode() turns the dict into a single, properly escaped query string." },
    { line: 5, text: "Prints the query string -- note the space in \"python tutorials\" became a +." },
    { line: 7, text: "base_url is the URL without any query parameters yet." },
    { line: 8, text: "An f-string attaches a ? and the query string onto the base URL to build the full request URL." },
    { line: 9, text: "Prints the complete URL, ready to be sent as an actual request." },
    { line: 11, text: "urlparse() splits a URL into named pieces like scheme, netloc, path, and query." },
    { line: 12, text: "Prints three of those pieces -- the protocol, the host, and the path." },
    { line: 13, text: "parse_qs() turns the query string back into a dict, mapping each key to a list of its values." }
  ],
  challenge: {
    title: "Search URL Builder",
    difficulty: "Intermediate",
    description: "Given params = {\"query\": \"laptops\", \"limit\": 5}, use urlencode() to build a query string, then build and print a full URL by combining it with base_url = \"https://shop.example.com/items\".",
    hint: "The full URL is just f\"{base_url}?{query_string}\", the same pattern this level uses."
  }
},

{
  id: 854,
  title: "sqlite3 -- CREATE TABLE, INSERT & SELECT",
  category: "concept-clarity",
  tag: "Clarity 72 • sqlite3 -- CREATE TABLE, INSERT & SELECT",
  description: "Create, insert and query a SQL table",
  concepts: ["sqlite3 module","in-memory database","parameterized queries"],
  codeExample: `import sqlite3

conn = sqlite3.connect(":memory:")
cursor = conn.cursor()

cursor.execute("""
    CREATE TABLE products (
        id INTEGER PRIMARY KEY,
        name TEXT,
        price REAL
    )
""")

items = [("Keyboard", 49.99), ("Mouse", 19.99), ("Monitor", 199.99)]
cursor.executemany("INSERT INTO products (name, price) VALUES (?, ?)", items)
conn.commit()

cursor.execute("SELECT name, price FROM products ORDER BY price DESC")
for row in cursor.fetchall():
    print(row)

cursor.execute("SELECT AVG(price) FROM products")
print(round(cursor.fetchone()[0], 2))

conn.close()`,
  output: `('Monitor', 199.99)
('Keyboard', 49.99)
('Mouse', 19.99)
89.99`,
  algorithmExplanation: "sqlite3.connect(\":memory:\") opens a temporary SQLite database that exists only in RAM and disappears once the connection closes; executemany() with ? placeholders safely inserts multiple rows without building SQL strings by hand, and a normal SELECT with ORDER BY or an aggregate function like AVG() reads the data back sorted or summarized.",
  steps: [
    { line: 1, text: "import sqlite3 brings in Python's built-in SQL database module." },
    { line: 3, text: "connect(\":memory:\") opens a SQLite database that lives entirely in memory, with no file on disk." },
    { line: 4, text: "cursor() creates a cursor object used to run SQL commands and fetch results." },
    { line: 6, text: "execute() runs a CREATE TABLE statement defining the products table's columns." },
    { line: 14, text: "items is a plain list of tuples, one per row to insert." },
    { line: 15, text: "executemany() runs the INSERT statement once per tuple in items; the ? placeholders are filled in safely, avoiding SQL injection." },
    { line: 16, text: "commit() saves the inserted rows." },
    { line: 18, text: "Runs a SELECT with ORDER BY to read every row back sorted by price, highest first." },
    { line: 19, text: "fetchall() returns every matching row as a list of tuples; the loop prints each one." },
    { line: 22, text: "Runs a SELECT using the AVG() aggregate function to compute the mean price directly in SQL." },
    { line: 23, text: "fetchone() grabs that single aggregate result, rounded to two decimal places for display." },
    { line: 25, text: "close() ends the connection, discarding the in-memory database." }
  ],
  challenge: {
    title: "Cheapest Item",
    difficulty: "Advanced",
    description: "Using the same products table and data as this level, write and run a SELECT that orders by price ascending and print just the first row returned, to find the cheapest product.",
    hint: "ORDER BY price ASC sorts from lowest to highest, so fetchone() right after it gives you the cheapest row."
  }
},

{
  id: 855,
  title: "hashlib & secrets",
  category: "concept-clarity",
  tag: "Clarity 73 • hashlib & secrets",
  description: "Hash data and generate secure tokens",
  concepts: ["hashlib module","sha256","secrets module"],
  codeExample: `import hashlib
import secrets

password = "correct horse battery staple"
hashed = hashlib.sha256(password.encode()).hexdigest()
print(hashed)

hashed_again = hashlib.sha256(password.encode()).hexdigest()
print(hashed == hashed_again)

token = secrets.token_hex(8)
print(len(token))

choice = secrets.choice(["red", "green", "blue"])
print(choice in ["red", "green", "blue"])`,
  output: `c4bbcb1fbec99d65bf59d85c8cb62ee2db963f0fe106f483d9afa73bd4e39a8a
True
16
True`,
  algorithmExplanation: "hashlib.sha256() takes any input and produces a fixed-length 64-character hex digest that is always identical for identical input, which is why hashing is useful for verifying data without storing the original; the secrets module generates cryptographically strong random values -- token_hex() for random tokens and choice() for picking randomly from a sequence -- suitable for things like passwords and session ids, unlike the ordinary random module.",
  steps: [
    { line: 1, text: "import hashlib brings in the module for cryptographic hash functions like SHA-256." },
    { line: 2, text: "import secrets brings in the module for generating cryptographically strong random values." },
    { line: 4, text: "password is the plain text being hashed." },
    { line: 5, text: "sha256() needs bytes, so .encode() converts the string first; hexdigest() returns the hash as a readable hex string." },
    { line: 6, text: "Prints the 64-character digest." },
    { line: 8, text: "Hashing the exact same password again produces the exact same digest." },
    { line: 9, text: "Confirms the two digests are identical -- hashing is deterministic." },
    { line: 11, text: "token_hex(8) generates a random token from 8 random bytes, shown as hex." },
    { line: 12, text: "Each byte becomes two hex characters, so an 8-byte token is 16 characters long." },
    { line: 14, text: "secrets.choice() picks one item at random from a sequence, using a cryptographically strong source of randomness." },
    { line: 15, text: "Confirms the random choice is one of the three original options." }
  ],
  challenge: {
    title: "Digest Comparison",
    difficulty: "Intermediate",
    description: "Hash the two different strings password123 and password124 with hashlib.sha256().hexdigest(), then print whether the resulting digests are equal, to see how a tiny input change produces a completely different hash.",
    hint: "Even a one-character difference in the input produces a wildly different SHA-256 digest -- that's called the avalanche effect."
  }
},

{
  id: 856,
  title: "collections -- defaultdict, Counter & deque",
  category: "concept-clarity",
  tag: "Clarity 74 • collections -- defaultdict, Counter & deque",
  description: "Reach for a purpose-built collection",
  concepts: ["collections module","defaultdict","Counter"],
  codeExample: `from collections import defaultdict, Counter, deque

groups = defaultdict(list)
for name, team in [("Ann", "Red"), ("Bo", "Blue"), ("Cid", "Red")]:
    groups[team].append(name)
print(dict(groups))

votes = Counter(["cat", "dog", "cat", "cat", "dog", "bird"])
print(votes)
print(votes.most_common(2))

queue = deque([1, 2, 3])
queue.append(4)
queue.appendleft(0)
print(queue)
queue.pop()
queue.popleft()
print(queue)`,
  output: `{'Red': ['Ann', 'Cid'], 'Blue': ['Bo']}
Counter({'cat': 3, 'dog': 2, 'bird': 1})
[('cat', 3), ('dog', 2)]
deque([0, 1, 2, 3, 4])
deque([1, 2, 3])`,
  algorithmExplanation: "defaultdict automatically creates a default value (here, an empty list) the first time a new key is used, avoiding manual key-existence checks; Counter is a dict subclass built specifically for counting hashable items and offers most_common() to rank them; deque is a double-ended queue that supports fast appends and pops from both its left and right ends, unlike a plain list.",
  steps: [
    { line: 1, text: "defaultdict, Counter, and deque all come from the standard library's collections module." },
    { line: 3, text: "defaultdict(list) creates a dict where any missing key automatically gets an empty list as its value." },
    { line: 4, text: "Loops over a list of (name, team) tuples." },
    { line: 5, text: "groups[team] works even the first time a team is seen, since defaultdict supplies the empty list automatically." },
    { line: 6, text: "Converting to a plain dict() for printing shows each team mapped to its list of members." },
    { line: 8, text: "Counter counts how many times each item appears in the list." },
    { line: 9, text: "Printing a Counter shows each item with its count." },
    { line: 10, text: "most_common(2) returns the two most frequent items as (item, count) tuples, highest first." },
    { line: 12, text: "deque([1, 2, 3]) creates a double-ended queue starting with three items." },
    { line: 13, text: "append() adds an item to the right end." },
    { line: 14, text: "appendleft() adds an item to the left end." },
    { line: 15, text: "Prints the deque after both additions." },
    { line: 16, text: "pop() removes and discards an item from the right end." },
    { line: 17, text: "popleft() removes and discards an item from the left end." },
    { line: 18, text: "Prints the deque after both removals." }
  ],
  challenge: {
    title: "Word Tally",
    difficulty: "Intermediate",
    description: "Given words = [\"go\", \"stop\", \"go\", \"go\", \"stop\"], build a Counter from the list and print both the Counter itself and its single most common word using most_common(1).",
    hint: "Counter(words) does all the counting in one step -- most_common(1) then returns a list with just the top entry."
  }
},

{
  id: 857,
  title: "threading -- Thread & Lock",
  category: "concept-clarity",
  tag: "Clarity 75 • threading -- Thread & Lock",
  description: "Run work on threads without a data race",
  concepts: ["threading module","threading.Thread","threading.Lock"],
  codeExample: `import threading

counter = 0
lock = threading.Lock()

def increment(amount):
    global counter
    for _ in range(amount):
        with lock:
            counter += 1

threads = [threading.Thread(target=increment, args=(1000,)) for _ in range(4)]

for t in threads:
    t.start()

for t in threads:
    t.join()

print("Final counter:", counter)`,
  output: `Final counter: 4000`,
  algorithmExplanation: "threading.Thread runs a function concurrently on a separate thread once start() is called; because all four threads modify the same counter variable, a threading.Lock is used to ensure only one thread can execute counter += 1 at a time, preventing lost updates; join() blocks the main program until a thread has fully finished, which is what makes the final printed count reliable and reproducible.",
  steps: [
    { line: 1, text: "import threading brings in the standard library module for running functions concurrently on separate threads." },
    { line: 3, text: "counter starts at zero and is shared by every thread." },
    { line: 4, text: "threading.Lock() creates a lock used to protect counter from being updated by two threads at once." },
    { line: 6, text: "increment() is the function each thread will run." },
    { line: 7, text: "global counter lets the function modify the counter defined outside it." },
    { line: 9, text: "with lock: only one thread at a time can be inside this block." },
    { line: 10, text: "counter += 1 is safe here because the lock prevents another thread from reading counter at the same moment." },
    { line: 12, text: "Builds a list of four Thread objects, each set to run increment(1000) once started." },
    { line: 15, text: "start() begins running each thread's target function concurrently." },
    { line: 18, text: "join() waits for each thread to completely finish before moving on." },
    { line: 20, text: "Printing happens only after every thread has finished, so the total is always exactly 4000, with no counted updates lost." }
  ],
  challenge: {
    title: "Two-Thread Total",
    difficulty: "Advanced",
    description: "Using a shared total = 0, a threading.Lock, and a function that adds 1 to total 500 times inside the lock, start two threads running that function, join both, then print the final total.",
    hint: "Without the lock, two threads reading and writing total at the same moment can overwrite each other's updates and lose counts."
  }
},

{
  id: 858,
  title: "concurrent.futures -- ThreadPoolExecutor & map()",
  category: "concept-clarity",
  tag: "Clarity 76 • concurrent.futures -- ThreadPoolExecutor & map()",
  description: "Run a pool of workers over an iterable",
  concepts: ["concurrent.futures", "ThreadPoolExecutor", "executor.map()"],
  codeExample: `from concurrent.futures import ThreadPoolExecutor

def square(n):
    return n * n

numbers = [1, 2, 3, 4, 5]

with ThreadPoolExecutor(max_workers=3) as executor:
    results = list(executor.map(square, numbers))

print(results)
print(sum(results))`,
  output: `[1, 4, 9, 16, 25]
55`,
  algorithmExplanation: "ThreadPoolExecutor manages a fixed pool of worker threads; executor.map() applies a function to every item in an iterable across that pool and returns the results in the original input order, regardless of which worker finished first, which makes it a simpler alternative to manually creating and joining individual Thread objects.",
  steps: [
    { line: 1, text: "ThreadPoolExecutor comes from the standard library's concurrent.futures module." },
    { line: 3, text: "square() is the function that will run concurrently on each number." },
    { line: 6, text: "numbers is the list of inputs to process." },
    { line: 8, text: "The with statement creates a pool of up to 3 worker threads and automatically shuts it down when the block ends." },
    { line: 9, text: "executor.map() runs square() across every item in numbers using the pool, and list() collects the results in the original input order." },
    { line: 11, text: "Prints the squared results, in the same order as numbers." },
    { line: 12, text: "Sums all the squared results." }
  ],
  challenge: {
    title: "Parallel Uppercasing",
    difficulty: "Intermediate",
    description: "Given words = [\"go\", \"team\", \"win\"], use a ThreadPoolExecutor with executor.map() and str.upper to convert every word to uppercase concurrently, then print the resulting list.",
    hint: "executor.map(str.upper, words) works directly -- str.upper doesn't need a separate wrapper function."
  }
},

{
  id: 859,
  title: "asyncio -- async, await & gather",
  category: "concept-clarity",
  tag: "Clarity 77 • asyncio -- async, await & gather",
  description: "Run tasks concurrently with async and await",
  concepts: ["asyncio module","async def","await"],
  codeExample: `import asyncio

async def fetch_data(name, delay):
    await asyncio.sleep(delay)
    return f"{name} done"

async def main():
    results = await asyncio.gather(
        fetch_data("task1", 0.02),
        fetch_data("task2", 0.01),
        fetch_data("task3", 0.03)
    )
    for r in results:
        print(r)

asyncio.run(main())`,
  output: `task1 done
task2 done
task3 done`,
  algorithmExplanation: "async def defines a coroutine -- a function that can pause at await points, like asyncio.sleep(), and let other coroutines run during that pause instead of blocking the whole program; asyncio.gather() runs several coroutines concurrently and waits for all of them, returning their results in the same order they were passed in, no matter which one finished first; asyncio.run() starts the whole async program from ordinary, non-async code.",
  steps: [
    { line: 1, text: "import asyncio brings in Python's standard library module for asynchronous programming." },
    { line: 3, text: "async def marks fetch_data as a coroutine function." },
    { line: 4, text: "await asyncio.sleep(delay) pauses this coroutine for delay seconds, letting other coroutines run in the meantime, without blocking the whole program." },
    { line: 5, text: "Returns a result string once the pause is over." },
    { line: 7, text: "main() is also a coroutine, since it uses await inside itself." },
    { line: 8, text: "asyncio.gather() schedules all three fetch_data() calls to run concurrently." },
    { line: 9, text: "task1 sleeps for a middle-length delay, but gather() still returns results in call order, not completion order." },
    { line: 13, text: "Loops over results in their original order -- task1, task2, task3 -- regardless of which coroutine actually finished first." },
    { line: 14, text: "Prints each result." },
    { line: 16, text: "asyncio.run() creates an event loop, runs main() to completion, and closes the loop -- the standard way to start an async program." }
  ],
  challenge: {
    title: "Two Concurrent Waits",
    difficulty: "Advanced",
    description: "Write an async function wait_and_label(label, delay) that awaits asyncio.sleep(delay) and returns label, then use asyncio.gather() inside an async main() to run it for two different labels and short delays concurrently, printing both results in order.",
    hint: "asyncio.run(main()) is what actually starts everything -- an async function's body never runs just by calling it without await or asyncio.run()."
  }
},

{
  id: 860,
  title: "__name__, sys.argv & sys.executable",
  category: "concept-clarity",
  tag: "Clarity 78 • __name__, sys.argv & sys.executable",
  description: "Tell an imported module from a run script",
  concepts: ["__name__","__main__","sys.argv"],
  codeExample: `import sys

sys.argv = ["process_data.py", "input.csv", "--verbose"]

print("Script name:", sys.argv[0])
print("Arguments:", sys.argv[1:])
print("Total argv items:", len(sys.argv))

if __name__ == "__main__":
    print("Running directly as the main program")
else:
    print("Imported as a module, not run directly")

print("sys.executable is set:", len(sys.executable) > 0)`,
  output: `Script name: process_data.py
Arguments: ['input.csv', '--verbose']
Total argv items: 3
Running directly as the main program
sys.executable is set: True`,
  algorithmExplanation: "Python sets a module's __name__ to the string __main__ only when that file is run directly, which is why if __name__ == \"__main__\": is the standard way to write code that runs when a script is executed but not when it's imported elsewhere; sys.argv is a list holding the script's name followed by any command-line arguments it was given; sys.executable holds the file path to the Python interpreter currently running the program.",
  steps: [
    { line: 1, text: "import sys brings in the module that exposes interpreter and command-line details." },
    { line: 3, text: "sys.argv is normally filled in from the real command line; it's set manually here so the example is fully self-contained and reproducible." },
    { line: 5, text: "sys.argv[0] is always the script's own name." },
    { line: 6, text: "sys.argv[1:] is every argument after the script name." },
    { line: 7, text: "len(sys.argv) counts the script name plus its two arguments." },
    { line: 9, text: "__name__ equals \"__main__\" only when this file is the one that was run directly, not when it's imported by another file." },
    { line: 10, text: "Since this file is running directly, this branch executes." },
    { line: 12, text: "This branch would run instead if the file had been imported as a module." },
    { line: 14, text: "sys.executable holds the full path to the running Python interpreter -- always a non-empty string." }
  ],
  challenge: {
    title: "Argument Counter",
    difficulty: "Beginner",
    description: "Set sys.argv to a list holding a script name plus one extra flag argument by hand, then print len(sys.argv) and whether that flag appears in sys.argv[1:] using in.",
    hint: "sys.argv[0] is always the script name -- the real arguments start at index 1."
  }
},

{
  id: 861,
  title: "Virtual Environments -- sys.prefix & importlib.metadata",
  category: "concept-clarity",
  tag: "Clarity 79 • Virtual Environments -- sys.prefix & importlib.metadata",
  description: "Isolate a project's dependencies",
  concepts: ["virtual environments","sys.prefix","sys.base_prefix"],
  codeExample: `import sys
import importlib.metadata

def in_virtual_env():
    return sys.prefix != sys.base_prefix

print("Inside a virtual environment:", in_virtual_env())
print("sys.prefix == sys.base_prefix:", sys.prefix == sys.base_prefix)

dist = importlib.metadata.distribution("pip")
print("Package name:", dist.metadata["Name"])
print("Has a version string:", len(dist.version) > 0)`,
  output: `Inside a virtual environment: False
sys.prefix == sys.base_prefix: True
Package name: pip
Has a version string: True`,
  algorithmExplanation: "Outside a virtual environment, sys.prefix and sys.base_prefix point to the same interpreter installation, so they're equal, as in this run; inside a virtual environment, sys.prefix would instead point to the venv's own isolated folder while sys.base_prefix still points to the original interpreter that created it, making the two different -- this comparison is the standard, reliable way to detect a venv from within Python itself. Separately, importlib.metadata reads the installed package metadata (name, version, and more) that pip records for every installed package, without needing to import that package's code at all.",
  steps: [
    { line: 1, text: "import sys gives access to the interpreter's prefix paths." },
    { line: 2, text: "importlib.metadata is the standard library module for reading installed package metadata." },
    { line: 4, text: "in_virtual_env() defines the actual check as a small function." },
    { line: 5, text: "sys.prefix and sys.base_prefix are equal outside a venv, and different inside one -- that difference is what this line tests." },
    { line: 7, text: "Prints whether this specific run is happening inside a virtual environment." },
    { line: 8, text: "Prints the same underlying comparison directly, as a plain boolean." },
    { line: 10, text: "importlib.metadata.distribution() looks up a specific installed package's metadata by name." },
    { line: 11, text: "metadata[\"Name\"] reads the package's registered name straight out of that metadata." },
    { line: 12, text: "version is also part of the package's metadata; every real installed package has a non-empty version string." }
  ],
  challenge: {
    title: "Venv Self-Check",
    difficulty: "Intermediate",
    description: "Write a one-line expression that evaluates to True inside a virtual environment and False outside one, using only sys.prefix and sys.base_prefix, then print it.",
    hint: "sys.prefix != sys.base_prefix is exactly that check -- no extra imports or logic needed."
  }
},

{
  id: 862,
  title: "Packages & __init__.py",
  category: "concept-clarity",
  tag: "Clarity 80 • Packages & __init__.py",
  description: "Split code across an importable package",
  concepts: ["packages","__init__.py","submodules"],
  codeExample: `# A real Python package has this kind of file structure on disk:
#
# mypackage/
#   __init__.py    -- makes "mypackage" importable as a package
#   shapes.py       -- becomes the mypackage.shapes submodule
#   utils.py         -- becomes the mypackage.utils submodule
#
# __init__.py can be empty, or it can run setup code and control
# what "from mypackage import *" exposes.

# The standard library ships real packages built the same way.
# "os" is a package, and "path" is one of its submodules.
import os.path
filepath = "mypackage/shapes.py"
print(os.path.basename(filepath))
print(os.path.dirname(filepath))

# "collections" is a package too; "abc" is a submodule inside it.
from collections.abc import Iterable, Mapping
print(isinstance([1, 2, 3], Iterable))
print(isinstance({"a": 1}, Mapping))
print(isinstance("text", Iterable))`,
  output: `shapes.py
mypackage
True
True
True`,
  algorithmExplanation: "A package is just a folder containing an __init__.py file, which is what tells Python to treat that folder as an importable package rather than a plain directory; files inside it become submodules, reached with dotted names like mypackage.shapes. The standard library itself is full of real packages built this way -- os.path is the path submodule inside the os package, and collections.abc is the abc submodule inside the collections package -- so importing them demonstrates the exact same package/submodule structure a custom project would use.",
  steps: [
    { line: 1, text: "This comment block describes the on-disk folder structure a real package named mypackage would have." },
    { line: 4, text: "__init__.py is the file that makes a folder importable as a package in the first place." },
    { line: 5, text: "shapes.py inside the folder becomes reachable as mypackage.shapes once imported." },
    { line: 6, text: "utils.py becomes reachable as mypackage.utils the same way." },
    { line: 13, text: "import os.path imports path, a real submodule that lives inside the real os package." },
    { line: 14, text: "filepath is a plain string standing in for a path inside an imaginary package folder." },
    { line: 15, text: "os.path.basename() -- a function from that submodule -- extracts the filename part." },
    { line: 16, text: "os.path.dirname() extracts the folder part, showing mypackage as the containing folder." },
    { line: 19, text: "from collections.abc import Iterable, Mapping imports two classes from abc, a submodule inside the collections package." },
    { line: 20, text: "isinstance() against Iterable checks whether a list supports iteration -- it does." },
    { line: 21, text: "A dict is also a Mapping, since it stores key-to-value associations." },
    { line: 22, text: "A string is Iterable too, since it can be looped over character by character." }
  ],
  challenge: {
    title: "Submodule Import",
    difficulty: "Intermediate",
    description: "Import OrderedDict using from collections import OrderedDict (a class living directly in the collections package) and separately import collections.abc, then print both collections.abc and an OrderedDict instance to see a package and one of its submodules used together.",
    hint: "collections is the package; abc is one submodule inside it, reached with a dot, exactly like os.path is a submodule inside os."
  }
},

{
  id: 863,
  title: "logging & Docstrings",
  category: "concept-clarity",
  tag: "Clarity 81 • logging & Docstrings",
  description: "Log events and document your functions",
  concepts: ["logging module","logging.basicConfig()","logging levels"],
  codeExample: `import logging
import sys

logging.basicConfig(level=logging.INFO, stream=sys.stdout, format="%(levelname)s: %(message)s")

def calculate_area(radius):
    """Return the area of a circle for a given radius."""
    logging.debug("calculate_area called with radius=%s", radius)
    logging.info("Calculating area for radius %s", radius)
    if radius < 0:
        logging.warning("Negative radius received: %s", radius)
    return 3.14159 * radius ** 2

print("Area:", calculate_area(4))
calculate_area(-2)
print("Docstring:", calculate_area.__doc__)`,
  output: `INFO: Calculating area for radius 4
Area: 50.26544
INFO: Calculating area for radius -2
WARNING: Negative radius received: -2
Docstring: Return the area of a circle for a given radius.`,
  algorithmExplanation: "logging.basicConfig() sets up how log messages are formatted and which severity level is the minimum to actually be shown; messages below that level (like debug() when the level is set to INFO) are silently skipped, while info() and warning() -- at or above the configured level -- are printed. Separately, any string written as the very first statement in a function becomes that function's docstring, automatically stored and readable later through its __doc__ attribute.",
  steps: [
    { line: 1, text: "import logging brings in the standard library's logging module." },
    { line: 4, text: "basicConfig() sets the minimum level to INFO and a custom format for every logged message; routing to sys.stdout here keeps the log output alongside print()'s output." },
    { line: 7, text: "calculate_area()'s docstring, written as its very first statement, documents what the function does." },
    { line: 8, text: "logging.debug() is below the configured INFO level, so this call produces no output at all." },
    { line: 9, text: "logging.info() is at the configured level, so this message is printed." },
    { line: 10, text: "Checks whether the radius is negative." },
    { line: 11, text: "logging.warning() is above INFO, so it's always printed once this branch runs." },
    { line: 12, text: "Returns the computed area regardless of which log messages fired." },
    { line: 14, text: "Calling calculate_area(4) triggers its info log, then its return value is printed by print()." },
    { line: 15, text: "Calling calculate_area(-2) this time also triggers the warning log, since the radius is negative." },
    { line: 16, text: "__doc__ reads the exact docstring text straight back out of the function object." }
  ],
  challenge: {
    title: "Log Level Filter",
    difficulty: "Intermediate",
    description: "Call logging.basicConfig(level=logging.WARNING) and then call logging.info() with one message followed by logging.warning() with another, and note that only the warning message actually gets printed.",
    hint: "Only messages at or above the configured level are shown -- INFO is a lower severity than WARNING, so it gets filtered out."
  }
},

{
  id: 864,
  title: "The doctest Module",
  category: "concept-clarity",
  tag: "Clarity 82 • The doctest Module",
  description: "Run the examples inside your docstrings",
  concepts: ["doctest module", "docstring tests", "doctest.testmod()"],
  codeExample: `def add(a, b):
    """Return the sum of a and b.

    >>> add(2, 3)
    5
    >>> add(-1, 1)
    0
    """
    return a + b

import doctest
results = doctest.testmod()
print(results)
print("Tests run:", results.attempted)
print("Failures:", results.failed)`,
  output: `TestResults(failed=0, attempted=2)
Tests run: 2
Failures: 0`,
  algorithmExplanation: "doctest.testmod() scans a module's docstrings for lines that look like an interactive Python session -- a >>> prompt followed by the expected output on the next line -- runs each one for real, and compares the actual result to the expected output written right there in the documentation, turning documentation examples into an automatic test suite with no separate test file needed.",
  steps: [
    { line: 1, text: "add() is a normal function." },
    { line: 2, text: "Its docstring both documents what the function does and contains runnable test examples." },
    { line: 4, text: ">>> add(2, 3) looks exactly like a line typed at an interactive Python prompt." },
    { line: 5, text: "The line right after it is the exact output doctest expects that call to produce." },
    { line: 6, text: "A second >>> example tests a different pair of inputs." },
    { line: 7, text: "Its expected output is 0." },
    { line: 9, text: "return a + b is the function's actual, tested implementation." },
    { line: 11, text: "import doctest brings in the module that runs these embedded examples." },
    { line: 12, text: "testmod() finds and runs every doctest example in the current module." },
    { line: 13, text: "Printing the result shows how many examples ran and how many failed, as a TestResults object." },
    { line: 14, text: "attempted is the total number of doctest examples that were run." },
    { line: 15, text: "failed is how many of them produced output different from what the docstring claimed." }
  ],
  challenge: {
    title: "Doctest a Multiplier",
    difficulty: "Intermediate",
    description: "Write a function multiply(a, b) whose docstring includes a >>> example calling multiply(3, 4) with 12 as the expected output on the next line, then call doctest.testmod() and print the resulting TestResults.",
    hint: "The expected output line must match the real printed result exactly, including spacing, or doctest.testmod() will count it as a failure."
  }
},

{
  id: 865,
  title: "A Few Ideas, Together",
  category: "concept-clarity",
  tag: "Clarity 83 • A Few Ideas, Together",
  description: "Combine a handful of ideas in one example",
  concepts: ["classes","list comprehension","dict comprehension"],
  codeExample: `class Product:
    def __init__(self, name, price):
        self.name = name
        self.price = price

products = [Product("Pen", 1.50), Product("Notebook", 3.25), Product("Bag", 15.00)]

affordable = [p.name for p in products if p.price < 10]
print(affordable)

price_lookup = {p.name: p.price for p in products}
print(price_lookup)

for name, price in price_lookup.items():
    print(f"{name} costs \${price:.2f}")`,
  output: `['Pen', 'Notebook']
{'Pen': 1.5, 'Notebook': 3.25, 'Bag': 15.0}
Pen costs $1.50
Notebook costs $3.25
Bag costs $15.00`,
  algorithmExplanation: "A small class models each product as an object with its own attributes; a list comprehension filters those objects down to just the affordable ones; a dict comprehension builds a quick name-to-price lookup from the same objects; and an f-string formats the final printed lines. None of this is new -- it's just a few earlier, individually simple ideas placed side by side, kept deliberately small rather than combined into one sprawling finale.",
  steps: [
    { line: 1, text: "Product is a small class with just two attributes." },
    { line: 2, text: "__init__ runs automatically whenever a new Product is created." },
    { line: 3, text: "name is stored on the instance." },
    { line: 4, text: "price is stored on the instance too." },
    { line: 6, text: "products is a plain list of three Product instances." },
    { line: 8, text: "A list comprehension filters products down to just the names of the ones priced under 10." },
    { line: 9, text: "Prints that filtered list of names." },
    { line: 11, text: "A dict comprehension builds a lookup from each product's name to its price, in one line." },
    { line: 12, text: "Prints the whole lookup dict." },
    { line: 14, text: "Loops over the dict's key-value pairs." },
    { line: 15, text: "An f-string formats each line, including the price with exactly two decimal places." }
  ],
  challenge: {
    title: "Combine Two Ideas",
    difficulty: "Intermediate",
    description: "Define a small class Task with a name and a done attribute, put three Task instances in a list, then use a list comprehension to print just the names of the ones where done is False.",
    hint: "The comprehension pattern is [t.name for t in tasks if not t.done] -- exactly the same shape this level uses for affordable products."
  }
}
];
