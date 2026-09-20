/* ============================================================
   AlgoPath level data  —  Python Basics
   ------------------------------------------------------------
   This file holds ONLY the "python-basics" questions.
   Edit / add / remove level objects here without touching any
   other category or the main script.js.
   Loaded before script.js, which stitches all categories
   together into one list.
   ============================================================ */
export default [

{
    id: 1,
    title: "First Output Prediction",
    category: "python-basics",
    tag: "Question • Introduction to Python",
    description: "Predict the output of two print statements",
    concepts: ["print", "output", "execution order"],
    codeExample: `print("Welcome")
print("AlgoPath")`,
    output: `Welcome
AlgoPath`,
    algorithmExplanation:
        "Python runs the first print statement, displays Welcome, then moves to the second print statement and displays AlgoPath.",
    returnExplanation:
        "This code does not return a value. It sends text directly to the screen using print().",
    returnFlow:
        "Python executes from top to bottom. Each print() creates its own output line.",
    steps: [
        { line: 1, text: "Python reaches the first print() statement." },
        { line: 1, text: "Python displays the text Welcome." },
        { line: 2, text: "Python moves to the second print() statement." },
        { line: 2, text: "Python displays the text AlgoPath on a new line." }
    ],
    challenge: {
        title: "Change the Greeting",
        difficulty: "Beginner",
        description:
        "Write two print statements that display your name and your learning goal.",
        hint:
        "Use one print() for each line of output."
    }
    },

{
    id: 2,
    title: "Comments Are Ignored",
    category: "python-basics",
    tag: "Question • Comments",
    description:
        "Understand how Python treats comments while running code.",
    concepts: ["comments", "print", "ignored code"],
    codeExample: `# This line explains the program
    print("Python is running")`,
    output: "Python is running",
    algorithmExplanation:
        "Python ignores the comment because it starts with #. Only the print statement runs.",
    returnExplanation:
        "No value is returned. The program displays one line of text.",
    returnFlow:
        "The comment helps humans understand the code, but Python skips it completely.",
    steps: [
        { line: 1, text: "Python sees a line starting with #." },
        { line: 1, text: "Python ignores this line because it is a comment." },
        { line: 2, text: "Python runs the print() statement." },
        { line: 2, text: "Python displays Python is running." }
    ],
    challenge: {
        title: "Add a Helpful Comment",
        difficulty: "Beginner",
        description:
        "Write a comment that explains your program, then print a message.",
        hint:
        "Start the comment line with #."
    }
    },

{
    id: 3,
    title: "Variable Assignment",
    category: "python-basics",
    tag: "Question • Variables",
    description:
        "Predict the output when Python stores text inside a variable.",
    concepts: ["variables", "assignment", "print"],
    codeExample: `student_name = "Sara"
    print(student_name)`,
    output: "Sara",
    algorithmExplanation:
        "Python stores the text Sara inside the variable student_name, then prints the value stored in that variable.",
    returnExplanation:
        "This program does not return a value. It retrieves a stored value and displays it.",
    returnFlow:
        "The variable name is not printed as text. Python looks inside the variable and prints its stored value.",
    steps: [
        { line: 1, text: "Python creates a variable called student_name." },
        { line: 1, text: "The value Sara is stored inside student_name." },
        { line: 2, text: "Python reads the value stored in student_name." },
        { line: 2, text: "Python displays Sara." }
    ],
    challenge: {
        title: "Store Your Name",
        difficulty: "Beginner",
        description:
        "Create a variable called learner_name and print its value.",
        hint:
        "Put the text inside quotation marks."
    }
    },

{
    id: 4,
    title: "Updating a Variable",
    category: "python-basics",
    tag: "Question • Variables",
    description: "Reassign a variable and see the new value",
    concepts: ["variables", "assignment", "updating values"],
    codeExample: `level = 1
    level = 2
    print(level)`,
    output: "2",
    algorithmExplanation:
        "Python first stores 1 inside level. Then it replaces that value with 2. When Python prints level, the current value is 2.",
    returnExplanation:
        "No value is returned. The program prints the latest value stored in the variable.",
    returnFlow:
        "A variable keeps only its most recent assigned value unless the old value is stored somewhere else.",
    steps: [
        { line: 1, text: "Python creates the variable level and stores 1 inside it." },
        { line: 2, text: "Python replaces the old value 1 with the new value 2." },
        { line: 3, text: "Python reads the current value of level." },
        { line: 3, text: "Python displays 2." }
    ],
    challenge: {
        title: "Update a Score",
        difficulty: "Beginner",
        description:
        "Create a score variable, update it with a new value, and print the final score.",
        hint:
        "Assign the variable again using the same variable name."
    }
    },

{
    id: 5,
    title: "Numbers and Text",
    category: "python-basics",
    tag: "Question • Data Types",
    description: "Tell a number apart from text that looks like one",
    concepts: ["string", "integer", "type conversion"],
    codeExample: `age = "20"
    next_age = int(age) + 1
    print(next_age)`,
    output: "21",
    algorithmExplanation:
        "The value '20' starts as text. Python converts it into the integer 20 using int(), then adds 1.",
    returnExplanation:
        "int(age) returns the number 20. That returned number is used in the calculation.",
    returnFlow:
        "The important trick is that '20' cannot be used as a real number until it is converted.",
    steps: [
        { line: 1, text: "Python stores the text value '20' inside age." },
        { line: 2, text: "Python calls int(age) to convert the text into a number." },
        { line: 2, text: "The conversion produces the integer 20." },
        { line: 2, text: "Python adds 1, so next_age becomes 21." },
        { line: 3, text: "Python prints the value 21." }
    ],
    challenge: {
        title: "Convert Text to Number",
        difficulty: "Beginner",
        description:
        "Store the text '50', convert it to an integer, add 10, and print the result.",
        hint:
        "Use int() before adding."
    }
    },

{
    id: 6,
    title: "Float Calculation",
    category: "python-basics",
    tag: "Question • Data Types",
    description:
        "Predict the result of a calculation that uses decimal numbers.",
    concepts: ["float", "multiplication", "price calculation"],
    codeExample: `price = 12.5
    quantity = 3
    total = price * quantity

    print(total)`,
    output: "37.5",
    algorithmExplanation:
        "Python multiplies the decimal price by the quantity. Since price is a float, the result is also a float.",
    returnExplanation:
        "The multiplication produces 37.5, which is stored in total and printed.",
    returnFlow:
        "Python calculates the right side first, then stores the answer in the variable on the left.",
    steps: [
        { line: 1, text: "Python stores the decimal number 12.5 inside price." },
        { line: 2, text: "Python stores the integer 3 inside quantity." },
        { line: 3, text: "Python multiplies 12.5 by 3." },
        { line: 3, text: "The result 37.5 is stored in total." },
        { line: 5, text: "Python prints 37.5." }
    ],
    challenge: {
        title: "Calculate Total Cost",
        difficulty: "Beginner",
        description:
        "Create a price and quantity, multiply them, and print the total.",
        hint:
        "Use the * operator for multiplication."
    }
    },

{
    id: 7,
    title: "Boolean Value",
    category: "python-basics",
    tag: "Question • Booleans",
    description:
        "Understand how Python stores True and False values.",
    concepts: ["boolean","True","False"],
    codeExample: `is_logged_in = True
    print(is_logged_in)`,
    output: "True",
    algorithmExplanation:
        "Python stores the boolean value True inside is_logged_in, then prints it.",
    returnExplanation:
        "No function returns a value here. The program displays the boolean stored in memory.",
    returnFlow:
        "True is not text. It is a special Python boolean value used for decisions.",
    steps: [
        { line: 1, text: "Python creates the variable is_logged_in." },
        { line: 1, text: "Python stores the boolean value True inside it." },
        { line: 2, text: "Python reads the value stored in is_logged_in." },
        { line: 2, text: "Python displays True." }
    ],
    challenge: {
        title: "Store a Status",
        difficulty: "Beginner",
        description:
        "Create a boolean variable called has_finished and print it.",
        hint:
        "Use True or False without quotation marks."
    }
    },

{
    id: 8,
    title: "Remainder Operator",
    category: "python-basics",
    tag: "Question • Arithmetic",
    description: "Find what is left over after division",
    concepts: ["modulo", "remainder", "arithmetic"],
    codeExample: `students = 17
    groups = 5
    left_over = students % groups

    print(left_over)`,
    output: "2",
    algorithmExplanation:
        "Python divides 17 students into groups of 5. Three full groups use 15 students, leaving 2 students remaining.",
    returnExplanation:
        "The % operator produces the remainder 2, which is stored in left_over.",
    returnFlow:
        "Modulo does not give the division result. It gives what remains after division.",
    steps: [
        { line: 1, text: "Python stores 17 inside students." },
        { line: 2, text: "Python stores 5 inside groups." },
        { line: 3, text: "Python calculates 17 % 5." },
        { line: 3, text: "17 divided by 5 leaves a remainder of 2." },
        { line: 3, text: "Python stores 2 inside left_over." },
        { line: 5, text: "Python prints 2." }
    ],
    challenge: {
        title: "Find Remaining Items",
        difficulty: "Beginner",
        description:
        "Calculate how many items remain when 29 items are packed into boxes of 6.",
        hint:
        "Use the % operator."
    }
    },

{
    id: 9,
    title: "Input Becomes Text",
    category: "python-basics",
    tag: "Question • Input",
    description:
        "Understand that input() always gives Python text first.",
    concepts: ["input", "string", "type conversion"],
    codeExample: `age = input("Enter your age: ")
    print(age)`,
    output: "User input is displayed",
    algorithmExplanation:
        "Python asks the user for information. Whatever the user types is stored as text inside age.",
    returnExplanation:
        "input() returns the user's typed value as a string.",
    returnFlow:
        "Even if the user types a number, Python receives it as text unless it is converted with int() or float().",
    steps: [
        { line: 1, text: "Python displays the message Enter your age:." },
        { line: 1, text: "Python waits for the user to type something." },
        { line: 1, text: "The typed value is stored inside age as text." },
        { line: 2, text: "Python prints the stored input value." }
    ],
    challenge: {
        title: "Ask for a Name",
        difficulty: "Beginner",
        description:
        "Ask the user for their name and print it back.",
        hint:
        "Store input() inside a variable."
    }
    },

{
    id: 10,
    title: "Input Conversion",
    category: "python-basics",
    tag: "Question • Type Conversion",
    description:
        "Convert user input into a number before doing arithmetic.",
    concepts: ["input","int","addition"],
    codeExample: `number = "8"
    result = int(number) + 4

    print(result)`,
    output: "12",
    algorithmExplanation:
        "Python converts the text '8' into the integer 8, adds 4, and prints the result.",
    returnExplanation:
        "int(number) returns 8. That returned value is used immediately in the addition.",
    returnFlow:
        "The conversion happens before addition because Python must work with real numbers to calculate correctly.",
    steps: [
        { line: 1, text: "Python stores the text value '8' inside number." },
        { line: 2, text: "Python converts '8' into the integer 8." },
        { line: 2, text: "Python adds 8 + 4." },
        { line: 2, text: "The result 12 is stored in result." },
        { line: 4, text: "Python prints 12." }
    ],
    challenge: {
        title: "Add Five",
        difficulty: "Beginner",
        description:
        "Store a number as text, convert it, add 5, and print the result.",
        hint:
        "Use int() around the text number."
    }
    },

{
    id: 11,
    title: "Comparison Result",
    category: "python-basics",
    tag: "Question • Comparisons",
    description:
        "Predict the boolean result of a comparison.",
    concepts: ["comparison operators", "boolean", "greater than"],
    codeExample: `score = 75
    passed = score >= 60

    print(passed)`,
    output: "True",
    algorithmExplanation:
        "Python checks whether score is greater than or equal to 60. Since 75 is greater than 60, the result is True.",
    returnExplanation:
        "The comparison returns True, and that value is stored in passed.",
    returnFlow:
        "A comparison produces a boolean value. That boolean can be stored in a variable and used later.",
    steps: [
        { line: 1, text: "Python stores 75 inside score." },
        { line: 2, text: "Python checks whether 75 is greater than or equal to 60." },
        { line: 2, text: "The comparison is true." },
        { line: 2, text: "Python stores True inside passed." },
        { line: 4, text: "Python prints True." }
    ],
    challenge: {
        title: "Check Passing Grade",
        difficulty: "Beginner",
        description:
        "Create a grade variable and check whether it is at least 50.",
        hint:
        "Use the >= operator."
    }
    },

{
    id: 12,
    title: "Boolean Logic with and",
    category: "python-basics",
    tag: "Question • Boolean Logic",
    description:
        "Use and to require two conditions to be true.",
    concepts: ["and", "boolean logic", "conditions"],
    codeExample: `score = 82
    submitted_project = True

    accepted = score >= 80 and submitted_project

    print(accepted)`,
    output: "True",
    algorithmExplanation:
        "Python checks both conditions. The score is at least 80, and submitted_project is True, so accepted becomes True.",
    returnExplanation:
        "The boolean expression returns True. That result is stored in accepted.",
    returnFlow:
        "With and, both sides must be true. If one side is false, the whole result becomes false.",
    steps: [
        { line: 1, text: "Python stores 82 inside score." },
        { line: 2, text: "Python stores True inside submitted_project." },
        { line: 4, text: "Python checks whether score >= 80." },
        { line: 4, text: "82 >= 80 is True." },
        { line: 4, text: "Python checks submitted_project, which is also True." },
        { line: 4, text: "True and True becomes True." },
        { line: 6, text: "Python prints True." }
    ],
    challenge: {
        title: "Membership Access",
        difficulty: "Beginner",
        description:
        "Allow access only if a user is active and has paid.",
        hint:
        "Use and between two boolean conditions."
    }
    },

{
    id: 13,
    title: "Boolean Logic with or",
    category: "python-basics",
    tag: "Question • Boolean Logic",
    description:
        "Use or when at least one condition is enough.",
    concepts: ["or", "boolean logic", "conditions"],
    codeExample: `has_coupon = False
    is_member = True

    discount = has_coupon or is_member

    print(discount)`,
    output: "True",
    algorithmExplanation:
        "Python checks whether the user has a coupon or is a member. Since is_member is True, the discount becomes True.",
    returnExplanation:
        "The or expression returns True because at least one condition is true.",
    returnFlow:
        "With or, only one side needs to be true for the whole expression to become true.",
    steps: [
        { line: 1, text: "Python stores False inside has_coupon." },
        { line: 2, text: "Python stores True inside is_member." },
        { line: 4, text: "Python checks has_coupon or is_member." },
        { line: 4, text: "The first value is False." },
        { line: 4, text: "The second value is True." },
        { line: 4, text: "False or True becomes True." },
        { line: 6, text: "Python prints True." }
    ],
    challenge: {
        title: "Free Shipping Checker",
        difficulty: "Beginner",
        description:
        "Give free shipping if the user is a member or the order is above 50.",
        hint:
        "Use or between the two conditions."
    }
    },

{
    id: 14,
    title: "Simple Algorithm Counter",
    category: "python-basics",
    tag: "Question • Algorithmic Thinking",
    description:
        "Understand how a counter changes step by step.",
    concepts: ["counter", "algorithm", "variable update"],
    codeExample: `correct_answers = 0

    correct_answers = correct_answers + 1
    correct_answers = correct_answers + 1

    print(correct_answers)`,
    output: "2",
    algorithmExplanation:
        "The counter starts at 0. Each update adds 1, so after two updates the counter becomes 2.",
    returnExplanation:
        "No value is returned. The final counter value is printed.",
    returnFlow:
        "Python reads the old value, adds 1, then stores the new value back into the same variable.",
    steps: [
        { line: 1, text: "Python creates correct_answers and stores 0." },
        { line: 3, text: "Python reads the current value, which is 0." },
        { line: 3, text: "Python adds 1, producing 1." },
        { line: 3, text: "Python stores 1 back into correct_answers." },
        { line: 4, text: "Python reads the current value, which is now 1." },
        { line: 4, text: "Python adds 1, producing 2." },
        { line: 4, text: "Python stores 2 back into correct_answers." },
        { line: 6, text: "Python prints 2." }
    ],
    challenge: {
        title: "Count Completed Tasks",
        difficulty: "Beginner",
        description:
        "Start a task counter at 0, increase it three times, and print the result.",
        hint:
        "Use counter = counter + 1."
    }
    },

{
    id: 15,
    title: "Accumulating a Total",
    category: "python-basics",
    tag: "Question • Algorithmic Thinking",
    description:
        "Use an accumulator to build a total over several steps.",
    concepts: ["accumulator", "addition", "algorithm"],
    codeExample: `total = 0

    total = total + 15
    total = total + 20
    total = total + 5

    print(total)`,
    output: "40",
    algorithmExplanation:
        "The program starts with total as 0, then adds three values one by one until the final total becomes 40.",
    returnExplanation:
        "No value is returned. The accumulated total is printed.",
    returnFlow:
        "The variable total keeps growing because each new calculation uses its previous value.",
    steps: [
        { line: 1, text: "Python creates total and stores 0." },
        { line: 3, text: "Python adds 15 to the current total of 0." },
        { line: 3, text: "total becomes 15." },
        { line: 4, text: "Python adds 20 to the current total of 15." },
        { line: 4, text: "total becomes 35." },
        { line: 5, text: "Python adds 5 to the current total of 35." },
        { line: 5, text: "total becomes 40." },
        { line: 7, text: "Python prints 40." }
    ],
    challenge: {
        title: "Calculate Shopping Total",
        difficulty: "Beginner",
        description:
        "Start with total = 0, add three product prices, and print the final total.",
        hint:
        "Keep updating the same total variable."
    }
    },

{
    id: 16,
    title: "Importing math",
    category: "python-basics",
    tag: "Question • Modules",
    description:
        "Use the math module to access useful mathematical tools.",
    concepts: ["import", "math module", "sqrt"],
    codeExample: `import math

    number = 49
    root = math.sqrt(number)

    print(root)`,
    output: "7.0",
    algorithmExplanation:
        "Python imports the math module, then uses math.sqrt() to calculate the square root of 49.",
    returnExplanation:
        "math.sqrt(number) returns 7.0. That returned value is stored in root.",
    returnFlow:
        "The import line gives Python access to extra tools that are not used directly by name unless we call them through math.",
    steps: [
        { line: 1, text: "Python imports the math module." },
        { line: 3, text: "Python stores 49 inside number." },
        { line: 4, text: "Python calls math.sqrt(number)." },
        { line: 4, text: "math.sqrt(49) returns 7.0." },
        { line: 4, text: "Python stores 7.0 inside root." },
        { line: 6, text: "Python prints 7.0." }
    ],
    challenge: {
        title: "Find a Square Root",
        difficulty: "Beginner",
        description:
        "Import math, calculate the square root of 64, and print it.",
        hint:
        "Use math.sqrt(64)."
    }
    },

{
    id: 17,
    title: "Random Number Range",
    category: "python-basics",
    tag: "Question • Modules",
    description: "Generate a random number inside a range",
    concepts: ["import", "random", "randint"],
    codeExample: `import random

    dice_roll = random.randint(1, 6)

    print(dice_roll)`,
    output: "A random number from 1 to 6",
    algorithmExplanation:
        "Python imports the random module and uses randint(1, 6) to simulate rolling a six-sided dice.",
    returnExplanation:
        "random.randint(1, 6) returns one integer between 1 and 6.",
    returnFlow:
        "The exact output can change every time because random chooses a new value when the program runs.",
    steps: [
        { line: 1, text: "Python imports the random module." },
        { line: 3, text: "Python calls random.randint(1, 6)." },
        { line: 3, text: "Python chooses one integer between 1 and 6." },
        { line: 3, text: "The chosen number is stored in dice_roll." },
        { line: 5, text: "Python prints the dice roll." }
    ],
    challenge: {
        title: "Random Level Generator",
        difficulty: "Beginner",
        description:
        "Generate a random level number between 1 and 10.",
        hint:
        "Use random.randint(1, 10)."
    }
    },

{
    id: 18,
    title: "Multi-Step Calculator",
    category: "python-basics",
    tag: "Question • Calculator Logic",
    description: "Run a subtotal, tax and total calculation",
    concepts: ["variables", "arithmetic", "multi-step calculation"],
    codeExample: `price = 40
    tax_rate = 0.10

    tax = price * tax_rate
    final_total = price + tax

    print(final_total)`,
    output: "44.0",
    algorithmExplanation:
        "The program calculates tax first, then adds it to the original price to get the final total.",
    returnExplanation:
        "The calculation produces 44.0, which is stored in final_total and printed.",
    returnFlow:
        "Python solves the program in steps. It does not jump to the final answer until the tax is calculated first.",
    steps: [
        { line: 1, text: "Python stores 40 inside price." },
        { line: 2, text: "Python stores 0.10 inside tax_rate." },
        { line: 4, text: "Python multiplies 40 by 0.10." },
        { line: 4, text: "The tax becomes 4.0." },
        { line: 5, text: "Python adds price and tax: 40 + 4.0." },
        { line: 5, text: "final_total becomes 44.0." },
        { line: 7, text: "Python prints 44.0." }
    ],
    challenge: {
        title: "Restaurant Bill",
        difficulty: "Intermediate",
        description:
        "Calculate a restaurant bill with a meal price and service fee.",
        hint:
        "Calculate the fee first, then add it to the original price."
    }
    },

{
    id: 19,
    title: "Data Validation Condition",
    category: "python-basics",
    tag: "Question • Validation",
    description: "Check data is valid before processing it",
    concepts: ["if", "validation", "comparison"],
    codeExample: `age = 16

    if age >= 18:
        message = "Adult account"
    else:
        message = "Teen account"

    print(message)`,
    output: "Teen account",
    algorithmExplanation:
        "Python checks whether age is at least 18. Since 16 is less than 18, Python runs the else block.",
    returnExplanation:
        "No function returns a value. The condition chooses which message is stored and printed.",
    returnFlow:
        "Only one branch runs. Python skips the if block because the condition is false and uses the else block instead.",
    steps: [
        { line: 1, text: "Python stores 16 inside age." },
        { line: 3, text: "Python checks whether age >= 18." },
        { line: 3, text: "16 >= 18 is false." },
        { line: 4, text: "Python skips this line because the if condition is false." },
        { line: 5, text: "Python moves to the else block." },
        { line: 6, text: "Python stores Teen account inside message." },
        { line: 8, text: "Python prints Teen account." }
    ],
    challenge: {
        title: "Validate a Score",
        difficulty: "Intermediate",
        description:
        "Check whether a score is at least 50. Print Passed or Failed.",
        hint:
        "Use if and else."
    }
    },

{
    id: 20,
    title: "Mini Budget Project",
    category: "python-basics",
    tag: "Question • Python Foundations Project",
    description: "Combine variables, maths and conditions",
    concepts: ["variables","arithmetic","conditions"],
    codeExample: `income = 500
rent = 180
food = 120
transport = 50

expenses = rent + food + transport
remaining = income - expenses

if remaining >= 100:
    status = "Good savings"
else:
    status = "Needs review"

print(remaining)
print(status)`,
    output: `150
Good savings`,
    algorithmExplanation:
        "The program calculates total expenses, subtracts them from income, then checks whether the remaining money is enough for good savings.",
    returnExplanation:
        "This program does not return a value from a function. It calculates values, stores them, and prints the final results.",
    returnFlow:
        "The data flows from income and expenses into a remaining balance, then the condition uses that balance to choose a status message.",
    steps: [
        { line: 1, text: "Python stores 500 inside income." },
        { line: 2, text: "Python stores 180 inside rent." },
        { line: 3, text: "Python stores 120 inside food." },
        { line: 4, text: "Python stores 50 inside transport." },
        { line: 6, text: "Python adds rent, food, and transport." },
        { line: 6, text: "expenses becomes 350." },
        { line: 7, text: "Python subtracts expenses from income." },
        { line: 7, text: "remaining becomes 150." },
        { line: 9, text: "Python checks whether remaining >= 100." },
        { line: 9, text: "150 >= 100 is true." },
        { line: 10, text: "Python stores Good savings inside status." },
        { line: 13, text: "Python prints 150." },
        { line: 14, text: "Python prints Good savings." }
    ],
    challenge: {
        title: "Personal Budget Checker",
        difficulty: "Intermediate",
        description:
        "Create your own budget checker using income, three expenses, remaining balance, and a savings condition.",
        hint:
        "Calculate expenses first, then remaining, then use if/else to choose a message."
    }
    },

{
    id: 21,
    title: "Smart Shopping Discount",
    category: "python-basics",
    tag: "Question • Variables and Conditions",
    description: "Apply a shopping discount with conditions",
    concepts: ["variables","discount","arithmetic"],
    codeExample: `item_price = 80
quantity = 2
discount_rate = 0.15

subtotal = item_price * quantity
discount = subtotal * discount_rate
final_price = subtotal - discount

if final_price < 150:
    message = "Small order"
else:
    message = "Large order"

print(final_price)
print(message)`,
    output: `136.0
Small order`,
    algorithmExplanation:
        "The program calculates the subtotal, applies a discount, then checks whether the final price is considered a small or large order.",
    returnExplanation:
        "This code does not return a value from a function. It calculates values and prints the final result.",
    returnFlow:
        "The important flow is subtotal first, discount second, final price third, then the condition decides the message.",
    steps: [
        { line: 1, text: "Python stores 80 inside item_price." },
        { line: 2, text: "Python stores 2 inside quantity." },
        { line: 3, text: "Python stores 0.15 inside discount_rate." },
        { line: 5, text: "Python multiplies 80 by 2, so subtotal becomes 160." },
        { line: 6, text: "Python calculates 160 * 0.15, so discount becomes 24.0." },
        { line: 7, text: "Python subtracts 24.0 from 160, so final_price becomes 136.0." },
        { line: 9, text: "Python checks whether final_price < 150." },
        { line: 9, text: "136.0 < 150 is true." },
        { line: 10, text: "Python stores Small order inside message." },
        { line: 14, text: "Python prints 136.0." },
        { line: 15, text: "Python prints Small order." }
    ],
    challenge: {
        title: "Online Store Total",
        difficulty: "Intermediate",
        description:
        "Create a shopping calculator that uses price, quantity, discount, and prints whether the order is small or large.",
        hint:
        "Calculate subtotal before calculating the discount."
    }
    },

{
    id: 22,
    title: "Student Grade Analyzer",
    category: "python-basics",
    tag: "Question • Grade Logic",
    description: "Average grades and classify the result",
    concepts: ["average","variables","if"],
    codeExample: `quiz = 70
assignment = 85
exam = 90

average = (quiz + assignment + exam) / 3

if average >= 90:
    grade = "A"
elif average >= 80:
    grade = "B"
else:
    grade = "Needs improvement"

print(average)
print(grade)`,
    output: `81.66666666666667
B`,
    algorithmExplanation:
        "The program calculates the average of three scores, then uses conditions to decide the student's grade.",
    returnExplanation:
        "No function returns a value. The average and grade are calculated and printed.",
    returnFlow:
        "Python calculates the average first. Then it checks the grade conditions from top to bottom and stops at the first true condition.",
    steps: [
        { line: 1, text: "Python stores 70 inside quiz." },
        { line: 2, text: "Python stores 85 inside assignment." },
        { line: 3, text: "Python stores 90 inside exam." },
        { line: 5, text: "Python adds 70 + 85 + 90, giving 245." },
        { line: 5, text: "Python divides 245 by 3, so average becomes 81.66666666666667." },
        { line: 7, text: "Python checks whether average >= 90." },
        { line: 7, text: "81.66666666666667 >= 90 is false." },
        { line: 9, text: "Python checks whether average >= 80." },
        { line: 9, text: "This condition is true." },
        { line: 10, text: "Python stores B inside grade." },
        { line: 14, text: "Python prints the average." },
        { line: 15, text: "Python prints B." }
    ],
    challenge: {
        title: "Build a Grade Checker",
        difficulty: "Intermediate",
        description:
        "Calculate the average of three scores and print a grade message.",
        hint:
        "Use if, elif, and else in descending order."
    }
    },

{
    id: 23,
    title: "Delivery Fee Calculator",
    category: "python-basics",
    tag: "Question • Real-World Conditions",
    description:
        "Calculate a delivery total based on distance and order value.",
    concepts: ["conditions","arithmetic","boolean logic"],
    codeExample: `order_total = 42
distance_km = 7
is_member = False

delivery_fee = 0

if order_total >= 50 or is_member:
    delivery_fee = 0
elif distance_km <= 5:
    delivery_fee = 3
else:
    delivery_fee = 6

final_total = order_total + delivery_fee

print(delivery_fee)
print(final_total)`,
    output: `6
48`,
    algorithmExplanation:
        "The program decides the delivery fee. Free delivery requires either an order of at least 50 or membership. Otherwise, distance decides the fee.",
    returnExplanation:
        "The condition produces a selected fee. The final total is then calculated and printed.",
    returnFlow:
        "Python checks the free-delivery condition first. Since it is false, it checks the distance condition, then uses the else block.",
    steps: [
        { line: 1, text: "Python stores 42 inside order_total." },
        { line: 2, text: "Python stores 7 inside distance_km." },
        { line: 3, text: "Python stores False inside is_member." },
        { line: 5, text: "Python starts delivery_fee at 0." },
        { line: 7, text: "Python checks order_total >= 50 or is_member." },
        { line: 7, text: "42 >= 50 is false, and is_member is False." },
        { line: 7, text: "False or False becomes False." },
        { line: 9, text: "Python checks distance_km <= 5." },
        { line: 9, text: "7 <= 5 is false." },
        { line: 12, text: "Python uses the else block and sets delivery_fee to 6." },
        { line: 14, text: "Python calculates final_total as 42 + 6." },
        { line: 16, text: "Python prints 6." },
        { line: 17, text: "Python prints 48." }
    ],
    challenge: {
        title: "Food Delivery Rule",
        difficulty: "Intermediate",
        description:
        "Create a delivery calculator where members or big orders get free delivery.",
        hint:
        "Use or for the free-delivery rule."
    }
    },

{
    id: 24,
    title: "Password Strength Score",
    category: "python-basics",
    tag: "Question • Algorithmic Thinking",
    description: "Score a password with a counter variable",
    concepts: ["algorithm","conditions","counter"],
    codeExample: `password = "Code2025"
    score = 0

    if len(password) >= 8:
        score = score + 1

    if "2" in password:
        score = score + 1

    if password != "password":
        score = score + 1

    print(score)`,
    output: "3",
    algorithmExplanation:
        "The program gives the password one point for each strength rule it passes.",
    returnExplanation:
        "No function returns a value. The score variable accumulates points and is printed.",
    returnFlow:
        "Each condition is independent. Python checks all three rules, and each true rule increases the score.",
    steps: [
        { line: 1, text: "Python stores Code2025 inside password." },
        { line: 2, text: "Python starts score at 0." },
        { line: 4, text: "Python checks whether the password length is at least 8." },
        { line: 4, text: "Code2025 has 8 characters, so the condition is true." },
        { line: 5, text: "Python increases score from 0 to 1." },
        { line: 7, text: "Python checks whether the character 2 exists in password." },
        { line: 7, text: "The character 2 is found, so the condition is true." },
        { line: 8, text: "Python increases score from 1 to 2." },
        { line: 10, text: "Python checks whether password is not equal to password." },
        { line: 10, text: "Code2025 is not the same as password, so the condition is true." },
        { line: 11, text: "Python increases score from 2 to 3." },
        { line: 13, text: "Python prints 3." }
    ],
    challenge: {
        title: "Create a Username Score",
        difficulty: "Intermediate",
        description:
        "Create a score that increases when a username is long enough and does not contain spaces.",
        hint:
        "Use len() and the in operator."
    }
    },

{
    id: 25,
    title: "Temperature Comfort Checker",
    category: "python-basics",
    tag: "Question • Boolean Logic",
    description: "Decide comfort with boolean logic",
    concepts: ["boolean logic","and","not"],
    codeExample: `temperature = 24
is_raining = False
wind_speed = 12

comfortable = temperature >= 20 and temperature <= 28 and not is_raining

if comfortable and wind_speed < 20:
    advice = "Go outside"
else:
    advice = "Stay prepared"

print(comfortable)
print(advice)`,
    output: `True
Go outside`,
    algorithmExplanation:
        "The program checks whether the temperature is in a comfortable range and whether it is not raining. Then it also checks wind speed before giving advice.",
    returnExplanation:
        "The boolean expression returns True and stores it in comfortable. The condition uses that value to choose advice.",
    returnFlow:
        "Python builds one boolean result first, then uses that result inside another condition.",
    steps: [
        { line: 1, text: "Python stores 24 inside temperature." },
        { line: 2, text: "Python stores False inside is_raining." },
        { line: 3, text: "Python stores 12 inside wind_speed." },
        { line: 5, text: "Python checks temperature >= 20, which is true." },
        { line: 5, text: "Python checks temperature <= 28, which is also true." },
        { line: 5, text: "Python checks not is_raining. Since is_raining is False, not False becomes True." },
        { line: 5, text: "All parts are true, so comfortable becomes True." },
        { line: 7, text: "Python checks comfortable and wind_speed < 20." },
        { line: 7, text: "True and True becomes True." },
        { line: 8, text: "Python stores Go outside inside advice." },
        { line: 12, text: "Python prints True." },
        { line: 13, text: "Python prints Go outside." }
    ],
    challenge: {
        title: "Workout Weather Checker",
        difficulty: "Intermediate",
        description:
        "Create a condition that recommends walking only when weather is warm, dry, and not too windy.",
        hint:
        "Combine comparisons using and."
    }
    },

{
    id: 26,
    title: "Library Late Fee",
    category: "python-basics",
    tag: "Question • Calculations and Conditions",
    description: "Charge a late fee from days and membership",
    concepts: ["arithmetic","conditions","boolean"],
    codeExample: `days_late = 6
    fee_per_day = 0.75
    is_student = True

    late_fee = days_late * fee_per_day

    if is_student:
        late_fee = late_fee / 2

    print(late_fee)`,
    output: "2.25",
    algorithmExplanation:
        "The program calculates the normal late fee, then cuts it in half if the borrower is a student.",
    returnExplanation:
        "The calculation produces a fee amount. It is updated if the condition is true, then printed.",
    returnFlow:
        "The same variable late_fee is first created with the full fee, then updated to a discounted value.",
    steps: [
        { line: 1, text: "Python stores 6 inside days_late." },
        { line: 2, text: "Python stores 0.75 inside fee_per_day." },
        { line: 3, text: "Python stores True inside is_student." },
        { line: 5, text: "Python multiplies 6 by 0.75." },
        { line: 5, text: "late_fee becomes 4.5." },
        { line: 7, text: "Python checks whether is_student is True." },
        { line: 7, text: "The condition is true." },
        { line: 8, text: "Python divides late_fee by 2." },
        { line: 8, text: "late_fee changes from 4.5 to 2.25." },
        { line: 10, text: "Python prints 2.25." }
    ],
    challenge: {
        title: "Parking Fee Discount",
        difficulty: "Intermediate",
        description:
        "Calculate a parking fee and reduce it if the driver has a discount card.",
        hint:
        "Calculate the full fee first, then update it inside an if block."
    }
    },

{
    id: 27,
    title: "Step Counter Goal",
    category: "python-basics",
    tag: "Question • Health Tracker Logic",
    description: "Track progress toward a daily step goal",
    concepts: ["percentage","division","conditions"],
    codeExample: `steps_walked = 7200
daily_goal = 10000

progress = steps_walked / daily_goal
progress_percent = progress * 100

if progress_percent >= 100:
    status = "Goal completed"
elif progress_percent >= 70:
    status = "Almost there"
else:
    status = "Keep moving"

print(progress_percent)
print(status)`,
    output: `72.0
Almost there`,
    algorithmExplanation:
        "The program calculates how much of the daily step goal was completed, converts it to a percentage, and chooses a progress message.",
    returnExplanation:
        "No function returns a value. The program produces a percentage and a status message.",
    returnFlow:
        "The calculation moves from raw steps to a decimal progress value, then to a percentage, then to a decision.",
    steps: [
        { line: 1, text: "Python stores 7200 inside steps_walked." },
        { line: 2, text: "Python stores 10000 inside daily_goal." },
        { line: 4, text: "Python divides 7200 by 10000." },
        { line: 4, text: "progress becomes 0.72." },
        { line: 5, text: "Python multiplies 0.72 by 100." },
        { line: 5, text: "progress_percent becomes 72.0." },
        { line: 7, text: "Python checks whether progress_percent >= 100." },
        { line: 7, text: "72.0 >= 100 is false." },
        { line: 9, text: "Python checks whether progress_percent >= 70." },
        { line: 9, text: "72.0 >= 70 is true." },
        { line: 10, text: "Python stores Almost there inside status." },
        { line: 14, text: "Python prints 72.0." },
        { line: 15, text: "Python prints Almost there." }
    ],
    challenge: {
        title: "Reading Goal Tracker",
        difficulty: "Intermediate",
        description:
        "Track how much of a reading goal is completed and print a status message.",
        hint:
        "Divide completed pages by target pages, then multiply by 100."
    }
    },

{
    id: 28,
    title: "Module-Based Circle Area",
    category: "python-basics",
    tag: "Question • Math Module",
    description:
        "Use the math module to calculate the area of a circle.",
    concepts: ["import","math.pi","exponent"],
    codeExample: `import math

    radius = 4
    area = math.pi * radius ** 2

    rounded_area = round(area, 2)

    print(rounded_area)`,
    output: "50.27",
    algorithmExplanation:
        "The program imports math, uses math.pi, squares the radius, calculates the circle area, then rounds the result.",
    returnExplanation:
        "round(area, 2) returns the area rounded to two decimal places.",
    returnFlow:
        "The area is first calculated with a long decimal value, then the rounded value is stored separately.",
    steps: [
        { line: 1, text: "Python imports the math module." },
        { line: 3, text: "Python stores 4 inside radius." },
        { line: 4, text: "Python calculates radius ** 2, which is 16." },
        { line: 4, text: "Python multiplies math.pi by 16." },
        { line: 4, text: "area becomes approximately 50.26548245743669." },
        { line: 6, text: "Python rounds the area to two decimal places." },
        { line: 6, text: "rounded_area becomes 50.27." },
        { line: 8, text: "Python prints 50.27." }
    ],
    challenge: {
        title: "Circle Circumference",
        difficulty: "Intermediate",
        description:
        "Import math and calculate the circumference of a circle.",
        hint:
        "Circumference is 2 * math.pi * radius."
    }
    },

{
    id: 29,
    title: "Random Reward Generator",
    category: "python-basics",
    tag: "Question • Random Module",
    description:
        "Use the random module to simulate a reward system.",
    concepts: ["random","randint","conditions"],
    codeExample: `import random

    points = random.randint(1, 100)

    if points >= 80:
        reward = "Gold"
    elif points >= 50:
        reward = "Silver"
    else:
        reward = "Bronze"

    print(points)
    print(reward)`,
    output: "Random points and matching reward",
    algorithmExplanation:
        "The program generates random points between 1 and 100, then chooses a reward level based on the points.",
    returnExplanation:
        "random.randint(1, 100) returns a random integer. The condition chooses the reward.",
    returnFlow:
        "The output changes each time because the first value is random, but the reward always follows the same rules.",
    steps: [
        { line: 1, text: "Python imports the random module." },
        { line: 3, text: "Python generates a random integer between 1 and 100." },
        { line: 3, text: "The random number is stored inside points." },
        { line: 5, text: "Python checks whether points >= 80." },
        { line: 6, text: "If that condition is true, reward becomes Gold." },
        { line: 7, text: "If the first condition is false, Python checks whether points >= 50." },
        { line: 8, text: "If the second condition is true, reward becomes Silver." },
        { line: 10, text: "If both previous conditions are false, reward becomes Bronze." },
        { line: 12, text: "Python prints the random points." },
        { line: 13, text: "Python prints the matching reward." }
    ],
    challenge: {
        title: "Random Game Rank",
        difficulty: "Intermediate",
        description:
        "Generate a random score and assign a rank such as Beginner, Skilled, or Expert.",
        hint:
        "Use random.randint() and if/elif/else."
    }
    },

{
    id: 30,
    title: "Safe Age Category",
    category: "python-basics",
    tag: "Question • Data Validation",
    description:
        "Validate a number before deciding the user's age category.",
    concepts: ["validation","conditions","comparison"],
    codeExample: `age = 14

    if age < 0:
        category = "Invalid age"
    elif age < 13:
        category = "Child"
    elif age < 18:
        category = "Teen"
    else:
        category = "Adult"

    print(category)`,
    output: "Teen",
    algorithmExplanation:
        "The program checks age ranges from most specific invalid case to older categories, then selects the correct label.",
    returnExplanation:
        "No function returns a value. The condition stores one category string and prints it.",
    returnFlow:
        "Python checks from top to bottom and stops once it finds the first true condition.",
    steps: [
        { line: 1, text: "Python stores 14 inside age." },
        { line: 3, text: "Python checks whether age < 0." },
        { line: 3, text: "14 < 0 is false." },
        { line: 5, text: "Python checks whether age < 13." },
        { line: 5, text: "14 < 13 is false." },
        { line: 7, text: "Python checks whether age < 18." },
        { line: 7, text: "14 < 18 is true." },
        { line: 8, text: "Python stores Teen inside category." },
        { line: 12, text: "Python skips the remaining else block." },
        { line: 12, text: "Python prints Teen." }
    ],
    challenge: {
        title: "Temperature Category",
        difficulty: "Intermediate",
        description:
        "Classify a temperature as Freezing, Cold, Warm, or Hot.",
        hint:
        "Check ranges using if, elif, and else."
    }
    },

{
    id: 31,
    title: "Login Attempt Tracker",
    category: "python-basics",
    tag: "Question • Security Logic",
    description: "Decide a login from name, password and tries",
    concepts: ["conditions","and","not"],
    codeExample: `username = "admin"
    password = "1234"
    attempts = 2

    correct_username = username == "admin"
    correct_password = password == "1234"
    not_locked = attempts < 3

    if correct_username and correct_password and not_locked:
        access = "Access granted"
    else:
        access = "Access denied"

    print(access)`,
    output: "Access granted",
    algorithmExplanation:
        "The program checks whether the username is correct, the password is correct, and the account is not locked.",
    returnExplanation:
        "Each comparison returns a boolean. The final condition uses those booleans to choose the access message.",
    returnFlow:
        "The program first creates small boolean results, then combines them into one larger decision.",
    steps: [
        { line: 1, text: "Python stores admin inside username." },
        { line: 2, text: "Python stores 1234 inside password." },
        { line: 3, text: "Python stores 2 inside attempts." },
        { line: 5, text: "Python checks whether username equals admin." },
        { line: 5, text: "correct_username becomes True." },
        { line: 6, text: "Python checks whether password equals 1234." },
        { line: 6, text: "correct_password becomes True." },
        { line: 7, text: "Python checks whether attempts < 3." },
        { line: 7, text: "not_locked becomes True." },
        { line: 9, text: "Python combines all three booleans using and." },
        { line: 9, text: "True and True and True is True." },
        { line: 10, text: "Python stores Access granted inside access." },
        { line: 14, text: "Python prints Access granted." }
    ],
    challenge: {
        title: "Simple Login Rule",
        difficulty: "Intermediate",
        description:
        "Create a login check that allows access only when email is correct, password is correct, and account is active.",
        hint:
        "Create boolean variables first, then combine them with and."
    }
    },

{
    id: 32,
    title: "Savings Goal Forecast",
    category: "python-basics",
    tag: "Question • Financial Algorithm",
    description: "Measure progress toward a savings goal",
    concepts: ["division","percentage","conditions"],
    codeExample: `current_savings = 750
goal = 1200
monthly_saving = 150

remaining = goal - current_savings
months_needed = remaining / monthly_saving
progress = current_savings / goal * 100

if progress >= 75:
    status = "Very close"
elif progress >= 50:
    status = "Halfway there"
else:
    status = "Just starting"

print(remaining)
print(months_needed)
print(status)`,
    output: `450
3.0
Halfway there`,
    algorithmExplanation:
        "The program calculates how much money is still needed, how many months it will take, and the current progress category.",
    returnExplanation:
        "The calculations produce remaining money, months needed, and a status message.",
    returnFlow:
        "Python moves from raw money values to useful planning information through several calculation steps.",
    steps: [
        { line: 1, text: "Python stores 750 inside current_savings." },
        { line: 2, text: "Python stores 1200 inside goal." },
        { line: 3, text: "Python stores 150 inside monthly_saving." },
        { line: 5, text: "Python subtracts 750 from 1200." },
        { line: 5, text: "remaining becomes 450." },
        { line: 6, text: "Python divides 450 by 150." },
        { line: 6, text: "months_needed becomes 3.0." },
        { line: 7, text: "Python calculates 750 / 1200 * 100." },
        { line: 7, text: "progress becomes 62.5." },
        { line: 9, text: "Python checks whether progress >= 75." },
        { line: 9, text: "62.5 >= 75 is false." },
        { line: 11, text: "Python checks whether progress >= 50." },
        { line: 11, text: "62.5 >= 50 is true." },
        { line: 12, text: "Python stores Halfway there inside status." },
        { line: 16, text: "Python prints 450." },
        { line: 17, text: "Python prints 3.0." },
        { line: 18, text: "Python prints Halfway there." }
    ],
    challenge: {
        title: "Trip Savings Planner",
        difficulty: "Intermediate",
        description:
        "Calculate how much money remains for a trip and how many months are needed to save it.",
        hint:
        "Use remaining = goal - current_savings."
    }
    },

{
    id: 33,
    title: "Energy Bill Estimator",
    category: "python-basics",
    tag: "Question • Multi-Step Calculation",
    description: "Estimate a bill from usage, rate and tax",
    concepts: ["arithmetic","tax","conditions"],
    codeExample: `kwh_used = 320
rate_per_kwh = 0.18
tax_rate = 0.05

base_bill = kwh_used * rate_per_kwh
tax = base_bill * tax_rate
total_bill = base_bill + tax

if kwh_used > 300:
    total_bill = total_bill + 10

print(base_bill)
print(tax)
print(total_bill)`,
    output: `57.599999999999994
2.88
70.47999999999999`,
    algorithmExplanation:
        "The program calculates the base electricity bill, adds tax, and applies an extra fee if usage is above 300 kWh.",
    returnExplanation:
        "No function returns a value. Each calculated value is stored and then printed.",
    returnFlow:
        "The total bill is built gradually: base cost, then tax, then optional high-usage fee.",
    steps: [
        { line: 1, text: "Python stores 320 inside kwh_used." },
        { line: 2, text: "Python stores 0.18 inside rate_per_kwh." },
        { line: 3, text: "Python stores 0.05 inside tax_rate." },
        { line: 5, text: "Python multiplies 320 by 0.18." },
        { line: 5, text: "base_bill becomes 57.6." },
        { line: 6, text: "Python calculates 57.6 * 0.05." },
        { line: 6, text: "tax becomes 2.88." },
        { line: 7, text: "Python adds 57.6 and 2.88." },
        { line: 7, text: "total_bill becomes 60.48." },
        { line: 9, text: "Python checks whether kwh_used > 300." },
        { line: 9, text: "320 > 300 is true." },
        { line: 10, text: "Python adds 10 to total_bill." },
        { line: 10, text: "total_bill becomes 70.48." },
        { line: 12, text: "Python prints 57.6." },
        { line: 13, text: "Python prints 2.88." },
        { line: 14, text: "Python prints 70.48." }
    ],
    challenge: {
        title: "Water Bill Estimator",
        difficulty: "Intermediate",
        description:
        "Calculate a water bill using usage, rate, tax, and an extra fee for high usage.",
        hint:
        "Build the final bill step by step."
    }
    },

{
    id: 34,
    title: "Course Readiness Checker",
    category: "python-basics",
    tag: "Question • Logical Readiness",
    description: "Decide readiness from several signals",
    concepts: ["boolean variables","and","or"],
    codeExample: `completed_lessons = 10
practice_score = 78
built_project = True
asked_for_help = False

enough_lessons = completed_lessons >= 10
good_score = practice_score >= 75
ready = enough_lessons and good_score and built_project

if ready or asked_for_help:
    next_step = "Move to Application Development"
else:
    next_step = "Review Python Foundations"

print(ready)
print(next_step)`,
    output: `True
Move to Application Development`,
    algorithmExplanation:
        "The program checks whether a learner completed enough lessons, scored well, and built a project. It then decides the next learning path.",
    returnExplanation:
        "The comparisons return boolean values. These booleans are combined into the final readiness decision.",
    returnFlow:
        "Python breaks a complex decision into smaller named boolean variables, making the logic easier to understand.",
    steps: [
        { line: 1, text: "Python stores 10 inside completed_lessons." },
        { line: 2, text: "Python stores 78 inside practice_score." },
        { line: 3, text: "Python stores True inside built_project." },
        { line: 4, text: "Python stores False inside asked_for_help." },
        { line: 6, text: "Python checks completed_lessons >= 10." },
        { line: 6, text: "enough_lessons becomes True." },
        { line: 7, text: "Python checks practice_score >= 75." },
        { line: 7, text: "good_score becomes True." },
        { line: 8, text: "Python combines enough_lessons, good_score, and built_project." },
        { line: 8, text: "True and True and True becomes True." },
        { line: 10, text: "Python checks ready or asked_for_help." },
        { line: 10, text: "True or False becomes True." },
        { line: 11, text: "Python stores Move to Application Development inside next_step." },
        { line: 15, text: "Python prints True." },
        { line: 16, text: "Python prints Move to Application Development." }
    ],
    challenge: {
        title: "AI Track Readiness",
        difficulty: "Intermediate",
        description:
        "Create a readiness checker for entering the AI track using lessons completed, math score, and project completion.",
        hint:
        "Break the decision into smaller boolean variables first."
    }
    },

{
    id: 35,
    title: "Python Foundations Mini Mission",
    category: "python-basics",
    tag: "Question • Deeper Foundations Project",
    description: "Combine imports, maths and validation",
    concepts: ["variables","import","math"],
    codeExample: `import math

study_hours = 6
sleep_hours = 7
focus_score = 8

daily_energy = sleep_hours * 10
study_power = study_hours * focus_score
raw_score = daily_energy + study_power

final_score = math.sqrt(raw_score) * 10
final_score = round(final_score, 1)

if study_hours < 0 or sleep_hours < 0:
    result = "Invalid data"
elif final_score >= 100:
    result = "Excellent preparation"
elif final_score >= 80:
    result = "Good preparation"
else:
    result = "Needs more balance"

print(final_score)
print(result)`,
    output: `108.6
Excellent preparation`,
    algorithmExplanation:
        "The program estimates study readiness using sleep, study hours, and focus. It validates the data, calculates a score, rounds it, and chooses a final result.",
    returnExplanation:
        "math.sqrt(raw_score) returns the square root of the raw score. round() returns the final score rounded to one decimal place.",
    returnFlow:
        "The program transforms simple inputs into a final decision through several processing stages: energy, study power, raw score, final score, validation, and result.",
    steps: [
        { line: 1, text: "Python imports the math module so it can use math.sqrt()." },
        { line: 3, text: "Python stores 6 inside study_hours." },
        { line: 4, text: "Python stores 7 inside sleep_hours." },
        { line: 5, text: "Python stores 8 inside focus_score." },
        { line: 7, text: "Python calculates sleep_hours * 10." },
        { line: 7, text: "daily_energy becomes 70." },
        { line: 8, text: "Python calculates study_hours * focus_score." },
        { line: 8, text: "study_power becomes 48." },
        { line: 9, text: "Python adds daily_energy and study_power." },
        { line: 9, text: "raw_score becomes 118." },
        { line: 11, text: "Python calculates the square root of 118." },
        { line: 11, text: "Python multiplies that result by 10." },
        { line: 11, text: "final_score becomes approximately 108.6278." },
        { line: 12, text: "Python rounds final_score to one decimal place." },
        { line: 12, text: "final_score becomes 108.6." },
        { line: 14, text: "Python checks whether study_hours < 0 or sleep_hours < 0." },
        { line: 14, text: "Both values are positive, so the validation condition is false." },
        { line: 16, text: "Python checks whether final_score >= 100." },
        { line: 16, text: "108.6 >= 100 is true." },
        { line: 17, text: "Python stores Excellent preparation inside result." },
        { line: 23, text: "Python prints 108.6." },
        { line: 24, text: "Python prints Excellent preparation." }
    ],
    challenge: {
        title: "Build a Daily Readiness",
        difficulty: "Advanced",
        description:
        "Create a calculator that uses sleep, study time, focus, validation, math.sqrt(), round(), and conditions to produce a readiness result.",
        hint:
        "Process the data in stages before making the final decision."
    }
    },

{
    id: 129,
    title: "String to Uppercase",
    category: "python-basics",
    tag: "Question • String Methods",
    description: "Change the case of a string",
    concepts: ["string methods","upper()","lower()"],
    codeExample: `name = "sara"
username = name.upper()
print(username)`,
    output: "SARA",
    algorithmExplanation:
        "Python calls the upper() method on the string sara. The method produces a new string with all letters converted to uppercase.",
    returnExplanation:
        "upper() returns a brand new string. The original name variable stays unchanged.",
    returnFlow:
        "String methods never change the original string. They always return a new version with the transformation applied.",
    steps: [
        { line: 1, text: "Python stores the text sara inside name." },
        { line: 2, text: "Python calls the upper() method on name." },
        { line: 2, text: "upper() converts every letter to uppercase." },
        { line: 2, text: "The new string SARA is stored inside username." },
        { line: 3, text: "Python prints SARA." }
    ],
    challenge: {
        title: "Normalize a Username",
        difficulty: "Beginner",
        description:
        "Store a name in lowercase, convert it to uppercase using upper(), and print the result.",
        hint:
        "Call .upper() directly on your string variable."
    }
    },

{
    id: 130,
    title: "f-Strings",
    category: "python-basics",
    tag: "Question • String Formatting",
    description: "Insert variables straight into text",
    concepts: ["f-string", "string formatting", "variables in text"],
    codeExample: `name = "Omar"
level = 5
message = f"Welcome back, {name}. You are on level {level}."
print(message)`,
    output: "Welcome back, Omar. You are on level 5.",
    algorithmExplanation:
        "Python evaluates the f-string by replacing each curly brace expression with the current value of that variable.",
    returnExplanation:
        "The f-string itself is the expression that returns the final combined string.",
    returnFlow:
        "Python reads the f-string from left to right and inserts each variable's value wherever it finds curly braces.",
    steps: [
        { line: 1, text: "Python stores Omar inside name." },
        { line: 2, text: "Python stores 5 inside level." },
        { line: 3, text: "Python reads the f-string and finds {name}." },
        { line: 3, text: "Python replaces {name} with Omar." },
        { line: 3, text: "Python replaces {level} with 5." },
        { line: 3, text: "message becomes the full combined sentence." },
        { line: 4, text: "Python prints the complete message." }
    ],
    challenge: {
        title: "Build a Profile Card",
        difficulty: "Beginner",
        description:
        "Create name and score variables, then use an f-string to print a one-sentence profile.",
        hint:
        "Start the string with f and put variable names inside curly braces."
    }
    },

{
    id: 131,
    title: "String Length",
    category: "python-basics",
    tag: "Question • String Measurement",
    description:
        "Use len() to measure how many characters are in a string.",
    concepts: ["len()", "string length", "character count"],
    codeExample: `password = "Secure99"
length = len(password)

if length >= 8:
    verdict = "Strong enough"
else:
    verdict = "Too short"

print(length)
print(verdict)`,
    output: `8
Strong enough`,
    algorithmExplanation:
        "Python counts the characters in the password string using len(), then checks whether the count meets the minimum requirement.",
    returnExplanation:
        "len(password) returns the integer 8. That number is stored in length and used in the condition.",
    returnFlow:
        "len() is called first to produce a count, then that count is used inside the condition to make a decision.",
    steps: [
        { line: 1, text: "Python stores Secure99 inside password." },
        { line: 2, text: "Python calls len(password)." },
        { line: 2, text: "len() counts all characters including digits." },
        { line: 2, text: "length becomes 8." },
        { line: 4, text: "Python checks whether length >= 8." },
        { line: 4, text: "8 >= 8 is true." },
        { line: 5, text: "Python stores Strong enough inside verdict." },
        { line: 9, text: "Python prints 8." },
        { line: 10, text: "Python prints Strong enough." }
    ],
    challenge: {
        title: "Username Length Check",
        difficulty: "Beginner",
        description:
        "Check whether a username has at least 6 characters and print an appropriate message.",
        hint:
        "Use len() on your username string."
    }
    },

{
    id: 132,
    title: "String Slicing",
    category: "python-basics",
    tag: "Question • String Access",
    description:
        "Extract part of a string using index positions.",
    concepts: ["slicing","index","substring"],
    codeExample: `course = "AlgoPath"
first_four = course[0:4]
last_four = course[4:]

print(first_four)
print(last_four)`,
    output: `Algo
Path`,
    algorithmExplanation:
        "Python uses square bracket slicing to extract a section of the string. The start index is included and the end index is excluded.",
    returnExplanation:
        "Slicing returns a new string containing only the selected characters.",
    returnFlow:
        "course[0:4] starts at index 0 and goes up to but not including index 4. course[4:] starts at index 4 and goes to the end.",
    steps: [
        { line: 1, text: "Python stores AlgoPath inside course." },
        { line: 2, text: "Python reads characters from index 0 to index 3." },
        { line: 2, text: "first_four becomes Algo." },
        { line: 3, text: "Python reads characters from index 4 to the end." },
        { line: 3, text: "last_four becomes Path." },
        { line: 5, text: "Python prints Algo." },
        { line: 6, text: "Python prints Path." }
    ],
    challenge: {
        title: "Extract a File Extension",
        difficulty: "Beginner",
        description:
        "Given the filename report.pdf, extract and print just the extension pdf using slicing.",
        hint:
        "Count the characters and find the index where the extension starts."
    }
    },

{
    id: 133,
    title: "strip() and replace()",
    category: "python-basics",
    tag: "Question • String Cleaning",
    description: "Trim spaces and replace characters",
    concepts: ["strip()","replace()","string cleaning"],
    codeExample: `raw_input = "  hello world  "
cleaned = raw_input.strip()
fixed = cleaned.replace("world", "Python")

print(cleaned)
print(fixed)`,
    output: `hello world
hello Python`,
    algorithmExplanation:
        "strip() removes the spaces from both ends of the string. replace() swaps one word for another inside the string.",
    returnExplanation:
        "strip() returns the cleaned string. replace() returns a new string with the substitution applied.",
    returnFlow:
        "Each method returns a new string. The result of strip() is passed into replace() in the next step.",
    steps: [
        { line: 1, text: "Python stores the text with leading and trailing spaces inside raw_input." },
        { line: 2, text: "Python calls strip() to remove spaces from both ends." },
        { line: 2, text: "cleaned becomes hello world with no surrounding spaces." },
        { line: 3, text: "Python calls replace() on cleaned." },
        { line: 3, text: "replace() swaps the word world with Python." },
        { line: 3, text: "fixed becomes hello Python." },
        { line: 5, text: "Python prints hello world." },
        { line: 6, text: "Python prints hello Python." }
    ],
    challenge: {
        title: "Fix a User Entry",
        difficulty: "Beginner",
        description:
        "Take a string with extra spaces and the word error in it. Strip the spaces and replace error with success.",
        hint:
        "Call strip() first, then replace()."
    }
    },

{
    id: 134,
    title: "Creating a List",
    category: "python-basics",
    tag: "Question • Lists",
    description:
        "Create a list and access its items using index positions.",
    concepts: ["list","index","access"],
    codeExample: `subjects = ["Math", "Science", "Python"]

first = subjects[0]
last = subjects[2]

print(first)
print(last)
print(len(subjects))`,
    output: `Math
Python
3`,
    algorithmExplanation:
        "Python stores three items in a list. Items are accessed by their position number starting from zero.",
    returnExplanation:
        "Indexing into a list returns the item at that position. len() returns the total number of items.",
    returnFlow:
        "The first item is always at index 0. Python counts from zero, not from one.",
    steps: [
        { line: 1, text: "Python creates a list with three string items." },
        { line: 3, text: "Python reads the item at index 0." },
        { line: 3, text: "first becomes Math." },
        { line: 4, text: "Python reads the item at index 2." },
        { line: 4, text: "last becomes Python." },
        { line: 6, text: "Python prints Math." },
        { line: 7, text: "Python prints Python." },
        { line: 8, text: "Python calls len(subjects) and returns 3." },
        { line: 8, text: "Python prints 3." }
    ],
    challenge: {
        title: "Pick From a Menu",
        difficulty: "Beginner",
        description:
        "Create a list of three meals and print the second one by index.",
        hint:
        "Remember that Python counts from zero."
    }
    },

{
    id: 135,
    title: "append() Builds a List",
    category: "python-basics",
    tag: "Question • Lists",
    description: "Grow a list one item at a time",
    concepts: ["append()","dynamic list","len()"],
    codeExample: `completed = []

completed.append("Lesson 1")
completed.append("Lesson 2")
completed.append("Lesson 3")

print(len(completed))
print(completed)`,
    output: `3
['Lesson 1', 'Lesson 2', 'Lesson 3']`,
    algorithmExplanation:
        "Python starts with an empty list. Each call to append() adds a new item to the end of the list.",
    returnExplanation:
        "append() does not return a value. It modifies the existing list in place.",
    returnFlow:
        "The list grows each time append() is called. len() is called after all items are added to count the final size.",
    steps: [
        { line: 1, text: "Python creates an empty list and stores it in completed." },
        { line: 3, text: "Python calls append() and adds Lesson 1 to the list." },
        { line: 4, text: "Python calls append() and adds Lesson 2 to the list." },
        { line: 5, text: "Python calls append() and adds Lesson 3 to the list." },
        { line: 7, text: "Python calls len(completed)." },
        { line: 7, text: "The list now has 3 items, so len() returns 3." },
        { line: 7, text: "Python prints 3." },
        { line: 8, text: "Python prints the full list with all three items." }
    ],
    challenge: {
        title: "Build a Task List",
        difficulty: "Beginner",
        description:
        "Start with an empty list, add four tasks using append(), and print the length.",
        hint:
        "Call append() four separate times."
    }
    },

{
    id: 136,
    title: "Loop Through a List",
    category: "python-basics",
    tag: "Question • for Loops",
    description:
        "Use a for loop to visit every item in a list one at a time.",
    concepts: ["for loop", "list iteration", "in keyword"],
    codeExample: `scores = [88, 72, 95, 60]

for score in scores:
    print(score)`,
    output: `88
72
95
60`,
    algorithmExplanation:
        "Python enters the for loop and assigns each item in scores to the variable score one at a time, then runs the print statement for each.",
    returnExplanation:
        "The for loop does not return a value. It repeats the body once for each item in the list.",
    returnFlow:
        "Python reads 88 first, prints it, then moves to 72, prints it, and continues until every item has been visited.",
    steps: [
        { line: 1, text: "Python creates a list with four numbers." },
        { line: 3, text: "Python starts the for loop. score gets the first item: 88." },
        { line: 4, text: "Python prints 88." },
        { line: 3, text: "Python moves to the next item. score becomes 72." },
        { line: 4, text: "Python prints 72." },
        { line: 3, text: "Python moves to the next item. score becomes 95." },
        { line: 4, text: "Python prints 95." },
        { line: 3, text: "Python moves to the last item. score becomes 60." },
        { line: 4, text: "Python prints 60." }
    ],
    challenge: {
        title: "Print Each City",
        difficulty: "Beginner",
        description:
        "Create a list of four city names and use a for loop to print each one.",
        hint:
        "Use for city in cities:"
    }
    },

{
    id: 137,
    title: "Sum and Average of a List",
    category: "python-basics",
    tag: "Question • List Algorithms",
    description: "Total a list and find its average",
    concepts: ["sum()","len()","average"],
    codeExample: `grades = [70, 85, 90, 80, 75]

total = sum(grades)
count = len(grades)
average = total / count

print(total)
print(average)`,
    output: `400
80.0`,
    algorithmExplanation:
        "Python uses sum() to add all items in the list, len() to count them, and divides to find the average.",
    returnExplanation:
        "sum(grades) returns 400. len(grades) returns 5. Dividing gives the average 80.0.",
    returnFlow:
        "The total must be calculated before the average because the average depends on it.",
    steps: [
        { line: 1, text: "Python creates a list with five grade values." },
        { line: 3, text: "Python calls sum(grades)." },
        { line: 3, text: "sum() adds all values: 70 + 85 + 90 + 80 + 75 = 400." },
        { line: 3, text: "total becomes 400." },
        { line: 4, text: "Python calls len(grades)." },
        { line: 4, text: "len() counts the items. count becomes 5." },
        { line: 5, text: "Python divides 400 by 5." },
        { line: 5, text: "average becomes 80.0." },
        { line: 7, text: "Python prints 400." },
        { line: 8, text: "Python prints 80.0." }
    ],
    challenge: {
        title: "Weekly Expense Average",
        difficulty: "Beginner",
        description:
        "Create a list of five daily expenses, calculate the total and the daily average, and print both.",
        hint:
        "Use sum() and len() before dividing."
    }
    },

{
    id: 138,
    title: "max() and min() on a List",
    category: "python-basics",
    tag: "Question • List Algorithms",
    description: "Find the highest and lowest values",
    concepts: ["max()","min()","list analysis"],
    codeExample: `temperatures = [22, 31, 18, 27, 14, 29]

highest = max(temperatures)
lowest = min(temperatures)
spread = highest - lowest

print(highest)
print(lowest)
print(spread)`,
    output: `31
14
17`,
    algorithmExplanation:
        "Python scans the entire list to find the largest value with max() and the smallest with min(). The difference between them gives the temperature spread.",
    returnExplanation:
        "max() returns 31 and min() returns 14. Subtracting them gives the spread of 17.",
    returnFlow:
        "Python evaluates max() and min() independently, then uses their results in further calculations.",
    steps: [
        { line: 1, text: "Python creates a list with six temperature values." },
        { line: 3, text: "Python calls max(temperatures)." },
        { line: 3, text: "max() scans all values and returns 31." },
        { line: 3, text: "highest becomes 31." },
        { line: 4, text: "Python calls min(temperatures)." },
        { line: 4, text: "min() scans all values and returns 14." },
        { line: 4, text: "lowest becomes 14." },
        { line: 5, text: "Python subtracts 14 from 31." },
        { line: 5, text: "spread becomes 17." },
        { line: 7, text: "Python prints 31." },
        { line: 8, text: "Python prints 14." },
        { line: 9, text: "Python prints 17." }
    ],
    challenge: {
        title: "Exam Score Range",
        difficulty: "Beginner",
        description:
        "Create a list of six exam scores, find the highest and lowest, and print their difference.",
        hint:
        "Use max() and min() before subtracting."
    }
    },

{
    id: 139,
    title: "List Slicing",
    category: "python-basics",
    tag: "Question • Lists",
    description:
        "Extract a portion of a list using slicing.",
    concepts: ["list slicing","start:end","sublist"],
    codeExample: `leaderboard = ["Ana", "Ben", "Clara", "Dan", "Eva"]

top_three = leaderboard[0:3]
bottom_two = leaderboard[3:]

print(top_three)
print(bottom_two)`,
    output: `['Ana', 'Ben', 'Clara']
['Dan', 'Eva']`,
    algorithmExplanation:
        "Python uses the same slicing syntax as strings to extract a portion of the list. The start index is included and the end index is excluded.",
    returnExplanation:
        "Slicing returns a new list containing only the selected items.",
    returnFlow:
        "leaderboard[0:3] gives items at positions 0, 1, and 2. leaderboard[3:] gives everything from position 3 to the end.",
    steps: [
        { line: 1, text: "Python creates a list with five names." },
        { line: 3, text: "Python reads items at positions 0, 1, and 2." },
        { line: 3, text: "top_three becomes a new list with Ana, Ben, and Clara." },
        { line: 4, text: "Python reads items from position 3 to the end." },
        { line: 4, text: "bottom_two becomes a new list with Dan and Eva." },
        { line: 6, text: "Python prints the top three names." },
        { line: 7, text: "Python prints the bottom two names." }
    ],
    challenge: {
        title: "First Half of a Playlist",
        difficulty: "Beginner",
        description:
        "Create a list of six songs and extract the first three using slicing.",
        hint:
        "Use playlist[0:3] or playlist[:3]."
    }
    },

{
    id: 140,
    title: "Tuples",
    category: "python-basics",
    tag: "Question • Tuples",
    description:
        "Store fixed data in a tuple and access its values by index.",
    concepts: ["tuple","immutable","index"],
    codeExample: `location = ("Cairo", 30.06, 31.24)

city = location[0]
latitude = location[1]
longitude = location[2]

print(city)
print(latitude)
print(longitude)`,
    output: `Cairo
30.06
31.24`,
    algorithmExplanation:
        "Python stores three related values in a tuple. Each value is accessed using its index position, just like a list.",
    returnExplanation:
        "Indexing a tuple returns the item at that position. Tuples cannot be changed after they are created.",
    returnFlow:
        "Tuples are used when data should stay fixed. You can read from them but cannot append or change their values.",
    steps: [
        { line: 1, text: "Python creates a tuple with three values: a city name and two coordinates." },
        { line: 3, text: "Python reads the item at index 0." },
        { line: 3, text: "city becomes Cairo." },
        { line: 4, text: "Python reads the item at index 1." },
        { line: 4, text: "latitude becomes 30.06." },
        { line: 5, text: "Python reads the item at index 2." },
        { line: 5, text: "longitude becomes 31.24." },
        { line: 7, text: "Python prints Cairo." },
        { line: 8, text: "Python prints 30.06." },
        { line: 9, text: "Python prints 31.24." }
    ],
    challenge: {
        title: "Store a Book Record",
        difficulty: "Beginner",
        description:
        "Create a tuple with a book title, author, and year, then print each value separately.",
        hint:
        "Use round brackets to create a tuple."
    }
    },

{
    id: 141,
    title: "Dictionary Basics",
    category: "python-basics",
    tag: "Question • Dictionaries",
    description:
        "Create a dictionary and read values using their keys.",
    concepts: ["dictionary", "key-value pairs", "dict access"],
    codeExample: `student = {
    "name": "Sara",
    "grade": 90,
    "passed": True
}

print(student["name"])
print(student["grade"])
print(student["passed"])`,
    output: `Sara
90
True`,
    algorithmExplanation:
        "Python stores student information in a dictionary where each piece of data has a label called a key. Values are retrieved by using their key inside square brackets.",
    returnExplanation:
        "Accessing a dictionary with a key returns the value stored at that key.",
    returnFlow:
        "Python looks up each key and returns its value instantly, without needing to search through positions like a list.",
    steps: [
        { line: 1, text: "Python creates a dictionary with three key-value pairs." },
        { line: 2, text: "The key name maps to the value Sara." },
        { line: 3, text: "The key grade maps to the value 90." },
        { line: 4, text: "The key passed maps to the value True." },
        { line: 7, text: "Python looks up the key name." },
        { line: 7, text: "Python prints Sara." },
        { line: 8, text: "Python looks up the key grade and prints 90." },
        { line: 9, text: "Python looks up the key passed and prints True." }
    ],
    challenge: {
        title: "Build a Product Entry",
        difficulty: "Beginner",
        description:
        "Create a dictionary for a product with name, price, and in_stock keys, then print each value.",
        hint:
        "Use curly braces and separate each key-value pair with a colon."
    }
    },

{
    id: 142,
    title: "Updating a Dictionary",
    category: "python-basics",
    tag: "Question • Dictionaries",
    description:
        "Change an existing dictionary value and add a brand new key.",
    concepts: ["dictionary update", "adding keys", "modifying data"],
    codeExample: `profile = {"name": "Omar", "xp": 0}

profile["xp"] = 150
profile["level"] = 2

print(profile["xp"])
print(profile["level"])`,
    output: `150
2`,
    algorithmExplanation:
        "Python updates the xp value from 0 to 150, then adds a completely new key called level with the value 2.",
    returnExplanation:
        "Assigning to a dictionary key either updates an existing value or creates a new key-value pair.",
    returnFlow:
        "If the key already exists, the assignment replaces the old value. If it does not exist, Python creates it.",
    steps: [
        { line: 1, text: "Python creates a dictionary with name and xp." },
        { line: 3, text: "Python accesses the key xp and replaces its value with 150." },
        { line: 4, text: "Python creates a new key level and stores 2 inside it." },
        { line: 6, text: "Python looks up xp and prints 150." },
        { line: 7, text: "Python looks up level and prints 2." }
    ],
    challenge: {
        title: "Update a Player Profile",
        difficulty: "Beginner",
        description:
        "Start with a dictionary containing a player name and score of 0. Update the score to 500 and add a rank key.",
        hint:
        "Use dict_name['key'] = value for both updating and adding."
    }
    },

{
    id: 143,
    title: "Looping a Dictionary",
    category: "python-basics",
    tag: "Question • Dictionaries",
    description: "Loop every key and value with items()",
    concepts: ["dict.items()", "for loop", "key-value iteration"],
    codeExample: `scores = {
    "Math": 90,
    "Science": 85,
    "Python": 98
}

for subject, score in scores.items():
    print(subject, score)`,
    output: `Math 90
Science 85
Python 98`,
    algorithmExplanation:
        "Python calls items() on the dictionary to get each key-value pair. The for loop assigns each pair to subject and score on every iteration.",
    returnExplanation:
        "items() returns all key-value pairs as tuples. The for loop unpacks each tuple into two variables.",
    returnFlow:
        "Python visits Math first, then Science, then Python, printing each subject and its score side by side.",
    steps: [
        { line: 1, text: "Python creates a dictionary with three subject scores." },
        { line: 7, text: "Python calls scores.items() to get all key-value pairs." },
        { line: 7, text: "Python assigns Math to subject and 90 to score." },
        { line: 8, text: "Python prints Math 90." },
        { line: 7, text: "Python moves to the next pair: subject becomes Science, score becomes 85." },
        { line: 8, text: "Python prints Science 85." },
        { line: 7, text: "Python moves to the last pair: subject becomes Python, score becomes 98." },
        { line: 8, text: "Python prints Python 98." }
    ],
    challenge: {
        title: "Print a Price List",
        difficulty: "Beginner",
        description:
        "Create a dictionary of four items with their prices, then loop through and print each item and price.",
        hint:
        "Use for item, price in menu.items():"
    }
    },

{
    id: 144,
    title: "for Loop with range()",
    category: "python-basics",
    tag: "Question • Loops",
    description:
        "Use range() to control exactly how many times a loop runs.",
    concepts: ["for loop","range()","counting"],
    codeExample: `total = 0

for i in range(1, 6):
    total = total + i

print(total)`,
    output: "15",
    algorithmExplanation:
        "Python counts from 1 to 5 using range(1, 6). Each number is added to total one at a time, building up the sum of 1 through 5.",
    returnExplanation:
        "range(1, 6) generates the numbers 1, 2, 3, 4, 5. The loop adds each one to total until the loop finishes.",
    returnFlow:
        "The variable i takes each value in the range in order. total grows with each loop iteration.",
    steps: [
        { line: 1, text: "Python creates total and stores 0." },
        { line: 3, text: "Python starts the loop. i becomes 1. total becomes 1." },
        { line: 3, text: "i becomes 2. total becomes 3." },
        { line: 3, text: "i becomes 3. total becomes 6." },
        { line: 3, text: "i becomes 4. total becomes 10." },
        { line: 3, text: "i becomes 5. total becomes 15." },
        { line: 3, text: "range is exhausted. The loop ends." },
        { line: 5, text: "Python prints 15." }
    ],
    challenge: {
        title: "Sum Even Numbers",
        difficulty: "Intermediate",
        description:
        "Use range() to loop from 2 to 10 in steps of 2 and print the total of those even numbers.",
        hint:
        "range() accepts a third argument as a step value."
    }
    },

{
    id: 145,
    title: "while Loop Countdown",
    category: "python-basics",
    tag: "Question • Loops",
    description: "Count down until the condition fails",
    concepts: ["while loop","condition","decrement"],
    codeExample: `count = 5

while count > 0:
    print(count)
    count = count - 1

print("Done")`,
    output: `5
4
3
2
1
Done`,
    algorithmExplanation:
        "Python checks whether count is greater than zero before each iteration. It prints the count and decreases it by 1 each time until the condition becomes false.",
    returnExplanation:
        "The while loop does not return a value. It repeats as long as the condition is true.",
    returnFlow:
        "count starts at 5. Each loop reduces it by 1. When count reaches 0, the condition becomes false and the loop exits.",
    steps: [
        { line: 1, text: "Python stores 5 inside count." },
        { line: 3, text: "Python checks whether count > 0. 5 > 0 is true." },
        { line: 4, text: "Python prints 5." },
        { line: 5, text: "Python reduces count from 5 to 4." },
        { line: 3, text: "Python checks again. 4 > 0 is true." },
        { line: 4, text: "Python prints 4." },
        { line: 3, text: "This continues until count reaches 0." },
        { line: 3, text: "0 > 0 is false. The loop ends." },
        { line: 7, text: "Python prints Done." }
    ],
    challenge: {
        title: "Rocket Countdown",
        difficulty: "Beginner",
        description:
        "Count down from 10 to 1 using a while loop, then print Launch!",
        hint:
        "Decrease count by 1 inside the loop."
    }
    },

{
    id: 146,
    title: "while Loop Accumulator",
    category: "python-basics",
    tag: "Question • Loops",
    description:
        "Use a while loop with an accumulator to build a growing total.",
    concepts: ["while loop","accumulator","condition"],
    codeExample: `total = 0
number = 1

while number <= 5:
    total = total + number
    number = number + 1

print(total)`,
    output: "15",
    algorithmExplanation:
        "Python adds numbers 1 through 5 to total using a while loop. The loop continues as long as number is 5 or less.",
    returnExplanation:
        "The loop accumulates 1 + 2 + 3 + 4 + 5 = 15 inside total.",
    returnFlow:
        "total grows with each loop. number is also updated each time so the loop eventually exits.",
    steps: [
        { line: 1, text: "Python stores 0 inside total." },
        { line: 2, text: "Python stores 1 inside number." },
        { line: 4, text: "Python checks number <= 5. 1 <= 5 is true." },
        { line: 5, text: "Python adds 1 to total. total becomes 1." },
        { line: 6, text: "Python increases number to 2." },
        { line: 4, text: "Python checks 2 <= 5. The loop continues." },
        { line: 5, text: "total grows: 1, 3, 6, 10, 15." },
        { line: 4, text: "When number becomes 6, the condition is false." },
        { line: 8, text: "Python prints 15." }
    ],
    challenge: {
        title: "Multiply with a Loop",
        difficulty: "Intermediate",
        description:
        "Use a while loop to multiply numbers 1 through 4 together and print the result.",
        hint:
        "Start total at 1 and multiply instead of adding."
    }
    },

{
    id: 147,
    title: "Your First Function",
    category: "python-basics",
    tag: "Question • Functions",
    description:
        "Write a function that takes a number and returns its double.",
    concepts: ["def","return","function call"],
    codeExample: `def double(n):
    return n * 2

result = double(7)
print(result)`,
    output: "14",
    algorithmExplanation:
        "Python defines a function called double that multiplies its input by 2 and returns the result. Calling double(7) produces 14.",
    returnExplanation:
        "return n * 2 sends the calculated value back to wherever the function was called. That value is stored in result.",
    returnFlow:
        "The function definition runs first, but no calculation happens yet. When double(7) is called, Python runs the function body with n = 7.",
    steps: [
        { line: 1, text: "Python reads the function definition and registers it." },
        { line: 4, text: "Python calls double(7). n is set to 7 inside the function." },
        { line: 2, text: "Python calculates 7 * 2." },
        { line: 2, text: "The function returns 14 to the caller." },
        { line: 4, text: "The returned value 14 is stored in result." },
        { line: 5, text: "Python prints 14." }
    ],
    challenge: {
        title: "Write a Triple Function",
        difficulty: "Beginner",
        description:
        "Write a function called triple that returns a number multiplied by 3, then call it with 5 and print the result.",
        hint:
        "Use return inside the function."
    }
    },

{
    id: 148,
    title: "Function with Two Parameters",
    category: "python-basics",
    tag: "Question • Functions",
    description: "Combine two inputs inside a function",
    concepts: ["parameters","arguments","multiple inputs"],
    codeExample: `def full_name(first, last):
    return first + " " + last

name = full_name("Alex", "Morgan")
print(name)`,
    output: "Alex Morgan",
    algorithmExplanation:
        "The function receives two separate name parts and joins them with a space, returning the combined full name.",
    returnExplanation:
        "The return statement sends back the combined string. That string is stored in name.",
    returnFlow:
        "first receives Alex and last receives Morgan. Python builds the combined string and returns it.",
    steps: [
        { line: 1, text: "Python registers the full_name function definition." },
        { line: 4, text: "Python calls full_name with Alex and Morgan as arguments." },
        { line: 4, text: "first receives Alex and last receives Morgan." },
        { line: 2, text: "Python joins Alex and Morgan with a space." },
        { line: 2, text: "The function returns the string Alex Morgan." },
        { line: 4, text: "The returned value is stored in name." },
        { line: 5, text: "Python prints Alex Morgan." }
    ],
    challenge: {
        title: "Build a Greeting Function",
        difficulty: "Beginner",
        description:
        "Write a function that takes a name and a city and returns a greeting like Welcome, Sara from Cairo!",
        hint:
        "Use an f-string inside the return statement."
    }
    },

{
    id: 149,
    title: "Default Parameters",
    category: "python-basics",
    tag: "Question • Functions",
    description: "Give a parameter a fallback value",
    concepts: ["default parameter", "optional argument", "function flexibility"],
    codeExample: `def greet(name, greeting="Hello"):
    return f"{greeting}, {name}!"

print(greet("Sara"))
print(greet("Omar", "Welcome back"))`,
    output: `Hello, Sara!
Welcome back, Omar!`,
    algorithmExplanation:
        "The greeting parameter has a default value of Hello. When only name is passed, greeting uses its default. When both are passed, the custom greeting is used instead.",
    returnExplanation:
        "The function returns the combined f-string in both cases. Only the value of greeting differs.",
    returnFlow:
        "Python uses the provided argument first. If no argument is given, it falls back to the default value.",
    steps: [
        { line: 1, text: "Python registers greet with greeting defaulting to Hello." },
        { line: 4, text: "Python calls greet(Sara). Only name is provided." },
        { line: 4, text: "greeting uses its default value: Hello." },
        { line: 2, text: "Python builds the f-string: Hello, Sara!" },
        { line: 4, text: "Python prints Hello, Sara!" },
        { line: 5, text: "Python calls greet(Omar, Welcome back)." },
        { line: 5, text: "greeting receives the custom value: Welcome back." },
        { line: 2, text: "Python builds the f-string: Welcome back, Omar!" },
        { line: 5, text: "Python prints Welcome back, Omar!" }
    ],
    challenge: {
        title: "Flexible Farewell",
        difficulty: "Beginner",
        description:
        "Write a function say_bye(name, message='Goodbye') and call it twice: once with only a name and once with a custom message.",
        hint:
        "Put the default value after the = sign in the parameter."
    }
    },

{
    id: 150,
    title: "Returning Two Values",
    category: "python-basics",
    tag: "Question • Functions",
    description: "Return two values and unpack them",
    concepts: ["multiple return values","tuple unpacking","min"],
    codeExample: `def extremes(numbers):
    return min(numbers), max(numbers)

low, high = extremes([3, 1, 7, 4, 9, 2])

print(low)
print(high)`,
    output: `1
9`,
    algorithmExplanation:
        "The function returns two values separated by a comma, which Python packages into a tuple. The caller unpacks that tuple into two separate variables.",
    returnExplanation:
        "return min(numbers), max(numbers) creates a tuple of two values. Python automatically unpacks it into low and high.",
    returnFlow:
        "The caller uses two variables on the left side of the assignment to receive the two returned values in order.",
    steps: [
        { line: 1, text: "Python registers the extremes function." },
        { line: 4, text: "Python calls extremes with a list of six numbers." },
        { line: 2, text: "Python calls min() on the list and gets 1." },
        { line: 2, text: "Python calls max() on the list and gets 9." },
        { line: 2, text: "The function returns the tuple (1, 9)." },
        { line: 4, text: "low receives 1 and high receives 9." },
        { line: 6, text: "Python prints 1." },
        { line: 7, text: "Python prints 9." }
    ],
    challenge: {
        title: "First and Last",
        difficulty: "Intermediate",
        description:
        "Write a function that takes a list and returns the first and last items. Call it and print both returned values.",
        hint:
        "Use list[0] and list[-1] inside the function."
    }
    },

{
    id: 151,
    title: "Passing a List to a Function",
    category: "python-basics",
    tag: "Question • Functions and Lists",
    description: "Process a list inside a function",
    concepts: ["functions","list parameter","sum()"],
    codeExample: `def total_score(scores):
    return sum(scores)

points = [15, 20, 10, 25, 30]
result = total_score(points)

print(result)`,
    output: "100",
    algorithmExplanation:
        "The function receives the list, uses sum() to add all values, and returns the total. The caller stores and prints the result.",
    returnExplanation:
        "sum(scores) returns 100. The function sends that value back using return.",
    returnFlow:
        "The list is passed into the function. The function reads from it and returns the computed total.",
    steps: [
        { line: 1, text: "Python registers the total_score function." },
        { line: 4, text: "Python creates a list with five point values." },
        { line: 5, text: "Python calls total_score(points)." },
        { line: 5, text: "scores inside the function refers to the same list." },
        { line: 2, text: "Python calls sum(scores)." },
        { line: 2, text: "sum() adds 15 + 20 + 10 + 25 + 30 = 100." },
        { line: 2, text: "The function returns 100." },
        { line: 5, text: "result receives 100." },
        { line: 7, text: "Python prints 100." }
    ],
    challenge: {
        title: "Average Score Function",
        difficulty: "Intermediate",
        description:
        "Write a function that takes a list of scores and returns the average. Call it with five numbers and print the result.",
        hint:
        "Divide sum() by len() inside the function."
    }
    },

{
    id: 152,
    title: "List Comprehension",
    category: "python-basics",
    tag: "Question • List Comprehension",
    description: "Build a new list in one expression",
    concepts: ["list comprehension", "transformation", "one-line list building"],
    codeExample: `prices = [10, 25, 40, 15, 30]

discounted = [p * 0.9 for p in prices]

print(discounted)`,
    output: "[9.0, 22.5, 36.0, 13.5, 27.0]",
    algorithmExplanation:
        "Python goes through each price in the list, applies the 10 percent discount, and builds a new list with all the results in one expression.",
    returnExplanation:
        "The list comprehension returns a brand new list. The original prices list is unchanged.",
    returnFlow:
        "Python reads p from prices, computes p * 0.9, adds the result to the new list, and repeats for every item.",
    steps: [
        { line: 1, text: "Python creates the original prices list." },
        { line: 3, text: "Python starts building a new list using the comprehension." },
        { line: 3, text: "p gets 10. 10 * 0.9 = 9.0 is added to discounted." },
        { line: 3, text: "p gets 25. 25 * 0.9 = 22.5 is added." },
        { line: 3, text: "p gets 40. 40 * 0.9 = 36.0 is added." },
        { line: 3, text: "p gets 15. 15 * 0.9 = 13.5 is added." },
        { line: 3, text: "p gets 30. 30 * 0.9 = 27.0 is added." },
        { line: 3, text: "The comprehension is complete. discounted has 5 values." },
        { line: 5, text: "Python prints the full discounted list." }
    ],
    challenge: {
        title: "Square Each Number",
        difficulty: "Intermediate",
        description:
        "Create a list of numbers 1 through 6 and use a list comprehension to build a new list of their squares.",
        hint:
        "Use [n ** 2 for n in numbers]."
    }
    },

{
    id: 153,
    title: "Python Basics Capstone",
    category: "python-basics",
    tag: "Question • Capstone Project",
    description: "Combine lists, dicts, functions and loops",
    concepts: ["functions","lists","dictionaries"],
    codeExample: `def classify(score):
    if score >= 90:
        return "Excellent"
    elif score >= 70:
        return "Good"
    else:
        return "Needs work"

results = []
students = {"Alice": 92, "Ben": 74, "Clara": 55}

for name, score in students.items():
    label = classify(score)
    results.append(f"{name}: {label}")

for line in results:
    print(line)`,
    output: `Alice: Excellent
Ben: Good
Clara: Needs work`,
    algorithmExplanation:
        "The program defines a classify function, loops through a dictionary of student scores, calls the function for each score, builds a results list with f-strings, then prints each result.",
    returnExplanation:
        "classify() returns a label string based on the score. That string is embedded in the f-string before being appended to results.",
    returnFlow:
        "Data flows from the dictionary into the function, back as a label, into the f-string, into the list, and finally to the screen.",
    steps: [
        { line: 1, text: "Python registers the classify function." },
        { line: 9, text: "Python creates an empty results list." },
        { line: 10, text: "Python creates a dictionary of student names and scores." },
        { line: 12, text: "Python starts looping. name becomes Alice, score becomes 92." },
        { line: 13, text: "Python calls classify(92). 92 >= 90 is true. Returns Excellent." },
        { line: 14, text: "Python builds the f-string: Alice: Excellent." },
        { line: 14, text: "Python appends that string to results." },
        { line: 12, text: "name becomes Ben, score becomes 74." },
        { line: 13, text: "Python calls classify(74). 74 >= 70 is true. Returns Good." },
        { line: 14, text: "Python appends Ben: Good to results." },
        { line: 12, text: "name becomes Clara, score becomes 55." },
        { line: 13, text: "Python calls classify(55). Both conditions are false. Returns Needs work." },
        { line: 14, text: "Python appends Clara: Needs work to results." },
        { line: 16, text: "Python loops through results and prints each line." }
    ],
    challenge: {
        title: "Build a Leaderboard",
        difficulty: "Advanced",
        description:
        "Create a dictionary of five players and scores, write a classify function for rank labels, build a list of formatted results using a loop and f-strings, and print the leaderboard.",
        hint:
        "Follow the exact same pattern: define function, create dict, loop with items(), classify, append, print."
    }
    },

{
    id: 154,
    title: "split() and join()",
    category: "python-basics",
    tag: "Question • String Methods",
    description: "Break a sentence apart and rejoin it",
    concepts: ["split()","join()","string to list"],
    codeExample: `sentence = "Python is fun to learn"
words = sentence.split()
joined = "-".join(words)

print(words)
print(joined)`,
    output: `['Python', 'is', 'fun', 'to', 'learn']
Python-is-fun-to-learn`,
    algorithmExplanation: "split() breaks the string at each space and returns a list of words. join() takes a list and combines all items into one string using the given separator.",
    returnExplanation: "split() returns a list. join() returns a new string.",
    returnFlow: "The string becomes a list with split(), then the list becomes a string again with join().",
    steps: [
        { line: 1, text: "Python stores the sentence inside the variable." },
        { line: 2, text: "Python calls split() with no arguments." },
        { line: 2, text: "split() breaks the sentence at every space." },
        { line: 2, text: "words becomes a list of five strings." },
        { line: 3, text: "Python calls join() using a dash as the separator." },
        { line: 3, text: "join() combines all words with a dash between them." },
        { line: 5, text: "Python prints the list of words." },
        { line: 6, text: "Python prints the dash-separated string." }
    ],
    challenge: {
        title: "CSV Row Parser",
        difficulty: "Beginner",
        description: "Take the string 'Alice,90,Python' and split it by comma, then join with ' | ' separator.",
        hint: "Pass the separator character to split()."
    }
    },

{
    id: 155,
    title: "find() and count()",
    category: "python-basics",
    tag: "Question • String Methods",
    description: "Search a string and count matches",
    concepts: ["find()","count()","string search"],
    codeExample: `email = "omar@algopath.com"
at_pos = email.find("@")
dot_count = email.count(".")

print(at_pos)
print(dot_count)`,
    output: `4
1`,
    algorithmExplanation: "find() scans the string from left to right and returns the index of the first match. count() scans the entire string and returns how many times the target appears.",
    returnExplanation: "find() returns the integer index. count() returns the integer frequency.",
    returnFlow: "Both methods scan the string independently and return a single integer result.",
    steps: [
        { line: 1, text: "Python stores the email address string." },
        { line: 2, text: "Python calls find('@') on the string." },
        { line: 2, text: "find() scans left to right and finds @ at position 4." },
        { line: 2, text: "at_pos becomes 4." },
        { line: 3, text: "Python calls count('.') on the string." },
        { line: 3, text: "count() finds two dots: one in algopath.com and one separating com." },
        { line: 3, text: "dot_count becomes 2." },
        { line: 5, text: "Python prints 4." },
        { line: 6, text: "Python prints 2." }
    ],
    challenge: {
        title: "Validate an Email",
        difficulty: "Beginner",
        description: "Use find() to check if '@' exists in a string and print whether it looks like a valid email.",
        hint: "find() returns -1 when the character is not found."
    }
    },

{
    id: 156,
    title: "startswith() and endswith()",
    category: "python-basics",
    tag: "Question • String Methods",
    description: "Check whether a string starts or ends with a specific pattern.",
    concepts: ["startswith()","endswith()","string validation"],
    codeExample: `filename = "report_2024.pdf"

is_pdf = filename.endswith(".pdf")
is_rep = filename.startswith("report")

print(is_pdf)
print(is_rep)`,
    output: `True
True`,
    algorithmExplanation: "startswith() checks the beginning of the string. endswith() checks the end. Both return a boolean value immediately.",
    returnExplanation: "Both methods return True or False depending on whether the pattern matches.",
    returnFlow: "Python checks only the relevant end of the string, not the entire content.",
    steps: [
        { line: 1, text: "Python stores the filename string." },
        { line: 3, text: "Python calls endswith('.pdf')." },
        { line: 3, text: "The string ends with .pdf so is_pdf becomes True." },
        { line: 4, text: "Python calls startswith('report')." },
        { line: 4, text: "The string begins with report so is_rep becomes True." },
        { line: 6, text: "Python prints True." },
        { line: 7, text: "Python prints True." }
    ],
    challenge: {
        title: "File Type Detector",
        difficulty: "Beginner",
        description: "Check whether a filename ends with '.jpg' or '.png' and print the appropriate file type.",
        hint: "Use endswith() in an if-elif structure."
    }
    },

{
    id: 157,
    title: "Checking String Content",
    category: "python-basics",
    tag: "Question • String Validation",
    description: "Test whether a string is numeric or alphabetic",
    concepts: ["isdigit()","isalpha()","isalnum()"],
    codeExample: `code = "ABC123"
pin = "4892"
name = "Sara"

print(code.isalnum())
print(pin.isdigit())
print(name.isalpha())`,
    output: `True
True
True`,
    algorithmExplanation: "isalnum() returns True if every character is a letter or digit. isdigit() returns True for digit-only strings. isalpha() returns True for letter-only strings.",
    returnExplanation: "Each method returns a boolean. They do not change the string.",
    returnFlow: "Python evaluates every character in the string and returns True only if all characters match the rule.",
    steps: [
        { line: 1, text: "Python stores a mixed string of letters and digits." },
        { line: 2, text: "Python stores a digit-only string." },
        { line: 3, text: "Python stores a letter-only string." },
        { line: 5, text: "isalnum() checks code. All characters are letters or digits. Returns True." },
        { line: 6, text: "isdigit() checks pin. All characters are digits. Returns True." },
        { line: 7, text: "isalpha() checks name. All characters are letters. Returns True." }
    ],
    challenge: {
        title: "Input Validator",
        difficulty: "Intermediate",
        description: "Ask the user (simulate with a variable) to enter a PIN and check whether it is digits-only.",
        hint: "Use isdigit() on the string."
    }
    },

{
    id: 158,
    title: "Reversing a String",
    category: "python-basics",
    tag: "Question • String Techniques",
    description: "Reverse a string using slicing with a step of -1.",
    concepts: ["slice step","[::-1]","reverse"],
    codeExample: `word = "Python"
reversed_word = word[::-1]

print(reversed_word)
print(word == reversed_word)`,
    output: `nohtyP
False`,
    algorithmExplanation: "The slice [::-1] reads the string from the last character to the first, effectively reversing it.",
    returnExplanation: "[::-1] returns a new string. The original is unchanged.",
    returnFlow: "Python walks backwards through every character and builds a new string.",
    steps: [
        { line: 1, text: "Python stores Python inside word." },
        { line: 2, text: "Python applies slice [::-1] to word." },
        { line: 2, text: "The slice starts from the end and steps backwards by 1." },
        { line: 2, text: "reversed_word becomes nohtyP." },
        { line: 4, text: "Python prints nohtyP." },
        { line: 5, text: "Python compares word and reversed_word." },
        { line: 5, text: "Python vs nohtyP are not equal. Returns False." }
    ],
    challenge: {
        title: "Palindrome Detector",
        difficulty: "Intermediate",
        description: "Check whether the string 'racecar' is a palindrome by comparing it to its reverse.",
        hint: "A palindrome equals its own reverse."
    }
    },

{
    id: 159,
    title: "title() and capitalize()",
    category: "python-basics",
    tag: "Question • String Formatting",
    description: "Format text properly using title case and sentence case.",
    concepts: ["title()", "capitalize()", "text formatting"],
    codeExample: `blog_title = "learning python step by step"
headline = blog_title.title()
sentence = blog_title.capitalize()

print(headline)
print(sentence)`,
    output: `Learning Python Step By Step
Learning python step by step`,
    algorithmExplanation: "title() capitalizes the first letter of every word. capitalize() capitalizes only the very first letter of the entire string.",
    returnExplanation: "Both methods return a new string without modifying the original.",
    returnFlow: "title() applies capitalization to every word boundary. capitalize() touches only the first character.",
    steps: [
        { line: 1, text: "Python stores the lowercase blog title." },
        { line: 2, text: "Python calls title() on blog_title." },
        { line: 2, text: "title() capitalizes the first letter of each word." },
        { line: 2, text: "headline becomes Learning Python Step By Step." },
        { line: 3, text: "Python calls capitalize() on blog_title." },
        { line: 3, text: "capitalize() uppercases only the L in Learning." },
        { line: 3, text: "sentence becomes Learning python step by step." },
        { line: 5, text: "Python prints the title-cased version." },
        { line: 6, text: "Python prints the sentence-cased version." }
    ],
    challenge: {
        title: "Proper Name Formatter",
        difficulty: "Beginner",
        description: "Take a full name in all lowercase and print it in title case.",
        hint: "Use title() on the name string."
    }
    },

{
    id: 160,
    title: "in and not in with Strings",
    category: "python-basics",
    tag: "Question • Membership Test",
    description: "Check whether text contains a word",
    concepts: ["in operator","not in","membership test"],
    codeExample: `bio = "I love coding with Python"

has_python = "Python" in bio
has_java = "Java" in bio

print(has_python)
print(has_java)`,
    output: `True
False`,
    algorithmExplanation: "The in operator searches the string for the target substring. It returns True if the substring is found anywhere inside.",
    returnExplanation: "in returns a boolean value. It does not return the position, only whether the match exists.",
    returnFlow: "Python scans bio looking for Python and finds it, returning True. Then it scans for Java, does not find it, and returns False.",
    steps: [
        { line: 1, text: "Python stores the bio string." },
        { line: 3, text: "Python uses in to search for Python inside bio." },
        { line: 3, text: "Python is found. has_python becomes True." },
        { line: 4, text: "Python uses in to search for Java inside bio." },
        { line: 4, text: "Java is not found. has_java becomes False." },
        { line: 6, text: "Python prints True." },
        { line: 7, text: "Python prints False." }
    ],
    challenge: {
        title: "Spam Word Detector",
        difficulty: "Beginner",
        description: "Check whether the word 'offer' appears in a message string and print a warning if it does.",
        hint: "Use if 'offer' in message:"
    }
    },

{
    id: 161,
    title: "List sort() and sorted()",
    category: "python-basics",
    tag: "Question • List Operations",
    description: "Sort in place or make a sorted copy",
    concepts: ["sort()","sorted()","in-place vs copy"],
    codeExample: `numbers = [5, 2, 8, 1, 9, 3]

copy = sorted(numbers)
numbers.sort()

print(copy)
print(numbers)`,
    output: `[1, 2, 3, 5, 8, 9]
[1, 2, 3, 5, 8, 9]`,
    algorithmExplanation: "sorted() creates a new sorted list and leaves the original unchanged. sort() modifies the original list directly.",
    returnExplanation: "sorted() returns a new list. sort() returns None because it modifies the list in place.",
    returnFlow: "copy receives the sorted list from sorted(). Then numbers itself is sorted by sort().",
    steps: [
        { line: 1, text: "Python creates an unsorted list of six numbers." },
        { line: 3, text: "Python calls sorted(numbers)." },
        { line: 3, text: "sorted() creates a new sorted list without changing numbers." },
        { line: 3, text: "copy becomes [1, 2, 3, 5, 8, 9]." },
        { line: 4, text: "Python calls numbers.sort()." },
        { line: 4, text: "sort() sorts the list in place. numbers itself changes." },
        { line: 6, text: "Python prints copy." },
        { line: 7, text: "Python prints the now-sorted numbers list." }
    ],
    challenge: {
        title: "Top Scores Board",
        difficulty: "Beginner",
        description: "Create a list of scores, sort them in descending order, and print the result.",
        hint: "Use sort(reverse=True) or sorted(scores, reverse=True)."
    }
    },

{
    id: 162,
    title: "List remove() and pop()",
    category: "python-basics",
    tag: "Question • List Operations",
    description: "Remove list items by value or index",
    concepts: ["remove()","pop()","list deletion"],
    codeExample: `tasks = ["email", "meeting", "coding", "review"]

tasks.remove("meeting")
last = tasks.pop()

print(tasks)
print(last)`,
    output: `['email', 'coding']
review`,
    algorithmExplanation: "remove() finds the first occurrence of a value and deletes it. pop() removes the item at the given index (default is the last item) and returns it.",
    returnExplanation: "remove() returns None. pop() returns the removed item so you can use it.",
    returnFlow: "After remove(), meeting is gone. After pop(), review is removed from the list and returned to last.",
    steps: [
        { line: 1, text: "Python creates a list of four tasks." },
        { line: 3, text: "Python calls remove('meeting')." },
        { line: 3, text: "remove() finds meeting and deletes it from the list." },
        { line: 4, text: "Python calls pop() with no argument." },
        { line: 4, text: "pop() removes the last item: review." },
        { line: 4, text: "The removed value review is stored in last." },
        { line: 6, text: "Python prints the remaining list: email and coding." },
        { line: 7, text: "Python prints review." }
    ],
    challenge: {
        title: "Queue Simulator",
        difficulty: "Beginner",
        description: "Create a list of three names. Remove the first name using pop(0) and print who was served.",
        hint: "pop(0) removes and returns the first item."
    }
    },

{
    id: 163,
    title: "List insert() and index()",
    category: "python-basics",
    tag: "Question • List Operations",
    description: "Insert at a position and find one",
    concepts: ["insert()","index()","list position"],
    codeExample: `lineup = ["Alice", "Clara", "Dan"]

lineup.insert(1, "Ben")
pos = lineup.index("Clara")

print(lineup)
print(pos)`,
    output: `['Alice', 'Ben', 'Clara', 'Dan']
2`,
    algorithmExplanation: "insert(1, 'Ben') places Ben at position 1, shifting all later items right. index('Clara') scans the list and returns the position where Clara is now found.",
    returnExplanation: "insert() returns None. index() returns the integer position of the first match.",
    returnFlow: "After insertion, Clara moves from position 1 to position 2. index() then confirms her new position.",
    steps: [
        { line: 1, text: "Python creates a list with three names." },
        { line: 3, text: "Python calls insert(1, 'Ben')." },
        { line: 3, text: "Ben is placed at position 1. Alice stays at 0. Clara shifts to 2." },
        { line: 4, text: "Python calls index('Clara')." },
        { line: 4, text: "index() scans and finds Clara at position 2." },
        { line: 4, text: "pos becomes 2." },
        { line: 6, text: "Python prints the updated list." },
        { line: 7, text: "Python prints 2." }
    ],
    challenge: {
        title: "Priority Insert",
        difficulty: "Intermediate",
        description: "Create a list of tasks, insert an urgent task at position 0, then find its index to confirm placement.",
        hint: "index() searches by value, not by position."
    }
    },

{
    id: 164,
    title: "enumerate()",
    category: "python-basics",
    tag: "Question • Loops",
    description: "Loop with the position and the value",
    concepts: ["enumerate()","index and value","for loop"],
    codeExample: `fruits = ["apple", "banana", "cherry"]

for i, fruit in enumerate(fruits):
    print(i, fruit)`,
    output: `0 apple
1 banana
2 cherry`,
    algorithmExplanation: "enumerate() wraps the list and pairs each item with its index. The for loop unpacks both values in each iteration.",
    returnExplanation: "enumerate() returns pairs of (index, value). The loop assigns each pair to i and fruit.",
    returnFlow: "Python generates (0, apple), then (1, banana), then (2, cherry), printing both values each time.",
    steps: [
        { line: 1, text: "Python creates a list of three fruits." },
        { line: 3, text: "Python calls enumerate(fruits)." },
        { line: 3, text: "enumerate() produces: (0, apple), (1, banana), (2, cherry)." },
        { line: 3, text: "First iteration: i gets 0, fruit gets apple." },
        { line: 4, text: "Python prints 0 apple." },
        { line: 3, text: "Second iteration: i gets 1, fruit gets banana." },
        { line: 4, text: "Python prints 1 banana." },
        { line: 3, text: "Third iteration: i gets 2, fruit gets cherry." },
        { line: 4, text: "Python prints 2 cherry." }
    ],
    challenge: {
        title: "Numbered Menu",
        difficulty: "Beginner",
        description: "Create a list of menu items and use enumerate() to print them with numbers starting from 1.",
        hint: "enumerate(list, start=1) starts counting from 1."
    }
    },

{
    id: 165,
    title: "zip() Two Lists",
    category: "python-basics",
    tag: "Question • Loops",
    description: "Pair two lists and loop them together",
    concepts: ["zip()","parallel iteration","pair data"],
    codeExample: `names = ["Alice", "Ben", "Clara"]
scores = [92, 85, 78]

for name, score in zip(names, scores):
    print(f"{name}: {score}")`,
    output: `Alice: 92
Ben: 85
Clara: 78`,
    algorithmExplanation: "zip() combines two lists by pairing items at the same position. The for loop unpacks each pair into name and score.",
    returnExplanation: "zip() returns pairs. The loop processes one pair per iteration.",
    returnFlow: "Python pairs Alice with 92, Ben with 85, and Clara with 78, then prints each pair.",
    steps: [
        { line: 1, text: "Python creates a list of three names." },
        { line: 2, text: "Python creates a matching list of three scores." },
        { line: 4, text: "Python calls zip(names, scores)." },
        { line: 4, text: "zip() creates pairs: (Alice, 92), (Ben, 85), (Clara, 78)." },
        { line: 4, text: "First pair: name gets Alice, score gets 92." },
        { line: 5, text: "Python prints Alice: 92." },
        { line: 4, text: "Second pair: name gets Ben, score gets 85." },
        { line: 5, text: "Python prints Ben: 85." },
        { line: 4, text: "Third pair: name gets Clara, score gets 78." },
        { line: 5, text: "Python prints Clara: 78." }
    ],
    challenge: {
        title: "Product Price Table",
        difficulty: "Beginner",
        description: "Create two lists: one with product names and one with prices. Use zip() to print each pair.",
        hint: "Use an f-string inside the loop."
    }
    },

{
    id: 166,
    title: "Nested Lists",
    category: "python-basics",
    tag: "Question • Lists",
    description: "Store a table as a list of lists",
    concepts: ["nested list","2D list","row and column"],
    codeExample: `grid = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]

print(grid[0])
print(grid[1][2])`,
    output: `[1, 2, 3]
6`,
    algorithmExplanation: "A nested list is a list where each item is itself a list. Two index values are used to reach a specific cell: the first selects the row, the second selects the column.",
    returnExplanation: "grid[0] returns the entire first row. grid[1][2] drills into row 1 and returns column 2.",
    returnFlow: "Python uses the first index to pick a row, then the second index to pick an item from that row.",
    steps: [
        { line: 1, text: "Python creates a nested list with three rows of three numbers each." },
        { line: 7, text: "Python accesses grid[0]." },
        { line: 7, text: "grid[0] returns the first row: [1, 2, 3]." },
        { line: 7, text: "Python prints [1, 2, 3]." },
        { line: 8, text: "Python accesses grid[1][2]." },
        { line: 8, text: "grid[1] picks the second row: [4, 5, 6]." },
        { line: 8, text: "[2] picks the third item from that row: 6." },
        { line: 8, text: "Python prints 6." }
    ],
    challenge: {
        title: "Tic-Tac-Toe Grid",
        difficulty: "Intermediate",
        description: "Create a 3x3 nested list with X and O values and print the center cell.",
        hint: "The center cell is at index [1][1]."
    }
    },

{
    id: 167,
    title: "dict.get() with a Default",
    category: "python-basics",
    tag: "Question • Dictionaries",
    description: "Read a missing key without crashing",
    concepts: ["dict.get()","default value","safe access"],
    codeExample: `settings = {"theme": "dark", "language": "en"}

theme = settings.get("theme", "light")
font = settings.get("font", "Arial")

print(theme)
print(font)`,
    output: `dark
Arial`,
    algorithmExplanation: "get() looks up the key. If the key exists, it returns the stored value. If it does not exist, it returns the default value you provide instead of raising a KeyError.",
    returnExplanation: "get() returns the value if found, or the default if not. It never raises an error.",
    returnFlow: "theme is found in settings, so dark is returned. font is not found, so Arial is returned as the default.",
    steps: [
        { line: 1, text: "Python creates a settings dictionary with two keys." },
        { line: 3, text: "Python calls get('theme', 'light')." },
        { line: 3, text: "theme key exists. get() returns dark." },
        { line: 4, text: "Python calls get('font', 'Arial')." },
        { line: 4, text: "font key does not exist. get() returns the default: Arial." },
        { line: 6, text: "Python prints dark." },
        { line: 7, text: "Python prints Arial." }
    ],
    challenge: {
        title: "User Preferences",
        difficulty: "Beginner",
        description: "Use get() to read a volume setting from a config dict, defaulting to 50 if not present.",
        hint: "settings.get('volume', 50)"
    }
    },

{
    id: 168,
    title: "Checking if a Key Exists",
    category: "python-basics",
    tag: "Question • Dictionaries",
    description: "Test for a key before reading it",
    concepts: ["in operator", "dict key check", "conditional access"],
    codeExample: `user = {"name": "Sara", "email": "sara@mail.com"}

if "email" in user:
    print("Email:", user["email"])

if "phone" not in user:
    print("No phone number stored")`,
    output: `Email: sara@mail.com
No phone number stored`,
    algorithmExplanation: "The in operator checks the dictionary's keys. If the key is present, the condition is True. If not, not in is True.",
    returnExplanation: "in returns True or False when used with a dictionary.",
    returnFlow: "Python checks email first, finds it, and prints the value. Then Python checks phone, does not find it, and prints the alternative message.",
    steps: [
        { line: 1, text: "Python creates a user dictionary with two keys." },
        { line: 3, text: "Python checks whether email is in user." },
        { line: 3, text: "email exists in the dictionary. The condition is True." },
        { line: 4, text: "Python prints the email address." },
        { line: 6, text: "Python checks whether phone is not in user." },
        { line: 6, text: "phone does not exist. not in returns True." },
        { line: 7, text: "Python prints the fallback message." }
    ],
    challenge: {
        title: "Optional Fields",
        difficulty: "Beginner",
        description: "Create a profile dict with name and city, then check for and print age if it exists, otherwise print 'Age unknown'.",
        hint: "Use if 'age' in profile: else:"
    }
    },

{
    id: 169,
    title: "Counting with a Dictionary",
    category: "python-basics",
    tag: "Question • Dictionaries",
    description: "Count how often each item appears",
    concepts: ["dict as counter","get() with default","frequency"],
    codeExample: `votes = ["Python", "Python", "Java", "Python", "Java", "C++"]

counts = {}
for lang in votes:
    counts[lang] = counts.get(lang, 0) + 1

print(counts)`,
    output: "{'Python': 3, 'Java': 2, 'C++': 1}",
    algorithmExplanation: "For each language in the votes list, get() returns its current count or 0 if it has not been seen. Adding 1 updates the count.",
    returnExplanation: "Each key in counts maps to the total number of times that language appeared.",
    returnFlow: "Python reads Python, sets count to 1. Reads Python again, increases to 2. Continues until all votes are tallied.",
    steps: [
        { line: 1, text: "Python creates a list of six votes." },
        { line: 3, text: "Python creates an empty dictionary for counts." },
        { line: 4, text: "Python starts the loop. lang becomes Python." },
        { line: 5, text: "get('Python', 0) returns 0. 0 + 1 = 1. counts['Python'] becomes 1." },
        { line: 4, text: "lang becomes Python again." },
        { line: 5, text: "get('Python', 0) returns 1. 1 + 1 = 2. counts['Python'] becomes 2." },
        { line: 4, text: "lang becomes Java. counts['Java'] starts at 1." },
        { line: 4, text: "The loop continues until all votes are counted." },
        { line: 7, text: "Python prints the final counts dictionary." }
    ],
    challenge: {
        title: "Letter Frequency",
        difficulty: "Intermediate",
        description: "Count how many times each letter appears in the word 'mississippi'.",
        hint: "Loop through the string characters and use the same counting pattern."
    }
    },

{
    id: 170,
    title: "Dictionary Comprehension",
    category: "python-basics",
    tag: "Question • Dictionary Comprehension",
    description: "Build a dictionary in one line",
    concepts: ["dict comprehension", "key-value expression", "one-line dict building"],
    codeExample: `words = ["cat", "elephant", "dog"]

lengths = {word: len(word) for word in words}

print(lengths)`,
    output: "{'cat': 3, 'elephant': 8, 'dog': 3}",
    algorithmExplanation: "The dict comprehension loops over words and creates a key-value pair for each: the word is the key and its length is the value.",
    returnExplanation: "The comprehension returns a complete dictionary built in a single expression.",
    returnFlow: "Python reads cat, creates 'cat': 3. Reads elephant, creates 'elephant': 8. Reads dog, creates 'dog': 3.",
    steps: [
        { line: 1, text: "Python creates a list of three words." },
        { line: 3, text: "Python starts the dict comprehension." },
        { line: 3, text: "word gets cat. len('cat') is 3. Pair 'cat': 3 is added." },
        { line: 3, text: "word gets elephant. len('elephant') is 8. Pair 'elephant': 8 is added." },
        { line: 3, text: "word gets dog. len('dog') is 3. Pair 'dog': 3 is added." },
        { line: 3, text: "lengths is now a complete dictionary." },
        { line: 5, text: "Python prints the lengths dictionary." }
    ],
    challenge: {
        title: "Score Doubler",
        difficulty: "Intermediate",
        description: "Given a dict of student names and scores, create a new dict with each score multiplied by 2.",
        hint: "Use {name: score * 2 for name, score in original.items()}."
    }
    },

{
    id: 171,
    title: "*args – Variable Arguments",
    category: "python-basics",
    tag: "Question • Functions",
    description: "Accept any number of arguments",
    concepts: ["*args","variable arguments","tuple of arguments"],
    codeExample: `def add_all(*numbers):
    total = 0
    for n in numbers:
        total = total + n
    return total

print(add_all(1, 2, 3))
print(add_all(10, 20, 30, 40))`,
    output: `6
100`,
    algorithmExplanation: "The *args syntax collects all positional arguments passed to the function into a tuple. The function loops through that tuple and sums the values.",
    returnExplanation: "The function returns the accumulated total for however many numbers were passed.",
    returnFlow: "The first call passes 3 numbers. The second passes 4. Both are handled by the same function.",
    steps: [
        { line: 1, text: "Python registers add_all. *numbers collects all arguments as a tuple." },
        { line: 7, text: "Python calls add_all(1, 2, 3)." },
        { line: 7, text: "numbers becomes the tuple (1, 2, 3)." },
        { line: 2, text: "total starts at 0." },
        { line: 3, text: "Loop adds 1, 2, 3. total becomes 6." },
        { line: 5, text: "Function returns 6." },
        { line: 7, text: "Python prints 6." },
        { line: 8, text: "Python calls add_all(10, 20, 30, 40). Loop adds all. Returns 100." },
        { line: 8, text: "Python prints 100." }
    ],
    challenge: {
        title: "Flexible Multiplier",
        difficulty: "Intermediate",
        description: "Write a function multiply_all(*nums) that multiplies all given numbers together and returns the result.",
        hint: "Start total at 1 and use total = total * n."
    }
    },

{
    id: 172,
    title: "Lambda Functions",
    category: "python-basics",
    tag: "Question • Functions",
    description: "Create a short one-line function using the lambda keyword.",
    concepts: ["lambda","anonymous function","one-line function"],
    codeExample: `square = lambda n: n ** 2
greet = lambda name: f"Hi, {name}!"

print(square(5))
print(greet("Omar"))`,
    output: `25
Hi, Omar!`,
    algorithmExplanation: "A lambda creates a small function without using def. It takes parameters and returns a single expression result.",
    returnExplanation: "Lambda functions implicitly return the result of their expression.",
    returnFlow: "square is called with 5, computes 5**2, and returns 25. greet is called with Omar and returns the formatted string.",
    steps: [
        { line: 1, text: "Python creates a lambda function and stores it in square." },
        { line: 1, text: "square is now a function that takes n and returns n ** 2." },
        { line: 2, text: "Python creates a lambda that takes name and returns a greeting string." },
        { line: 4, text: "Python calls square(5)." },
        { line: 4, text: "5 ** 2 = 25. Python prints 25." },
        { line: 5, text: "Python calls greet('Omar')." },
        { line: 5, text: "The f-string builds Hi, Omar! and Python prints it." }
    ],
    challenge: {
        title: "Inline Doubler",
        difficulty: "Beginner",
        description: "Create a lambda function that doubles a number and test it with the value 7.",
        hint: "lambda n: n * 2"
    }
    },

{
    id: 173,
    title: "map() with a Function",
    category: "python-basics",
    tag: "Question • Functional Programming",
    description: "Apply a function to every item in a list at once using map().",
    concepts: ["map()","list()","apply to all"],
    codeExample: `prices = [10, 25, 40, 15]

def add_tax(price):
    return round(price * 1.15, 2)

taxed = list(map(add_tax, prices))
print(taxed)`,
    output: "[11.5, 28.75, 46.0, 17.25]",
    algorithmExplanation: "map() applies add_tax to every item in prices and returns a map object. Wrapping it with list() converts the result into a regular list.",
    returnExplanation: "map() returns a lazy map object. list() forces it to evaluate and produce a list.",
    returnFlow: "Python passes 10 to add_tax, gets 11.5. Then 25 becomes 28.75. Continues for all items.",
    steps: [
        { line: 1, text: "Python creates a list of four prices." },
        { line: 3, text: "Python defines add_tax which multiplies by 1.15 and rounds to 2 decimals." },
        { line: 6, text: "Python calls map(add_tax, prices)." },
        { line: 6, text: "map() schedules add_tax to run on each item." },
        { line: 6, text: "list() forces the computation and collects results." },
        { line: 6, text: "taxed becomes [11.5, 28.75, 46.0, 17.25]." },
        { line: 7, text: "Python prints the taxed prices list." }
    ],
    challenge: {
        title: "Temperature Converter",
        difficulty: "Intermediate",
        description: "Use map() to convert a list of Celsius temperatures to Fahrenheit using the formula F = C * 9/5 + 32.",
        hint: "Define a celsius_to_f function and pass it to map()."
    }
    },

{
    id: 174,
    title: "filter() to Select Items",
    category: "python-basics",
    tag: "Question • Functional Programming",
    description: "Keep only the items that pass a test",
    concepts: ["filter()","boolean function","list filtering"],
    codeExample: `scores = [45, 72, 38, 91, 60, 55, 88]

def is_passing(score):
    return score >= 60

passed = list(filter(is_passing, scores))
print(passed)`,
    output: "[72, 91, 60, 88]",
    algorithmExplanation: "filter() calls is_passing on each score. If the function returns True, the item is kept. If False, it is discarded.",
    returnExplanation: "filter() returns a filter object. list() converts it to a list containing only the items that passed the test.",
    returnFlow: "45 fails. 72 passes. 38 fails. 91 passes. 60 passes. 55 fails. 88 passes.",
    steps: [
        { line: 1, text: "Python creates a list of seven scores." },
        { line: 3, text: "Python defines is_passing. Returns True if score >= 60." },
        { line: 6, text: "Python calls filter(is_passing, scores)." },
        { line: 6, text: "filter() tests each score: 45 fails, 72 passes, 38 fails, 91 passes, 60 passes, 55 fails, 88 passes." },
        { line: 6, text: "list() collects the passing scores." },
        { line: 6, text: "passed becomes [72, 91, 60, 88]." },
        { line: 7, text: "Python prints the filtered list." }
    ],
    challenge: {
        title: "Even Numbers Only",
        difficulty: "Beginner",
        description: "Use filter() to keep only even numbers from the list [1, 2, 3, 4, 5, 6, 7, 8].",
        hint: "The filter function should return n % 2 == 0."
    }
    },

{
    id: 175,
    title: "Recursion – Factorial",
    category: "python-basics",
    tag: "Question • Recursion",
    description: "Calculate a factorial by recursion",
    concepts: ["recursion","base case","recursive case"],
    codeExample: `def factorial(n):
    if n == 0:
        return 1
    return n * factorial(n - 1)

print(factorial(5))`,
    output: "120",
    algorithmExplanation: "factorial calls itself with a smaller value each time. When n reaches 0, it returns 1 and the chain of calls multiplies backwards.",
    returnExplanation: "Each call returns n multiplied by the result of the next call, until the base case returns 1.",
    returnFlow: "factorial(5) calls factorial(4), which calls factorial(3), down to factorial(0) which returns 1. The chain multiplies back: 1×1×2×3×4×5 = 120.",
    steps: [
        { line: 1, text: "Python registers factorial." },
        { line: 6, text: "Python calls factorial(5)." },
        { line: 2, text: "5 == 0 is false. Python proceeds to the recursive case." },
        { line: 4, text: "Python returns 5 * factorial(4)." },
        { line: 4, text: "factorial(4) returns 4 * factorial(3)." },
        { line: 4, text: "factorial(3) returns 3 * factorial(2)." },
        { line: 4, text: "factorial(2) returns 2 * factorial(1)." },
        { line: 4, text: "factorial(1) returns 1 * factorial(0)." },
        { line: 3, text: "factorial(0) hits the base case and returns 1." },
        { line: 6, text: "The chain resolves: 5*4*3*2*1*1 = 120. Python prints 120." }
    ],
    challenge: {
        title: "Recursive Sum",
        difficulty: "Intermediate",
        description: "Write a recursive function that computes the sum of all numbers from 1 to n.",
        hint: "Base case: sum(0) = 0. Recursive case: n + sum(n-1)."
    }
    },

{
    id: 176,
    title: "try and except",
    category: "python-basics",
    tag: "Question • Error Handling",
    description: "Handle a potential error gracefully using try and except.",
    concepts: ["try","except","error handling"],
    codeExample: `def safe_divide(a, b):
    try:
        result = a / b
        return result
    except ZeroDivisionError:
        return "Cannot divide by zero"

print(safe_divide(10, 2))
print(safe_divide(10, 0))`,
    output: `5.0
Cannot divide by zero`,
    algorithmExplanation: "Python tries to run the division. If a ZeroDivisionError occurs, the except block catches it and returns a safe message instead of crashing.",
    returnExplanation: "The function returns the division result on success, or a string message on error.",
    returnFlow: "10 / 2 succeeds and returns 5.0. 10 / 0 triggers ZeroDivisionError which is caught and handled.",
    steps: [
        { line: 1, text: "Python registers safe_divide." },
        { line: 8, text: "Python calls safe_divide(10, 2)." },
        { line: 2, text: "Python enters the try block." },
        { line: 3, text: "10 / 2 = 5.0. No error. result becomes 5.0." },
        { line: 4, text: "Function returns 5.0." },
        { line: 8, text: "Python prints 5.0." },
        { line: 9, text: "Python calls safe_divide(10, 0)." },
        { line: 3, text: "10 / 0 raises ZeroDivisionError." },
        { line: 5, text: "except catches the error." },
        { line: 6, text: "Function returns the error message string." },
        { line: 9, text: "Python prints Cannot divide by zero." }
    ],
    challenge: {
        title: "Safe Integer Parser",
        difficulty: "Beginner",
        description: "Write a function that converts a string to int using try/except and returns -1 if conversion fails.",
        hint: "Catch ValueError when int() receives non-numeric input."
    }
    },

{
    id: 177,
    title: "try / except / finally",
    category: "python-basics",
    tag: "Question • Error Handling",
    description: "Run cleanup code whatever happens",
    concepts: ["try","except","finally"],
    codeExample: `def load_data(filename):
    try:
        data = filename.split(".")
        return data[0]
    except Exception as e:
        return f"Error: {e}"
    finally:
        print("Load attempt finished")

print(load_data("report.csv"))`,
    output: `Load attempt finished
report`,
    algorithmExplanation: "The try block runs the main logic. The finally block always runs at the end, whether success or failure. Here the load succeeds, finally prints its message, then the result is returned.",
    returnExplanation: "finally runs before the function actually returns. The function then returns the data from the try block.",
    returnFlow: "try succeeds, finally prints the message, then the caller receives the return value and Python prints report.",
    steps: [
        { line: 1, text: "Python registers load_data." },
        { line: 9, text: "Python calls load_data('report.csv')." },
        { line: 2, text: "Python enters the try block." },
        { line: 3, text: "split('.') produces ['report', 'csv']." },
        { line: 4, text: "data[0] is report. The try block prepares to return it." },
        { line: 7, text: "Before returning, Python runs the finally block." },
        { line: 8, text: "Python prints Load attempt finished." },
        { line: 4, text: "The function now returns report to the caller." },
        { line: 9, text: "Python prints report." }
    ],
    challenge: {
        title: "Connection Closer",
        difficulty: "Intermediate",
        description: "Simulate opening a connection in try, handling an error in except, and always printing 'Connection closed' in finally.",
        hint: "finally runs even after an exception is caught."
    }
    },

{
    id: 178,
    title: "Raising Your Own Exceptions",
    category: "python-basics",
    tag: "Question • Error Handling",
    description: "Trigger your own error with raise",
    concepts: ["raise","ValueError","custom error"],
    codeExample: `def set_age(age):
    if age < 0 or age > 150:
        raise ValueError("Age must be between 0 and 150")
    return age

try:
    print(set_age(25))
    print(set_age(-5))
except ValueError as e:
    print(e)`,
    output: `25
Age must be between 0 and 150`,
    algorithmExplanation: "When age is out of range, the function raises a ValueError with a descriptive message. The calling code catches it with try/except.",
    returnExplanation: "set_age returns the age when valid. When invalid, it raises instead of returning.",
    returnFlow: "25 is valid, so set_age returns 25 and Python prints it. -5 triggers the raise, which is caught outside and the error message is printed.",
    steps: [
        { line: 1, text: "Python registers set_age." },
        { line: 6, text: "Python enters the try block." },
        { line: 7, text: "Python calls set_age(25). 25 is valid. Returns 25." },
        { line: 7, text: "Python prints 25." },
        { line: 8, text: "Python calls set_age(-5)." },
        { line: 2, text: "-5 < 0 is true. The raise condition is met." },
        { line: 3, text: "Python raises ValueError with the message." },
        { line: 9, text: "The except block catches the ValueError." },
        { line: 10, text: "Python prints Age must be between 0 and 150." }
    ],
    challenge: {
        title: "Username Validator",
        difficulty: "Intermediate",
        description: "Write a function that raises ValueError if a username is shorter than 4 characters or contains spaces.",
        hint: "Check len(username) and ' ' in username."
    }
    },

{
    id: 179,
    title: "import math",
    category: "python-basics",
    tag: "Question • Modules",
    description: "Use constants and functions from math",
    concepts: ["import","math module","math.sqrt"],
    codeExample: `import math

radius = 7
area = math.pi * radius ** 2
diagonal = math.sqrt(50)

print(round(area, 2))
print(round(diagonal, 2))`,
    output: `153.94
7.07`,
    algorithmExplanation: "Importing math gives access to pi and sqrt. Python calculates the circle area using pi times radius squared, and the square root of 50.",
    returnExplanation: "math.pi is a constant. math.sqrt() returns a float. round() limits the decimal places.",
    returnFlow: "Python computes the area first, then the diagonal, then rounds and prints both results.",
    steps: [
        { line: 1, text: "Python imports the math module." },
        { line: 3, text: "Python stores 7 in radius." },
        { line: 4, text: "Python uses math.pi (3.14159...) and computes 7 squared times pi." },
        { line: 4, text: "area becomes approximately 153.938." },
        { line: 5, text: "Python calls math.sqrt(50) and gets approximately 7.071." },
        { line: 7, text: "Python rounds area to 2 decimals and prints 153.94." },
        { line: 8, text: "Python rounds diagonal to 2 decimals and prints 7.07." }
    ],
    challenge: {
        title: "Hypotenuse Calculator",
        difficulty: "Beginner",
        description: "Use math.sqrt() to calculate the hypotenuse of a right triangle with sides 3 and 4.",
        hint: "hypotenuse = math.sqrt(3**2 + 4**2)"
    }
    },

{
    id: 180,
    title: "import random",
    category: "python-basics",
    tag: "Question • Modules",
    description: "Use the random module to pick random numbers and items.",
    concepts: ["random.randint()","random.choice()","random module"],
    codeExample: `import random

number = random.randint(1, 10)
options = ["rock", "paper", "scissors"]
pick = random.choice(options)

print(number)
print(pick)`,
    output: `7
paper`,
    algorithmExplanation: "randint(1, 10) picks a random integer between 1 and 10 inclusive. random.choice() picks a random item from the list.",
    returnExplanation: "randint() returns an integer. choice() returns one item from the collection. Results vary each run.",
    returnFlow: "Python generates the random number first, then picks a random item from the options list.",
    steps: [
        { line: 1, text: "Python imports the random module." },
        { line: 3, text: "Python calls randint(1, 10) and gets a random number." },
        { line: 3, text: "number stores that random value (7 in this example)." },
        { line: 4, text: "Python creates a list of three choices." },
        { line: 5, text: "Python calls random.choice(options)." },
        { line: 5, text: "choice() randomly picks one item. pick becomes paper." },
        { line: 7, text: "Python prints the random number." },
        { line: 8, text: "Python prints the randomly chosen option." }
    ],
    challenge: {
        title: "Dice Roller",
        difficulty: "Beginner",
        description: "Simulate rolling two six-sided dice and print both results and their sum.",
        hint: "Use randint(1, 6) twice."
    }
    },

{
    id: 181,
    title: "import datetime",
    category: "python-basics",
    tag: "Question • Modules",
    description: "Use the datetime module to work with today's date.",
    concepts: ["datetime","date.today()","year"],
    codeExample: `from datetime import date

today = date.today()
year = today.year
formatted = today.strftime("%d %B %Y")

print(year)
print(formatted)`,
    output: `2024
25 December 2024`,
    algorithmExplanation: "date.today() returns a date object representing the current date. Attributes like year give numeric values. strftime() formats the date as a readable string.",
    returnExplanation: "date.today() returns a date object. year is an integer attribute. strftime() returns a formatted string.",
    returnFlow: "Python gets today's date, reads the year attribute, then formats the full date as a string.",
    steps: [
        { line: 1, text: "Python imports date from the datetime module." },
        { line: 3, text: "Python calls date.today() to get the current date." },
        { line: 4, text: "Python reads the year attribute from the date object." },
        { line: 4, text: "year becomes the current year as an integer." },
        { line: 5, text: "Python calls strftime with a format pattern." },
        { line: 5, text: "%d is the day, %B is the full month name, %Y is the four-digit year." },
        { line: 7, text: "Python prints the year." },
        { line: 8, text: "Python prints the formatted date string." }
    ],
    challenge: {
        title: "Day of Week Finder",
        difficulty: "Intermediate",
        description: "Use strftime('%A') to print the full name of today's day of the week.",
        hint: "%A gives the full weekday name like Monday."
    }
    },

{
    id: 182,
    title: "from ... import",
    category: "python-basics",
    tag: "Question • Modules",
    description: "Import only the specific functions you need from a module.",
    concepts: ["from import","selective import","namespace"],
    codeExample: `from math import sqrt, ceil, floor

print(sqrt(16))
print(ceil(4.2))
print(floor(4.9))`,
    output: `4.0
5
4`,
    algorithmExplanation: "from math import brings specific functions into the current namespace. You call them directly without the math. prefix.",
    returnExplanation: "sqrt(16) returns 4.0. ceil rounds up to 5. floor rounds down to 4.",
    returnFlow: "Python loads only sqrt, ceil, and floor from math. Each call uses the function directly.",
    steps: [
        { line: 1, text: "Python imports sqrt, ceil, and floor from math." },
        { line: 1, text: "These functions are now available without the math. prefix." },
        { line: 3, text: "Python calls sqrt(16). Returns 4.0." },
        { line: 3, text: "Python prints 4.0." },
        { line: 4, text: "Python calls ceil(4.2). Rounds up to 5." },
        { line: 4, text: "Python prints 5." },
        { line: 5, text: "Python calls floor(4.9). Rounds down to 4." },
        { line: 5, text: "Python prints 4." }
    ],
    challenge: {
        title: "Rounding Comparison",
        difficulty: "Beginner",
        description: "Import ceil and floor and compare their results on the number 7.5.",
        hint: "from math import ceil, floor"
    }
    },

{
    id: 183,
    title: "Writing a Class",
    category: "python-basics",
    tag: "Question • Classes",
    description: "Define your first class and create an object from it.",
    concepts: ["class","object","__init__"],
    codeExample: `class Dog:
    def __init__(self, name, breed):
        self.name = name
        self.breed = breed

my_dog = Dog("Max", "Labrador")

print(my_dog.name)
print(my_dog.breed)`,
    output: `Max
Labrador`,
    algorithmExplanation: "The Dog class defines a blueprint. __init__ runs automatically when a new Dog is created and stores the values as attributes on self.",
    returnExplanation: "__init__ does not return a value. The Dog() call returns a new object with the attributes set.",
    returnFlow: "Dog('Max', 'Labrador') triggers __init__, which stores Max and Labrador on the new object. Dot notation reads them back.",
    steps: [
        { line: 1, text: "Python reads the Dog class definition." },
        { line: 2, text: "__init__ is the constructor. It runs when a Dog is created." },
        { line: 3, text: "self.name = name stores the name on the object." },
        { line: 4, text: "self.breed = breed stores the breed on the object." },
        { line: 6, text: "Python creates a Dog object with name Max and breed Labrador." },
        { line: 6, text: "__init__ runs automatically and sets both attributes." },
        { line: 8, text: "Python reads my_dog.name and prints Max." },
        { line: 9, text: "Python reads my_dog.breed and prints Labrador." }
    ],
    challenge: {
        title: "Book Class",
        difficulty: "Beginner",
        description: "Create a Book class with title and author attributes and create one book object.",
        hint: "Define __init__(self, title, author) and store both with self."
    }
    },

{
    id: 184,
    title: "Class Methods",
    category: "python-basics",
    tag: "Question • Classes",
    description: "Add methods to a class so objects can perform actions.",
    concepts: ["method","self","class behavior"],
    codeExample: `class Circle:
    def __init__(self, radius):
        self.radius = radius

    def area(self):
        return 3.14159 * self.radius ** 2

    def describe(self):
        return f"Circle with radius {self.radius}"

c = Circle(5)
print(c.describe())
print(round(c.area(), 2))`,
    output: `Circle with radius 5
78.54`,
    algorithmExplanation: "Methods are functions inside a class. They receive self, which refers to the specific object calling the method.",
    returnExplanation: "describe() returns a formatted string. area() returns the calculated float.",
    returnFlow: "Python creates a Circle with radius 5. Calling c.describe() passes c as self. Calling c.area() computes 3.14159 * 25.",
    steps: [
        { line: 1, text: "Python reads the Circle class definition." },
        { line: 2, text: "__init__ stores the radius on self." },
        { line: 5, text: "area() uses self.radius to calculate the area." },
        { line: 8, text: "describe() uses self.radius to build a string." },
        { line: 11, text: "Python creates a Circle object with radius 5." },
        { line: 12, text: "Python calls c.describe(). self is c. Returns the string." },
        { line: 12, text: "Python prints Circle with radius 5." },
        { line: 13, text: "Python calls c.area(). Computes 3.14159 * 25 = 78.53975." },
        { line: 13, text: "round() reduces to 2 decimals. Python prints 78.54." }
    ],
    challenge: {
        title: "Rectangle Class",
        difficulty: "Intermediate",
        description: "Create a Rectangle class with width and height. Add area() and perimeter() methods.",
        hint: "area = width * height. perimeter = 2 * (width + height)."
    }
    },

{
    id: 185,
    title: "Multiple Objects",
    category: "python-basics",
    tag: "Question • Classes",
    description: "Create several objects from one class",
    concepts: ["multiple instances", "object independence", "class reuse"],
    codeExample: `class Player:
    def __init__(self, name, score):
        self.name = name
        self.score = score

p1 = Player("Alice", 120)
p2 = Player("Ben", 95)

winner = p1 if p1.score > p2.score else p2
print(f"{winner.name} wins with {winner.score} points")`,
    output: "Alice wins with 120 points",
    algorithmExplanation: "Two separate Player objects are created from the same class. Each holds its own name and score. A conditional expression picks the winner.",
    returnExplanation: "The conditional expression evaluates to the object with the higher score.",
    returnFlow: "p1.score 120 is greater than p2.score 95, so p1 is assigned to winner. The f-string reads winner's attributes.",
    steps: [
        { line: 1, text: "Python reads the Player class definition." },
        { line: 6, text: "Python creates p1 with name Alice and score 120." },
        { line: 7, text: "Python creates p2 with name Ben and score 95." },
        { line: 6, text: "Both objects are independent even though they use the same class." },
        { line: 9, text: "Python evaluates p1.score > p2.score." },
        { line: 9, text: "120 > 95 is true. winner becomes p1." },
        { line: 10, text: "Python reads winner.name (Alice) and winner.score (120)." },
        { line: 10, text: "Python prints Alice wins with 120 points." }
    ],
    challenge: {
        title: "Temperature Comparison",
        difficulty: "Intermediate",
        description: "Create two City objects each with name and temperature, then print which city is hotter.",
        hint: "Use a conditional expression like you did for players."
    }
    },

{
    id: 186,
    title: "__str__ Method",
    category: "python-basics",
    tag: "Question • Classes",
    description: "Define how your object prints by adding a __str__ method.",
    concepts: ["__str__","string representation","print object"],
    codeExample: `class Product:
    def __init__(self, name, price):
        self.name = name
        self.price = price

    def __str__(self):
        return f"{self.name} — \${self.price}"

item = Product("Python Book", 29.99)
print(item)`,
    output: "Python Book — $29.99",
    algorithmExplanation: "When Python prints an object, it calls __str__ automatically. Without it, print would show a memory address like <__main__.Product object>.",
    returnExplanation: "__str__ must return a string. Python uses that string whenever the object is printed.",
    returnFlow: "print(item) triggers item.__str__(), which builds and returns the formatted string.",
    steps: [
        { line: 1, text: "Python reads the Product class." },
        { line: 6, text: "__str__ is a special method Python calls when printing the object." },
        { line: 7, text: "__str__ returns a formatted f-string using self.name and self.price." },
        { line: 9, text: "Python creates a Product with name Python Book and price 29.99." },
        { line: 10, text: "Python calls print(item)." },
        { line: 10, text: "print() automatically calls item.__str__()." },
        { line: 10, text: "__str__ returns Python Book — $29.99." },
        { line: 10, text: "Python prints that string." }
    ],
    challenge: {
        title: "Contact Card",
        difficulty: "Intermediate",
        description: "Create a Contact class with name and phone, and add __str__ to print them in a readable format.",
        hint: "__str__ must return a string, not print it."
    }
    },

{
    id: 187,
    title: "Inheritance",
    category: "python-basics",
    tag: "Question • Classes",
    description: "Inherit attributes from a parent class",
    concepts: ["inheritance","parent class","child class"],
    codeExample: `class Animal:
    def __init__(self, name):
        self.name = name

    def speak(self):
        return "..."

class Cat(Animal):
    def speak(self):
        return f"{self.name} says Meow"

c = Cat("Whiskers")
print(c.speak())
print(c.name)`,
    output: `Whiskers says Meow
Whiskers`,
    algorithmExplanation: "Cat inherits from Animal and gets the name attribute automatically. It overrides speak() with its own version while keeping all other Animal behavior.",
    returnExplanation: "c.speak() calls Cat's speak(), not Animal's. c.name is inherited from Animal's __init__.",
    returnFlow: "Cat('Whiskers') triggers Animal's __init__ (inherited). c.speak() uses Cat's overridden version.",
    steps: [
        { line: 1, text: "Python defines the Animal base class with a name and a generic speak()." },
        { line: 8, text: "Python defines Cat. The (Animal) means it inherits from Animal." },
        { line: 9, text: "Cat overrides speak() with its own version." },
        { line: 12, text: "Python creates a Cat named Whiskers." },
        { line: 12, text: "Animal's __init__ runs and stores Whiskers in self.name." },
        { line: 13, text: "Python calls c.speak()." },
        { line: 13, text: "Cat's speak() runs and returns Whiskers says Meow." },
        { line: 13, text: "Python prints Whiskers says Meow." },
        { line: 14, text: "Python reads c.name (inherited). Prints Whiskers." }
    ],
    challenge: {
        title: "Dog Barks",
        difficulty: "Intermediate",
        description: "Create a Dog class that inherits from Animal and overrides speak() to return 'name says Woof'.",
        hint: "class Dog(Animal): and override speak() the same way."
    }
    },

{
    id: 188,
    title: "List Comprehension with Condition",
    category: "python-basics",
    tag: "Question • List Comprehension",
    description: "Filter and transform a list in one line",
    concepts: ["list comprehension", "if condition", "filter inside comprehension"],
    codeExample: `numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

evens = [n for n in numbers if n % 2 == 0]
big_evens = [n * 10 for n in numbers if n % 2 == 0]

print(evens)
print(big_evens)`,
    output: `[2, 4, 6, 8, 10]
[20, 40, 60, 80, 100]`,
    algorithmExplanation: "The if condition at the end of the comprehension filters items. Only numbers that pass the condition are included in the new list.",
    returnExplanation: "Both comprehensions return new lists. The original numbers list is unchanged.",
    returnFlow: "Python checks each number. If n % 2 == 0, the number (or its transformation) is added to the result.",
    steps: [
        { line: 1, text: "Python creates a list of numbers 1 through 10." },
        { line: 3, text: "Python starts the comprehension." },
        { line: 3, text: "n % 2 == 0 filters out odd numbers." },
        { line: 3, text: "Only 2, 4, 6, 8, 10 pass. evens becomes [2, 4, 6, 8, 10]." },
        { line: 4, text: "Python runs a second comprehension with the same filter." },
        { line: 4, text: "Each passing number is multiplied by 10." },
        { line: 4, text: "big_evens becomes [20, 40, 60, 80, 100]." },
        { line: 6, text: "Python prints [2, 4, 6, 8, 10]." },
        { line: 7, text: "Python prints [20, 40, 60, 80, 100]." }
    ],
    challenge: {
        title: "Long Words Only",
        difficulty: "Intermediate",
        description: "Use a comprehension to extract only the words longer than 4 characters from a list of strings.",
        hint: "Add if len(word) > 4 at the end of your comprehension."
    }
    },

{
    id: 189,
    title: "Set Comprehension",
    category: "python-basics",
    tag: "Question • Comprehensions",
    description: "Build a set and drop duplicates",
    concepts: ["set comprehension","set","unique values"],
    codeExample: `words = ["apple", "APPLE", "Banana", "banana", "cherry"]

lower_set = {w.lower() for w in words}

print(lower_set)
print(len(lower_set))`,
    output: `{'apple', 'banana', 'cherry'}
3`,
    algorithmExplanation: "The set comprehension converts every word to lowercase and collects results in a set. Sets automatically discard duplicates.",
    returnExplanation: "The comprehension returns a set with only unique lowercase versions of the words.",
    returnFlow: "apple and APPLE both become apple — the set keeps only one. banana and Banana merge to banana.",
    steps: [
        { line: 1, text: "Python creates a list with five words in mixed case." },
        { line: 3, text: "Python starts the set comprehension with curly braces {}." },
        { line: 3, text: "w.lower() converts each word to lowercase." },
        { line: 3, text: "apple and APPLE both become apple. Sets keep only one." },
        { line: 3, text: "banana and Banana both become banana. Only one is kept." },
        { line: 3, text: "cherry stays as cherry. lower_set becomes {apple, banana, cherry}." },
        { line: 5, text: "Python prints the set (order may vary)." },
        { line: 6, text: "Python calls len(lower_set) and prints 3." }
    ],
    challenge: {
        title: "Unique Lengths",
        difficulty: "Intermediate",
        description: "Use a set comprehension to collect unique string lengths from a list of words.",
        hint: "Use {len(w) for w in words}."
    }
    },

{
    id: 190,
    title: "FizzBuzz",
    category: "python-basics",
    tag: "Question • Algorithms",
    description: "Print Fizz, Buzz or the number itself",
    concepts: ["modulo","elif","for loop"],
    codeExample: `# FizzBuzz: check each number from 1 to 15
for i in range(1, 16):
    if i % 3 == 0 and i % 5 == 0:
        print("FizzBuzz")
    elif i % 3 == 0:
        print("Fizz")
    elif i % 5 == 0:
        print("Buzz")
    else:
        print(i)`,
    output: `1
2
Fizz
4
Buzz
Fizz
7
8
Fizz
Buzz
11
Fizz
13
14
FizzBuzz`,
    algorithmExplanation: "The FizzBuzz check must test for both 3 and 5 first. If you test for 3 alone first, multiples of 15 would print Fizz instead of FizzBuzz.",
    returnExplanation: "The loop produces no return value. Each iteration prints directly.",
    returnFlow: "Python checks each condition in order, stopping at the first True condition and running that branch.",
    steps: [
        { line: 1, text: "Python starts a loop from 1 to 15." },
        { line: 2, text: "For each i, Python checks if both 3 and 5 divide evenly first." },
        { line: 3, text: "If true, Python prints FizzBuzz." },
        { line: 4, text: "If only 3 divides evenly, Python prints Fizz." },
        { line: 6, text: "If only 5 divides evenly, Python prints Buzz." },
        { line: 8, text: "If none of the above, Python prints i itself." },
        { line: 1, text: "At i=15: 15 % 3 == 0 and 15 % 5 == 0. FizzBuzz is printed." }
    ],
    challenge: {
        title: "Extended FizzBuzz",
        difficulty: "Intermediate",
        description: "Extend FizzBuzz to also print Jazz for multiples of 7 and FizzJazz or BuzzJazz when appropriate.",
        hint: "Add another elif and update the combined check first."
    }
    },

{
    id: 191,
    title: "Linear Search",
    category: "python-basics",
    tag: "Question • Algorithms",
    description: "Check each item until the target appears",
    concepts: ["linear search","for loop","index"],
    codeExample: `def linear_search(items, target):
    for i, item in enumerate(items):
        if item == target:
            return i
    return -1

books = ["Python", "Java", "C++", "Rust"]
result = linear_search(books, "C++")

print(result)`,
    output: "2",
    algorithmExplanation: "The function checks each item from the beginning. When it finds the target, it returns the index. If nothing matches, it returns -1.",
    returnExplanation: "The function returns the index where the target was found, or -1 if not found.",
    returnFlow: "Python checks Python, then Java, then C++. C++ matches at index 2. The function returns immediately.",
    steps: [
        { line: 1, text: "Python registers linear_search." },
        { line: 7, text: "Python creates a list of four book names." },
        { line: 8, text: "Python calls linear_search(books, 'C++')." },
        { line: 2, text: "Python starts the loop with enumerate." },
        { line: 3, text: "i=0, item=Python. Python != C++. Continue." },
        { line: 3, text: "i=1, item=Java. Java != C++. Continue." },
        { line: 3, text: "i=2, item=C++. C++ == C++. Match found!" },
        { line: 4, text: "Function returns 2." },
        { line: 10, text: "result becomes 2. Python prints 2." }
    ],
    challenge: {
        title: "Find a Contact",
        difficulty: "Beginner",
        description: "Use linear_search to find a name in a contacts list and print whether it was found or not.",
        hint: "Check if the result is -1 to determine not found."
    }
    },

{
    id: 192,
    title: "Bubble Sort",
    category: "python-basics",
    tag: "Question • Algorithms",
    description: "Sort by swapping neighbouring items",
    concepts: ["bubble sort","nested loops","swap"],
    codeExample: `def bubble_sort(arr):
    n = len(arr)
    for i in range(n):
        for j in range(0, n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
    return arr

nums = [64, 25, 12, 22, 11]
print(bubble_sort(nums))`,
    output: "[11, 12, 22, 25, 64]",
    algorithmExplanation: "The outer loop runs n times. The inner loop compares adjacent pairs and swaps them if they are in the wrong order. After each outer pass, the largest unsorted item bubbles to its correct position.",
    returnExplanation: "bubble_sort modifies the list in place and returns it.",
    returnFlow: "After the first pass, 64 is at the end. After the second, 25 is second to last. This continues until the list is sorted.",
    steps: [
        { line: 1, text: "Python registers bubble_sort." },
        { line: 9, text: "Python creates an unsorted list." },
        { line: 10, text: "Python calls bubble_sort(nums)." },
        { line: 2, text: "n becomes 5." },
        { line: 3, text: "Outer loop starts. i = 0." },
        { line: 4, text: "Inner loop compares adjacent pairs." },
        { line: 5, text: "64 > 25: swap. 64 > 12: swap. 64 > 22: swap. 64 > 11: swap." },
        { line: 5, text: "After first pass, 64 is at the end." },
        { line: 7, text: "After all passes, the list is sorted. Returns [11, 12, 22, 25, 64]." },
        { line: 10, text: "Python prints the sorted list." }
    ],
    challenge: {
        title: "Sort Descending",
        difficulty: "Intermediate",
        description: "Modify bubble_sort to sort in descending order (largest first).",
        hint: "Change the comparison from > to <."
    }
    },

{
    id: 193,
    title: "Fibonacci Sequence",
    category: "python-basics",
    tag: "Question • Algorithms",
    description: "Generate the Fibonacci sequence up to a given number of terms.",
    concepts: ["Fibonacci","while loop","sequence"],
    codeExample: `def fibonacci(n):
    sequence = [0, 1]
    while len(sequence) < n:
        next_val = sequence[-1] + sequence[-2]
        sequence.append(next_val)
    return sequence

print(fibonacci(8))`,
    output: "[0, 1, 1, 2, 3, 5, 8, 13]",
    algorithmExplanation: "The sequence starts with 0 and 1. Each new value is the sum of the two previous values. The loop continues until the list has n items.",
    returnExplanation: "fibonacci() returns a list of n Fibonacci numbers.",
    returnFlow: "sequence[-1] is always the last item and sequence[-2] is second to last. Their sum becomes the next Fibonacci number.",
    steps: [
        { line: 1, text: "Python registers fibonacci." },
        { line: 8, text: "Python calls fibonacci(8)." },
        { line: 2, text: "sequence starts as [0, 1]." },
        { line: 3, text: "len is 2 which is less than 8. Loop starts." },
        { line: 4, text: "next_val = 1 + 0 = 1. Append 1. sequence: [0, 1, 1]." },
        { line: 4, text: "next_val = 1 + 1 = 2. Append 2. sequence: [0, 1, 1, 2]." },
        { line: 4, text: "Continue: 3, 5, 8, 13 are appended." },
        { line: 3, text: "len reaches 8. Loop exits." },
        { line: 6, text: "Returns [0, 1, 1, 2, 3, 5, 8, 13]." },
        { line: 8, text: "Python prints the result." }
    ],
    challenge: {
        title: "Fibonacci Sum",
        difficulty: "Intermediate",
        description: "Generate the first 10 Fibonacci numbers and print their total sum.",
        hint: "Call fibonacci(10) and then use sum()."
    }
    },

{
    id: 194,
    title: "Check Prime Number",
    category: "python-basics",
    tag: "Question • Algorithms",
    description: "Test whether a number is prime",
    concepts: ["prime number","modulo","for loop"],
    codeExample: `def is_prime(n):
    if n < 2:
        return False
    for i in range(2, int(n ** 0.5) + 1):
        if n % i == 0:
            return False
    return True

print(is_prime(7))
print(is_prime(12))
print(is_prime(13))`,
    output: `True
False
True`,
    algorithmExplanation: "A prime number has no divisors other than 1 and itself. Checking up to the square root is sufficient because any factor larger than the square root pairs with one smaller.",
    returnExplanation: "Returns True if no divisor is found. Returns False as soon as any divisor is found.",
    returnFlow: "For 7, the loop checks 2 and 3 (sqrt of 7 is about 2.6). No divisors found. Returns True.",
    steps: [
        { line: 1, text: "Python registers is_prime." },
        { line: 9, text: "Python calls is_prime(7)." },
        { line: 2, text: "7 >= 2 so the first check passes." },
        { line: 4, text: "Loop checks divisors from 2 to floor(sqrt(7)) = 2." },
        { line: 5, text: "7 % 2 = 1. Not zero. No divisor found." },
        { line: 7, text: "Loop ends. Returns True. Python prints True." },
        { line: 10, text: "is_prime(12): 12 % 2 = 0. Returns False immediately." },
        { line: 10, text: "Python prints False." },
        { line: 11, text: "is_prime(13): no divisors up to 3. Returns True." }
    ],
    challenge: {
        title: "List All Primes",
        difficulty: "Intermediate",
        description: "Use a list comprehension to generate all prime numbers up to 50.",
        hint: "[n for n in range(2, 51) if is_prime(n)]"
    }
    },

{
    id: 195,
    title: "Caesar Cipher",
    category: "python-basics",
    tag: "Question • Algorithms",
    description: "Shift each letter to encode a message",
    concepts: ["ord()","chr()","modulo"],
    codeExample: `def caesar(text, shift):
    result = ""
    for ch in text:
        if ch.isalpha():
            base = ord("A") if ch.isupper() else ord("a")
            result += chr((ord(ch) - base + shift) % 26 + base)
        else:
            result += ch
    return result

print(caesar("Hello", 3))`,
    output: "Khoor",
    algorithmExplanation: "Each letter is shifted by the given amount. Modulo 26 wraps the alphabet. Non-letter characters are kept unchanged.",
    returnExplanation: "caesar() returns the encoded string.",
    returnFlow: "H becomes K (shift 3). e becomes h. l becomes o. l becomes o. o becomes r. Result: Khoor.",
    steps: [
        { line: 1, text: "Python registers caesar." },
        { line: 10, text: "Python calls caesar('Hello', 3)." },
        { line: 2, text: "result starts as an empty string." },
        { line: 3, text: "Python loops over each character in Hello." },
        { line: 4, text: "H is alpha and uppercase. base = ord('A') = 65." },
        { line: 5, text: "ord('H') = 72. (72 - 65 + 3) % 26 = 10. 10 + 65 = 75 = K." },
        { line: 5, text: "result becomes K." },
        { line: 3, text: "Continues for e, l, l, o with lowercase base." },
        { line: 8, text: "Function returns Khoor." },
        { line: 10, text: "Python prints Khoor." }
    ],
    challenge: {
        title: "Decode the Message",
        difficulty: "Advanced",
        description: "Decode 'Khoor' back to 'Hello' by calling caesar with a negative shift or shift of 23.",
        hint: "Decoding is just encoding with the opposite shift: 26 - 3 = 23."
    }
    },

{
    id: 196,
    title: "Word Frequency Counter",
    category: "python-basics",
    tag: "Question • Mini Project",
    description: "Count how often each word appears in a sentence.",
    concepts: ["split()","dict counting","lower()"],
    codeExample: `sentence = "the cat sat on the mat the cat"
words = sentence.split()

freq = {}
for word in words:
    freq[word] = freq.get(word, 0) + 1

for word, count in freq.items():
    print(f"{word}: {count}")`,
    output: `the: 3
cat: 2
sat: 1
on: 1
mat: 1`,
    algorithmExplanation: "The sentence is split into individual words. A dictionary tracks how many times each word appears using the counting pattern with get().",
    returnExplanation: "freq stores each unique word as a key and its count as the value.",
    returnFlow: "Python reads the first word the, sets count to 1. Reads the again, increases to 2. Continues for all words.",
    steps: [
        { line: 1, text: "Python stores a sentence with repeated words." },
        { line: 2, text: "Python calls split() to get a list of eight words." },
        { line: 4, text: "Python creates an empty freq dictionary." },
        { line: 5, text: "Python loops over each word." },
        { line: 6, text: "For each word, get() returns current count or 0, then adds 1." },
        { line: 5, text: "the appears 3 times. cat appears 2 times. Others appear once." },
        { line: 8, text: "Python loops through freq and prints each word and count." }
    ],
    challenge: {
        title: "Most Common Word",
        difficulty: "Advanced",
        description: "Extend the word frequency counter to also print the most frequently used word.",
        hint: "Use max(freq, key=freq.get) to find the key with the highest value."
    }
    },

{
    id: 197,
    title: "Password Strength Checker",
    category: "python-basics",
    tag: "Question • Mini Project",
    description: "Check multiple conditions to rate the strength of a password.",
    concepts: ["len()","any()","conditions"],
    codeExample: `def check_strength(pw):
    score = 0
    if len(pw) >= 8:
        score += 1
    if any(c.isupper() for c in pw):
        score += 1
    if any(c.isdigit() for c in pw):
        score += 1
    labels = {1: "Weak", 2: "Medium", 3: "Strong"}
    return labels.get(score, "Too short")

print(check_strength("abc"))
print(check_strength("Python9"))
print(check_strength("Secure99"))`,
    output: `Too short
Medium
Strong`,
    algorithmExplanation: "Each condition that passes adds 1 to the score. The score is used as a key in a dictionary to look up the strength label.",
    returnExplanation: "get(score, 'Too short') returns the label for the score, or the default if score is 0.",
    returnFlow: "abc gets score 0 (too short). Python9 gets score 2 (length + digit). Secure99 gets score 3 (all three).",
    steps: [
        { line: 1, text: "Python registers check_strength." },
        { line: 11, text: "Python calls check_strength('abc')." },
        { line: 2, text: "score starts at 0." },
        { line: 3, text: "len('abc') = 3. Less than 8. No point added." },
        { line: 9, text: "score is 0. get(0, 'Too short') returns Too short." },
        { line: 12, text: "Python7: length 7 (no), uppercase P (yes, +1), digit 9 (yes, +1). Score 2 = Medium." },
        { line: 13, text: "Secure99: length 8 (+1), S uppercase (+1), 9 digit (+1). Score 3 = Strong." }
    ],
    challenge: {
        title: "Add Special Character",
        difficulty: "Advanced",
        description: "Add a fourth condition that awards a point for containing a special character like ! @ # $ %.",
        hint: "Check any(c in '!@#$%' for c in pw)."
    }
    },

{
    id: 198,
    title: "Shopping Cart",
    category: "python-basics",
    tag: "Question • Mini Project",
    description: "Track items and quantities in a dict",
    concepts: ["dict","update","total calculation"],
    codeExample: `cart = {}

def add_item(name, price, qty):
    cart[name] = {"price": price, "qty": qty}

add_item("Apple", 0.5, 4)
add_item("Bread", 2.0, 1)
add_item("Milk", 1.5, 2)

total = sum(v["price"] * v["qty"] for v in cart.values())

for item, info in cart.items():
    print(f"{item}: \${info['price']} x {info['qty']}")
print(f"Total: \${total}")`,
    output: `Apple: $0.5 x 4
Bread: $2.0 x 1
Milk: $1.5 x 2
Total: $7.0`,
    algorithmExplanation: "Each item is stored as a nested dictionary with price and qty. The total is calculated using a generator expression inside sum().",
    returnExplanation: "add_item() modifies the global cart dict. The total is computed by multiplying price by quantity for each item.",
    returnFlow: "Three items are added. Then the total sums 2.0 + 2.0 + 3.0 = 7.0. Finally each item and the total are printed.",
    steps: [
        { line: 1, text: "Python creates an empty cart dictionary." },
        { line: 3, text: "Python registers add_item." },
        { line: 6, text: "Apple is added with price 0.5 and qty 4." },
        { line: 7, text: "Bread is added with price 2.0 and qty 1." },
        { line: 8, text: "Milk is added with price 1.5 and qty 2." },
        { line: 10, text: "sum() multiplies price by qty for each item: 2.0 + 2.0 + 3.0 = 7.0." },
        { line: 12, text: "Python loops through cart and prints each item's details." },
        { line: 14, text: "Python prints the total cost." }
    ],
    challenge: {
        title: "Apply a Discount",
        difficulty: "Advanced",
        description: "Add a remove_item() function and also apply a 10% discount to the total if it exceeds $5.",
        hint: "Use del cart[name] to remove an item."
    }
    },

{
    id: 199,
    title: "Number Statistics",
    category: "python-basics",
    tag: "Question • Mini Project",
    description: "Calculate a full set of statistics for a list of numbers.",
    concepts: ["sum()","len()","min()"],
    codeExample: `def stats(numbers):
    count = len(numbers)
    total = sum(numbers)
    average = total / count
    minimum = min(numbers)
    maximum = max(numbers)
    mid = count // 2
    median = sorted(numbers)[mid]
    return total, average, minimum, maximum, median

data = [12, 7, 3, 14, 6, 11, 5]
t, avg, lo, hi, med = stats(data)

print(f"Sum: {t}")
print(f"Average: {avg:.1f}")
print(f"Min: {lo}, Max: {hi}, Median: {med}")`,
    output: `Sum: 58
Average: 8.3
Min: 3, Max: 14, Median: 7`,
    algorithmExplanation: "The stats function computes five values from the list and returns them all as a tuple. The caller unpacks them.",
    returnExplanation: "Returning five values packs them into a tuple. The caller unpacks with five variable names.",
    returnFlow: "Each statistic is computed independently. The sorted middle index gives an approximate median.",
    steps: [
        { line: 1, text: "Python registers the stats function." },
        { line: 11, text: "Python creates a list of seven numbers." },
        { line: 12, text: "Python calls stats(data) and unpacks five return values." },
        { line: 2, text: "count = 7." },
        { line: 3, text: "total = 58." },
        { line: 4, text: "average = 58 / 7 = 8.285..." },
        { line: 5, text: "minimum = 3." },
        { line: 6, text: "maximum = 14." },
        { line: 8, text: "sorted list: [3, 5, 6, 7, 11, 12, 14]. Middle index 3 gives 7." },
        { line: 14, text: "Python prints all five statistics." }
    ],
    challenge: {
        title: "Class Report Card",
        difficulty: "Advanced",
        description: "Use the stats function on a list of 10 student scores and print a formatted report.",
        hint: "Format floats with f'{value:.2f}' for two decimal places."
    }
    },

{
    id: 200,
    title: "Global and Local Variables",
    category: "python-basics",
    tag: "Question • Functions",
    description: "See which variables a function can reach",
    concepts: ["local variable","global variable","scope"],
    codeExample: `level = 1

def level_up():
    global level
    level = level + 1

print(level)
level_up()
print(level)`,
    output: `1
2`,
    algorithmExplanation: "level is a global variable. Without the global keyword, assigning to level inside a function would create a new local variable. The global keyword tells Python to use the outer one.",
    returnExplanation: "level_up() does not return a value. It modifies the global variable directly.",
    returnFlow: "Python prints 1 first. level_up() increments the global level. The second print shows 2.",
    steps: [
        { line: 1, text: "Python creates a global variable level with value 1." },
        { line: 3, text: "Python registers level_up." },
        { line: 7, text: "Python prints level. It is currently 1." },
        { line: 8, text: "Python calls level_up()." },
        { line: 4, text: "global level tells Python to use the outer variable." },
        { line: 5, text: "level is increased from 1 to 2." },
        { line: 9, text: "Python prints level. It is now 2." }
    ],
    challenge: {
        title: "Score Tracker",
        difficulty: "Intermediate",
        description: "Create a global score variable and a function add_points(n) that adds n to it using the global keyword.",
        hint: "Don't forget to declare global score inside the function."
    }
    },

{
    id: 201,
    title: "List extend() and Concatenation",
    category: "python-basics",
    tag: "Question • Lists",
    description: "Combine two lists using extend() and the + operator.",
    concepts: ["extend()","list concatenation","+"],
    codeExample: `morning = ["coffee", "toast"]
evening = ["tea", "biscuit"]

combined = morning + evening
morning.extend(evening)

print(combined)
print(morning)`,
    output: `['coffee', 'toast', 'tea', 'biscuit']
['coffee', 'toast', 'tea', 'biscuit']`,
    algorithmExplanation: "The + operator creates a new list containing all items from both lists. extend() adds all items from the second list to the end of the first list in place.",
    returnExplanation: "+ returns a new list. extend() returns None but modifies the original.",
    returnFlow: "combined is a brand new list. morning is modified in place after extend().",
    steps: [
        { line: 1, text: "Python creates a list with two morning items." },
        { line: 2, text: "Python creates a list with two evening items." },
        { line: 4, text: "Python uses + to create a new combined list." },
        { line: 4, text: "combined contains all four items. morning and evening are unchanged." },
        { line: 5, text: "Python calls morning.extend(evening)." },
        { line: 5, text: "extend() adds all evening items to morning in place." },
        { line: 7, text: "Python prints combined: all four items." },
        { line: 8, text: "Python prints morning: now also has all four items." }
    ],
    challenge: {
        title: "Merge Guest Lists",
        difficulty: "Beginner",
        description: "Create two guest lists and merge them into one full list using both + and extend().",
        hint: "Note that + creates a new list while extend() changes the original."
    }
    },

{
    id: 202,
    title: "Nested Dictionaries",
    category: "python-basics",
    tag: "Question • Dictionaries",
    description: "Store dictionaries inside dictionaries",
    concepts: ["nested dict","key chaining","complex data"],
    codeExample: `school = {
    "Alice": {"math": 90, "science": 85},
    "Ben": {"math": 78, "science": 92}
}

print(school["Alice"]["math"])
print(school["Ben"]["science"])`,
    output: `90
92`,
    algorithmExplanation: "The outer dictionary maps student names to inner dictionaries. The inner dictionaries map subject names to scores. Two index lookups reach the specific value.",
    returnExplanation: "Each indexing step returns the value at that key. The second step works on the value returned by the first.",
    returnFlow: "school['Alice'] returns Alice's dict. ['math'] on that dict returns 90.",
    steps: [
        { line: 1, text: "Python creates a nested dictionary with two students." },
        { line: 2, text: "Alice maps to a dict with her math and science scores." },
        { line: 3, text: "Ben maps to a dict with his math and science scores." },
        { line: 6, text: "Python accesses school['Alice']." },
        { line: 6, text: "That returns Alice's inner dict." },
        { line: 6, text: "['math'] returns 90 from Alice's dict." },
        { line: 6, text: "Python prints 90." },
        { line: 7, text: "Python accesses school['Ben']['science'] and prints 92." }
    ],
    challenge: {
        title: "Average Subject Score",
        difficulty: "Intermediate",
        description: "Add a third student, then calculate and print the average math score across all three students.",
        hint: "Loop over school.values() and extract the math score from each."
    }
    },

{
    id: 203,
    title: "Generator Expression",
    category: "python-basics",
    tag: "Question • Comprehensions",
    description: "Compute values lazily without a list",
    concepts: ["generator expression","lazy evaluation","sum with generator"],
    codeExample: `numbers = range(1, 101)

total = sum(n for n in numbers if n % 2 == 0)

print(total)`,
    output: "2550",
    algorithmExplanation: "The generator expression produces even numbers from 1 to 100 one at a time. sum() adds them as they are generated. No full list is ever stored in memory.",
    returnExplanation: "sum() receives each value from the generator and accumulates the total.",
    returnFlow: "Python generates 2, 4, 6, ... 100 one by one and adds each to the running total. Final result: 2550.",
    steps: [
        { line: 1, text: "numbers is a range from 1 to 100." },
        { line: 3, text: "Python creates a generator expression." },
        { line: 3, text: "The generator yields each n where n % 2 == 0." },
        { line: 3, text: "sum() pulls one value at a time from the generator." },
        { line: 3, text: "No list is built. Values are generated and consumed immediately." },
        { line: 3, text: "2 + 4 + 6 + ... + 100 = 2550." },
        { line: 5, text: "Python prints 2550." }
    ],
    challenge: {
        title: "Sum of Squares",
        difficulty: "Intermediate",
        description: "Use a generator expression to find the sum of squares of numbers 1 to 10.",
        hint: "sum(n**2 for n in range(1, 11))"
    }
    },

{
    id: 204,
    title: "String format() Method",
    category: "python-basics",
    tag: "Question • String Formatting",
    description: "Insert values with format() placeholders",
    concepts: ["format()","placeholders","string formatting"],
    codeExample: `name = "Omar"
score = 98
rank = 1

message = "Player {} scored {} points and ranked #{}.".format(name, score, rank)
print(message)`,
    output: "Player Omar scored 98 points and ranked #1.",
    algorithmExplanation: "format() replaces each {} placeholder with the corresponding argument in order. The first {} gets name, the second gets score, the third gets rank.",
    returnExplanation: "format() returns a new string with placeholders filled in.",
    returnFlow: "Python reads the string template, then fills each placeholder left to right with the provided values.",
    steps: [
        { line: 1, text: "Python stores Omar in name." },
        { line: 2, text: "Python stores 98 in score." },
        { line: 3, text: "Python stores 1 in rank." },
        { line: 5, text: "Python calls format() with three arguments." },
        { line: 5, text: "First {} is replaced with Omar." },
        { line: 5, text: "Second {} is replaced with 98." },
        { line: 5, text: "Third {} is replaced with 1." },
        { line: 6, text: "Python prints the completed sentence." }
    ],
    challenge: {
        title: "Invoice Line",
        difficulty: "Beginner",
        description: "Use format() to build the string 'Item: Apple  Qty: 5  Price: $0.50' from three variables.",
        hint: "Place one {} for each variable in your template string."
    }
    },

{
    id: 205,
    title: "Multi-line Strings",
    category: "python-basics",
    tag: "Question • Strings",
    description: "Create strings that span multiple lines using triple quotes.",
    concepts: ["triple quotes","multi-line string","newlines"],
    codeExample: `message = """
Dear Omar,

Your Python journey is going great.
Keep coding every day.
"""

print(message)
print(len(message))`,
    output: `Dear Omar,

Your Python journey is going great.
Keep coding every day.

72`,
    algorithmExplanation: "Triple quotes preserve every character including newlines. The string starts after the first three quotes and ends before the last three.",
    returnExplanation: "The triple-quoted string is just a regular string value. len() counts every character including the newlines.",
    returnFlow: "Python stores the entire block as one string. print() renders the newlines as line breaks.",
    steps: [
        { line: 1, text: "Python reads the opening triple quotes and starts the string." },
        { line: 6, text: "Python reads the closing triple quotes. The block is now one string." },
        { line: 6, text: "Every newline and space inside the block is part of the string." },
        { line: 8, text: "Python prints the string. Newlines create real line breaks." },
        { line: 9, text: "len() counts every character including newlines." },
        { line: 9, text: "Python prints the total character count." }
    ],
    challenge: {
        title: "Email Template",
        difficulty: "Beginner",
        description: "Write a multi-line string that simulates a short email with a subject, blank line, and body.",
        hint: "Use triple quotes and press Enter inside the string."
    }
    },

{
    id: 206,
    title: "String center(), ljust(), rjust()",
    category: "python-basics",
    tag: "Question • String Alignment",
    description: "Align text within a fixed width using padding methods.",
    concepts: ["center()","ljust()","rjust()"],
    codeExample: `title = "Python"

print(title.center(20, "-"))
print(title.ljust(20, "."))
print(title.rjust(20, "."))`,
    output: `-------Python-------
Python..............
..............Python`,
    algorithmExplanation: "center() pads both sides equally. ljust() pads the right side. rjust() pads the left side. All pad to the total width with the given fill character.",
    returnExplanation: "Each method returns a new padded string of exactly 20 characters.",
    returnFlow: "Python is 6 characters. center needs 14 more, split as 7 on each side. ljust puts all 14 on the right. rjust puts all 14 on the left.",
    steps: [
        { line: 1, text: "Python stores Python in title." },
        { line: 3, text: "center(20, '-') makes the string 20 chars wide with dashes on both sides." },
        { line: 3, text: "Python prints -------Python-------." },
        { line: 4, text: "ljust(20, '.') pads the right side with 14 dots." },
        { line: 4, text: "Python prints Python.............." },
        { line: 5, text: "rjust(20, '.') pads the left side with 14 dots." },
        { line: 5, text: "Python prints ..............Python." }
    ],
    challenge: {
        title: "Text Table",
        difficulty: "Intermediate",
        description: "Print three column headers each right-justified in a width of 15 characters.",
        hint: "Use header.rjust(15) for each column."
    }
    },

{
    id: 207,
    title: "List copy() vs Reference",
    category: "python-basics",
    tag: "Question • Lists",
    description: "Copy a list instead of sharing it",
    concepts: ["list.copy()","reference","independent copy"],
    codeExample: `original = [1, 2, 3]

ref = original
copied = original.copy()

ref.append(99)
copied.append(100)

print(original)
print(copied)`,
    output: `[1, 2, 3, 99]
[1, 2, 3, 100]`,
    algorithmExplanation: "Assigning a list to a new variable does not create a copy. Both variables point to the same list. copy() creates a truly independent new list.",
    returnExplanation: "copy() returns a new list with the same items. Changes to it do not affect the original.",
    returnFlow: "ref and original are the same list, so appending to ref also changes original. copied is independent.",
    steps: [
        { line: 1, text: "Python creates a list [1, 2, 3]." },
        { line: 3, text: "ref = original does NOT copy. Both point to the same list." },
        { line: 4, text: "copied = original.copy() creates a new independent list." },
        { line: 6, text: "ref.append(99) modifies the shared list. original is also affected." },
        { line: 7, text: "copied.append(100) only modifies the copy. original is not affected." },
        { line: 9, text: "Python prints original: [1, 2, 3, 99]. The 99 was added via ref." },
        { line: 10, text: "Python prints copied: [1, 2, 3, 100]. Independent from original." }
    ],
    challenge: {
        title: "Safe Sort",
        difficulty: "Intermediate",
        description: "Sort a copy of a list without changing the original and print both.",
        hint: "Use sorted() or copy() then sort()."
    }
    },

{
    id: 208,
    title: "dict.pop() and dict.keys()",
    category: "python-basics",
    tag: "Question • Dictionaries",
    description: "Remove a key from a dictionary and view all remaining keys.",
    concepts: ["dict.pop()","dict.keys()","dict.values()"],
    codeExample: `info = {"name": "Sara", "age": 22, "city": "Cairo"}

removed = info.pop("age")
keys = list(info.keys())

print(removed)
print(keys)
print(info)`,
    output: `22
['name', 'city']
{'name': 'Sara', 'city': 'Cairo'}`,
    algorithmExplanation: "pop() removes the key from the dictionary and returns its value. keys() returns a view of all remaining keys which list() converts to a list.",
    returnExplanation: "pop() returns the removed value. keys() returns a dict_keys view.",
    returnFlow: "pop('age') removes age:22 and returns 22. info now has only two keys. keys() lists them.",
    steps: [
        { line: 1, text: "Python creates a dictionary with three entries." },
        { line: 3, text: "Python calls pop('age')." },
        { line: 3, text: "pop() removes age from the dict and returns its value 22." },
        { line: 3, text: "removed becomes 22." },
        { line: 4, text: "Python calls info.keys() to get the remaining keys." },
        { line: 4, text: "list() converts the view to a plain list." },
        { line: 6, text: "Python prints removed: 22." },
        { line: 7, text: "Python prints the keys list: ['name', 'city']." },
        { line: 8, text: "Python prints the remaining dict." }
    ],
    challenge: {
        title: "Remove Sensitive Data",
        difficulty: "Beginner",
        description: "Create a user dict with name, email, and password keys. Pop and discard the password, then print the safe version.",
        hint: "You don't need to store the return value if you don't need it."
    }
    },

{
    id: 209,
    title: "Nested for Loops",
    category: "python-basics",
    tag: "Question • Loops",
    description: "Walk a grid with a loop inside a loop",
    concepts: ["nested loop","inner loop","outer loop"],
    codeExample: `# Nested loops: 3x3 multiplication table
for row in range(1, 4):
    for col in range(1, 4):
        product = row * col
        print(product, end=" ")
    print()`,
    output: `1 2 3
2 4 6
3 6 9 `,
    algorithmExplanation: "The outer loop controls rows. For each row, the inner loop runs three times covering each column. end=' ' keeps values on the same line. print() moves to the next line after each row.",
    returnExplanation: "Neither loop returns a value. Each print() call outputs directly.",
    returnFlow: "For row=1: inner prints 1 2 3. For row=2: inner prints 2 4 6. For row=3: inner prints 3 6 9.",
    steps: [
        { line: 1, text: "Outer loop starts. row = 1." },
        { line: 2, text: "Inner loop starts. col = 1. product = 1 * 1 = 1. Prints 1." },
        { line: 2, text: "col = 2. product = 1 * 2 = 2. Prints 2." },
        { line: 2, text: "col = 3. product = 1 * 3 = 3. Prints 3." },
        { line: 5, text: "print() with no args moves to the next line." },
        { line: 1, text: "row = 2. Inner loop runs again printing 2 4 6." },
        { line: 1, text: "row = 3. Inner loop runs again printing 3 6 9." }
    ],
    challenge: {
        title: "Star Pattern",
        difficulty: "Intermediate",
        description: "Use nested loops to print a 5x5 grid of asterisks.",
        hint: "Outer loop for rows, inner loop for columns, print('*', end=' ')."
    }
    },

{
    id: 210,
    title: "break and continue",
    category: "python-basics",
    tag: "Question • Loops",
    description: "Stop a loop early or skip one item",
    concepts: ["break","continue","loop control"],
    codeExample: `# break exits the loop; continue skips to the next iteration
for i in range(1, 11):
    if i == 4:
        continue
    if i == 7:
        break
    print(i)`,
    output: `1
2
3
5
6`,
    algorithmExplanation: "continue skips the rest of the loop body for that iteration. break exits the loop entirely. When i is 4, the print is skipped. When i is 7, the loop stops.",
    returnExplanation: "break and continue are statements that control flow, not return values.",
    returnFlow: "1, 2, 3 print normally. At 4, continue skips print. 5, 6 print. At 7, break exits before print.",
    steps: [
        { line: 1, text: "Python starts the loop from 1 to 10." },
        { line: 1, text: "i = 1. Neither condition is true. Python prints 1." },
        { line: 1, text: "i = 2. Python prints 2." },
        { line: 1, text: "i = 3. Python prints 3." },
        { line: 2, text: "i = 4. i == 4 is true. continue skips print." },
        { line: 1, text: "i = 5. Python prints 5." },
        { line: 1, text: "i = 6. Python prints 6." },
        { line: 4, text: "i = 7. i == 7 is true. break exits the loop." }
    ],
    challenge: {
        title: "Find First Multiple",
        difficulty: "Intermediate",
        description: "Loop through 1 to 100 and use break to stop and print the first multiple of both 7 and 11.",
        hint: "if n % 7 == 0 and n % 11 == 0: print(n); break"
    }
    },

{
    id: 211,
    title: "Functions Calling Functions",
    category: "python-basics",
    tag: "Question • Functions",
    description: "Build complex behavior by having one function call another.",
    concepts: ["function composition", "calling functions from functions", "helper functions"],
    codeExample: `def square(n):
    return n * n

def sum_of_squares(a, b):
    return square(a) + square(b)

result = sum_of_squares(3, 4)
print(result)`,
    output: "25",
    algorithmExplanation: "sum_of_squares calls square() twice. Each call computes a square, and the results are added. This is function composition: building complex operations from simpler ones.",
    returnExplanation: "square(3) returns 9. square(4) returns 16. sum_of_squares returns 9 + 16 = 25.",
    returnFlow: "Python evaluates square(3) first, then square(4), then adds the results.",
    steps: [
        { line: 1, text: "Python registers square." },
        { line: 4, text: "Python registers sum_of_squares." },
        { line: 7, text: "Python calls sum_of_squares(3, 4)." },
        { line: 5, text: "Inside sum_of_squares, Python calls square(3)." },
        { line: 2, text: "square(3) returns 3 * 3 = 9." },
        { line: 5, text: "Python calls square(4)." },
        { line: 2, text: "square(4) returns 4 * 4 = 16." },
        { line: 5, text: "sum_of_squares returns 9 + 16 = 25." },
        { line: 8, text: "Python prints 25." }
    ],
    challenge: {
        title: "Hypotenuse via Helpers",
        difficulty: "Intermediate",
        description: "Write a square() helper and a hypotenuse(a, b) function that uses it and math.sqrt to find the hypotenuse.",
        hint: "import math and use math.sqrt(square(a) + square(b))."
    }
    },

{
    id: 212,
    title: "Class with a List Attribute",
    category: "python-basics",
    tag: "Question • Classes",
    description: "Manage a list held inside an object",
    concepts: ["class","list attribute","append method"],
    codeExample: `class Playlist:
    def __init__(self, name):
        self.name = name
        self.songs = []

    def add_song(self, song):
        self.songs.append(song)

    def count(self):
        return len(self.songs)

my_list = Playlist("Favorites")
my_list.add_song("Bohemian Rhapsody")
my_list.add_song("Stairway to Heaven")

print(my_list.name)
print(my_list.count())`,
    output: `Favorites
2`,
    algorithmExplanation: "The Playlist class stores a name and an empty list of songs. add_song() appends to the list. count() returns the length.",
    returnExplanation: "add_song() returns None. count() returns the integer length of self.songs.",
    returnFlow: "Two songs are added via add_song(). count() then returns 2.",
    steps: [
        { line: 1, text: "Python reads the Playlist class definition." },
        { line: 2, text: "__init__ stores the playlist name and creates an empty songs list." },
        { line: 12, text: "Python creates a Playlist named Favorites." },
        { line: 13, text: "Python calls add_song('Bohemian Rhapsody')." },
        { line: 7, text: "self.songs.append() adds the song to the internal list." },
        { line: 14, text: "Python calls add_song again. songs now has two items." },
        { line: 16, text: "Python prints my_list.name: Favorites." },
        { line: 17, text: "Python calls count(). Returns len(self.songs) = 2. Prints 2." }
    ],
    challenge: {
        title: "Shopping Cart Class",
        difficulty: "Intermediate",
        description: "Create a Cart class with an items list, an add() method, and a total() method that sums item prices.",
        hint: "Store each item as a tuple (name, price) and sum the second element."
    }
    },

{
    id: 213,
    title: "Class with Computed Properties",
    category: "python-basics",
    tag: "Question • Classes",
    description: "Compute a value from an object's data",
    concepts: ["computed method","self attributes","class behavior"],
    codeExample: `class Rectangle:
    def __init__(self, width, height):
        self.width = width
        self.height = height

    def area(self):
        return self.width * self.height

    def is_square(self):
        return self.width == self.height

r = Rectangle(6, 4)
print(r.area())
print(r.is_square())`,
    output: `24
False`,
    algorithmExplanation: "area() multiplies width by height. is_square() returns a boolean by comparing the two dimensions.",
    returnExplanation: "area() returns an integer. is_square() returns True or False.",
    returnFlow: "Both methods access self.width and self.height which were set in __init__.",
    steps: [
        { line: 1, text: "Python reads the Rectangle class." },
        { line: 12, text: "Python creates a Rectangle with width 6 and height 4." },
        { line: 13, text: "Python calls r.area()." },
        { line: 7, text: "6 * 4 = 24. area() returns 24." },
        { line: 13, text: "Python prints 24." },
        { line: 14, text: "Python calls r.is_square()." },
        { line: 10, text: "6 == 4 is False. is_square() returns False." },
        { line: 14, text: "Python prints False." }
    ],
    challenge: {
        title: "Triangle Class",
        difficulty: "Intermediate",
        description: "Create a Triangle class with base and height. Add area() returning 0.5 * base * height and perimeter() that also takes a third side.",
        hint: "perimeter(self, side3) adds all three sides."
    }
    },

{
    id: 214,
    title: "Checking Type with isinstance()",
    category: "python-basics",
    tag: "Question • Type Checking",
    description: "Check a value's type before using it",
    concepts: ["isinstance()","type checking","int"],
    codeExample: `def describe(value):
    if isinstance(value, int):
        return f"{value} is an integer"
    elif isinstance(value, str):
        return f"{value} is a string"
    elif isinstance(value, list):
        return f"{value} is a list"
    return "Unknown type"

print(describe(42))
print(describe("hello"))
print(describe([1, 2, 3]))`,
    output: `42 is an integer
hello is a string
[1, 2, 3] is a list`,
    algorithmExplanation: "isinstance(value, type) returns True if value is an instance of the given type. This lets a function handle different types safely.",
    returnExplanation: "describe() returns a different string depending on which isinstance() check passes.",
    returnFlow: "Python checks int first. If false, checks str. If false, checks list. Returns the appropriate description.",
    steps: [
        { line: 1, text: "Python registers describe." },
        { line: 10, text: "Python calls describe(42)." },
        { line: 2, text: "isinstance(42, int) is True. Returns '42 is an integer'." },
        { line: 10, text: "Python prints 42 is an integer." },
        { line: 11, text: "Python calls describe('hello')." },
        { line: 2, text: "isinstance('hello', int) is False." },
        { line: 4, text: "isinstance('hello', str) is True. Returns 'hello is a string'." },
        { line: 12, text: "Python calls describe([1,2,3]). Returns list description." }
    ],
    challenge: {
        title: "Type-Safe Adder",
        difficulty: "Intermediate",
        description: "Write a function that adds two values only if both are integers, otherwise returns an error message.",
        hint: "Use isinstance(a, int) and isinstance(b, int)."
    }
    },

{
    id: 215,
    title: "String split() with Delimiter",
    category: "python-basics",
    tag: "Question • String Methods",
    description: "Split text on a chosen character",
    concepts: ["split(delimiter)","CSV parsing","structured text"],
    codeExample: `csv_row = "Alice,25,Cairo,Python"
parts = csv_row.split(",")

name = parts[0]
age = int(parts[1])
city = parts[2]
skill = parts[3]

print(f"{name} is {age} from {city} who loves {skill}")`,
    output: "Alice is 25 from Cairo who loves Python",
    algorithmExplanation: "split(',') breaks the CSV string at every comma and returns a list of four strings. Each part is then accessed by index and converted to the appropriate type.",
    returnExplanation: "split(',') returns a list of strings. int() converts the age string to an integer.",
    returnFlow: "The comma-delimited string becomes four separate string parts. Each is extracted and used in the f-string.",
    steps: [
        { line: 1, text: "Python stores a CSV-format string with four comma-separated values." },
        { line: 2, text: "Python calls split(',') to break at each comma." },
        { line: 2, text: "parts becomes ['Alice', '25', 'Cairo', 'Python']." },
        { line: 4, text: "name = parts[0] = 'Alice'." },
        { line: 5, text: "age = int(parts[1]) = 25. Converts string to integer." },
        { line: 6, text: "city = parts[2] = 'Cairo'." },
        { line: 7, text: "skill = parts[3] = 'Python'." },
        { line: 9, text: "Python builds and prints the formatted sentence." }
    ],
    challenge: {
        title: "Parse a Date",
        difficulty: "Intermediate",
        description: "Split the string '2024-12-25' into year, month, and day using '-' as the delimiter.",
        hint: "split('-') splits by the dash character."
    }
    },

{
    id: 216,
    title: "any() and all()",
    category: "python-basics",
    tag: "Question • Boolean Functions",
    description: "Check whether any or all items in a list satisfy a condition.",
    concepts: ["any()","all()","boolean check"],
    codeExample: `scores = [72, 45, 88, 91, 60]

all_pass = all(s >= 50 for s in scores)
some_pass = any(s >= 90 for s in scores)

print(all_pass)
print(some_pass)`,
    output: `False
True`,
    algorithmExplanation: "all() returns True only if every item passes the condition. any() returns True if at least one item passes.",
    returnExplanation: "Both functions return a single boolean value.",
    returnFlow: "all() checks 72>=50 (pass), 45>=50 (FAIL). Returns False immediately. any() checks until 91>=90 passes and returns True.",
    steps: [
        { line: 1, text: "Python creates a list of five scores." },
        { line: 3, text: "all() checks if every score >= 50." },
        { line: 3, text: "45 fails the check. all() returns False." },
        { line: 3, text: "all_pass becomes False." },
        { line: 4, text: "any() checks if at least one score >= 90." },
        { line: 4, text: "91 passes. any() returns True immediately." },
        { line: 4, text: "some_pass becomes True." },
        { line: 6, text: "Python prints False." },
        { line: 7, text: "Python prints True." }
    ],
    challenge: {
        title: "Eligible Voters",
        difficulty: "Intermediate",
        description: "Given a list of ages, use all() to check if everyone is 18+ and any() to check if anyone is over 65.",
        hint: "any(age > 65 for age in ages)"
    }
    },

{
    id: 217,
    title: "Walrus Operator :=",
    category: "python-basics",
    tag: "Question • Modern Python",
    description: "Assign and use a value in one expression",
    concepts: ["walrus operator",":=","assignment expression"],
    codeExample: `data = [15, 8, 23, 4, 19, 31, 7]

big = [n for n in data if (squared := n ** 2) > 200]

print(big)`,
    output: `[15, 23, 19, 31]`,
    algorithmExplanation: "The walrus operator := assigns n**2 to squared inside the condition. Only numbers whose square exceeds 200 are kept in the result list.",
    returnExplanation: "The comprehension returns a filtered list of the original values that passed the condition.",
    returnFlow: "For each n, Python computes n**2, stores it in squared, checks if > 200, and keeps n (not squared) if true.",
    steps: [
        { line: 1, text: "Python creates a list of seven numbers." },
        { line: 3, text: "Python starts a list comprehension with a walrus condition." },
        { line: 3, text: "n = 15. squared = 225. 225 > 200 is True. 15 is kept." },
        { line: 3, text: "n = 8. squared = 64. 64 > 200 is False. 8 is skipped." },
        { line: 3, text: "n = 23. squared = 529. True. 23 is kept." },
        { line: 3, text: "n = 4. squared = 16. False. Skipped." },
        { line: 3, text: "n = 19. squared = 361. True. 19 is kept." },
        { line: 3, text: "n = 31. squared = 961. True. 31 is kept." },
        { line: 5, text: "Python prints [23, 19, 31]." }
    ],
    challenge: {
        title: "Long Word Filter",
        difficulty: "Intermediate",
        description: "Use the walrus operator to filter words whose length (assigned to ln) is greater than 5.",
        hint: "[w for w in words if (ln := len(w)) > 5]"
    }
    },

{
    id: 218,
    title: "Unpacking with *",
    category: "python-basics",
    tag: "Question • Unpacking",
    description: "Unpack a list and capture the rest",
    concepts: ["unpacking","starred expression","*rest"],
    codeExample: `scores = [98, 87, 75, 60, 45]

first, second, *rest = scores

print(first)
print(second)
print(rest)`,
    output: `98
87
[75, 60, 45]`,
    algorithmExplanation: "The first two values are assigned to first and second. The starred *rest collects all remaining items into a new list.",
    returnExplanation: "Unpacking assigns values from the list to variables. *rest catches whatever is left over.",
    returnFlow: "Python reads the list left to right, assigns 98 to first, 87 to second, and packs 75, 60, 45 into rest.",
    steps: [
        { line: 1, text: "Python creates a list of five scores." },
        { line: 3, text: "Python unpacks the list into three targets." },
        { line: 3, text: "first receives 98 from index 0." },
        { line: 3, text: "second receives 87 from index 1." },
        { line: 3, text: "*rest collects [75, 60, 45] — everything remaining." },
        { line: 5, text: "Python prints 98." },
        { line: 6, text: "Python prints 87." },
        { line: 7, text: "Python prints [75, 60, 45]." }
    ],
    challenge: {
        title: "Podium Finishers",
        difficulty: "Intermediate",
        description: "Unpack a list of race results: assign gold, silver, bronze to the first three and the rest to others.",
        hint: "gold, silver, bronze, *others = results"
    }
    },

{
    id: 219,
    title: "Ternary Expression",
    category: "python-basics",
    tag: "Question • Conditionals",
    description: "Write if/else on a single line",
    concepts: ["ternary","conditional expression","inline if"],
    codeExample: `score = 74

grade = "Pass" if score >= 60 else "Fail"
label = "High" if score > 80 else "Mid" if score > 60 else "Low"

print(grade)
print(label)`,
    output: `Pass
Mid`,
    algorithmExplanation: "The ternary expression value_if_true if condition else value_if_false evaluates to one of two values depending on the condition.",
    returnExplanation: "The expression returns a value that is directly assigned to a variable.",
    returnFlow: "score 74 >= 60 is true, so grade becomes Pass. 74 is not > 80, but 74 > 60, so label becomes Mid.",
    steps: [
        { line: 1, text: "Python stores 74 in score." },
        { line: 3, text: "Python evaluates score >= 60." },
        { line: 3, text: "74 >= 60 is True. grade becomes Pass." },
        { line: 4, text: "Python checks score > 80. 74 > 80 is False." },
        { line: 4, text: "Python checks the middle condition: score > 60." },
        { line: 4, text: "74 > 60 is True. label becomes Mid." },
        { line: 6, text: "Python prints Pass." },
        { line: 7, text: "Python prints Mid." }
    ],
    challenge: {
        title: "Even or Odd Label",
        difficulty: "Beginner",
        description: "Use a ternary expression to assign 'Even' or 'Odd' to a variable based on a number.",
        hint: "label = 'Even' if n % 2 == 0 else 'Odd'"
    }
    },

{
    id: 220,
    title: "Merging Dictionaries",
    category: "python-basics",
    tag: "Question • Dictionaries",
    description: "Combine two dictionaries into one",
    concepts: ["dict merge","| operator","update()"],
    codeExample: `defaults = {"theme": "light", "font": "Arial", "size": 12}
user_prefs = {"theme": "dark", "size": 14}

merged = {**defaults, **user_prefs}

print(merged)`,
    output: "{'theme': 'dark', 'font': 'Arial', 'size': 14}",
    algorithmExplanation: "The ** operator unpacks a dictionary into key-value pairs. When both dictionaries share a key, the second one wins because it comes later in the new dict literal.",
    returnExplanation: "The expression returns a new merged dictionary. The originals are unchanged.",
    returnFlow: "defaults is unpacked first. user_prefs is unpacked next. Duplicate keys like theme and size are overwritten by user_prefs values.",
    steps: [
        { line: 1, text: "Python creates the defaults dictionary with three settings." },
        { line: 2, text: "Python creates user_prefs with two overrides." },
        { line: 4, text: "Python unpacks defaults: theme:light, font:Arial, size:12." },
        { line: 4, text: "Python then unpacks user_prefs: theme:dark overwrites light, size:14 overwrites 12." },
        { line: 4, text: "font:Arial is kept from defaults since user_prefs has no font key." },
        { line: 6, text: "Python prints the merged dictionary." }
    ],
    challenge: {
        title: "Config Merger",
        difficulty: "Intermediate",
        description: "Merge a base config dict with an environment-specific override and print the final settings.",
        hint: "Use {**base, **override} so overrides win."
    }
    },

{
    id: 221,
    title: "Selection Sort",
    category: "python-basics",
    tag: "Question • Algorithms",
    description: "Sort by repeatedly taking the minimum",
    concepts: ["selection sort","min index","swap"],
    codeExample: `def selection_sort(arr):
    n = len(arr)
    for i in range(n):
        min_idx = i
        for j in range(i + 1, n):
            if arr[j] < arr[min_idx]:
                min_idx = j
        arr[i], arr[min_idx] = arr[min_idx], arr[i]
    return arr

nums = [29, 10, 14, 37, 13]
print(selection_sort(nums))`,
    output: "[10, 13, 14, 29, 37]",
    algorithmExplanation: "For each position i, the algorithm finds the smallest value in the rest of the list and swaps it into position i.",
    returnExplanation: "selection_sort modifies arr in place and returns it.",
    returnFlow: "Pass 1: finds 10 (smallest), swaps with 29. Pass 2: finds 13, swaps with 10's old spot. Continues until sorted.",
    steps: [
        { line: 1, text: "Python registers selection_sort." },
        { line: 11, text: "Python creates [29, 10, 14, 37, 13]." },
        { line: 12, text: "Python calls selection_sort(nums)." },
        { line: 3, text: "Outer loop: i = 0. Looking for the minimum in the whole list." },
        { line: 4, text: "min_idx = 0. arr[0] = 29 is the current candidate." },
        { line: 5, text: "Inner loop finds 10 at index 1. min_idx becomes 1." },
        { line: 8, text: "Swap arr[0] and arr[1]: 29 and 10 exchange places." },
        { line: 3, text: "i = 1. Find minimum in [29, 14, 37, 13]. 13 at index 4." },
        { line: 8, text: "Continues until the list is fully sorted." },
        { line: 12, text: "Python prints [10, 13, 14, 29, 37]." }
    ],
    challenge: {
        title: "Sort Strings",
        difficulty: "Intermediate",
        description: "Adapt selection_sort to work on a list of strings sorted alphabetically.",
        hint: "Python compares strings alphabetically using <."
    }
    },

{
    id: 222,
    title: "Binary Search Concept",
    category: "python-basics",
    tag: "Question • Algorithms",
    description: "Halve the search space at each step",
    concepts: ["binary search","sorted list","divide and conquer"],
    codeExample: `def binary_search(arr, target):
    low, high = 0, len(arr) - 1
    while low <= high:
        mid = (low + high) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1

sorted_list = [3, 7, 12, 19, 24, 31, 45]
print(binary_search(sorted_list, 24))
print(binary_search(sorted_list, 10))`,
    output: `4
-1`,
    algorithmExplanation: "Binary search starts at the middle. If the target is larger, the left half is discarded. If smaller, the right half is discarded. This halves the search space each step.",
    returnExplanation: "Returns the index if found, or -1 if not found.",
    returnFlow: "Searching for 24: mid starts at index 3 (19). 24 > 19, so low moves up. Next mid is index 5 (31). 24 < 31, high moves down. Mid is now index 4 (24). Match!",
    steps: [
        { line: 1, text: "Python registers binary_search." },
        { line: 13, text: "Python creates a sorted list." },
        { line: 14, text: "Python calls binary_search(sorted_list, 24)." },
        { line: 2, text: "low = 0, high = 6." },
        { line: 4, text: "mid = 3. arr[3] = 19. 19 < 24. low moves to 4." },
        { line: 4, text: "mid = 5. arr[5] = 31. 31 > 24. high moves to 4." },
        { line: 4, text: "mid = 4. arr[4] = 24. Match! Returns index 4." },
        { line: 15, text: "binary_search(sorted_list, 10): never finds 10. Returns -1." }
    ],
    challenge: {
        title: "Guess the Number",
        difficulty: "Advanced",
        description: "Simulate a number guessing game using binary search logic. The game should find the secret number in the fewest guesses possible.",
        hint: "Apply the same low/high/mid logic to narrow down the answer range."
    }
    },

{
    id: 223,
    title: "Grade Classifier Program",
    category: "python-basics",
    tag: "Question • Mini Project",
    description: "Classify grades with functions and dicts",
    concepts: ["functions","dict","list"],
    codeExample: `def get_grade(score):
    if score >= 90: return "A"
    elif score >= 80: return "B"
    elif score >= 70: return "C"
    elif score >= 60: return "D"
    else: return "F"

students = {"Alice": 92, "Ben": 67, "Clara": 85, "Dan": 54}

results = {name: get_grade(score) for name, score in students.items()}

for name, grade in results.items():
    print(f"{name}: {grade}")`,
    output: `Alice: A
Ben: D
Clara: B
Dan: F`,
    algorithmExplanation: "get_grade() maps a numeric score to a letter grade. A dict comprehension applies it to every student. The results are printed with a for loop.",
    returnExplanation: "get_grade() returns a single-character string. The comprehension builds a complete results dictionary.",
    returnFlow: "Each student's score is passed to get_grade(), which returns a grade letter that becomes the value in the results dict.",
    steps: [
        { line: 1, text: "Python registers get_grade with if/elif/else logic." },
        { line: 8, text: "Python creates a dict of four students and their scores." },
        { line: 10, text: "Python starts a dict comprehension." },
        { line: 10, text: "Alice: get_grade(92) returns A." },
        { line: 10, text: "Ben: get_grade(67) returns D." },
        { line: 10, text: "Clara: get_grade(85) returns B." },
        { line: 10, text: "Dan: get_grade(54) returns F." },
        { line: 12, text: "Python loops through results and prints each name and grade." }
    ],
    challenge: {
        title: "Class Statistics",
        difficulty: "Advanced",
        description: "Extend the program to also print how many students received each letter grade.",
        hint: "Count grades using a dictionary with get(grade, 0) + 1."
    }
    },

{
    id: 224,
    title: "Temperature Converter",
    category: "python-basics",
    tag: "Question • Mini Project",
    description: "Convert between Celsius, Fahrenheit and Kelvin",
    concepts: ["functions","formulas","temperature"],
    codeExample: `def to_fahrenheit(c):
    return (c * 9 / 5) + 32

def to_kelvin(c):
    return c + 273.15

temps_c = [0, 20, 37, 100]

for c in temps_c:
    f = round(to_fahrenheit(c), 1)
    k = round(to_kelvin(c), 2)
    print(f"{c}°C = {f}°F = {k}K")`,
    output: `0°C = 32.0°F = 273.15K
20°C = 68.0°F = 293.15K
37°C = 98.6°F = 310.15K
100°C = 212.0°F = 373.15K`,
    algorithmExplanation: "Two conversion functions apply the standard formulas. A loop processes a list of Celsius values and prints the three-way conversion for each.",
    returnExplanation: "to_fahrenheit() and to_kelvin() both return float values.",
    returnFlow: "For each Celsius value, both conversion functions are called, results are rounded, and an f-string formats all three values.",
    steps: [
        { line: 1, text: "Python registers to_fahrenheit with the standard formula." },
        { line: 4, text: "Python registers to_kelvin." },
        { line: 7, text: "Python creates a list of four temperatures." },
        { line: 9, text: "Loop starts. c = 0." },
        { line: 10, text: "to_fahrenheit(0) = 32.0." },
        { line: 11, text: "to_kelvin(0) = 273.15." },
        { line: 12, text: "Python prints 0°C = 32.0°F = 273.15K." },
        { line: 9, text: "Loop continues for 20, 37, and 100." }
    ],
    challenge: {
        title: "User Input Converter",
        difficulty: "Intermediate",
        description: "Simulate accepting a Celsius value and convert it to both Fahrenheit and Kelvin, printing a neat result.",
        hint: "Store the simulated input as a variable before calling the functions."
    }
    },

{
    id: 225,
    title: "Palindrome Checker",
    category: "python-basics",
    tag: "Question • Algorithms",
    description: "Check whether a string reads the same forwards and backwards.",
    concepts: ["palindrome","slicing","lower()"],
    codeExample: `def is_palindrome(text):
    cleaned = text.lower().replace(" ", "")
    return cleaned == cleaned[::-1]

words = ["racecar", "hello", "level", "Python", "madam"]

for word in words:
    result = "Yes" if is_palindrome(word) else "No"
    print(f"{word}: {result}")`,
    output: `racecar: Yes
hello: No
level: Yes
Python: No
madam: Yes`,
    algorithmExplanation: "The function normalizes the text to lowercase, removes spaces, then compares it to its own reverse. A ternary expression labels each result Yes or No.",
    returnExplanation: "is_palindrome() returns True or False. The ternary converts that to Yes or No.",
    returnFlow: "For each word, Python cleans it, reverses it, and compares. Palindromes match their reverse.",
    steps: [
        { line: 1, text: "Python registers is_palindrome." },
        { line: 2, text: "lower() normalizes case. replace() removes spaces." },
        { line: 3, text: "cleaned[::-1] reverses the string. Returns True if they match." },
        { line: 5, text: "Python creates a list of five words." },
        { line: 7, text: "Loop starts. word = racecar." },
        { line: 8, text: "is_palindrome('racecar') returns True. result = Yes." },
        { line: 9, text: "Python prints racecar: Yes." },
        { line: 7, text: "Loop continues for all remaining words." }
    ],
    challenge: {
        title: "Sentence Palindrome",
        difficulty: "Advanced",
        description: "Check whether 'A man a plan a canal Panama' is a palindrome by ignoring spaces and case.",
        hint: "The existing function already handles this. Just call it."
    }
    },

{
    id: 226,
    title: "Number Guessing Game Logic",
    category: "python-basics",
    tag: "Question • Algorithms",
    description: "Drive a guessing game with a while loop",
    concepts: ["while loop","random","conditions"],
    codeExample: `import random

secret = random.randint(1, 20)
guesses = [8, 15, 12, secret]
attempts = 0

for guess in guesses:
    attempts += 1
    if guess < secret:
        print(f"Guess {guess}: Too low")
    elif guess > secret:
        print(f"Guess {guess}: Too high")
    else:
        print(f"Got it in {attempts} attempts!")
        break`,
    output: `Guess 8: Too low
Guess 15: Too high
Guess 12: Too low
Got it in 4 attempts!`,
    algorithmExplanation: "The game simulates a player guessing a secret number. Each guess is compared to the secret and the player receives feedback until they guess correctly.",
    returnExplanation: "The loop prints feedback each iteration. break exits when the correct guess is found.",
    returnFlow: "Each guess is compared. Too low moves up, too high moves down, correct triggers the success message and breaks.",
    steps: [
        { line: 3, text: "Python generates a secret random number." },
        { line: 4, text: "guesses simulates player attempts with the secret as the final guess." },
        { line: 7, text: "Loop starts. guess = 8." },
        { line: 8, text: "attempts becomes 1." },
        { line: 9, text: "If 8 < secret, prints Too low." },
        { line: 7, text: "guess = 15. If 15 > secret, prints Too high." },
        { line: 7, text: "guess = 12. If 12 < secret, prints Too low." },
        { line: 7, text: "guess = secret. Prints Got it in 4 attempts! and breaks." }
    ],
    challenge: {
        title: "Difficulty Levels",
        difficulty: "Advanced",
        description: "Modify the game so the range is 1-10 for Easy, 1-50 for Medium, and 1-100 for Hard.",
        hint: "Use a dict to map difficulty strings to ranges."
    }
    },

{
    id: 227,
    title: "Find Duplicates in a List",
    category: "python-basics",
    tag: "Question • Algorithms",
    description: "Find all items that appear more than once in a list.",
    concepts: ["counting","dict","list comprehension"],
    codeExample: `def find_duplicates(items):
    counts = {}
    for item in items:
        counts[item] = counts.get(item, 0) + 1
    return [item for item, count in counts.items() if count > 1]

data = [1, 2, 3, 2, 4, 3, 5, 1]
print(find_duplicates(data))`,
    output: "[1, 2, 3]",
    algorithmExplanation: "The function counts how often each item appears using a dictionary. A comprehension then extracts only the items whose count exceeds 1.",
    returnExplanation: "find_duplicates() returns a list of items that appeared more than once.",
    returnFlow: "Counting phase: 1 appears twice, 2 appears twice, 3 appears twice, 4 and 5 appear once. Filter keeps 1, 2, 3.",
    steps: [
        { line: 1, text: "Python registers find_duplicates." },
        { line: 7, text: "Python creates the input list." },
        { line: 8, text: "Python calls find_duplicates(data)." },
        { line: 2, text: "Python creates an empty counts dict." },
        { line: 3, text: "Loop counts every item. Result: {1:2, 2:2, 3:2, 4:1, 5:1}." },
        { line: 5, text: "Comprehension filters items with count > 1." },
        { line: 5, text: "Returns [1, 2, 3]." },
        { line: 8, text: "Python prints [1, 2, 3]." }
    ],
    challenge: {
        title: "Remove Duplicates",
        difficulty: "Intermediate",
        description: "Write a function that removes all duplicates from a list while preserving the original order.",
        hint: "Use a seen set and check if item not in seen before appending."
    }
    },

{
    id: 228,
    title: "Python Basics Round 3 Capstone",
    category: "python-basics",
    tag: "Question • Capstone Project",
    description: "Build a student grade management system",
    concepts: ["class","dict","list"],
    codeExample: `class Gradebook:
    def __init__(self):
        self.records = {}

    def add(self, name, score):
        self.records[name] = score

    def average(self):
        scores = list(self.records.values())
        return sum(scores) / len(scores)

    def top_students(self, threshold):
        return [n for n, s in self.records.items() if s >= threshold]

gb = Gradebook()
gb.add("Alice", 91)
gb.add("Ben", 74)
gb.add("Clara", 88)
gb.add("Dan", 62)

print(f"Average: {gb.average():.1f}")
print("Top students:", gb.top_students(85))`,
    output: `Average: 78.8
Top students: ['Alice', 'Clara']`,
    algorithmExplanation: "The Gradebook class encapsulates student data and provides methods to add records, compute the average, and filter top students.",
    returnExplanation: "average() returns a float. top_students() returns a filtered list of names.",
    returnFlow: "Records are added, then average() computes (91+74+88+62)/4 = 78.75. top_students(85) filters to Alice and Clara.",
    steps: [
        { line: 1, text: "Python registers the Gradebook class with an empty records dict." },
        { line: 16, text: "Python creates a Gradebook instance." },
        { line: 17, text: "Python calls gb.add() four times to fill the records dict." },
        { line: 21, text: "Python calls gb.average()." },
        { line: 9, text: "scores becomes [91, 74, 88, 62]. sum = 315. len = 4. Returns 78.75." },
        { line: 21, text: "Python prints Average: 78.8." },
        { line: 22, text: "Python calls gb.top_students(85)." },
        { line: 13, text: "Comprehension keeps Alice (91) and Clara (88). Returns their names." },
        { line: 22, text: "Python prints Top students: ['Alice', 'Clara']." }
    ],
    challenge: {
        title: "Extend the Gradebook",
        difficulty: "Advanced",
        description: "Add a lowest_score() method and a remove(name) method to the Gradebook class.",
        hint: "Use min(self.records.values()) for lowest and del self.records[name] for remove."
    }
    },

{
    id: 229,
    title: "**kwargs – Keyword Arguments",
    category: "python-basics",
    tag: "Question • Functions",
    description: "Accept any number of named arguments",
    concepts: ["**kwargs","keyword arguments","dict unpacking"],
    codeExample: `def describe_person(**info):
    for key, value in info.items():
        print(f"{key}: {value}")

describe_person(name="Sara", age=25, city="Cairo")`,
    output: `name: Sara
age: 25
city: Cairo`,
    algorithmExplanation: "**kwargs collects all keyword arguments into a dictionary inside the function. The loop then iterates over that dictionary.",
    returnExplanation: "describe_person does not return a value. It prints directly.",
    returnFlow: "The caller passes three keyword arguments. Inside, info becomes a dict with those three key-value pairs.",
    steps: [
        { line: 1, text: "Python registers describe_person. **info captures keyword args." },
        { line: 5, text: "Python calls describe_person with three keyword arguments." },
        { line: 5, text: "info becomes {'name': 'Sara', 'age': 25, 'city': 'Cairo'}." },
        { line: 2, text: "Python loops through info.items()." },
        { line: 3, text: "First pair: key=name, value=Sara. Prints name: Sara." },
        { line: 3, text: "Second pair: key=age, value=25. Prints age: 25." },
        { line: 3, text: "Third pair: key=city, value=Cairo. Prints city: Cairo." }
    ],
    challenge: {
        title: "Config Builder",
        difficulty: "Intermediate",
        description: "Write a function that accepts **settings and returns them as a formatted multi-line string.",
        hint: "Build the string inside the function using a loop and return it."
    }
    },

{
    id: 230,
    title: "Sets – Unique Collections",
    category: "python-basics",
    tag: "Question • Sets",
    description: "Store unique values and combine sets",
    concepts: ["set","union","intersection"],
    codeExample: `python_fans = {"Alice", "Ben", "Clara", "Dan"}
js_fans = {"Ben", "Eva", "Clara", "Frank"}

both = python_fans & js_fans
either = python_fans | js_fans

print(both)
print(either)`,
    output: `{'Ben', 'Clara'}
{'Alice', 'Ben', 'Clara', 'Dan', 'Eva', 'Frank'}`,
    algorithmExplanation: "The & operator finds the intersection: items in both sets. The | operator finds the union: all unique items from either set.",
    returnExplanation: "& returns a new set of common elements. | returns a new set of all elements.",
    returnFlow: "Both sets share Ben and Clara. Union combines all six unique names.",
    steps: [
        { line: 1, text: "Python creates a set of Python fans." },
        { line: 2, text: "Python creates a set of JavaScript fans." },
        { line: 4, text: "Python uses & to find common members." },
        { line: 4, text: "both becomes {'Ben', 'Clara'}." },
        { line: 5, text: "Python uses | to find all unique members." },
        { line: 5, text: "either contains all six unique names." },
        { line: 7, text: "Python prints the intersection." },
        { line: 8, text: "Python prints the union." }
    ],
    challenge: {
        title: "Course Enrollment",
        difficulty: "Intermediate",
        description: "Create two sets of enrolled students for Math and Science. Find students in both courses and students in only one.",
        hint: "Use & for intersection and ^ for symmetric difference (in one but not both)."
    }
    },

{
    id: 231,
    title: "Closure – Function Inside Function",
    category: "python-basics",
    tag: "Question • Functions",
    description: "Return a function that remembers a value",
    concepts: ["closure","inner function","return function"],
    codeExample: `def make_multiplier(factor):
    def multiply(n):
        return n * factor
    return multiply

double = make_multiplier(2)
triple = make_multiplier(3)

print(double(5))
print(triple(5))`,
    output: `10
15`,
    algorithmExplanation: "make_multiplier creates and returns a multiply function. The inner function remembers the factor from its enclosing scope even after make_multiplier finishes.",
    returnExplanation: "make_multiplier returns a function object. Calling that returned function applies the remembered factor.",
    returnFlow: "double is a function where factor=2. triple is a function where factor=3. Each remembers its own factor.",
    steps: [
        { line: 1, text: "Python registers make_multiplier." },
        { line: 6, text: "Python calls make_multiplier(2)." },
        { line: 2, text: "Python defines multiply inside with factor=2 in scope." },
        { line: 4, text: "make_multiplier returns the multiply function." },
        { line: 6, text: "double now holds that multiply function with factor=2." },
        { line: 7, text: "triple gets its own multiply with factor=3." },
        { line: 9, text: "double(5): 5 * 2 = 10. Python prints 10." },
        { line: 10, text: "triple(5): 5 * 3 = 15. Python prints 15." }
    ],
    challenge: {
        title: "Power Factory",
        difficulty: "Advanced",
        description: "Create make_power(exp) that returns a function raising its argument to the given exponent.",
        hint: "The inner function should return n ** exp."
    }
    },

{
    id: 232,
    title: "Decorators Introduction",
    category: "python-basics",
    tag: "Question • Functions",
    description: "Add behaviour without changing a function",
    concepts: ["decorator","@","wrapper function"],
    codeExample: `def shout(func):
    def wrapper(*args):
        result = func(*args)
        return result.upper()
    return wrapper

@shout
def greet(name):
    return f"hello, {name}"

print(greet("Omar"))`,
    output: "HELLO, OMAR",
    algorithmExplanation: "The shout decorator wraps greet. When greet is called, the wrapper runs instead, calls the original, and converts the result to uppercase.",
    returnExplanation: "wrapper returns the uppercase version of whatever the original function returned.",
    returnFlow: "greet('Omar') triggers wrapper('Omar'). wrapper calls the original greet, gets 'hello, Omar', and returns 'HELLO, OMAR'.",
    steps: [
        { line: 1, text: "Python registers the shout decorator function." },
        { line: 7, text: "@shout applies the decorator. greet is now replaced by wrapper." },
        { line: 11, text: "Python calls greet('Omar'). This actually calls wrapper('Omar')." },
        { line: 3, text: "wrapper calls the original func (greet) with Omar." },
        { line: 8, text: "Original greet returns 'hello, Omar'." },
        { line: 4, text: "wrapper converts it to uppercase: 'HELLO, OMAR'." },
        { line: 4, text: "wrapper returns 'HELLO, OMAR'." },
        { line: 11, text: "Python prints HELLO, OMAR." }
    ],
    challenge: {
        title: "Timer Decorator",
        difficulty: "Advanced",
        description: "Create a decorator that prints 'Function started' before and 'Function ended' after any wrapped function.",
        hint: "Call func(*args) in the middle of wrapper."
    }
    },

{
    id: 233,
    title: "File Writing Simulation",
    category: "python-basics",
    tag: "Question • File Handling",
    description: "Write data to a file with open()",
    concepts: ["with open()","write mode 'w'","file writing"],
    codeExample: `lines = ["Python is great", "Learning is fun", "Keep coding!"]

with open("notes.txt", "w") as f:
    for line in lines:
        f.write(line + "\\n")

print("File written successfully")
print(f"{len(lines)} lines saved")`,
    output: `File written successfully
3 lines saved`,
    algorithmExplanation: "with open() opens the file and automatically closes it when the block ends. 'w' mode creates a new file or overwrites an existing one. write() sends each line with a newline character.",
    returnExplanation: "write() returns the number of characters written but it is rarely stored.",
    returnFlow: "Python opens the file, writes three lines with newlines, closes the file, then prints the confirmation.",
    steps: [
        { line: 1, text: "Python creates a list of three strings to write." },
        { line: 3, text: "with open('notes.txt', 'w') opens the file in write mode." },
        { line: 3, text: "f is the file object for writing." },
        { line: 4, text: "Loop starts. line = 'Python is great'." },
        { line: 5, text: "f.write() writes the line followed by a newline character." },
        { line: 4, text: "Loop continues for all three lines." },
        { line: 3, text: "The with block ends. File is automatically closed." },
        { line: 7, text: "Python prints the confirmation message." },
        { line: 8, text: "Python prints how many lines were saved." }
    ],
    challenge: {
        title: "Write a Config File",
        difficulty: "Intermediate",
        description: "Write a dictionary of settings to a file, one key=value pair per line.",
        hint: "Loop through dict.items() and use f.write(f'{k}={v}\\n')."
    }
    },

{
    id: 234,
    title: "Reading a File",
    category: "python-basics",
    tag: "Question • File Handling",
    description: "Read lines from a text file and process them.",
    concepts: ["with open()","read mode 'r'","readlines()"],
    codeExample: `content = """Line one
Line two
Line three"""

lines = content.split("\\n")

for i, line in enumerate(lines, 1):
    print(f"{i}: {line.strip()}")

print(f"Total lines: {len(lines)}")`,
    output: `1: Line one
2: Line two
3: Line three
Total lines: 3`,
    algorithmExplanation: "In real code you would use open() to read a file. Here we simulate it by splitting a multi-line string. strip() removes extra whitespace from each line.",
    returnExplanation: "split('\\n') returns a list of strings. enumerate() pairs each with a line number.",
    returnFlow: "The multi-line string is split into three strings. The loop prints each with its line number.",
    steps: [
        { line: 1, text: "Python creates a simulated multi-line file content string." },
        { line: 5, text: "split('\\n') breaks the content at each newline into a list." },
        { line: 5, text: "lines becomes ['Line one', 'Line two', 'Line three']." },
        { line: 7, text: "Loop starts with enumerate(lines, 1) so numbering starts at 1." },
        { line: 8, text: "Prints 1: Line one." },
        { line: 7, text: "Continues for all three lines." },
        { line: 10, text: "Python prints Total lines: 3." }
    ],
    challenge: {
        title: "Count Words in File",
        difficulty: "Intermediate",
        description: "Simulate reading a multi-line string and count the total number of words across all lines.",
        hint: "For each line, split by space and add the word count."
    }
    },

{
    id: 235,
    title: "Regular Expressions Basics",
    category: "python-basics",
    tag: "Question • Modules",
    description: "Use the re module to search for patterns in strings.",
    concepts: ["re module","re.findall()","pattern matching"],
    codeExample: `import re

text = "Call us at 555-1234 or 800-9876 for support."

phones = re.findall(r"\\d{3}-\\d{4}", text)

print(phones)
print(len(phones))`,
    output: `['555-1234', '800-9876']
2`,
    algorithmExplanation: "re.findall() searches the text for all occurrences of the pattern. \\d{3} matches exactly three digits, - matches a literal dash, \\d{4} matches exactly four digits.",
    returnExplanation: "findall() returns a list of all matched strings.",
    returnFlow: "Python scans the text and finds two substrings that match the phone number pattern.",
    steps: [
        { line: 1, text: "Python imports the re module." },
        { line: 3, text: "Python stores the text containing two phone numbers." },
        { line: 5, text: "Python calls re.findall() with the phone pattern." },
        { line: 5, text: "\\d{3} matches three digits: 555 and 800." },
        { line: 5, text: "- matches the dash." },
        { line: 5, text: "\\d{4} matches four digits: 1234 and 9876." },
        { line: 5, text: "phones becomes ['555-1234', '800-9876']." },
        { line: 7, text: "Python prints the list of matches." },
        { line: 8, text: "Python prints 2 — the number of matches found." }
    ],
    challenge: {
        title: "Email Extractor",
        difficulty: "Advanced",
        description: "Use re.findall() to extract all email addresses from a string containing multiple emails.",
        hint: "A simple email pattern: r'\\w+@\\w+\\.\\w+'"
    }
    },

{
    id: 236,
    title: "Counter from collections",
    category: "python-basics",
    tag: "Question • Modules",
    description: "Use collections.Counter to count items efficiently.",
    concepts: ["collections","Counter","most_common()"],
    codeExample: `from collections import Counter

votes = ["Python", "Java", "Python", "C++", "Python", "Java"]

counts = Counter(votes)
top = counts.most_common(2)

print(counts)
print(top)`,
    output: `Counter({'Python': 3, 'Java': 2, 'C++': 1})
[('Python', 3), ('Java', 2)]`,
    algorithmExplanation: "Counter takes an iterable and automatically counts each unique item. most_common(2) returns the two most frequent items as a list of tuples.",
    returnExplanation: "Counter() returns a Counter object (a special dict). most_common() returns a list of (item, count) tuples.",
    returnFlow: "Python, Java, C++ are counted. most_common(2) returns the top two sorted by frequency.",
    steps: [
        { line: 1, text: "Python imports Counter from collections." },
        { line: 3, text: "Python creates a list of six votes." },
        { line: 5, text: "Counter(votes) counts each item automatically." },
        { line: 5, text: "counts = Counter({'Python': 3, 'Java': 2, 'C++': 1})." },
        { line: 6, text: "most_common(2) returns the top 2 items by count." },
        { line: 6, text: "top = [('Python', 3), ('Java', 2)]." },
        { line: 8, text: "Python prints the full Counter." },
        { line: 9, text: "Python prints the top 2 list." }
    ],
    challenge: {
        title: "Most Used Letters",
        difficulty: "Intermediate",
        description: "Use Counter on a sentence string to find the three most common letters (ignore spaces).",
        hint: "Filter spaces: Counter(c for c in text if c != ' ')"
    }
    },

{
    id: 237,
    title: "defaultdict",
    category: "python-basics",
    tag: "Question • Modules",
    description: "Use defaultdict to avoid KeyError when accessing missing keys.",
    concepts: ["defaultdict","collections","default factory"],
    codeExample: `from collections import defaultdict

groups = defaultdict(list)

students = [("Math", "Alice"), ("Science", "Ben"), ("Math", "Clara")]

for subject, name in students:
    groups[subject].append(name)

for subject, members in groups.items():
    print(f"{subject}: {members}")`,
    output: `Math: ['Alice', 'Clara']
Science: ['Ben']`,
    algorithmExplanation: "defaultdict(list) creates a dict where missing keys automatically get an empty list as their default value. This lets you append without checking if the key exists first.",
    returnExplanation: "groups[subject] returns the existing list or creates and returns a new empty list for new keys.",
    returnFlow: "Math gets Alice first, then Clara is appended to the same list. Science gets Ben. Both lists are stored by subject.",
    steps: [
        { line: 1, text: "Python imports defaultdict from collections." },
        { line: 3, text: "Python creates a defaultdict where missing keys get an empty list." },
        { line: 5, text: "Python creates a list of (subject, name) tuples." },
        { line: 7, text: "Loop starts. subject=Math, name=Alice." },
        { line: 8, text: "groups['Math'] auto-creates an empty list. Alice is appended." },
        { line: 7, text: "subject=Science, name=Ben. New list created. Ben appended." },
        { line: 7, text: "subject=Math, name=Clara. Existing list found. Clara appended." },
        { line: 10, text: "Python prints each subject and its member list." }
    ],
    challenge: {
        title: "Word Grouper by Length",
        difficulty: "Intermediate",
        description: "Use defaultdict(list) to group words by their length from a list of strings.",
        hint: "groups[len(word)].append(word)"
    }
    },

{
    id: 238,
    title: "namedtuple",
    category: "python-basics",
    tag: "Question • Modules",
    description: "Build a light record with named fields",
    concepts: ["namedtuple","collections","named fields"],
    codeExample: `from collections import namedtuple

Point = namedtuple("Point", ["x", "y"])
Color = namedtuple("Color", ["red", "green", "blue"])

origin = Point(0, 0)
sky = Color(135, 206, 235)

print(origin.x, origin.y)
print(sky.red, sky.green, sky.blue)`,
    output: `0 0
135 206 235`,
    algorithmExplanation: "namedtuple creates a class where fields can be accessed by name instead of index. The result is immutable like a regular tuple.",
    returnExplanation: "namedtuple() returns a class. Creating instances of that class works like calling a function.",
    returnFlow: "Point and Color are custom tuple types with named fields. Dot notation reads each field by name.",
    steps: [
        { line: 1, text: "Python imports namedtuple." },
        { line: 3, text: "Python creates a Point type with fields x and y." },
        { line: 4, text: "Python creates a Color type with fields red, green, blue." },
        { line: 6, text: "Python creates a Point named origin at (0, 0)." },
        { line: 7, text: "Python creates a Color named sky with RGB values." },
        { line: 9, text: "Python reads origin.x and origin.y and prints 0 0." },
        { line: 10, text: "Python reads sky.red, sky.green, sky.blue and prints 135 206 235." }
    ],
    challenge: {
        title: "Student Record",
        difficulty: "Intermediate",
        description: "Create a Student namedtuple with name, grade, and age fields and create three student records.",
        hint: "Student = namedtuple('Student', ['name', 'grade', 'age'])"
    }
    },

{
    id: 239,
    title: "GCD and LCM",
    category: "python-basics",
    tag: "Question • Algorithms",
    description: "Find the greatest divisor and lowest multiple",
    concepts: ["math.gcd()","LCM formula","math module"],
    codeExample: `import math

a, b = 36, 48

gcd = math.gcd(a, b)
lcm = (a * b) // gcd

print(f"GCD of {a} and {b}: {gcd}")
print(f"LCM of {a} and {b}: {lcm}")`,
    output: `GCD of 36 and 48: 12
LCM of 36 and 48: 144`,
    algorithmExplanation: "math.gcd() returns the greatest common divisor. The LCM is derived from the formula LCM(a,b) = (a*b) // GCD(a,b).",
    returnExplanation: "math.gcd() returns an integer. The LCM calculation uses integer division to avoid fractions.",
    returnFlow: "gcd(36, 48) = 12. LCM = (36 * 48) // 12 = 1728 // 12 = 144.",
    steps: [
        { line: 1, text: "Python imports math." },
        { line: 3, text: "Python assigns 36 to a and 48 to b." },
        { line: 5, text: "Python calls math.gcd(36, 48)." },
        { line: 5, text: "gcd returns 12: the largest number dividing both 36 and 48." },
        { line: 6, text: "Python computes LCM: (36 * 48) // 12 = 1728 // 12 = 144." },
        { line: 8, text: "Python prints GCD of 36 and 48: 12." },
        { line: 9, text: "Python prints LCM of 36 and 48: 144." }
    ],
    challenge: {
        title: "Fraction Simplifier",
        difficulty: "Intermediate",
        description: "Use gcd to simplify a fraction like 18/24 to its lowest terms.",
        hint: "Divide both numerator and denominator by gcd(numerator, denominator)."
    }
    },

{
    id: 240,
    title: "Recursive Tree Printing",
    category: "python-basics",
    tag: "Question • Recursion",
    description: "Print a nested structure as a tree",
    concepts: ["recursion","nested dict","indentation"],
    codeExample: `def print_tree(node, indent=0):
    for key, value in node.items():
        print(" " * indent + str(key))
        if isinstance(value, dict):
            print_tree(value, indent + 4)

tree = {"Animals": {"Mammals": {"Dog": {}, "Cat": {}}, "Birds": {"Eagle": {}}}}
print_tree(tree)`,
    output: `Animals
    Mammals
        Dog
        Cat
    Birds
        Eagle`,
    algorithmExplanation: "The function prints each key with indentation proportional to depth. When a value is itself a dictionary, the function calls itself recursively with increased indentation.",
    returnExplanation: "print_tree does not return a value. It prints directly.",
    returnFlow: "Animals is printed at depth 0. Mammals and Birds at depth 1. Dog, Cat, Eagle at depth 2.",
    steps: [
        { line: 1, text: "Python registers print_tree with indent defaulting to 0." },
        { line: 7, text: "Python creates the nested tree dictionary." },
        { line: 8, text: "Python calls print_tree(tree) with default indent=0." },
        { line: 2, text: "key=Animals, value is a dict. Print Animals with 0 spaces." },
        { line: 4, text: "value is a dict. Call print_tree(Animals dict, indent=4)." },
        { line: 2, text: "key=Mammals. Print with 4 spaces." },
        { line: 4, text: "Mammals value is a dict. Call recursively with indent=8." },
        { line: 2, text: "Dog and Cat are printed with 8 spaces." }
    ],
    challenge: {
        title: "File System Tree",
        difficulty: "Advanced",
        description: "Extend print_tree to also print a '/' suffix after any key that has children (is a dict).",
        hint: "Check isinstance(value, dict) and add '/' to the key string."
    }
    },

{
    id: 241,
    title: "Memoization with a Dict",
    category: "python-basics",
    tag: "Question • Algorithms",
    description: "Cache recursive results in a dictionary",
    concepts: ["memoization","cache","dict"],
    codeExample: `cache = {}

def fib(n):
    if n in cache:
        return cache[n]
    if n <= 1:
        return n
    result = fib(n - 1) + fib(n - 2)
    cache[n] = result
    return result

for i in range(8):
    print(fib(i), end=" ")`,
    output: "0 1 1 2 3 5 8 13 ",
    algorithmExplanation: "Before computing, the function checks if the result is already in cache. If so, it returns instantly. Otherwise it computes, stores the result, then returns.",
    returnExplanation: "fib() returns the nth Fibonacci number. Repeated calls with the same argument return immediately from cache.",
    returnFlow: "fib(7) needs fib(6) and fib(5). But fib(5) was already computed and cached, so it returns instantly.",
    steps: [
        { line: 1, text: "Python creates an empty cache dictionary." },
        { line: 3, text: "Python registers fib." },
        { line: 11, text: "Loop calls fib(0) through fib(7)." },
        { line: 4, text: "fib(0): not in cache. n<=1, returns 0. fib(1): returns 1." },
        { line: 8, text: "fib(2): 0+1=1. Stores cache[2]=1. Returns 1." },
        { line: 8, text: "fib(3): fib(2) is cached. 1+1=2. Stores cache[3]=2." },
        { line: 4, text: "fib(4): checks cache first for fib(3) and fib(2). Both hit." },
        { line: 12, text: "All values print on one line: 0 1 1 2 3 5 8 13." }
    ],
    challenge: {
        title: "Memoized Power",
        difficulty: "Advanced",
        description: "Add memoization to a recursive power function pow_recursive(base, exp) that computes base**exp without using **.",
        hint: "Cache results by (base, exp) tuples as keys."
    }
    },

{
    id: 242,
    title: "Context Manager with open()",
    category: "python-basics",
    tag: "Question • File Handling",
    description: "Read a file line by line safely",
    concepts: ["context manager","with","readline"],
    codeExample: `data = "Name,Score\\nAlice,92\\nBen,85\\nClara,78"
rows = data.split("\\n")

header = rows[0].split(",")
records = []

for row in rows[1:]:
    values = row.split(",")
    record = dict(zip(header, values))
    records.append(record)

for r in records:
    print(f"{r['Name']} scored {r['Score']}")`,
    output: `Alice scored 92
Ben scored 85
Clara scored 78`,
    algorithmExplanation: "The CSV data is split into rows. The first row becomes the header. zip() pairs header fields with values for each subsequent row to create dictionaries.",
    returnExplanation: "Each record is a dictionary with keys from the header and values from the row.",
    returnFlow: "Header row gives field names. zip() maps each value to its field name. dict() converts the pairs to a dictionary.",
    steps: [
        { line: 1, text: "Python stores simulated CSV content." },
        { line: 2, text: "split('\\n') creates a list of four rows." },
        { line: 4, text: "header = ['Name', 'Score'] from the first row." },
        { line: 7, text: "Loop processes rows 1, 2, 3 (skipping header)." },
        { line: 8, text: "Row 'Alice,92' splits to ['Alice', '92']." },
        { line: 9, text: "zip(header, values) pairs Name:Alice and Score:92." },
        { line: 9, text: "dict() creates {'Name': 'Alice', 'Score': '92'}." },
        { line: 12, text: "Python prints each person's name and score." }
    ],
    challenge: {
        title: "Average Score from CSV",
        difficulty: "Intermediate",
        description: "Process the same CSV data and compute the average score across all students.",
        hint: "Convert Score values to int() before summing."
    }
    },

{
    id: 243,
    title: "assert Statement",
    category: "python-basics",
    tag: "Question • Testing",
    description: "Verify a function returns what you expect",
    concepts: ["assert","testing","AssertionError"],
    codeExample: `def add(a, b):
    return a + b

def multiply(a, b):
    return a * b

assert add(2, 3) == 5
assert multiply(4, 5) == 20
assert add(0, 0) == 0

print("All tests passed!")`,
    output: "All tests passed!",
    algorithmExplanation: "assert evaluates the condition and does nothing if True. If False, it raises AssertionError and stops the program. This is a simple way to test functions.",
    returnExplanation: "assert does not return a value. It either passes silently or raises an error.",
    returnFlow: "Python checks each assertion in order. All three pass, so the program continues to print the success message.",
    steps: [
        { line: 1, text: "Python registers the add function." },
        { line: 4, text: "Python registers the multiply function." },
        { line: 7, text: "assert add(2,3) == 5. add returns 5. 5 == 5 is True. Passes." },
        { line: 8, text: "assert multiply(4,5) == 20. multiply returns 20. Passes." },
        { line: 9, text: "assert add(0,0) == 0. Returns 0. Passes." },
        { line: 11, text: "All assertions passed. Python prints All tests passed!" }
    ],
    challenge: {
        title: "Test a Palindrome Checker",
        difficulty: "Intermediate",
        description: "Write three assert statements testing your is_palindrome function with known palindromes and non-palindromes.",
        hint: "assert is_palindrome('racecar') == True"
    }
    },

{
    id: 244,
    title: "enumerate() with start",
    category: "python-basics",
    tag: "Question • Loops",
    description: "Number a list from any starting value",
    concepts: ["enumerate()","start parameter","numbered output"],
    codeExample: `top_5 = ["Python", "JavaScript", "Java", "C++", "Rust"]

for rank, lang in enumerate(top_5, start=1):
    print(f"#{rank} — {lang}")`,
    output: `#1 — Python
#2 — JavaScript
#3 — Java
#4 — C++
#5 — Rust`,
    algorithmExplanation: "enumerate(iterable, start=1) starts counting from 1 instead of 0. This avoids having to add 1 to the index manually.",
    returnExplanation: "enumerate produces (rank, lang) pairs starting from the given start value.",
    returnFlow: "First iteration: rank=1, lang=Python. Each subsequent iteration increments rank by 1.",
    steps: [
        { line: 1, text: "Python creates a list of five programming languages." },
        { line: 3, text: "Python calls enumerate(top_5, start=1)." },
        { line: 3, text: "First pair: rank=1, lang=Python." },
        { line: 4, text: "Python prints #1 — Python." },
        { line: 3, text: "rank=2, lang=JavaScript." },
        { line: 4, text: "Python prints #2 — JavaScript." },
        { line: 3, text: "Continues to #5 — Rust." }
    ],
    challenge: {
        title: "Custom Start Number",
        difficulty: "Beginner",
        description: "Print a numbered list of tasks starting from question number 10.",
        hint: "enumerate(tasks, start=10)"
    }
    },

{
    id: 245,
    title: "List Comprehension – Flatten",
    category: "python-basics",
    tag: "Question • List Comprehension",
    description: "Convert a nested list (list of lists) into a flat single list.",
    concepts: ["list comprehension","nested iteration","flatten"],
    codeExample: `matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]

flat = [num for row in matrix for num in row]

print(flat)`,
    output: "[1, 2, 3, 4, 5, 6, 7, 8, 9]",
    algorithmExplanation: "The nested comprehension iterates over rows first, then over each number within each row. This extracts every element into a single flat list.",
    returnExplanation: "The comprehension returns a flat list with all nine numbers.",
    returnFlow: "for row in matrix gives [1,2,3], then [4,5,6], then [7,8,9]. for num in row extracts each number from each row.",
    steps: [
        { line: 1, text: "Python creates a 3x3 nested list." },
        { line: 3, text: "Python starts the comprehension." },
        { line: 3, text: "Outer: row = [1, 2, 3]. Inner: num = 1, 2, 3. Added to flat." },
        { line: 3, text: "Outer: row = [4, 5, 6]. Inner: num = 4, 5, 6. Added to flat." },
        { line: 3, text: "Outer: row = [7, 8, 9]. Inner: num = 7, 8, 9. Added to flat." },
        { line: 3, text: "flat becomes [1, 2, 3, 4, 5, 6, 7, 8, 9]." },
        { line: 5, text: "Python prints the flattened list." }
    ],
    challenge: {
        title: "Flatten and Filter",
        difficulty: "Intermediate",
        description: "Flatten the matrix and keep only numbers greater than 4.",
        hint: "Add if num > 4 at the end of the comprehension."
    }
    },

{
    id: 246,
    title: "String Formatting with Precision",
    category: "python-basics",
    tag: "Question • String Formatting",
    description: "Set decimal places and width in f-strings",
    concepts: ["f-string formatting",":.2f",":>10"],
    codeExample: `items = [("Apple", 1.5), ("Mango", 3.75), ("Watermelon", 12.0)]

print(f"{'Item':<12} {'Price':>8}")
print("-" * 22)
for name, price in items:
    print(f"{name:<12} \${price:>7.2f}")`,
    output: `Item            Price
----------------------
Apple        $   1.50
Mango        $   3.75
Watermelon   $  12.00`,
    algorithmExplanation: "f-string format specifiers control alignment and precision. :<12 left-aligns in 12 chars. :>7.2f right-aligns with 7 total chars and 2 decimal places.",
    returnExplanation: "Each f-string expression returns a formatted string with precise spacing.",
    returnFlow: "Python reads each format spec and pads/aligns each value accordingly.",
    steps: [
        { line: 1, text: "Python creates a list of (name, price) tuples." },
        { line: 3, text: "Python prints the header. Item is left-padded to 12 chars. Price is right-padded to 8 chars." },
        { line: 4, text: "Python prints a separator line of 22 dashes." },
        { line: 5, text: "Loop starts. name=Apple, price=1.5." },
        { line: 6, text: "Apple is left-justified in 12 chars." },
        { line: 6, text: "1.5 is formatted as 1.50 and right-justified in 7 chars." },
        { line: 5, text: "Loop continues for Mango and Watermelon." }
    ],
    challenge: {
        title: "Financial Statement",
        difficulty: "Advanced",
        description: "Create a formatted financial table with three columns: account name, debit, and credit, aligned with proper decimal formatting.",
        hint: "Use :<15 for names and :>10.2f for money values."
    }
    },

{
    id: 247,
    title: "Property Decorator",
    category: "python-basics",
    tag: "Question • Classes",
    description: "Expose a computed value as an attribute",
    concepts: ["@property","getter","computed attribute"],
    codeExample: `class Temperature:
    def __init__(self, celsius):
        self._celsius = celsius

    @property
    def fahrenheit(self):
        return (self._celsius * 9 / 5) + 32

    @property
    def kelvin(self):
        return self._celsius + 273.15

t = Temperature(100)
print(t.fahrenheit)
print(t.kelvin)`,
    output: `212.0
373.15`,
    algorithmExplanation: "@property turns a method into an attribute. Accessing t.fahrenheit calls the function but looks like reading a plain attribute.",
    returnExplanation: "Each property method returns the computed value when accessed.",
    returnFlow: "t.fahrenheit reads like an attribute but triggers the method. The method uses self._celsius to compute and return the conversion.",
    steps: [
        { line: 1, text: "Python reads the Temperature class." },
        { line: 5, text: "@property marks fahrenheit as a getter method." },
        { line: 13, text: "Python creates Temperature(100). _celsius = 100." },
        { line: 14, text: "Python accesses t.fahrenheit." },
        { line: 14, text: "@property triggers the fahrenheit method." },
        { line: 7, text: "(100 * 9/5) + 32 = 212.0. Method returns 212.0." },
        { line: 14, text: "Python prints 212.0." },
        { line: 15, text: "t.kelvin triggers the kelvin method. Returns 373.15." }
    ],
    challenge: {
        title: "Circle Properties",
        difficulty: "Intermediate",
        description: "Create a Circle class with radius. Add @property methods for diameter and circumference.",
        hint: "diameter = 2 * radius. circumference = 2 * math.pi * radius."
    }
    },

{
    id: 248,
    title: "Abstract Class Pattern",
    category: "python-basics",
    tag: "Question • Classes",
    description: "Force child classes to implement a method",
    concepts: ["base class","NotImplementedError","method contract"],
    codeExample: `class Shape:
    def area(self):
        raise NotImplementedError("Subclasses must implement area()")

class Square(Shape):
    def __init__(self, side):
        self.side = side
    def area(self):
        return self.side ** 2

class Circle(Shape):
    def __init__(self, radius):
        self.radius = radius
    def area(self):
        return round(3.14159 * self.radius ** 2, 2)

shapes = [Square(4), Circle(3)]
for shape in shapes:
    print(shape.area())`,
    output: `16
28.27`,
    algorithmExplanation: "Shape.area() raises NotImplementedError to force subclasses to override it. Each subclass provides its own area calculation. Looping calls the correct version for each type.",
    returnExplanation: "Each area() method returns the computed area for that specific shape.",
    returnFlow: "shape.area() on a Square calls Square's area. On a Circle, it calls Circle's area. Python picks the right one automatically.",
    steps: [
        { line: 1, text: "Python defines the Shape base class." },
        { line: 2, text: "area() raises NotImplementedError to require subclass implementation." },
        { line: 5, text: "Square inherits from Shape and overrides area()." },
        { line: 11, text: "Circle inherits from Shape and overrides area()." },
        { line: 17, text: "Python creates a list with one Square and one Circle." },
        { line: 18, text: "Loop starts. shape = Square(4)." },
        { line: 19, text: "shape.area() calls Square's area: 4**2 = 16." },
        { line: 18, text: "shape = Circle(3). shape.area() calls Circle's area: 28.27." }
    ],
    challenge: {
        title: "Add Triangle",
        difficulty: "Intermediate",
        description: "Add a Triangle class that inherits from Shape and implements area() with base and height.",
        hint: "area = 0.5 * base * height"
    }
    },

{
    id: 249,
    title: "Stack Data Structure",
    category: "python-basics",
    tag: "Question • Data Structures",
    description: "Build a last-in-first-out stack",
    concepts: ["stack","LIFO","push"],
    codeExample: `class Stack:
    def __init__(self):
        self._data = []

    def push(self, item):
        self._data.append(item)

    def pop(self):
        return self._data.pop()

    def peek(self):
        return self._data[-1]

    def is_empty(self):
        return len(self._data) == 0

s = Stack()
s.push("A")
s.push("B")
s.push("C")
print(s.peek())
print(s.pop())
print(s.pop())`,
    output: `C
C
B`,
    algorithmExplanation: "A stack is a Last In, First Out structure. push() adds to the top. pop() removes from the top. peek() views the top without removing it.",
    returnExplanation: "pop() returns the removed item. peek() returns the top item without modifying the stack.",
    returnFlow: "A, B, C are pushed. peek() returns C (top). First pop() returns C and removes it. Second pop() returns B.",
    steps: [
        { line: 1, text: "Python defines the Stack class with an internal list." },
        { line: 17, text: "Python creates an empty Stack." },
        { line: 18, text: "push('A') appends A to _data." },
        { line: 19, text: "push('B') appends B. push('C') appends C." },
        { line: 21, text: "peek() returns _data[-1] = C without removing it. Prints C." },
        { line: 22, text: "pop() removes and returns C. Prints C." },
        { line: 23, text: "pop() removes and returns B. Prints B." }
    ],
    challenge: {
        title: "Bracket Validator",
        difficulty: "Advanced",
        description: "Use a Stack to check whether a string of brackets like '({[]})' is properly matched.",
        hint: "Push opening brackets. When you see a closing bracket, pop and check if it matches."
    }
    },

{
    id: 250,
    title: "Queue Data Structure",
    category: "python-basics",
    tag: "Question • Data Structures",
    description: "Build a first-in-first-out queue",
    concepts: ["queue","FIFO","deque"],
    codeExample: `from collections import deque

class Queue:
    def __init__(self):
        self._data = deque()

    def enqueue(self, item):
        self._data.append(item)

    def dequeue(self):
        return self._data.popleft()

    def size(self):
        return len(self._data)

q = Queue()
q.enqueue("First")
q.enqueue("Second")
q.enqueue("Third")

print(q.dequeue())
print(q.dequeue())
print(q.size())`,
    output: `First
Second
1`,
    algorithmExplanation: "A queue is a First In, First Out structure. Items join at the back and leave from the front. deque.popleft() removes the first item efficiently.",
    returnExplanation: "dequeue() returns the first item added. size() returns the remaining count.",
    returnFlow: "First, Second, Third are enqueued. First dequeue returns First. Second returns Second. Third remains. size() returns 1.",
    steps: [
        { line: 1, text: "Python imports deque from collections." },
        { line: 3, text: "Python defines Queue using a deque internally." },
        { line: 16, text: "Python creates a Queue and adds three items." },
        { line: 21, text: "First dequeue() calls popleft() which returns First." },
        { line: 21, text: "Python prints First." },
        { line: 22, text: "Second dequeue() returns Second. Python prints Second." },
        { line: 23, text: "size() counts remaining items. Third is still there." },
        { line: 23, text: "Python prints 1." }
    ],
    challenge: {
        title: "Task Scheduler",
        difficulty: "Advanced",
        description: "Simulate a task queue by enqueuing five tasks and processing (dequeuing) them one by one with a printed confirmation.",
        hint: "Loop while q.size() > 0 and dequeue one task per iteration."
    }
    },

{
    id: 251,
    title: "String Interpolation Comparison",
    category: "python-basics",
    tag: "Question • Strings",
    description: "Compare three ways to build strings",
    concepts: ["% formatting","str.format()","f-string"],
    codeExample: `name = "Alice"
score = 97

old_style = "Name: %s, Score: %d" % (name, score)
format_style = "Name: {}, Score: {}".format(name, score)
f_style = f"Name: {name}, Score: {score}"

print(old_style)
print(format_style)
print(f_style)
print(old_style == format_style == f_style)`,
    output: `Name: Alice, Score: 97
Name: Alice, Score: 97
Name: Alice, Score: 97
True`,
    algorithmExplanation: "All three approaches produce identical strings. % is the oldest style, format() was introduced in Python 3, and f-strings (Python 3.6+) are the most readable.",
    returnExplanation: "All three produce the same string. The final comparison verifies they are identical.",
    returnFlow: "Three formatting methods each produce 'Name: Alice, Score: 97'. The triple equality check confirms all three match.",
    steps: [
        { line: 1, text: "Python stores Alice in name and 97 in score." },
        { line: 4, text: "% formatting: %s inserts a string, %d inserts an integer." },
        { line: 5, text: "format(): {} placeholders are filled left to right." },
        { line: 6, text: "f-string: variables are embedded directly in curly braces." },
        { line: 8, text: "Python prints old_style." },
        { line: 9, text: "Python prints format_style." },
        { line: 10, text: "Python prints f_style." },
        { line: 11, text: "Python checks all three are equal. True." }
    ],
    challenge: {
        title: "Format a Receipt",
        difficulty: "Intermediate",
        description: "Use all three formatting methods to print the same receipt line and verify they produce identical output.",
        hint: "Wrap the triple comparison in a print statement."
    }
    },

{
    id: 252,
    title: "Python Basics Advanced Recap",
    category: "python-basics",
    tag: "Question • Recap",
    description: "Combine closures, generators and classes",
    concepts: ["closure","generator","class"],
    codeExample: `def counter(start=0):
    count = [start]
    def increment():
        count[0] += 1
        return count[0]
    return increment

next_id = counter(100)

class Task:
    def __init__(self, title):
        self.id = next_id()
        self.title = title

tasks = [Task(t) for t in ["Plan", "Build", "Test"]]

for task in tasks:
    print(f"[{task.id}] {task.title}")`,
    output: `[101] Plan
[102] Build
[103] Test`,
    algorithmExplanation: "counter() is a closure that returns a persistent incrementing function. Each Task uses next_id() to get a unique ID. A list comprehension builds all tasks at once.",
    returnExplanation: "counter() returns an increment function. Each call to that function returns the next sequential number.",
    returnFlow: "next_id is initialized with 100. First call returns 101. Each Task gets the next ID. The comprehension builds three tasks.",
    steps: [
        { line: 1, text: "Python defines counter — a function that returns a closure." },
        { line: 8, text: "next_id = counter(100). The closure starts counting from 100." },
        { line: 10, text: "Python defines the Task class. Each task calls next_id() for its ID." },
        { line: 14, text: "List comprehension creates three Task objects." },
        { line: 14, text: "Task('Plan'): next_id() returns 101. id = 101." },
        { line: 14, text: "Task('Build'): next_id() returns 102. id = 102." },
        { line: 14, text: "Task('Test'): next_id() returns 103. id = 103." },
        { line: 16, text: "Loop prints each task's ID and title." }
    ],
    challenge: {
        title: "Task Priority Queue",
        difficulty: "Advanced",
        description: "Add a priority attribute to Task and sort the tasks list by priority before printing.",
        hint: "tasks.sort(key=lambda t: t.priority)"
    }
    },

{
    id: 253,
    title: "Python Basics Master Capstone",
    category: "python-basics",
    tag: "Question • Master Capstone",
    description: "Combine 25+ concepts in one program",
    concepts: ["class","inheritance","dict"],
    codeExample: `class Student:
    def __init__(self, name, scores):
        self.name = name
        self.scores = scores

    @property
    def average(self):
        return sum(self.scores) / len(self.scores)

    def __str__(self):
        return f"{self.name}: avg={self.average:.1f}"

def rank_students(students):
    return sorted(students, key=lambda s: s.average, reverse=True)

data = [
    Student("Alice", [90, 85, 92]),
    Student("Ben", [70, 65, 80]),
    Student("Clara", [88, 91, 95]),
    Student("Dan", [60, 72, 68])
]

ranked = rank_students(data)
top = [s for s in ranked if s.average >= 80]

print("Full Rankings:")
for i, s in enumerate(ranked, 1):
    print(f"  {i}. {s}")

print("\\nHonour Roll:")
for s in top:
    print(f"  {s}")`,
    output: `Full Rankings:
  1. Clara: avg=91.3
  2. Alice: avg=89.0
  3. Ben: avg=71.7
  4. Dan: avg=66.7

Honour Roll:
  Clara: avg=91.3
  Alice: avg=89.0`,
    algorithmExplanation: "Student uses @property for the average. rank_students sorts by average descending using a lambda. A comprehension filters to the honour roll. enumerate numbers the rankings.",
    returnExplanation: "rank_students() returns a sorted list. The comprehension returns a filtered list. __str__ returns the formatted string for each student.",
    returnFlow: "Four students are created. Sorted by average descending: Clara 91.3, Alice 89.0, Ben 71.7, Dan 66.7. Filter keeps those >= 80.",
    steps: [
        { line: 1, text: "Python defines Student with name and scores." },
        { line: 6, text: "@property average computes the mean of scores automatically." },
        { line: 11, text: "__str__ returns a formatted string for each student." },
        { line: 14, text: "rank_students sorts by average descending using a lambda key." },
        { line: 17, text: "Python creates four Student objects with different scores." },
        { line: 23, text: "rank_students sorts them: Clara, Alice, Ben, Dan." },
        { line: 24, text: "Comprehension filters to students with average >= 80." },
        { line: 26, text: "Full ranking is printed with enumerate() for numbers." },
        { line: 31, text: "Honour roll prints only top students." }
    ],
    challenge: {
        title: "Add Statistics Report",
        difficulty: "Master",
        description: "Extend the program to also print the class average, the highest score, and the number of students on the honour roll.",
        hint: "Use sum(s.average for s in data) / len(data) for the class average."
    }
    },

{
    id: 254,
    title: "The Off-by-One Trap",
    category: "python-basics",
    tag: "Question • Logic Bug",
    description: "See why range() stops one short",
    concepts: ["off-by-one","range()","fence-post error"],
    codeExample: `def sum_to(n):
    total = 0
    for i in range(n):
        total += i
    return total

print(sum_to(5))
print(sum_to(5) == 10)

def sum_to_fixed(n):
    total = 0
    for i in range(1, n + 1):
        total += i
    return total

print(sum_to_fixed(5))
print(sum_to_fixed(5) == 15)`,
    output: `10
True
15
True`,
    algorithmExplanation: "range(n) generates 0 through n-1, so sum_to(5) adds 0+1+2+3+4=10, missing 5. The fix uses range(1, n+1) to include the endpoint.",
    returnExplanation: "Both functions return an integer. The second one produces the mathematically correct result.",
    returnFlow: "The first version silently produces a wrong answer with no error. The == check exposes the bug.",
    steps: [
        { line: 1, text: "sum_to receives n=5 and starts with total=0." },
        { line: 3, text: "range(5) generates 0, 1, 2, 3, 4. It never includes 5." },
        { line: 4, text: "total becomes 0+1+2+3+4 = 10." },
        { line: 7, text: "Prints 10 — looks plausible but is wrong." },
        { line: 8, text: "10 == 15 is False. The bug is exposed." },
        { line: 11, text: "range(1, n+1) generates 1, 2, 3, 4, 5. Now 5 is included." },
        { line: 12, text: "total becomes 1+2+3+4+5 = 15." },
        { line: 15, text: "Prints 15. Correct result." },
        { line: 16, text: "15 == 15 is True. The fix works." }
    ],
    challenge: {
        title: "Find the Off-by-One",
        difficulty: "Intermediate",
        description: "Write a function that checks whether a given list index is valid without triggering IndexError, and returns the element or 'out of range'.",
        hint: "Valid indices are 0 through len(list) - 1."
    }
    },

{
    id: 255,
    title: "Mutable Default Argument",
    category: "python-basics",
    tag: "Question • Logic Bug",
    description: "Avoid the shared default argument bug",
    concepts: ["mutable default","default argument","list bug"],
    codeExample: `def add_item_buggy(item, cart=[]):
    cart.append(item)
    return cart

def add_item_fixed(item, cart=None):
    if cart is None:
        cart = []
    cart.append(item)
    return cart

print(add_item_buggy("apple"))
print(add_item_buggy("bread"))

print(add_item_fixed("apple"))
print(add_item_fixed("bread"))`,
    output: `['apple']
['apple', 'bread']
['apple']
['bread']`,
    algorithmExplanation: "The default list [] is created once when the function is defined, not once per call. Every call shares the same list. The fix uses None as the default and creates a fresh list each time.",
    returnExplanation: "add_item_buggy returns the shared list. add_item_fixed returns a new list every time.",
    returnFlow: "First buggy call adds apple. Second call sees the same list already containing apple, so bread is appended to it.",
    steps: [
        { line: 1, text: "cart=[] is evaluated once when Python reads the function. Not per call." },
        { line: 11, text: "First call: apple is appended to the shared list. Returns ['apple']." },
        { line: 12, text: "Second call: the shared list already has apple. bread is appended. Returns ['apple', 'bread']." },
        { line: 5, text: "Fixed version uses cart=None as the sentinel." },
        { line: 6, text: "If cart is None, a brand new list is created for this call only." },
        { line: 14, text: "First fixed call: new list created. Returns ['apple']." },
        { line: 15, text: "Second fixed call: another new list created. Returns ['bread'] only." }
    ],
    challenge: {
        title: "Fix the Logger",
        difficulty: "Intermediate",
        description: "Fix this function: def log(msg, history=[]): history.append(msg); return history so each caller gets their own history.",
        hint: "Replace [] with None and create the list inside the function body."
    }
    },

{
    id: 256,
    title: "Integer vs Float Division",
    category: "python-basics",
    tag: "Question • Logic Bug",
    description: "See how / and // differ on negatives",
    concepts: ["/ operator","// floor division","truncation"],
    codeExample: `print(7 / 2)
print(7 // 2)
print(-7 // 2)
print(-7 / 2)

pages = 23
per_page = 5
full_pages = pages // per_page
remainder = pages % per_page

print(f"{full_pages} full pages, {remainder} items left over")`,
    output: `3.5
3
-4
-3.5
4 full pages, 3 items left over`,
    algorithmExplanation: "/ always returns a float. // floors the result toward negative infinity, which is -4 for -7//2 (not -3). The page calculation shows a real use case.",
    returnExplanation: "/ returns a float. // returns an int when both operands are ints.",
    returnFlow: "7//2 floors 3.5 to 3. -7//2 floors -3.5 to -4 (not -3 — floor goes toward negative infinity).",
    steps: [
        { line: 1, text: "7 / 2 = 3.5 (always a float)." },
        { line: 2, text: "7 // 2 = 3 (floor of 3.5)." },
        { line: 3, text: "-7 // 2 = -4 (floor of -3.5 is -4, not -3)." },
        { line: 4, text: "-7 / 2 = -3.5 (float, no rounding)." },
        { line: 6, text: "23 pages, 5 per page." },
        { line: 8, text: "23 // 5 = 4 (four complete pages)." },
        { line: 9, text: "23 % 5 = 3 (three items don't fill a fifth page)." },
        { line: 11, text: "Prints 4 full pages, 3 items left over." }
    ],
    challenge: {
        title: "Time Formatter",
        difficulty: "Intermediate",
        description: "Convert 785 seconds into minutes and seconds using // and % and print '13 minutes 5 seconds'.",
        hint: "minutes = seconds // 60, secs = seconds % 60"
    }
    },

{
    id: 257,
    title: "Truthy and Falsy Values",
    category: "python-basics",
    tag: "Question • Logic Bug",
    description: "Learn which values count as False",
    concepts: ["truthiness","falsy values","bool()"],
    codeExample: `falsy = [0, "", [], {}, None, False, 0.0]
truthy = [1, "a", [0], {"x": 0}, True, -1, 0.1]

print("Falsy values:")
for v in falsy:
    print(f"  bool({repr(v)}) = {bool(v)}")

print("Truthy values:")
for v in truthy:
    print(f"  bool({repr(v)}) = {bool(v)}")`,
    output: `Falsy values:
  bool(0) = False
  bool('') = False
  bool([]) = False
  bool({}) = False
  bool(None) = False
  bool(False) = False
  bool(0.0) = False
Truthy values:
  bool(1) = True
  bool('a') = True
  bool([0]) = True
  bool({'x': 0}) = True
  bool(True) = True
  bool(-1) = True
  bool(0.1) = True`,
    algorithmExplanation: "Python evaluates any object as True or False in conditions. Zero, empty containers, None, and False are all falsy. Even a list containing 0 is truthy because the list itself is non-empty.",
    returnExplanation: "bool() makes the truthiness explicit. It returns True or False.",
    returnFlow: "The loop visits each value, calls bool(), and prints the result. Note that [0] is truthy even though 0 is falsy.",
    steps: [
        { line: 1, text: "Seven common falsy values are stored in the list." },
        { line: 2, text: "Seven truthy values are stored, including some surprising ones." },
        { line: 4, text: "First loop prints each falsy value with bool()." },
        { line: 5, text: "repr() shows the raw value including quotes for strings." },
        { line: 6, text: "bool(0) = False, bool('') = False, bool([]) = False, etc." },
        { line: 9, text: "Second loop prints truthy values." },
        { line: 10, text: "bool([0]) = True — a list containing 0 is not empty." }
    ],
    challenge: {
        title: "Safe Input Guard",
        difficulty: "Intermediate",
        description: "Write a function that returns a default value if the input is falsy, otherwise returns the input itself.",
        hint: "return value if value else default"
    }
    },

{
    id: 258,
    title: "Chained Comparisons",
    category: "python-basics",
    tag: "Question • Logic Feature",
    description: "Write range checks in one comparison",
    concepts: ["chained comparison","range check","and"],
    codeExample: `def classify_age(age):
    if age < 0:
        return "Invalid"
    elif 0 <= age <= 12:
        return "Child"
    elif 13 <= age <= 17:
        return "Teenager"
    elif 18 <= age <= 64:
        return "Adult"
    else:
        return "Senior"

ages = [-1, 5, 15, 30, 70]
for a in ages:
    print(f"{a}: {classify_age(a)}")`,
    output: `-1: Invalid
5: Child
15: Teenager
30: Adult
70: Senior`,
    algorithmExplanation: "Python allows chaining comparisons like 0 <= age <= 12, which is cleaner than writing age >= 0 and age <= 12. Python evaluates this as both conditions being true simultaneously.",
    returnExplanation: "classify_age returns a string label for each range.",
    returnFlow: "Python checks each branch top to bottom and returns at the first match.",
    steps: [
        { line: 1, text: "Python registers classify_age." },
        { line: 3, text: "age < 0 catches invalid input first." },
        { line: 4, text: "0 <= age <= 12 is equivalent to age >= 0 and age <= 12." },
        { line: 12, text: "Loop passes each age to classify_age." },
        { line: 13, text: "-1 is invalid. 5 is child. 15 is teenager. 30 is adult. 70 is senior." }
    ],
    challenge: {
        title: "Score Band Classifier",
        difficulty: "Beginner",
        description: "Write a function that classifies a test score (0-100) into F, D, C, B, A using chained comparisons.",
        hint: "Use 90 <= score <= 100 for A, 80 <= score < 90 for B, etc."
    }
    },

{
    id: 259,
    title: "Short-Circuit Evaluation",
    category: "python-basics",
    tag: "Question • Logic Feature",
    description: "Use and/or to avoid errors safely",
    concepts: ["short-circuit","and","or"],
    codeExample: `def safe_divide(a, b):
    return b != 0 and a / b

def get_first_char(s):
    return s and s[0]

print(safe_divide(10, 2))
print(safe_divide(10, 0))
print(get_first_char("Python"))
print(get_first_char(""))`,
    output: `5.0
False
P
`,
    algorithmExplanation: "With 'and', if the left side is falsy, Python returns it immediately without evaluating the right side. This prevents division by zero or index errors on empty strings.",
    returnExplanation: "safe_divide returns False if b is 0 (short-circuits before dividing). get_first_char returns the first character or an empty string.",
    returnFlow: "b != 0 is False when b is 0. Python returns False immediately. a / b is never evaluated.",
    steps: [
        { line: 1, text: "safe_divide uses 'and' to guard against zero division." },
        { line: 5, text: "get_first_char uses 's and' to guard against empty string indexing." },
        { line: 7, text: "safe_divide(10, 2): b != 0 is True. Python evaluates 10/2 = 5.0." },
        { line: 8, text: "safe_divide(10, 0): b != 0 is False. Python returns False. No division." },
        { line: 9, text: "get_first_char('Python'): 'Python' is truthy. Returns 'Python'[0] = P." },
        { line: 10, text: "get_first_char(''): '' is falsy. Short-circuits. Returns ''." }
    ],
    challenge: {
        title: "Safe Dictionary Access",
        difficulty: "Intermediate",
        description: "Write a function that returns a value from a nested dict safely: get(data, 'user', 'name') returns None if any level is missing.",
        hint: "Use data and data.get('user') and data.get('user').get('name')."
    }
    },

{
    id: 260,
    title: "Variable Scope Trap",
    category: "python-basics",
    tag: "Question • Logic Bug",
    description: "See what causes an UnboundLocalError",
    concepts: ["scope","UnboundLocalError","local vs global"],
    codeExample: `total = 100

def buggy_add(amount):
    try:
        total = total + amount
    except UnboundLocalError as e:
        return f"Error: {e}"

def fixed_add(amount):
    global total
    total = total + amount
    return total

print(buggy_add(50))
print(fixed_add(50))
print(total)`,
    output: `Error: local variable 'total' referenced before assignment
150
150`,
    algorithmExplanation: "When Python sees 'total =' inside a function, it marks total as local for the entire function. Reading total before the assignment happens causes UnboundLocalError.",
    returnExplanation: "buggy_add returns an error string. fixed_add uses 'global' to modify the outer variable and returns the new value.",
    returnFlow: "Python's rule: if you assign to a name inside a function, that name is local throughout that function, even before the assignment line.",
    steps: [
        { line: 1, text: "total = 100 is a global variable." },
        { line: 3, text: "buggy_add: Python sees 'total =' so it marks total as local." },
        { line: 5, text: "total + amount tries to read total before it's assigned as local." },
        { line: 6, text: "UnboundLocalError is caught and returned as a string." },
        { line: 9, text: "fixed_add uses 'global total' to tell Python to use the outer variable." },
        { line: 10, text: "total = total + 50 reads the global 100, adds 50, stores 150." },
        { line: 14, text: "buggy_add(50) prints the error message." },
        { line: 15, text: "fixed_add(50) prints 150." },
        { line: 16, text: "global total is now 150." }
    ],
    challenge: {
        title: "Counter Without Global",
        difficulty: "Advanced",
        description: "Rewrite the counter using a closure (a list of one element) instead of the global keyword.",
        hint: "Use total = [100] and modify total[0] instead."
    }
    },

{
    id: 261,
    title: "Infinite Loop Detection",
    category: "python-basics",
    tag: "Question • Logic Bug",
    description: "Spot and prevent three infinite loops",
    concepts: ["infinite loop","while condition","loop termination"],
    codeExample: `def countdown_buggy(n):
    steps = 0
    while n > 0:
        n -= 1
        steps += 1
        if steps > 1000:
            return "Safety stop: loop ran too long"
    return steps

def find_in_list(items, target):
    i = 0
    while i < len(items):
        if items[i] == target:
            return i
        i += 1
    return -1

print(countdown_buggy(5))
print(find_in_list([10, 20, 30], 20))`,
    output: `5
1`,
    algorithmExplanation: "countdown_buggy has a safety guard that stops execution if the loop runs more than 1000 times. find_in_list shows correct while loop structure: always update i to prevent infinite looping.",
    returnExplanation: "countdown_buggy returns the step count. find_in_list returns the index or -1.",
    returnFlow: "The safety guard in countdown_buggy is a defensive pattern. The key rule in find_in_list is i += 1 must be unconditional — inside the if would skip it when no match, causing an infinite loop.",
    steps: [
        { line: 1, text: "countdown_buggy receives n=5." },
        { line: 3, text: "Loop runs while n > 0. n starts at 5." },
        { line: 4, text: "n decrements: 5, 4, 3, 2, 1, 0. Loop exits." },
        { line: 6, text: "Safety guard: if loop ever runs > 1000 times, break out." },
        { line: 8, text: "Returns 5 — the correct step count." },
        { line: 11, text: "find_in_list: i starts at 0." },
        { line: 14, text: "i += 1 is OUTSIDE the if block — it always runs." },
        { line: 14, text: "If i += 1 were inside the if, non-matching iterations would repeat forever." },
        { line: 18, text: "find_in_list finds 20 at index 1. Returns 1." }
    ],
    challenge: {
        title: "Safe while Pattern",
        difficulty: "Intermediate",
        description: "Write a while loop that finds the first number in a range divisible by both 7 and 9. Add a max_iterations safety guard.",
        hint: "Use if n % 7 == 0 and n % 9 == 0: break"
    }
    },

{
    id: 262,
    title: "Functions That Return None by Accident",
    category: "python-basics",
    tag: "Question • Logic Bug",
    description: "See how a missing return breaks callers",
    concepts: ["return None","missing return","None type"],
    codeExample: `def area_bug(w, h):
    result = w * h
    print(result)

def area_fixed(w, h):
    return w * h

r1 = area_bug(4, 5)
r2 = area_fixed(4, 5)

print(type(r1))
print(type(r2))

total = r2 * 3
print(total)`,
    output: `20
<class 'NoneType'>
<class 'int'>
60`,
    algorithmExplanation: "area_bug prints the result but forgets to return it. The caller receives None. area_fixed returns the value so it can be used in further calculations.",
    returnExplanation: "Any function without a return statement implicitly returns None.",
    returnFlow: "area_bug prints 20 as a side effect but r1 receives None. r2 receives the integer 20 and can be multiplied.",
    steps: [
        { line: 1, text: "area_bug computes w*h but only prints it." },
        { line: 5, text: "area_fixed computes and returns w*h." },
        { line: 8, text: "area_bug(4,5) prints 20 to screen but returns None." },
        { line: 9, text: "area_fixed(4,5) returns 20. r2 = 20." },
        { line: 11, text: "type(r1) = NoneType. The bug is exposed." },
        { line: 12, text: "type(r2) = int. Correct." },
        { line: 14, text: "r2 * 3 = 60. Works because r2 is an integer." }
    ],
    challenge: {
        title: "Debug the Pipeline",
        difficulty: "Intermediate",
        description: "Fix this chain: def double(n): print(n*2) | def triple(n): return n*3 | print(triple(double(5))) — the inner function breaks it.",
        hint: "double must return n*2, not print it."
    }
    },

{
    id: 263,
    title: "Safe Index Access",
    category: "python-basics",
    tag: "Question • Defensive Coding",
    description: "Read a list index without an IndexError",
    concepts: ["IndexError","defensive coding","try/except"],
    codeExample: `def safe_get(lst, index, default=None):
    try:
        return lst[index]
    except IndexError:
        return default

scores = [88, 72, 95]

print(safe_get(scores, 0))
print(safe_get(scores, 2))
print(safe_get(scores, 5))
print(safe_get(scores, -1))
print(safe_get(scores, 99, "No score"))`,
    output: `88
95
None
95
No score`,
    algorithmExplanation: "safe_get wraps list access in try/except. Any index that would normally crash returns the default value instead. Negative indices still work normally.",
    returnExplanation: "Returns the element on success or default on IndexError.",
    returnFlow: "Index 0 returns 88. Index 2 returns 95. Index 5 would crash, returns None. Index -1 is valid in Python (last item). Index 99 returns the custom default.",
    steps: [
        { line: 1, text: "safe_get takes a list, index, and optional default." },
        { line: 2, text: "try block attempts the list access." },
        { line: 4, text: "IndexError is caught and default is returned instead." },
        { line: 8, text: "safe_get(scores, 0) returns scores[0] = 88." },
        { line: 9, text: "safe_get(scores, 2) returns scores[2] = 95." },
        { line: 10, text: "safe_get(scores, 5): IndexError caught. Returns None." },
        { line: 11, text: "safe_get(scores, -1): -1 is valid. Returns last item 95." },
        { line: 12, text: "safe_get(scores, 99, 'No score'): error, returns 'No score'." }
    ],
    challenge: {
        title: "Safe Nested Access",
        difficulty: "Advanced",
        description: "Write safe_nested_get(lst, row, col) that returns None if either index is out of bounds.",
        hint: "Chain two try/except blocks or use one outer try."
    }
    },

{
    id: 264,
    title: "Two-Sum with a Set",
    category: "python-basics",
    tag: "Question • Algorithm",
    description: "Solve two-sum with constant-time lookups",
    concepts: ["two-sum","set","complement"],
    codeExample: `def two_sum(numbers, target):
    seen = set()
    for num in numbers:
        complement = target - num
        if complement in seen:
            return (complement, num)
        seen.add(num)
    return None

nums = [3, 7, 1, 5, 4, 9]
result = two_sum(nums, 10)
print(result)

result2 = two_sum(nums, 20)
print(result2)`,
    output: `(3, 7)
None`,
    algorithmExplanation: "For each number, compute what partner would complete the sum. Check if that partner was seen earlier. If yes, return the pair. A set gives O(1) lookup, making the whole function O(n).",
    returnExplanation: "Returns a tuple with the two numbers that sum to target, or None if no pair exists.",
    returnFlow: "num=3: complement=7, not in seen. Add 3. num=7: complement=3, 3 is in seen! Return (3, 7).",
    steps: [
        { line: 1, text: "two_sum takes a list and a target sum." },
        { line: 2, text: "seen is an empty set for O(1) lookups." },
        { line: 3, text: "Loop over each number." },
        { line: 4, text: "complement = 10 - 3 = 7. Is 7 in seen? No." },
        { line: 6, text: "Add 3 to seen." },
        { line: 4, text: "complement = 10 - 7 = 3. Is 3 in seen? Yes!" },
        { line: 5, text: "Return (3, 7)." },
        { line: 14, text: "two_sum with target 20: no pair sums to 20. Returns None." }
    ],
    challenge: {
        title: "Three-Sum Check",
        difficulty: "Advanced",
        description: "Write a function that returns True if any three numbers in a list sum to a given target.",
        hint: "Fix one number in an outer loop, then use two_sum on the rest."
    }
    },

{
    id: 265,
    title: "Anagram Checker",
    category: "python-basics",
    tag: "Question • Algorithm",
    description: "Compare two strings for an anagram",
    concepts: ["anagram","sorted()","Counter"],
    codeExample: `from collections import Counter

def is_anagram_sort(a, b):
    return sorted(a.lower()) == sorted(b.lower())

def is_anagram_count(a, b):
    return Counter(a.lower()) == Counter(b.lower())

pairs = [("listen", "silent"), ("hello", "world"), ("Astronomer", "Moon starer")]

for w1, w2 in pairs:
    by_sort = is_anagram_sort(w1.replace(" ", ""), w2.replace(" ", ""))
    print(f"'{w1}' & '{w2}': {by_sort}")`,
    output: `'listen' & 'silent': True
'hello' & 'world': False
'Astronomer' & 'Moon starer': True`,
    algorithmExplanation: "Sorting both strings makes anagrams identical. Counter comparison counts each character and checks if the counts match. Both approaches handle case-insensitivity with lower().",
    returnExplanation: "Both functions return True if the letter frequencies match, False otherwise.",
    returnFlow: "Spaces are removed, strings are lowercased, then compared. Astronomer and Moon starer both contain the same letters.",
    steps: [
        { line: 3, text: "is_anagram_sort sorts both lowercase strings and compares." },
        { line: 6, text: "is_anagram_count uses Counter to compare letter frequencies." },
        { line: 9, text: "pairs contains three test cases." },
        { line: 11, text: "Spaces are removed with replace before checking." },
        { line: 12, text: "listen sorted = ['e','i','l','n','s','t']. silent sorted = same. True." },
        { line: 12, text: "hello and world have different letter sets. False." },
        { line: 12, text: "Astronomer and Moon starer have same letters (ignoring spaces). True." }
    ],
    challenge: {
        title: "Group Anagrams",
        difficulty: "Advanced",
        description: "Given a list of words, group them so anagrams are together: ['eat','tea','tan','ate','nat','bat'] → [['eat','tea','ate'],['tan','nat'],['bat']].",
        hint: "Use a defaultdict(list) keyed by tuple(sorted(word))."
    }
    },

{
    id: 266,
    title: "Missing Number",
    category: "python-basics",
    tag: "Question • Algorithm",
    description: "Find the one missing number in a sequence",
    concepts: ["sum formula","O(n) algorithm","arithmetic sequence"],
    codeExample: `def find_missing(nums, n):
    expected = n * (n + 1) // 2
    return expected - sum(nums)

def find_missing_set(nums, n):
    full_set = set(range(1, n + 1))
    return (full_set - set(nums)).pop()

data = [1, 2, 4, 5, 6]
print(find_missing(data, 6))
print(find_missing_set(data, 6))`,
    output: `3
3`,
    algorithmExplanation: "The sum of 1 to n is n*(n+1)//2. Subtracting the actual sum reveals the missing number in one pass. The set approach subtracts the actual set from the full expected set.",
    returnExplanation: "Both functions return the single missing integer.",
    returnFlow: "Expected sum for 1-6: 21. Actual sum: 1+2+4+5+6=18. Missing = 21-18 = 3.",
    steps: [
        { line: 1, text: "find_missing uses the arithmetic sum formula." },
        { line: 2, text: "expected = 6 * 7 // 2 = 21." },
        { line: 3, text: "sum([1,2,4,5,6]) = 18. 21 - 18 = 3. Returns 3." },
        { line: 5, text: "find_missing_set builds the full set {1,2,3,4,5,6}." },
        { line: 6, text: "Subtracts the given set {1,2,4,5,6}. Result: {3}." },
        { line: 7, text: "pop() removes and returns the only element: 3." },
        { line: 9, text: "Both methods confirm the missing number is 3." }
    ],
    challenge: {
        title: "Two Missing Numbers",
        difficulty: "Advanced",
        description: "Find two missing numbers from a range 1 to n. Return them as a sorted tuple.",
        hint: "Use the set approach: full_set - given_set returns both missing numbers."
    }
    },

{
    id: 267,
    title: "Check if a List is Sorted",
    category: "python-basics",
    tag: "Question • Algorithm",
    description: "Verify a list is already in order",
    concepts: ["sorted check","adjacent comparison","all()"],
    codeExample: `def is_sorted(lst):
    return all(lst[i] <= lst[i+1] for i in range(len(lst)-1))

def is_sorted_zip(lst):
    return all(a <= b for a, b in zip(lst, lst[1:]))

lists = [[1,2,3,4,5], [1,3,2,4], [5,5,5], [7]]

for lst in lists:
    print(f"{lst}: {is_sorted_zip(lst)}")`,
    output: `[1, 2, 3, 4, 5]: True
[1, 3, 2, 4]: False
[5, 5, 5]: True
[7]: True`,
    algorithmExplanation: "is_sorted_zip pairs each element with its neighbor using zip. all() returns True only if every adjacent pair is in non-decreasing order.",
    returnExplanation: "Both functions return a single boolean.",
    returnFlow: "zip(lst, lst[1:]) creates pairs: (1,2), (2,3), (3,4), (4,5). All satisfy a<=b so True. For [1,3,2,4]: pair (3,2) fails.",
    steps: [
        { line: 1, text: "is_sorted uses index-based adjacent comparison." },
        { line: 4, text: "is_sorted_zip uses zip to pair each element with the next." },
        { line: 4, text: "zip(lst, lst[1:]) creates consecutive pairs." },
        { line: 4, text: "all() returns True only if every pair satisfies a <= b." },
        { line: 6, text: "Four test lists are prepared." },
        { line: 9, text: "[1,2,3,4,5]: all pairs ascending. True." },
        { line: 9, text: "[1,3,2,4]: pair (3,2) fails. False." },
        { line: 9, text: "[5,5,5]: all pairs equal (<=). True." },
        { line: 9, text: "[7]: single element. zip creates no pairs. all() on empty is True." }
    ],
    challenge: {
        title: "Sort Direction Detector",
        difficulty: "Intermediate",
        description: "Write a function that returns 'ascending', 'descending', 'constant', or 'unsorted' for a list.",
        hint: "Check both all(a <= b ...) and all(a >= b ...) conditions."
    }
    },

{
    id: 268,
    title: "Running Total List",
    category: "python-basics",
    tag: "Question • Algorithm",
    description: "Build a cumulative running total",
    concepts: ["running total","accumulate","itertools"],
    codeExample: `from itertools import accumulate

sales = [120, 85, 200, 60, 175]

running = list(accumulate(sales))

manual_running = []
total = 0
for s in sales:
    total += s
    manual_running.append(total)

print(running)
print(manual_running)
print(running == manual_running)`,
    output: `[120, 205, 405, 465, 640]
[120, 205, 405, 465, 640]
True`,
    algorithmExplanation: "itertools.accumulate produces a running total automatically. The manual approach builds the same list by maintaining a running total variable.",
    returnExplanation: "accumulate returns a lazy iterator. list() materializes it. Both produce the same cumulative sum list.",
    returnFlow: "First element is 120. Second is 120+85=205. Third is 205+200=405. And so on.",
    steps: [
        { line: 1, text: "Import accumulate from itertools." },
        { line: 3, text: "sales list with five daily figures." },
        { line: 5, text: "accumulate(sales) produces running totals lazily." },
        { line: 5, text: "list() converts it: [120, 205, 405, 465, 640]." },
        { line: 7, text: "Manual approach: total starts at 0." },
        { line: 9, text: "Each sale is added to total. Total is appended each iteration." },
        { line: 13, text: "Both lists are printed." },
        { line: 15, text: "running == manual_running confirms they are identical." }
    ],
    challenge: {
        title: "Profit Milestones",
        difficulty: "Intermediate",
        description: "Using accumulate, find after which sale the running total first crosses 300.",
        hint: "Loop over enumerate(running) and check when value >= 300."
    }
    },

{
    id: 269,
    title: "Rotate a List",
    category: "python-basics",
    tag: "Question • Algorithm",
    description: "Rotate a list by k positions with slicing",
    concepts: ["list rotation","slicing","modulo"],
    codeExample: `def rotate(lst, k):
    n = len(lst)
    k = k % n
    return lst[k:] + lst[:k]

items = [1, 2, 3, 4, 5]

print(rotate(items, 2))
print(rotate(items, 7))
print(rotate(items, 0))
print(rotate(items, -1))`,
    output: `[3, 4, 5, 1, 2]
[3, 4, 5, 1, 2]
[1, 2, 3, 4, 5]
[5, 1, 2, 3, 4]`,
    algorithmExplanation: "Rotating by k means the element at position k becomes the new first element. k % n normalizes large k values and k=7 is the same as k=2 for a 5-element list.",
    returnExplanation: "rotate returns a new rotated list. The original is unchanged.",
    returnFlow: "lst[2:] = [3,4,5] and lst[:2] = [1,2]. Concatenating gives [3,4,5,1,2]. k=7: 7%5=2, same result. k=-1: -1%5=4, takes lst[4:]=[5] + lst[:4]=[1,2,3,4].",
    steps: [
        { line: 1, text: "rotate takes a list and number of positions." },
        { line: 3, text: "k = k % n normalizes k to be within list bounds." },
        { line: 4, text: "lst[k:] takes elements from k to end. lst[:k] takes elements before k." },
        { line: 7, text: "rotate([1,2,3,4,5], 2): k=2. lst[2:]=[3,4,5], lst[:2]=[1,2]. Result: [3,4,5,1,2]." },
        { line: 8, text: "k=7: 7%5=2. Same as rotating by 2. Result: [3,4,5,1,2]." },
        { line: 9, text: "k=0: lst[0:] = entire list. lst[:0] = []. Result: [1,2,3,4,5]." },
        { line: 10, text: "k=-1: -1%5=4. lst[4:]=[5], lst[:4]=[1,2,3,4]. Result: [5,1,2,3,4]." }
    ],
    challenge: {
        title: "Shift a Playlist",
        difficulty: "Intermediate",
        description: "Write a function that rotates a playlist so a specific song becomes the first track.",
        hint: "Find the song index with list.index(song), then use rotate with that index."
    }
    },

{
    id: 270,
    title: "Remove Falsy Values",
    category: "python-basics",
    tag: "Question • Functional",
    description: "Filter every falsy value out of a list",
    concepts: ["filter()","None as filter function","falsy removal"],
    codeExample: `data = [0, 1, "", "hello", None, [], [1, 2], False, True, 0.0, 3.14]

cleaned = list(filter(None, data))

also_cleaned = [x for x in data if x]

print(cleaned)
print(also_cleaned)
print(cleaned == also_cleaned)`,
    output: `[1, 'hello', [1, 2], True, 3.14]
[1, 'hello', [1, 2], True, 3.14]
True`,
    algorithmExplanation: "filter(None, iterable) keeps only truthy values. Passing None as the function tells filter to use the truthiness of each item as the test.",
    returnExplanation: "Both approaches return a new list containing only the truthy elements.",
    returnFlow: "0, '', None, [], False, 0.0 are all falsy and removed. 1, 'hello', [1,2], True, 3.14 are truthy and kept.",
    steps: [
        { line: 1, text: "data contains 11 mixed values including many falsy ones." },
        { line: 3, text: "filter(None, data) uses each element's own truthiness as the test." },
        { line: 5, text: "List comprehension achieves the same result with 'if x'." },
        { line: 7, text: "Both produce [1, 'hello', [1, 2], True, 3.14]." },
        { line: 9, text: "cleaned == also_cleaned confirms both approaches are equivalent." }
    ],
    challenge: {
        title: "Strip Empty Lines",
        difficulty: "Beginner",
        description: "Given a list of strings with empty strings mixed in, use filter(None, lines) to remove the blanks.",
        hint: "An empty string '' is falsy."
    }
    },

{
    id: 271,
    title: "Chunk a List",
    category: "python-basics",
    tag: "Question • Algorithm",
    description: "Split a list into smaller sub-lists of a fixed size.",
    concepts: ["range step","slicing","list chunking"],
    codeExample: `def chunk(lst, size):
    return [lst[i:i+size] for i in range(0, len(lst), size)]

students = ["A", "B", "C", "D", "E", "F", "G"]

groups = chunk(students, 3)
for i, g in enumerate(groups, 1):
    print(f"Group {i}: {g}")`,
    output: `Group 1: ['A', 'B', 'C']
Group 2: ['D', 'E', 'F']
Group 3: ['G']`,
    algorithmExplanation: "range(0, len(lst), size) generates starting indices 0, 3, 6, ... The slice lst[i:i+size] grabs size elements from each start. The last chunk may be smaller.",
    returnExplanation: "chunk returns a list of lists. The last sub-list has fewer elements if the list doesn't divide evenly.",
    returnFlow: "For 7 students and size 3: i=0 gives ['A','B','C'], i=3 gives ['D','E','F'], i=6 gives ['G'].",
    steps: [
        { line: 1, text: "chunk uses a list comprehension with a step in range." },
        { line: 2, text: "range(0, 7, 3) generates 0, 3, 6." },
        { line: 2, text: "lst[0:3] = ['A','B','C']. lst[3:6] = ['D','E','F']. lst[6:9] = ['G']." },
        { line: 4, text: "7 students need to be split into groups of 3." },
        { line: 6, text: "chunk(students, 3) creates three groups." },
        { line: 7, text: "enumerate starts from 1 for human-readable group numbers." },
        { line: 8, text: "Prints each group with its number." }
    ],
    challenge: {
        title: "Batch Processor",
        difficulty: "Intermediate",
        description: "Simulate sending emails in batches: chunk a list of 10 recipients into batches of 4 and print each batch with a batch number.",
        hint: "Use chunk(recipients, 4) and loop with enumerate."
    }
    },

{
    id: 272,
    title: "Zip Two Lists into a Dict",
    category: "python-basics",
    tag: "Question • Data Transformation",
    description: "Turn two parallel lists into a dict",
    concepts: ["zip()","dict()","parallel lists"],
    codeExample: `keys = ["name", "age", "city", "language"]
values = ["Omar", 25, "Cairo", "Python"]

profile = dict(zip(keys, values))

print(profile)
print(profile["city"])

missing = dict(zip(["a", "b", "c"], [1, 2]))
print(missing)`,
    output: `{'name': 'Omar', 'age': 25, 'city': 'Cairo', 'language': 'Python'}
Cairo
{'a': 1, 'b': 2}`,
    algorithmExplanation: "zip(keys, values) pairs each key with the value at the same position. dict() converts the pairs into a dictionary. When lists have different lengths, zip stops at the shorter one.",
    returnExplanation: "dict(zip(...)) returns a complete dictionary. Extra items in the longer list are silently dropped.",
    returnFlow: "keys and values are zipped into 4 pairs. dict() builds the mapping. The missing example has 3 keys but only 2 values, so only 2 pairs are created.",
    steps: [
        { line: 1, text: "Four keys and four values in separate lists." },
        { line: 4, text: "zip(keys, values) creates 4 pairs: (name, Omar), (age, 25), etc." },
        { line: 4, text: "dict() converts the pairs into a dictionary." },
        { line: 6, text: "Prints the full profile dictionary." },
        { line: 7, text: "profile['city'] looks up Cairo and prints it." },
        { line: 9, text: "zip stops at the shorter list (length 2). 'c' is dropped." },
        { line: 10, text: "missing only has keys 'a' and 'b'." }
    ],
    challenge: {
        title: "CSV to Dicts",
        difficulty: "Intermediate",
        description: "Given a header row and multiple data rows, convert each data row into a dict using the header as keys.",
        hint: "Loop over rows and apply dict(zip(header, row)) to each."
    }
    },

{
    id: 273,
    title: "String Compression",
    category: "python-basics",
    tag: "Question • Algorithm",
    description: "Compress repeated characters with counts",
    concepts: ["run-length encoding","consecutive groups","string building"],
    codeExample: `from itertools import groupby

def compress(s):
    result = []
    for char, group in groupby(s):
        count = sum(1 for _ in group)
        if count > 1:
            result.append(f"{char}{count}")
        else:
            result.append(char)
    return "".join(result)

print(compress("aabbbccddddee"))
print(compress("abcd"))
print(compress("aaaa"))`,
    output: `a2b3c2d4e2
abcd
a4`,
    algorithmExplanation: "groupby groups consecutive identical characters. For each group, the count determines whether to write just the character or character+count. Single characters are written as-is.",
    returnExplanation: "compress returns a string that is shorter when there are runs of repeated characters.",
    returnFlow: "groupby('aabbbcc...') yields ('a', iter), ('b', iter), ('c', iter)... counting each group's length.",
    steps: [
        { line: 1, text: "Import groupby from itertools." },
        { line: 4, text: "Loop over each unique character group." },
        { line: 5, text: "sum(1 for _ in group) counts elements in the current group." },
        { line: 6, text: "If count > 1, append 'char+count' like 'a2'." },
        { line: 8, text: "If count is 1, append just the character." },
        { line: 12, text: "aabbbccddddee: a2, b3, c2, d4, e2 joined = a2b3c2d4e2." },
        { line: 13, text: "abcd: no repeats. Output = abcd (no compression)." },
        { line: 14, text: "aaaa: one group of 4. Output = a4." }
    ],
    challenge: {
        title: "Decode Compressed String",
        difficulty: "Advanced",
        description: "Write decompress('a2b3c2') that returns 'aabbbcc'.",
        hint: "Loop through the string and check if the next character is a digit."
    }
    },

{
    id: 274,
    title: "First Non-Repeating Character",
    category: "python-basics",
    tag: "Question • Algorithm",
    description: "Find the first character that appears once",
    concepts: ["Counter","ordered traversal","character frequency"],
    codeExample: `from collections import Counter

def first_unique(s):
    counts = Counter(s)
    for ch in s:
        if counts[ch] == 1:
            return ch
    return None

tests = ["aabbcd", "aabb", "leetcode", "z"]

for word in tests:
    result = first_unique(word)
    print(f"'{word}': {repr(result)}")`,
    output: `'aabbcd': 'c'
'aabb': None
'leetcode': 'l'
'z': 'z'`,
    algorithmExplanation: "Counter builds the frequency map in one pass. The second pass through the original string preserves order and returns the first character with count 1.",
    returnExplanation: "Returns the character or None if all characters repeat.",
    returnFlow: "aabbcd: a=2, b=2, c=1, d=1. First pass finds c at index 4. leetcode: l=1, e=3, t=1, c=1, o=1, d=1. First unique is l.",
    steps: [
        { line: 3, text: "Counter(s) counts all character frequencies in one pass." },
        { line: 4, text: "Second loop preserves original order." },
        { line: 5, text: "First character with count 1 is returned immediately." },
        { line: 7, text: "If no unique character exists, return None." },
        { line: 12, text: "aabbcd: a and b repeat. c appears once. Returns 'c'." },
        { line: 12, text: "aabb: all repeat. Returns None." },
        { line: 12, text: "leetcode: l appears once and is first. Returns 'l'." }
    ],
    challenge: {
        title: "All Unique Characters",
        difficulty: "Intermediate",
        description: "Write a function that returns True if a string has all unique characters, False if any character repeats.",
        hint: "len(set(s)) == len(s) is the elegant one-liner solution."
    }
    },

{
    id: 275,
    title: "Password Validator with Detailed Feedback",
    category: "python-basics",
    tag: "Question • Real-World Logic",
    description: "Return every reason a password failed",
    concepts: ["validation","error collection","any()"],
    codeExample: `def validate_password(pw):
    errors = []
    if len(pw) < 8:
        errors.append("Too short (min 8 characters)")
    if not any(c.isupper() for c in pw):
        errors.append("Missing uppercase letter")
    if not any(c.isdigit() for c in pw):
        errors.append("Missing digit")
    if not any(c in "!@#\$%" for c in pw):
        errors.append("Missing special character (!@#\$%)")
    return errors if errors else ["OK"]

for pw in ["abc", "Abcdef1", "Abcdef1!", "secure99"]:
    print(f"{pw!r}: {validate_password(pw)}")`,
    output: `'abc': ['Too short (min 8 characters)', 'Missing uppercase letter', 'Missing digit', 'Missing special character (!@#$%)']
'Abcdef1': ['Too short (min 8 characters)', 'Missing special character (!@#$%)']
'Abcdef1!': ['OK']
'secure99': ['Missing uppercase letter', 'Missing special character (!@#$%)']`,
    algorithmExplanation: "Instead of returning True/False, the validator collects all failure reasons into a list. This gives actionable feedback rather than a binary result.",
    returnExplanation: "Returns a list of error strings, or ['OK'] if all rules pass.",
    returnFlow: "Each rule is checked independently. All failures are collected before returning.",
    steps: [
        { line: 2, text: "errors list starts empty." },
        { line: 3, text: "Length check adds message if password too short." },
        { line: 5, text: "any(c.isupper()) checks for at least one uppercase letter." },
        { line: 7, text: "any(c.isdigit()) checks for at least one digit." },
        { line: 9, text: "any(c in '!@#$%') checks for at least one special character." },
        { line: 11, text: "Returns errors list if not empty, otherwise ['OK']." },
        { line: 13, text: "!r uses repr() notation — adds quotes around the string." }
    ],
    challenge: {
        title: "Email Validator",
        difficulty: "Advanced",
        description: "Build a similar validator for email addresses that checks for exactly one @, at least one dot after @, and no spaces.",
        hint: "Collect specific error messages for each failed rule."
    }
    },

{
    id: 276,
    title: "Number to Binary, Hex, Octal",
    category: "python-basics",
    tag: "Question • Number Systems",
    description: "Convert integers between number bases",
    concepts: ["bin()","hex()","oct()"],
    codeExample: `n = 42

binary = bin(n)
hexval = hex(n)
octal = oct(n)

print(f"Decimal:     {n}")
print(f"Binary:      {binary}")
print(f"Hexadecimal: {hexval}")
print(f"Octal:       {octal}")

print(int("101010", 2))
print(int("2a", 16))
print(int("52", 8))`,
    output: `Decimal:     42
Binary:      0b101010
Hexadecimal: 0x2a
Octal:       0o52
42
42
42`,
    algorithmExplanation: "bin(), hex(), and oct() convert an integer to its string representation in different bases with a prefix. int(string, base) reverses the process.",
    returnExplanation: "bin/hex/oct return strings with prefixes. int() with a base argument converts back to decimal.",
    returnFlow: "42 decimal = 101010 binary (32+8+2) = 2a hex (2*16+10) = 52 octal (5*8+2). All convert back to 42.",
    steps: [
        { line: 1, text: "n = 42, the number to convert." },
        { line: 3, text: "bin(42) returns '0b101010'. The '0b' prefix indicates binary." },
        { line: 4, text: "hex(42) returns '0x2a'. The '0x' prefix indicates hexadecimal." },
        { line: 5, text: "oct(42) returns '0o52'. The '0o' prefix indicates octal." },
        { line: 12, text: "int('101010', 2) converts binary string to 42." },
        { line: 13, text: "int('2a', 16) converts hex string to 42." },
        { line: 14, text: "int('52', 8) converts octal string to 42." }
    ],
    challenge: {
        title: "Base Converter",
        difficulty: "Intermediate",
        description: "Write a function convert(n, base) that returns the number in the given base as a string without the prefix.",
        hint: "Use bin/hex/oct then slice off the first 2 characters with [2:]."
    }
    },

{
    id: 277,
    title: "Slice Assignment",
    category: "python-basics",
    tag: "Question • Lists",
    description: "Modify a portion of a list in-place using slice assignment.",
    concepts: ["slice assignment","in-place modification","list splice"],
    codeExample: `schedule = ["Mon", "Tue", "Wed", "Thu", "Fri"]

schedule[1:3] = ["Tuesday", "Wednesday"]
print(schedule)

schedule[2:5] = ["Midweek", "End"]
print(schedule)

schedule[1:1] = ["inserted"]
print(schedule)`,
    output: `['Mon', 'Tuesday', 'Wednesday', 'Thu', 'Fri']
['Mon', 'Tuesday', 'Midweek', 'End']
['Mon', 'inserted', 'Tuesday', 'Midweek', 'End']`,
    algorithmExplanation: "Slice assignment replaces the selected range with a new list. The replacement can be a different size than the original slice. An empty slice [i:i] inserts without removing anything.",
    returnExplanation: "Slice assignment modifies the list in-place. No return value.",
    returnFlow: "First: slots 1 and 2 are replaced by two new strings. Second: slots 2-4 are replaced by just two items (list shrinks). Third: nothing is removed, 'inserted' is added at position 1.",
    steps: [
        { line: 1, text: "schedule starts with 5 weekday names." },
        { line: 3, text: "schedule[1:3] selects Tue and Wed (indices 1 and 2)." },
        { line: 3, text: "They are replaced by Tuesday and Wednesday. List stays 5 items." },
        { line: 5, text: "schedule[2:5] selects indices 2, 3, 4." },
        { line: 5, text: "Three items are replaced by two. List shrinks to 4 items." },
        { line: 8, text: "schedule[1:1] is an empty slice at position 1." },
        { line: 8, text: "Nothing is removed. 'inserted' is added between index 0 and 1." }
    ],
    challenge: {
        title: "Delete a Range",
        difficulty: "Intermediate",
        description: "Use slice assignment to remove items 2 through 4 from a list by assigning an empty list to that slice.",
        hint: "lst[2:5] = [] removes items at indices 2, 3, 4."
    }
    },

{
    id: 278,
    title: "Count Uppercase and Lowercase",
    category: "python-basics",
    tag: "Question • String Analysis",
    description: "Analyze a mixed-case string and count each type of character.",
    concepts: ["isupper()","islower()","isdigit()"],
    codeExample: `text = "Python3 Is Great 2024!"

upper = sum(1 for c in text if c.isupper())
lower = sum(1 for c in text if c.islower())
digits = sum(1 for c in text if c.isdigit())
spaces = text.count(" ")
others = len(text) - upper - lower - digits - spaces

print(f"Upper:  {upper}")
print(f"Lower:  {lower}")
print(f"Digits: {digits}")
print(f"Spaces: {spaces}")
print(f"Other:  {others}")
print(f"Total:  {len(text)}")`,
    output: `Upper:  3
Lower:  10
Digits: 5
Spaces: 3
Other:  1
Total:  22`,
    algorithmExplanation: "Generator expressions with sum() count each character type efficiently. The 'others' count is derived by subtracting known categories from the total.",
    returnExplanation: "Each sum() call returns an integer count. Everything is computed from the single string without modifying it.",
    returnFlow: "P, I, G are uppercase. python, s, reat are lowercase. 3, 2, 0, 2, 4 are digits. Three spaces. The ! is the 'other'.",
    steps: [
        { line: 1, text: "text has a mix of upper, lower, digit, space, and symbol." },
        { line: 3, text: "sum(1 for c in text if c.isupper()) counts uppercase letters." },
        { line: 4, text: "Same pattern for lowercase and digits." },
        { line: 6, text: "text.count(' ') counts space characters." },
        { line: 7, text: "others = total minus all categorized characters." },
        { line: 9, text: "Results are printed with labels." }
    ],
    challenge: {
        title: "Character Breakdown",
        difficulty: "Intermediate",
        description: "Extend the analysis to print each category as a percentage of the total string length.",
        hint: "pct = round(count / len(text) * 100, 1)"
    }
    },

{
    id: 279,
    title: "Conditional List Building",
    category: "python-basics",
    tag: "Question • Algorithm",
    description: "Include, transform or skip items by rule",
    concepts: ["conditional comprehension","multi-rule filter","transform and filter"],
    codeExample: `products = [
    {"name": "Apple", "price": 1.5, "in_stock": True},
    {"name": "Mango", "price": 8.0, "in_stock": False},
    {"name": "Banana", "price": 0.8, "in_stock": True},
    {"name": "Papaya", "price": 3.0, "in_stock": True},
]

available = [
    p["name"] if p["price"] < 2 else f"{p['name']} (premium)"
    for p in products
    if p["in_stock"]
]

print(available)`,
    output: "['Apple', 'Banana', 'Papaya (premium)']",
    algorithmExplanation: "The comprehension filters to in-stock items, then labels affordable items by name only and premium items with a tag. Mango is skipped because it is out of stock.",
    returnExplanation: "The comprehension returns a list of strings with conditional labels.",
    returnFlow: "Mango: not in_stock — skipped. Apple: in_stock, price<2 — just name. Banana: in_stock, price<2 — just name. Papaya: in_stock, price>=2 — 'Papaya (premium)'.",
    steps: [
        { line: 1, text: "Four products with name, price, and stock status." },
        { line: 8, text: "Comprehension has two parts: a transform and a filter." },
        { line: 9, text: "Transform: if price < 2 use name only, else name + '(premium)'." },
        { line: 11, text: "Filter: only include in_stock products." },
        { line: 9, text: "Apple (1.5 < 2, in_stock): 'Apple'." },
        { line: 9, text: "Mango (not in_stock): skipped." },
        { line: 9, text: "Banana (0.8 < 2, in_stock): 'Banana'." },
        { line: 9, text: "Papaya (3.0 >= 2, in_stock): 'Papaya (premium)'." }
    ],
    challenge: {
        title: "Employee Bonus List",
        difficulty: "Advanced",
        description: "From a list of employees (name, salary, years), build a list showing each eligible employee (years >= 2) with their bonus (10% if salary > 50000, else 15%).",
        hint: "Use a conditional expression inside the comprehension and filter with if."
    }
    },

{
    id: 280,
    title: "find() vs index() — Know the Difference",
    category: "python-basics",
    tag: "Question • Logic Bug",
    description: "See why find() is safer than index()",
    concepts: ["find()","index()","ValueError"],
    codeExample: `text = "Learn Python with AlgoPath"

pos1 = text.find("Python")
pos2 = text.find("Java")

print(pos1)
print(pos2)

try:
    pos3 = text.index("Java")
except ValueError as e:
    print(f"index() crashed: {e}")

if "Python" in text:
    start = text.index("Python")
    print(f"Found at: {start}")`,
    output: `6
-1
index() crashed: substring not found
Found at: 6`,
    algorithmExplanation: "find() returns -1 when not found, which is safe. index() raises ValueError when not found, which crashes without try/except. Always check membership with 'in' before using index().",
    returnExplanation: "find() returns an int (-1 on miss). index() returns an int but raises ValueError on miss.",
    returnFlow: "find('Python') returns 6. find('Java') returns -1 safely. index('Java') raises ValueError which is caught. The safe pattern checks 'in' first.",
    steps: [
        { line: 3, text: "find('Python') scans and returns 6." },
        { line: 4, text: "find('Java') scans and returns -1 — no crash." },
        { line: 9, text: "text.index('Java') raises ValueError because 'Java' is not found." },
        { line: 10, text: "The except block catches the error and prints a message." },
        { line: 13, text: "Safe pattern: check 'in' first, then use index()." },
        { line: 14, text: "Only called after confirming 'Python' is in text." }
    ],
    challenge: {
        title: "Safe Substring Extractor",
        difficulty: "Intermediate",
        description: "Write a function that extracts the text between two delimiters, returning None if either delimiter is missing.",
        hint: "Use find() for both delimiters and check for -1 before slicing."
    }
    },

{
    id: 281,
    title: "functools.reduce()",
    category: "python-basics",
    tag: "Question • Functional",
    description: "Fold a list into one value with reduce()",
    concepts: ["reduce()","functools","accumulator"],
    codeExample: `from functools import reduce

numbers = [2, 3, 4, 5]

product = reduce(lambda acc, x: acc * x, numbers)
maximum = reduce(lambda acc, x: acc if acc > x else x, numbers)

sentence = ["Python", "is", "fun", "to", "learn"]
joined = reduce(lambda a, b: a + " " + b, sentence)

print(product)
print(maximum)
print(joined)`,
    output: `120
5
Python is fun to learn`,
    algorithmExplanation: "reduce() takes the first two elements, applies the function, then applies it again with the result and the next element, until one value remains.",
    returnExplanation: "reduce() returns a single value — the result of folding all elements.",
    returnFlow: "product: 2*3=6, 6*4=24, 24*5=120. maximum: max(2,3)=3, max(3,4)=4, max(4,5)=5. joined: combines words one by one.",
    steps: [
        { line: 1, text: "Import reduce from functools." },
        { line: 3, text: "numbers = [2, 3, 4, 5]." },
        { line: 5, text: "reduce multiplies: acc=2, x=3 → 6. acc=6, x=4 → 24. acc=24, x=5 → 120." },
        { line: 6, text: "reduce finds max: keeps acc if larger, else x." },
        { line: 8, text: "sentence is a list of five words." },
        { line: 9, text: "reduce joins: 'Python is', then 'Python is fun', etc." },
        { line: 11, text: "Prints 120, 5, and the joined sentence." }
    ],
    challenge: {
        title: "Reduce to Unique",
        difficulty: "Advanced",
        description: "Use reduce to build a list that contains only unique elements from [1, 2, 2, 3, 1, 4, 3], preserving insertion order.",
        hint: "reduce(lambda acc, x: acc if x in acc else acc + [x], lst, [])"
    }
    },

{
    id: 282,
    title: "@lru_cache for Memoization",
    category: "python-basics",
    tag: "Question • Performance",
    description: "Speed up recursion with lru_cache",
    concepts: ["lru_cache","functools","memoization decorator"],
    codeExample: `from functools import lru_cache

@lru_cache(maxsize=None)
def fib(n):
    if n < 2:
        return n
    return fib(n-1) + fib(n-2)

results = [fib(i) for i in range(10)]
print(results)

print(fib.cache_info())`,
    output: `[0, 1, 1, 2, 3, 5, 8, 13, 21, 34]
CacheInfo(hits=16, misses=10, maxsize=None, currsize=10)`,
    algorithmExplanation: "Without caching, fib(9) recalculates fib(7) twice, fib(6) four times, etc. lru_cache stores results. On a second call with the same argument, the stored result is returned instantly.",
    returnExplanation: "fib() returns the nth Fibonacci number. cache_info() shows how many times the cache was used.",
    returnFlow: "fib(0) through fib(9) are computed once each (10 misses). Repeated sub-calls hit the cache (16 hits).",
    steps: [
        { line: 3, text: "@lru_cache(maxsize=None) wraps fib with unlimited caching." },
        { line: 4, text: "fib(n) is defined with the normal recursive formula." },
        { line: 9, text: "Compute fib for 0 through 9." },
        { line: 10, text: "Prints [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]." },
        { line: 12, text: "cache_info() shows 10 unique computations (misses) and 16 cache hits." }
    ],
    challenge: {
        title: "Cache a Grid Solver",
        difficulty: "Advanced",
        description: "Add @lru_cache to a function count_paths(row, col) that counts paths from (0,0) to (row,col) in a grid, only moving right or down.",
        hint: "Base case: if row==0 or col==0: return 1. Else: count_paths(row-1,col) + count_paths(row,col-1)."
    }
    },

{
    id: 283,
    title: "The Walrus in a while Loop",
    category: "python-basics",
    tag: "Question • Modern Python",
    description: "Read and test a value in one expression",
    concepts: ["walrus operator",":=","while loop"],
    codeExample: `import re

log = "ERROR 404 ERROR 200 OK ERROR 503 OK"
tokens = log.split()
errors = []
i = 0

while i < len(tokens):
    if (token := tokens[i]) == "ERROR":
        errors.append(tokens[i+1])
    i += 1

print(errors)
print(f"{len(errors)} errors found")`,
    output: `['404', '200', '503']
3 errors found`,
    algorithmExplanation: "The walrus := assigns tokens[i] to token and tests it in the same expression. This avoids repeating tokens[i] in both the assignment and the condition.",
    returnExplanation: "errors list collects the code following each ERROR token.",
    returnFlow: "i=0: token='ERROR'. Append '404'. i=2: token='ERROR'. Append '503'. i=4: token='OK'. i=6: token='ERROR'. Wait — 503 is at position 6, OK at 7.",
    steps: [
        { line: 2, text: "log is a space-separated string of tokens." },
        { line: 3, text: "split() produces a list of individual tokens." },
        { line: 8, text: "while loop iterates over all tokens by index." },
        { line: 9, text: "(token := tokens[i]) assigns and tests in one expression." },
        { line: 10, text: "When token is ERROR, the next token is the error code." },
        { line: 10, text: "Error codes 404 and 503 are appended to errors." },
        { line: 13, text: "Prints ['404', '503']." },
        { line: 14, text: "2 errors found." }
    ],
    challenge: {
        title: "Command Parser",
        difficulty: "Advanced",
        description: "Use the walrus operator in a while loop to parse commands from a list, executing different logic based on the command name.",
        hint: "while i < len(cmds): if (cmd := cmds[i]) == 'ADD': ..."
    }
    },

{
    id: 284,
    title: "@classmethod vs @staticmethod",
    category: "python-basics",
    tag: "Question • OOP",
    description: "Choose between classmethod and staticmethod",
    concepts: ["@classmethod","@staticmethod","cls parameter"],
    codeExample: `class Temperature:
    unit = "Celsius"

    def __init__(self, value):
        self.value = value

    @classmethod
    def from_fahrenheit(cls, f):
        return cls((f - 32) * 5 / 9)

    @staticmethod
    def is_valid(value):
        return -273.15 <= value

t1 = Temperature(100)
t2 = Temperature.from_fahrenheit(212)

print(t1.value)
print(round(t2.value, 1))
print(Temperature.is_valid(25))
print(Temperature.is_valid(-300))`,
    output: `100
100.0
True
False`,
    algorithmExplanation: "@classmethod receives the class itself (cls) as the first argument, allowing it to create new instances. @staticmethod receives nothing special — it's just a regular function that lives in the class namespace.",
    returnExplanation: "from_fahrenheit returns a new Temperature instance. is_valid returns a boolean.",
    returnFlow: "from_fahrenheit(212): (212-32)*5/9 = 100.0. is_valid(25): True. is_valid(-300): False.",
    steps: [
        { line: 1, text: "Temperature class with a class-level unit attribute." },
        { line: 7, text: "@classmethod receives cls (the class itself) as first argument." },
        { line: 9, text: "cls((f-32)*5/9) creates a new Temperature instance." },
        { line: 11, text: "@staticmethod needs neither self nor cls. Just a utility." },
        { line: 12, text: "Checks if value is above absolute zero (-273.15 C)." },
        { line: 14, text: "t1 = Temperature(100) — normal constructor." },
        { line: 15, text: "t2 = Temperature.from_fahrenheit(212) converts 212F to Celsius." },
        { line: 17, text: "t1.value = 100. t2.value = 100.0." },
        { line: 19, text: "is_valid called on class directly (no instance needed)." }
    ],
    challenge: {
        title: "Circle Factory",
        difficulty: "Intermediate",
        description: "Add @classmethod from_diameter(cls, d) to a Circle class that creates a circle from its diameter.",
        hint: "cls(d / 2) passes d/2 as the radius to __init__."
    }
    },

{
    id: 285,
    title: "Class Variables vs Instance Variables",
    category: "python-basics",
    tag: "Question • OOP",
    description: "See what is shared and what is per object",
    concepts: ["class variable","instance variable","shared state"],
    codeExample: `class Counter:
    count = 0

    def __init__(self, name):
        Counter.count += 1
        self.name = name
        self.id = Counter.count

c1 = Counter("Alice")
c2 = Counter("Bob")
c3 = Counter("Carol")

print(Counter.count)
print(c1.id, c2.id, c3.id)
print(c1.name, c2.name, c3.name)`,
    output: `3
1 2 3
Alice Bob Carol`,
    algorithmExplanation: "Counter.count is a class variable shared across all instances. Each time __init__ runs, Counter.count is incremented before being stored as self.id. So c1 gets id 1, c2 gets 2, c3 gets 3.",
    returnExplanation: "No return values — this demonstrates state tracking across multiple instances.",
    returnFlow: "c1 creation: count 0 to 1, id=1. c2: count 1 to 2, id=2. c3: count 2 to 3, id=3.",
    steps: [
        { line: 2, text: "count = 0 is a class variable shared across ALL instances." },
        { line: 5, text: "Counter.count increments each time an instance is created." },
        { line: 7, text: "self.id captures the current count — unique per instance." },
        { line: 9, text: "Creating c1: count becomes 1, c1.id = 1." },
        { line: 10, text: "Creating c2: count becomes 2, c2.id = 2." },
        { line: 11, text: "Creating c3: count becomes 3, c3.id = 3." },
        { line: 13, text: "Counter.count is 3 — three instances were created." },
        { line: 14, text: "Each has a unique id: 1, 2, 3." }
    ],
    challenge: {
        title: "Instance vs Shared Bug",
        difficulty: "Intermediate",
        description: "Show the mutable default bug: class Dog with tricks=[] as a class variable. Two dogs adding tricks to the same list.",
        hint: "tricks is a class variable (shared list). Each dog adds to the same object."
    }
    },

{
    id: 286,
    title: "Operator Overloading with __add__",
    category: "python-basics",
    tag: "Question • OOP",
    description: "Make + work on your own class",
    concepts: ["__add__","operator overloading","dunder methods"],
    codeExample: `class Vector:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __add__(self, other):
        return Vector(self.x + other.x, self.y + other.y)

    def __repr__(self):
        return f"Vector({self.x}, {self.y})"

v1 = Vector(2, 3)
v2 = Vector(4, 1)
v3 = v1 + v2

print(v1)
print(v2)
print(v3)`,
    output: `Vector(2, 3)
Vector(4, 1)
Vector(6, 4)`,
    algorithmExplanation: "__add__ is called when Python evaluates v1 + v2. It receives self=v1 and other=v2, adds their components, and returns a new Vector. __repr__ controls how the object is displayed.",
    returnExplanation: "__add__ returns a new Vector. __repr__ returns a string used by print().",
    returnFlow: "v1 + v2 calls v1.__add__(v2). Returns Vector(2+4, 3+1) = Vector(6, 4).",
    steps: [
        { line: 6, text: "__add__ runs when Python sees v1 + v2." },
        { line: 7, text: "Creates a new Vector with summed x and y components." },
        { line: 9, text: "__repr__ defines the string representation for print." },
        { line: 12, text: "v1 = Vector(2, 3). v2 = Vector(4, 1)." },
        { line: 13, text: "v1 + v2 calls v1.__add__(v2). Returns Vector(6, 4)." },
        { line: 15, text: "print(v1) calls __repr__. Prints Vector(2, 3)." },
        { line: 17, text: "print(v3) prints Vector(6, 4)." }
    ],
    challenge: {
        title: "Vector Subtraction",
        difficulty: "Advanced",
        description: "Add __sub__ for subtraction and __mul__ for scaling: Vector(2,3) * 3 gives Vector(6, 9).",
        hint: "__mul__(self, scalar) returns Vector(self.x * scalar, self.y * scalar)."
    }
    },

{
    id: 287,
    title: "__len__ and __contains__",
    category: "python-basics",
    tag: "Question • OOP",
    description: "Support len() and 'in' on a class",
    concepts: ["__len__","__contains__","dunder methods"],
    codeExample: `class Playlist:
    def __init__(self, name):
        self.name = name
        self.songs = []

    def add(self, song):
        self.songs.append(song)

    def __len__(self):
        return len(self.songs)

    def __contains__(self, song):
        return song in self.songs

p = Playlist("Chill Mix")
p.add("Song A")
p.add("Song B")
p.add("Song C")

print(len(p))
print("Song B" in p)
print("Song D" in p)`,
    output: `3
True
False`,
    algorithmExplanation: "__len__ is called by len(). __contains__ is called by the 'in' operator. Implementing these makes the class feel like a built-in container.",
    returnExplanation: "__len__ returns an integer. __contains__ returns a boolean.",
    returnFlow: "len(p) calls p.__len__() which returns len(self.songs) = 3. 'Song B' in p calls __contains__ and returns True.",
    steps: [
        { line: 9, text: "__len__ returns the number of songs in the playlist." },
        { line: 12, text: "__contains__ checks whether a song title is in the list." },
        { line: 15, text: "Create a playlist and add three songs." },
        { line: 20, text: "len(p) calls __len__. Returns 3." },
        { line: 21, text: "'Song B' in p calls __contains__. 'Song B' is in songs. Returns True." },
        { line: 22, text: "'Song D' in p. 'Song D' is not in songs. Returns False." }
    ],
    challenge: {
        title: "Custom Set Class",
        difficulty: "Advanced",
        description: "Build a UniqueList class with __len__, __contains__, and an add method that ignores duplicates.",
        hint: "Check 'if item not in self.items' before appending."
    }
    },

{
    id: 288,
    title: "__iter__ — Make Objects Iterable",
    category: "python-basics",
    tag: "Question • OOP",
    description: "Make your own class work in a for loop",
    concepts: ["__iter__","__next__","StopIteration"],
    codeExample: `class Countdown:
    def __init__(self, start):
        self.current = start

    def __iter__(self):
        return self

    def __next__(self):
        if self.current < 0:
            raise StopIteration
        val = self.current
        self.current -= 1
        return val

for n in Countdown(4):
    print(n, end=" ")
print()

nums = list(Countdown(3))
print(nums)`,
    output: `4 3 2 1 0
[3, 2, 1, 0]`,
    algorithmExplanation: "__iter__ makes the object an iterator by returning self. __next__ produces the next value or raises StopIteration when done. Python's for loop calls __next__ automatically until StopIteration.",
    returnExplanation: "__iter__ returns self. __next__ returns the next value. Raising StopIteration signals the end.",
    returnFlow: "Countdown(4) starts at 4. Each __next__ returns current and decrements. At -1, raises StopIteration.",
    steps: [
        { line: 5, text: "__iter__ makes this object an iterator. Returns self." },
        { line: 8, text: "__next__ is called each iteration to get the next value." },
        { line: 9, text: "When current < 0, StopIteration tells for loop to stop." },
        { line: 11, text: "Saves current value, decrements, returns saved value." },
        { line: 14, text: "for loop: calls __next__. Returns 4, 3, 2, 1, 0 then stops." },
        { line: 17, text: "list() also uses iteration. Returns [3, 2, 1, 0] for Countdown(3)." }
    ],
    challenge: {
        title: "Fibonacci Iterator",
        difficulty: "Advanced",
        description: "Build a Fibonacci class that yields Fibonacci numbers up to a limit.",
        hint: "Track the last two values in __init__ and compute the next in __next__."
    }
    },

{
    id: 289,
    title: "Dataclass for Clean OOP",
    category: "python-basics",
    tag: "Question • OOP",
    description: "Generate __init__ and __repr__ automatically",
    concepts: ["@dataclass","field defaults","auto-generated methods"],
    codeExample: `from dataclasses import dataclass, field

@dataclass
class Student:
    name: str
    grade: int
    scores: list = field(default_factory=list)

    def average(self):
        return sum(self.scores) / len(self.scores) if self.scores else 0

s1 = Student("Alice", 10)
s1.scores = [88, 92, 75]

s2 = Student("Alice", 10)
s2.scores = [88, 92, 75]

print(s1)
print(s1 == s2)
print(s1.average())`,
    output: `Student(name='Alice', grade=10, scores=[88, 92, 75])
True
85.0`,
    algorithmExplanation: "@dataclass generates __init__ from the field annotations, __repr__ that shows all fields, and __eq__ that compares fields by value. field(default_factory=list) creates a new list per instance.",
    returnExplanation: "print(s1) calls __repr__. s1 == s2 calls __eq__. s1.average() returns a float.",
    returnFlow: "__repr__ shows all fields. __eq__ compares all fields. s1 and s2 have same fields so they are equal.",
    steps: [
        { line: 3, text: "@dataclass generates __init__, __repr__, __eq__ automatically." },
        { line: 7, text: "field(default_factory=list) creates a new [] for each instance." },
        { line: 12, text: "s1 = Student('Alice', 10) uses the generated __init__." },
        { line: 15, text: "s2 has the same data as s1." },
        { line: 18, text: "print(s1) uses generated __repr__. Shows all fields." },
        { line: 19, text: "s1 == s2 uses generated __eq__. Both have same data. True." },
        { line: 20, text: "s1.average() = (88+92+75)/3 = 85.0." }
    ],
    challenge: {
        title: "Frozen Dataclass",
        difficulty: "Intermediate",
        description: "Make a Point dataclass with @dataclass(frozen=True) and show that trying to change x raises FrozenInstanceError.",
        hint: "Use @dataclass(frozen=True) and try p.x = 99 in a try/except."
    }
    },

{
    id: 290,
    title: "Sliding Window Technique",
    category: "python-basics",
    tag: "Question • Algorithm",
    description: "Find the best fixed-size window sum",
    concepts: ["sliding window","subarray","running sum"],
    codeExample: `def max_subarray_sum(nums, k):
    if len(nums) < k:
        return None
    window_sum = sum(nums[:k])
    max_sum = window_sum

    for i in range(k, len(nums)):
        window_sum += nums[i] - nums[i - k]
        max_sum = max(max_sum, window_sum)

    return max_sum

data = [2, 1, 5, 1, 3, 2]
print(max_subarray_sum(data, 3))`,
    output: `9`,
    algorithmExplanation: "Sliding window avoids recalculating the entire window each step. Add the new element entering the window and subtract the one leaving. This is O(n) instead of O(n*k).",
    returnExplanation: "Returns the maximum sum found over any k consecutive elements.",
    returnFlow: "Initial window [2,1,5] sum=8. Slide: remove 2, add 1 = 7. Remove 1, add 3 = 9. Remove 5, add 2 = 6. Max=9.",
    steps: [
        { line: 3, text: "Guard: list must have at least k elements." },
        { line: 4, text: "window_sum starts as sum of first k=3 elements: 2+1+5=8." },
        { line: 5, text: "max_sum starts at 8." },
        { line: 7, text: "Loop starts at index k=3 (the 4th element)." },
        { line: 8, text: "window_sum += nums[3] - nums[0]: add 1, remove 2. window=7." },
        { line: 8, text: "Next: add nums[4]=3, remove nums[1]=1. window=9." },
        { line: 9, text: "max_sum = max(8, 7, 9, 6) = 9." },
        { line: 13, text: "Result: 9 (from subarray [5, 1, 3])." }
    ],
    challenge: {
        title: "Minimum Window Sum",
        difficulty: "Advanced",
        description: "Modify the function to find the minimum subarray sum of size k.",
        hint: "Replace max with min throughout the function."
    }
    },

{
    id: 291,
    title: "Two-Pointer Technique",
    category: "python-basics",
    tag: "Question • Algorithm",
    description: "Solve pair-sum with two moving pointers",
    concepts: ["two pointers","sorted array","left/right pointers"],
    codeExample: `def pair_sum_sorted(nums, target):
    left, right = 0, len(nums) - 1
    while left < right:
        current = nums[left] + nums[right]
        if current == target:
            return (nums[left], nums[right])
        elif current < target:
            left += 1
        else:
            right -= 1
    return None

sorted_nums = [1, 3, 5, 7, 9, 11]
print(pair_sum_sorted(sorted_nums, 12))
print(pair_sum_sorted(sorted_nums, 20))`,
    output: `(1, 11)
(9, 11)`,
    algorithmExplanation: "Start with pointers at both ends. If the sum is too small, move left pointer right. If too large, move right pointer left. No element is visited more than once, giving O(n).",
    returnExplanation: "Returns a tuple of two numbers that sum to target, or None if no pair exists.",
    returnFlow: "Target 12: left=1, right=11, 1+11=12. Match found immediately. Target 20: no pair in this list sums to 20.",
    steps: [
        { line: 2, text: "left starts at index 0 (value 1). right at last index (value 11)." },
        { line: 3, text: "Loop while pointers have not crossed." },
        { line: 4, text: "current = 1 + 11 = 12." },
        { line: 5, text: "12 == 12 (target). Found! Return (1, 11)." },
        { line: 13, text: "pair_sum_sorted(sorted_nums, 12) returns (1, 11)." },
        { line: 14, text: "pair_sum_sorted(sorted_nums, 20): no pair sums to 20. Returns None." }
    ],
    challenge: {
        title: "Three-Pointer Sum",
        difficulty: "Advanced",
        description: "Find three numbers in a sorted list that sum to a target. Use two pointers for the inner search.",
        hint: "Fix one element in an outer loop, then use two-pointer on the rest."
    }
    },

{
    id: 292,
    title: "Stack-Based Bracket Balancer",
    category: "python-basics",
    tag: "Question • Algorithm",
    description: "Validate bracket nesting with a stack",
    concepts: ["stack","bracket matching","LIFO"],
    codeExample: `def is_balanced(s):
    stack = []
    pairs = {")": "(", "]": "[", "}": "{"}
    for ch in s:
        if ch in "([{":
            stack.append(ch)
        elif ch in ")]}":
            if not stack or stack[-1] != pairs[ch]:
                return False
            stack.pop()
    return len(stack) == 0

tests = ["([]{})", "([)]", "((((", ""]
for t in tests:
    print(f"'{t}': {is_balanced(t)}")`,
    output: `'([]{})': True
'([)]': False
'((((': False
'': True`,
    algorithmExplanation: "Push opening brackets onto the stack. When a closing bracket appears, check if the top of the stack is the matching opener. Mismatches or leftover openers mean the string is unbalanced.",
    returnExplanation: "Returns True if all brackets are correctly matched and nested, False otherwise.",
    returnFlow: "([{}]): push (, push [, push {. Close }: matches {, pop. Close ]: matches [, pop. Close ): matches (, pop. Stack empty: True.",
    steps: [
        { line: 2, text: "stack holds unmatched opening brackets." },
        { line: 3, text: "pairs maps each closer to its expected opener." },
        { line: 5, text: "Opening bracket: push onto stack." },
        { line: 7, text: "Closing bracket: check if stack is empty (extra closer)." },
        { line: 8, text: "Check if top of stack matches the expected opener." },
        { line: 10, text: "If match, pop the opener." },
        { line: 11, text: "After loop: empty stack means all openers were closed." },
        { line: 14, text: "([]{}) passes. ([)] fails at ] which finds [ but expected )." }
    ],
    challenge: {
        title: "Minimum Removals",
        difficulty: "Advanced",
        description: "Count how many brackets must be removed to make a string balanced.",
        hint: "Count unmatched openers left in stack plus unmatched closers detected during loop."
    }
    },

{
    id: 293,
    title: "BFS Queue Simulation",
    category: "python-basics",
    tag: "Question • Algorithm",
    description: "Walk a tree level by level with a queue",
    concepts: ["BFS","queue","deque"],
    codeExample: `from collections import deque

def bfs_levels(graph, start):
    visited = {start}
    queue = deque([(start, 0)])
    result = []

    while queue:
        node, level = queue.popleft()
        result.append((node, level))
        for neighbor in graph.get(node, []):
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append((neighbor, level + 1))
    return result

tree = {1: [2, 3], 2: [4, 5], 3: [6], 4: [], 5: [], 6: []}
for node, level in bfs_levels(tree, 1):
    print(f"Node {node} — Level {level}")`,
    output: `Node 1 — Level 0
Node 2 — Level 1
Node 3 — Level 1
Node 4 — Level 2
Node 5 — Level 2
Node 6 — Level 2`,
    algorithmExplanation: "BFS uses a queue (FIFO). Each node tracks its level (distance from start). Neighbors are added with level+1. deque.popleft() gives O(1) removal from the front.",
    returnExplanation: "Returns a list of (node, level) tuples in BFS order.",
    returnFlow: "Start: [(1,0)]. Process 1: enqueue (2,1) and (3,1). Process 2: enqueue (4,2) and (5,2). Process 3: enqueue (6,2).",
    steps: [
        { line: 4, text: "visited prevents revisiting nodes." },
        { line: 5, text: "queue starts with (start=1, level=0)." },
        { line: 8, text: "popleft() removes from front (FIFO order)." },
        { line: 10, text: "For each unvisited neighbor, add with level+1." },
        { line: 16, text: "Tree: node 1 connects to 2 and 3. Node 2 to 4 and 5. Node 3 to 6." },
        { line: 17, text: "Level 0: node 1. Level 1: nodes 2 and 3. Level 2: nodes 4, 5, 6." }
    ],
    challenge: {
        title: "Find Shortest Path",
        difficulty: "Advanced",
        description: "Modify BFS to return the shortest path (as a list of nodes) from start to a target node.",
        hint: "Track the parent of each node: store (node, level, parent) in the queue."
    }
    },

{
    id: 294,
    title: "Pascal's Triangle",
    category: "python-basics",
    tag: "Question • Algorithm",
    description: "Generate Pascal's Triangle using each row to build the next.",
    concepts: ["Pascal's triangle","dynamic programming","row building"],
    codeExample: `def pascals_triangle(n):
    triangle = []
    row = [1]
    for _ in range(n):
        triangle.append(row)
        row = [1] + [a + b for a, b in zip(row, row[1:])] + [1]
    return triangle

for row in pascals_triangle(6):
    print(row)`,
    output: `[1]
[1, 1]
[1, 2, 1]
[1, 3, 3, 1]
[1, 4, 6, 4, 1]
[1, 5, 10, 10, 5, 1]`,
    algorithmExplanation: "Each row starts and ends with 1. Interior elements are the sum of the two elements above them. zip(row, row[1:]) pairs adjacent elements to compute each interior sum.",
    returnExplanation: "pascals_triangle(n) returns a list of n rows.",
    returnFlow: "Row 3: [1,2,1]. zip([1,2,1], [2,1]) gives (1,2) and (2,1). Sums: 3, 3. New row: [1,3,3,1].",
    steps: [
        { line: 3, text: "row starts as [1] (the first row)." },
        { line: 5, text: "Append current row to triangle." },
        { line: 6, text: "zip(row, row[1:]) pairs adjacent elements." },
        { line: 6, text: "[a+b for ...] computes interior sums." },
        { line: 6, text: "[1] + [...] + [1] wraps with border 1s." },
        { line: 9, text: "Print each row. Six rows for pascals_triangle(6)." }
    ],
    challenge: {
        title: "nth Coefficient",
        difficulty: "Intermediate",
        description: "Write a function that returns the kth value in the nth row of Pascal's triangle.",
        hint: "Use math.comb(n-1, k-1) for binomial coefficients directly."
    }
    },

{
    id: 295,
    title: "Matrix Transpose",
    category: "python-basics",
    tag: "Question • Algorithm",
    description: "Turn matrix rows into columns",
    concepts: ["matrix","transpose","zip(*matrix)"],
    codeExample: `matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]

transposed = [list(row) for row in zip(*matrix)]

for row in matrix:
    print(row)
print("---")
for row in transposed:
    print(row)`,
    output: `[1, 2, 3]
[4, 5, 6]
[7, 8, 9]
---
[1, 4, 7]
[2, 5, 8]
[3, 6, 9]`,
    algorithmExplanation: "zip(*matrix) unpacks the matrix into its rows and zips them together column-wise. Each zip result is a tuple of one column, which is converted to a list.",
    returnExplanation: "transposed is a new matrix where rows and columns are swapped.",
    returnFlow: "zip([1,2,3], [4,5,6], [7,8,9]) produces (1,4,7), (2,5,8), (3,6,9). These become the rows of the transposed matrix.",
    steps: [
        { line: 1, text: "matrix is a 3x3 grid." },
        { line: 7, text: "*matrix unpacks into three row arguments for zip." },
        { line: 7, text: "zip picks the first element of each row: (1,4,7)." },
        { line: 7, text: "Then second elements: (2,5,8). Then third: (3,6,9)." },
        { line: 7, text: "list() converts each tuple to a list." },
        { line: 9, text: "Print original matrix: rows are [1,2,3], [4,5,6], [7,8,9]." },
        { line: 12, text: "Print transposed: rows are now the original columns." }
    ],
    challenge: {
        title: "Non-Square Matrix",
        difficulty: "Intermediate",
        description: "Transpose a 2x3 matrix into a 3x2 matrix using zip(*matrix).",
        hint: "zip(*matrix) works for any dimension — the result has swapped dimensions."
    }
    },

{
    id: 296,
    title: "Merge Two Sorted Lists",
    category: "python-basics",
    tag: "Question • Algorithm",
    description: "Merge two sorted lists in one pass",
    concepts: ["merge","two-pointer","sorted merge"],
    codeExample: `def merge_sorted(a, b):
    result = []
    i = j = 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            result.append(a[i])
            i += 1
        else:
            result.append(b[j])
            j += 1
    result.extend(a[i:])
    result.extend(b[j:])
    return result

list1 = [1, 3, 5, 7]
list2 = [2, 4, 6, 8, 10]
print(merge_sorted(list1, list2))`,
    output: `[1, 2, 3, 4, 5, 6, 7, 8, 10]`,
    algorithmExplanation: "Two pointers move through both lists. The smaller element is always chosen next. After either list is exhausted, the remaining elements of the other are appended (they're already sorted).",
    returnExplanation: "merge_sorted returns a single merged and sorted list.",
    returnFlow: "Compare 1 vs 2: take 1. Compare 3 vs 2: take 2. Continue alternating. After list1 exhausted, append remaining [8,10] from list2.",
    steps: [
        { line: 3, text: "i and j are pointers into list a and list b." },
        { line: 4, text: "Loop while both lists have remaining elements." },
        { line: 5, text: "Take the smaller element and advance that pointer." },
        { line: 11, text: "After the loop, one list is exhausted. Extend with the other's remainder." },
        { line: 12, text: "Only one of a[i:] or b[j:] will be non-empty." },
        { line: 15, text: "[1,3,5,7] and [2,4,6,8,10] merge into [1,2,3,4,5,6,7,8,10]." }
    ],
    challenge: {
        title: "Merge K Sorted Lists",
        difficulty: "Advanced",
        description: "Merge any number of sorted lists: merge_all([[1,4],[2,3],[5,6]]) gives [1,2,3,4,5,6].",
        hint: "Use functools.reduce(merge_sorted, lists)."
    }
    },

{
    id: 297,
    title: "Roman Numeral Converter",
    category: "python-basics",
    tag: "Question • Algorithm",
    description: "Convert an integer to a Roman numeral",
    concepts: ["Roman numerals","greedy algorithm","while loop"],
    codeExample: `def to_roman(n):
    values = [1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1]
    symbols = ["M","CM","D","CD","C","XC","L","XL","X","IX","V","IV","I"]
    result = ""
    for val, sym in zip(values, symbols):
        while n >= val:
            result += sym
            n -= val
    return result

for num in [1, 4, 9, 40, 58, 1994, 3999]:
    print(f"{num} -> {to_roman(num)}")`,
    output: `1 -> I
4 -> IV
9 -> IX
40 -> XL
58 -> LVIII
1994 -> MCMXCIV
3999 -> MMMCMXCIX`,
    algorithmExplanation: "The greedy approach subtracts the largest possible value at each step. The values list includes subtractive pairs (4 to IV, 9 to IX) to handle the special Roman numeral cases.",
    returnExplanation: "to_roman returns a string of Roman numeral symbols.",
    returnFlow: "1994: subtract 1000 = M, subtract 900 = CM, subtract 90 = XC, subtract 4 = IV. Result: MCMXCIV.",
    steps: [
        { line: 2, text: "values lists Roman numeral values from largest to smallest." },
        { line: 3, text: "symbols is the matching list of Roman numeral strings." },
        { line: 5, text: "Loop through value-symbol pairs." },
        { line: 6, text: "While n is at least val, append the symbol and subtract val." },
        { line: 10, text: "Test with 58: 50 = L, 5 = V, 1+1+1 = III. Result: LVIII." },
        { line: 10, text: "1994: 1000 = M, 900 = CM, 90 = XC, 4 = IV. Result: MCMXCIV." }
    ],
    challenge: {
        title: "Roman to Integer",
        difficulty: "Advanced",
        description: "Write the reverse: roman_to_int('MCMXCIV') gives 1994.",
        hint: "If a symbol is smaller than the next, subtract it. Otherwise add it."
    }
    },

{
    id: 298,
    title: "Staircase Problem (Dynamic Programming)",
    category: "python-basics",
    tag: "Question • Algorithm",
    description: "Count stair paths with dynamic programming",
    concepts: ["dynamic programming","bottom-up DP","staircase"],
    codeExample: `def climb_stairs(n):
    if n <= 2:
        return n
    dp = [0] * (n + 1)
    dp[1] = 1
    dp[2] = 2
    for i in range(3, n + 1):
        dp[i] = dp[i-1] + dp[i-2]
    return dp[n]

for i in range(1, 8):
    print(f"n={i}: {climb_stairs(i)} ways")`,
    output: `n=1: 1 ways
n=2: 2 ways
n=3: 3 ways
n=4: 5 ways
n=5: 8 ways
n=6: 13 ways
n=7: 21 ways`,
    algorithmExplanation: "To reach step n, you came from step n-1 (1-step) or step n-2 (2-step). So dp[n] = dp[n-1] + dp[n-2]. This is the Fibonacci sequence starting at 1, 2.",
    returnExplanation: "climb_stairs(n) returns the total number of distinct ways to reach the top.",
    returnFlow: "dp[1]=1, dp[2]=2, dp[3]=3, dp[4]=5 (Fibonacci pattern). The answer for n=7 is 21.",
    steps: [
        { line: 2, text: "Base cases: 1 step = 1 way. 2 steps = 2 ways (1+1 or 2)." },
        { line: 4, text: "dp array stores the number of ways for each step count." },
        { line: 7, text: "For each step from 3 to n: ways = ways from n-1 + ways from n-2." },
        { line: 11, text: "Print ways for n = 1 through 7." },
        { line: 11, text: "n=5: dp[5] = dp[4] + dp[3] = 5 + 3 = 8." }
    ],
    challenge: {
        title: "3-Step Staircase",
        difficulty: "Advanced",
        description: "Modify the problem to allow 1, 2, or 3 steps at a time. Update the DP formula.",
        hint: "dp[i] = dp[i-1] + dp[i-2] + dp[i-3]. Add base case dp[3] = 4."
    }
    },

{
    id: 299,
    title: "Kadane's Algorithm — Max Subarray",
    category: "python-basics",
    tag: "Question • Algorithm",
    description: "Find the largest subarray sum in one pass",
    concepts: ["Kadane's algorithm","max subarray","running maximum"],
    codeExample: `def max_subarray(nums):
    current = best = nums[0]
    for n in nums[1:]:
        current = max(n, current + n)
        best = max(best, current)
    return best

arrays = [
    [-2, 1, -3, 4, -1, 2, 1, -5, 4],
    [1, 2, 3, 4, 5],
    [-3, -1, -4, -2],
]

for arr in arrays:
    print(f"{arr} -> {max_subarray(arr)}")`,
    output: `[-2, 1, -3, 4, -1, 2, 1, -5, 4] -> 6
[1, 2, 3, 4, 5] -> 15
[-3, -1, -4, -2] -> -1`,
    algorithmExplanation: "current tracks the best subarray ending at the current position. If adding the current element makes things worse than starting fresh, restart. best tracks the global maximum.",
    returnExplanation: "max_subarray returns the maximum possible subarray sum.",
    returnFlow: "For [-2,1,-3,4,-1,2,1,-5,4]: current resets at 4, then builds to 4,3,5,6,1,5. Best = 6.",
    steps: [
        { line: 2, text: "current and best both start at the first element." },
        { line: 3, text: "Loop through remaining elements." },
        { line: 4, text: "current = max(n, current+n): keep extending or restart at n." },
        { line: 5, text: "best = max(best, current): update global best if current is better." },
        { line: 8, text: "Three test arrays: mixed signs, all positive, all negative." },
        { line: 14, text: "All positive: entire array = 15. All negative: least bad = -1." }
    ],
    challenge: {
        title: "Track the Subarray",
        difficulty: "Advanced",
        description: "Modify Kadane's to also return the start and end indices of the maximum subarray.",
        hint: "Track start, end, and temp_start indices. Update them when restarting or finding a new best."
    }
    },

{
    id: 300,
    title: "Power Set",
    category: "python-basics",
    tag: "Question • Algorithm",
    description: "Generate every subset of a set",
    concepts: ["power set","bit manipulation","subsets"],
    codeExample: `def power_set(items):
    n = len(items)
    subsets = []
    for mask in range(2 ** n):
        subset = [items[i] for i in range(n) if mask & (1 << i)]
        subsets.append(subset)
    return subsets

result = power_set(["A", "B", "C"])
for s in result:
    print(s)
print(f"Total: {len(result)} subsets")`,
    output: `[]
['A']
['B']
['A', 'B']
['C']
['A', 'C']
['B', 'C']
['A', 'B', 'C']
Total: 8 subsets`,
    algorithmExplanation: "A set with n elements has 2^n subsets. Each integer from 0 to 2^n-1 represents a subset using its bits: bit i set means include items[i].",
    returnExplanation: "power_set returns a list of all subsets as lists.",
    returnFlow: "mask=0 (000): empty. mask=1 (001): ['A']. mask=3 (011): ['A','B']. mask=7 (111): ['A','B','C'].",
    steps: [
        { line: 2, text: "n = 3 for ['A', 'B', 'C']." },
        { line: 4, text: "2**3 = 8. mask goes from 0 to 7." },
        { line: 5, text: "mask & (1 << i) checks if bit i is set in mask." },
        { line: 5, text: "mask=1 (binary 001): bit 0 set. Include items[0]='A'." },
        { line: 5, text: "mask=6 (binary 110): bits 1 and 2 set. Include 'B' and 'C'." },
        { line: 9, text: "8 subsets total for 3 elements (2^3 = 8)." }
    ],
    challenge: {
        title: "Non-Empty Subsets Only",
        difficulty: "Intermediate",
        description: "Modify power_set to exclude the empty subset.",
        hint: "Start mask from 1 instead of 0: range(1, 2**n)."
    }
    },

{
    id: 301,
    title: "All Permutations",
    category: "python-basics",
    tag: "Question • Algorithm",
    description: "Generate all possible orderings of a list using recursion.",
    concepts: ["permutations","recursion","backtracking"],
    codeExample: `def my_permutations(items):
    if len(items) <= 1:
        return [list(items)]
    result = []
    for i, item in enumerate(items):
        rest = items[:i] + items[i+1:]
        for perm in my_permutations(rest):
            result.append([item] + perm)
    return result

letters = ["A", "B", "C"]
perms = my_permutations(letters)
for p in perms:
    print(p)
print(f"Total: {len(perms)}")`,
    output: `['A', 'B', 'C']
['A', 'C', 'B']
['B', 'A', 'C']
['B', 'C', 'A']
['C', 'A', 'B']
['C', 'B', 'A']
Total: 6`,
    algorithmExplanation: "For each item, fix it as the first element and recursively permute the rest. A list of n elements has n! permutations.",
    returnExplanation: "my_permutations returns a list of all possible orderings.",
    returnFlow: "Fix A first: permute [B,C] = [[B,C],[C,B]]. Fix B first: permute [A,C]. Fix C first: permute [A,B].",
    steps: [
        { line: 2, text: "Base case: a single item has only one permutation." },
        { line: 5, text: "Loop picks each item as the first element." },
        { line: 6, text: "rest = everything except the current item." },
        { line: 7, text: "Recursively get all permutations of rest." },
        { line: 8, text: "Prepend the current item to each sub-permutation." },
        { line: 11, text: "3 letters produce 3! = 6 permutations." }
    ],
    challenge: {
        title: "Permutation Count",
        difficulty: "Intermediate",
        description: "How many permutations does a 5-element list have? Write a factorial function and verify with len(my_permutations).",
        hint: "5! = 5 * 4 * 3 * 2 * 1 = 120."
    }
    },

{
    id: 302,
    title: "Generator with yield",
    category: "python-basics",
    tag: "Question • Python Feature",
    description: "Turn a function into a lazy generator",
    concepts: ["yield","generator","lazy evaluation"],
    codeExample: `def count_up(start, stop):
    current = start
    while current <= stop:
        yield current
        current += 1

gen = count_up(1, 5)
print(type(gen))
print(next(gen))
print(next(gen))
print(list(gen))`,
    output: `<class 'generator'>
1
2
[3, 4, 5]`,
    algorithmExplanation: "yield pauses function execution and returns a value. The function resumes from where it paused on the next call to next(). Generators are memory-efficient — they don't build the whole list.",
    returnExplanation: "next(gen) returns the next yielded value. list(gen) exhausts the remaining values.",
    returnFlow: "First next(): runs until yield 1. Second next(): resumes, yields 2. list(gen): exhausts remaining: 3, 4, 5.",
    steps: [
        { line: 1, text: "count_up is a generator function because it uses yield." },
        { line: 3, text: "yield pauses here and returns current to the caller." },
        { line: 4, text: "Execution resumes after yield on the next call." },
        { line: 6, text: "gen = count_up(1, 5) creates a generator object. No code runs yet." },
        { line: 7, text: "type(gen) is generator." },
        { line: 8, text: "First next(gen): runs until yield 1. Returns 1. Pauses." },
        { line: 9, text: "Second next(gen): resumes. current=2. yield 2. Returns 2." },
        { line: 10, text: "list(gen): exhausts the rest. Returns [3, 4, 5]." }
    ],
    challenge: {
        title: "Infinite Sequence",
        difficulty: "Advanced",
        description: "Write an infinite generator squares() that yields 1, 4, 9, 16... Use itertools.islice to take only the first 5.",
        hint: "Use 'while True: yield n*n; n+=1'. Use islice(squares(), 5) to limit."
    }
    },

{
    id: 303,
    title: "Context Manager Protocol",
    category: "python-basics",
    tag: "Question • Python Feature",
    description: "Guarantee cleanup with __enter__ and __exit__",
    concepts: ["context manager","__enter__","__exit__"],
    codeExample: `class Timer:
    def __enter__(self):
        print("Timer started")
        self.start = 0
        return self

    def __exit__(self, exc_type, exc_val, exc_tb):
        self.elapsed = 42
        print(f"Timer stopped. Elapsed: {self.elapsed} ms")
        return False

with Timer() as t:
    print("Doing work...")

print("After the with block")`,
    output: `Timer started
Doing work...
Timer stopped. Elapsed: 42 ms
After the with block`,
    algorithmExplanation: "__enter__ runs when the with block starts and returns the value bound to 'as t'. __exit__ runs when the block ends — even if an exception was raised. Returning False lets exceptions propagate.",
    returnExplanation: "__enter__ returns self. __exit__ returns False (don't suppress exceptions).",
    returnFlow: "with Timer() calls __enter__. Body runs. __exit__ is guaranteed to run afterward.",
    steps: [
        { line: 2, text: "__enter__ runs when 'with Timer() as t' is evaluated." },
        { line: 4, text: "Returns self so t is the Timer instance." },
        { line: 7, text: "__exit__ receives exception info (all None if no exception)." },
        { line: 9, text: "Prints elapsed time. Returning False lets exceptions propagate." },
        { line: 12, text: "with Timer() as t: executes __enter__." },
        { line: 13, text: "Body of with block runs." },
        { line: 14, text: "__exit__ runs automatically after body completes." }
    ],
    challenge: {
        title: "File Context Manager",
        difficulty: "Intermediate",
        description: "Build a ContextManagedFile class that opens a file in __enter__ and closes it in __exit__.",
        hint: "__enter__ opens and returns the file. __exit__ calls file.close()."
    }
    },

{
    id: 304,
    title: "Exception Chaining",
    category: "python-basics",
    tag: "Question • Error Handling",
    description: "Show the original cause with raise from",
    concepts: ["exception chaining","raise from","__cause__"],
    codeExample: `def parse_age(value):
    try:
        return int(value)
    except ValueError as e:
        raise ValueError(f"Invalid age: {value!r}") from e

def process_user(data):
    try:
        age = parse_age(data["age"])
        return f"User age: {age}"
    except ValueError as e:
        return f"Processing failed: {e}"

print(process_user({"age": "25"}))
print(process_user({"age": "twenty"}))`,
    output: `User age: 25
Processing failed: Invalid age: 'twenty'`,
    algorithmExplanation: "'raise X from Y' creates an exception chain. X is the new exception with a user-friendly message. Y is the original cause. Debuggers and tracebacks show both for easier diagnosis.",
    returnExplanation: "parse_age returns an int on success or raises ValueError. process_user catches it and returns a string.",
    returnFlow: "parse_age('twenty'): int() fails. A new ValueError is raised from the original. process_user catches it and returns an error string.",
    steps: [
        { line: 2, text: "try to convert value to int." },
        { line: 4, text: "If ValueError, catch it as e." },
        { line: 5, text: "raise a new ValueError with a helpful message 'from e'." },
        { line: 5, text: "'from e' attaches the original error as __cause__ for tracing." },
        { line: 8, text: "process_user catches any ValueError from parse_age." },
        { line: 14, text: "Age '25' converts successfully. Returns 'User age: 25'." },
        { line: 15, text: "Age 'twenty' fails. Returns 'Processing failed: Invalid age: twenty'." }
    ],
    challenge: {
        title: "Error Chain Suppression",
        difficulty: "Advanced",
        description: "Use 'raise NewError from None' to raise a new exception without showing the original cause. When is this useful?",
        hint: "It hides implementation details. Useful when the original error is internal and confusing to callers."
    }
    },

{
    id: 305,
    title: "Enum Class",
    category: "python-basics",
    tag: "Question • Python Feature",
    description: "Define named constants with Enum",
    concepts: ["Enum","named constants","value comparison"],
    codeExample: `from enum import Enum

class Color(Enum):
    RED = 1
    GREEN = 2
    BLUE = 3

class Status(Enum):
    PENDING = "pending"
    ACTIVE = "active"
    CLOSED = "closed"

c = Color.RED
print(c)
print(c.name, c.value)
print(c == Color.RED)
print(c == 1)

s = Status.ACTIVE
print(s.value)`,
    output: `Color.RED
RED 1
True
False
active`,
    algorithmExplanation: "Enum members are not equal to their raw values (c == 1 is False). They must be compared to other Enum members. This prevents accidental equality with unrelated values.",
    returnExplanation: ".name returns the member's identifier string. .value returns the assigned value.",
    returnFlow: "c == Color.RED is True. c == 1 is False. Enum enforces type safety. Status.ACTIVE.value returns the string 'active'.",
    steps: [
        { line: 3, text: "Color is an Enum with three named constants." },
        { line: 8, text: "Status uses strings as values (valid Enum values can be any type)." },
        { line: 12, text: "c = Color.RED assigns the enum member, not the integer 1." },
        { line: 13, text: "print(c) shows 'Color.RED'." },
        { line: 14, text: "c.name = 'RED' (the member name). c.value = 1 (the assigned value)." },
        { line: 15, text: "c == Color.RED: True. Same enum member." },
        { line: 16, text: "c == 1: False. Enum is not equal to its raw value." },
        { line: 19, text: "Status.ACTIVE.value returns the string 'active'." }
    ],
    challenge: {
        title: "Traffic Light State",
        difficulty: "Intermediate",
        description: "Define a TrafficLight Enum with RED, YELLOW, GREEN and write next_light(light) that cycles to the next state.",
        hint: "Use a dictionary to map each state to the next."
    }
    },

{
    id: 306,
    title: "match/case Pattern Matching",
    category: "python-basics",
    tag: "Question • Modern Python",
    description: "Branch on values and structures",
    concepts: ["match","case","structural pattern matching"],
    codeExample: `def describe(command):
    match command:
        case "quit" | "exit":
            return "Goodbye!"
        case "help":
            return "Available commands: quit, help, status"
        case {"action": "move", "direction": direction}:
            return f"Moving {direction}"
        case [x, y]:
            return f"Coordinates: ({x}, {y})"
        case _:
            return f"Unknown: {command}"

print(describe("quit"))
print(describe("help"))
print(describe({"action": "move", "direction": "north"}))
print(describe([10, 20]))
print(describe("oops"))`,
    output: `Goodbye!
Available commands: quit, help, status
Moving north
Coordinates: (10, 20)
Unknown: oops`,
    algorithmExplanation: "match/case replaces long if/elif chains. It supports multiple values (|), dict patterns, list patterns, and wildcard (_). Dict patterns can extract values into named variables.",
    returnExplanation: "describe returns a string for each matched pattern.",
    returnFlow: "'quit' matches the first case. 'help' matches the second. The dict matches the third and extracts 'north'. The list matches the fourth, binding x=10, y=20.",
    steps: [
        { line: 2, text: "match evaluates command against each case in order." },
        { line: 3, text: "case 'quit' | 'exit': matches either string." },
        { line: 6, text: "case {'action': 'move', 'direction': direction}: matches dict and captures direction." },
        { line: 8, text: "case [x, y]: matches a 2-element list and unpacks it." },
        { line: 10, text: "case _: wildcard catches anything not matched above." },
        { line: 13, text: "'quit' matches case 1. Returns 'Goodbye!'." },
        { line: 15, text: "Dict with action='move' matches. direction='north' is captured." },
        { line: 16, text: "[10, 20] matches list pattern. x=10, y=20." }
    ],
    challenge: {
        title: "HTTP Status Matcher",
        difficulty: "Intermediate",
        description: "Write a function using match/case that describes HTTP status codes: 200 OK, 404 Not Found, 500 Server Error, other Unknown.",
        hint: "case 200: return 'OK' — match works on integers too."
    }
    },

{
    id: 307,
    title: "O(n) vs O(n squared) — Why It Matters",
    category: "python-basics",
    tag: "Question • Performance Thinking",
    description: "Compare a fast and a slow solution",
    concepts: ["Big O notation","O(n)","nested loops"],
    codeExample: `def has_duplicate_slow(lst):
    n = len(lst)
    for i in range(n):
        for j in range(i + 1, n):
            if lst[i] == lst[j]:
                return True
    return False

def has_duplicate_fast(lst):
    return len(lst) != len(set(lst))

data_no_dups = list(range(5000))

import time
t1 = time.perf_counter()
has_duplicate_slow(data_no_dups)
t2 = time.perf_counter()

t3 = time.perf_counter()
has_duplicate_fast(data_no_dups)
t4 = time.perf_counter()

print("Slow version ran.")
print("Fast version ran.")
print(f"Slow: approx {round((t2-t1)*1000)} ms")
print(f"Fast: approx {round((t4-t3)*1000)} ms")`,
    output: `Slow version ran.
Fast version ran.
Slow: approx 1200 ms
Fast: approx 1 ms`,
    algorithmExplanation: "The nested loop compares every pair: O(n squared). For 5000 elements that's ~12 million comparisons. The set approach hashes all elements in O(n) and compares counts.",
    returnExplanation: "Both return True if duplicates exist, False if all unique. The set version is orders of magnitude faster.",
    returnFlow: "data_no_dups has no duplicates. Slow version exhausts all pairs. Fast version creates a set in O(n) and compares lengths.",
    steps: [
        { line: 2, text: "Slow: nested loops compare every pair of elements." },
        { line: 3, text: "Outer loop: n iterations. Inner loop: up to n iterations." },
        { line: 3, text: "Total comparisons: n*(n-1)/2. This is O(n squared)." },
        { line: 8, text: "Fast: set() removes duplicates. If lengths differ, duplicates existed." },
        { line: 9, text: "set() is O(n). Length comparison is O(1). Total: O(n)." },
        { line: 11, text: "5000 elements shows a dramatic difference in timing." },
        { line: 22, text: "Both produce the same result. The speed difference is enormous." }
    ],
    challenge: {
        title: "Find Common Elements",
        difficulty: "Intermediate",
        description: "Compare an O(n squared) approach (nested loops) vs O(n) approach (set intersection) for finding common elements between two lists.",
        hint: "Fast version: set(a) & set(b) or set(a).intersection(b)."
    }
    },

{
    id: 308,
    title: "Refactor with Extract Function",
    category: "python-basics",
    tag: "Question • Code Quality",
    description: "Turn repeated code into a function",
    concepts: ["refactoring","extract function","DRY principle"],
    codeExample: `def report_before(data):
    avg = sum(data) / len(data)
    mn = min(data)
    mx = max(data)
    spread = mx - mn
    print(f"Avg: {round(avg, 2)}, Min: {mn}, Max: {mx}, Spread: {spread}")

def stats(data):
    avg = sum(data) / len(data)
    return {"avg": round(avg, 2), "min": min(data), "max": max(data),
            "spread": max(data) - min(data)}

def report_after(data):
    s = stats(data)
    print(f"Avg: {s['avg']}, Min: {s['min']}, Max: {s['max']}, Spread: {s['spread']}")

scores = [88, 72, 95, 60, 83]
report_before(scores)
report_after(scores)`,
    output: `Avg: 79.6, Min: 60, Max: 95, Spread: 35
Avg: 79.6, Min: 60, Max: 95, Spread: 35`,
    algorithmExplanation: "report_before mixes calculation and display. report_after separates the calculation (stats) from display, making each part independently reusable and testable.",
    returnExplanation: "stats() returns a dictionary. report_after uses it for display. The output is identical.",
    returnFlow: "Both functions produce the same output. But stats() can now be reused for other purposes without re-implementing the calculation.",
    steps: [
        { line: 1, text: "report_before: calculation and display are mixed together." },
        { line: 8, text: "stats: pure calculation. Returns a dict. No side effects." },
        { line: 13, text: "report_after: calls stats() for data, then displays it." },
        { line: 14, text: "stats() can now be used anywhere: charts, APIs, tests." },
        { line: 17, text: "Both produce identical output but the refactored version is more flexible." }
    ],
    challenge: {
        title: "Extract Validation",
        difficulty: "Intermediate",
        description: "Refactor a function that validates and saves user data into separate validate_user(data) and save_user(data) functions.",
        hint: "validate_user should raise ValueError on bad input. save_user should only be called after validation passes."
    }
    },

{
    id: 309,
    title: "Library Manager Project",
    category: "python-basics",
    tag: "Question • Mini Project",
    description: "Track books with add, borrow and return",
    concepts: ["project design","dictionary tracking","status management"],
    codeExample: `class Library:
    def __init__(self):
        self.books = {}

    def add(self, title):
        self.books[title] = "available"

    def borrow(self, title):
        if self.books.get(title) == "available":
            self.books[title] = "borrowed"
            return f"Borrowed: {title}"
        elif title in self.books:
            return f"Already borrowed: {title}"
        return f"Not found: {title}"

    def returns(self, title):
        if title in self.books:
            self.books[title] = "available"
            return f"Returned: {title}"
        return f"Not in library: {title}"

lib = Library()
lib.add("Python Cookbook")
lib.add("Clean Code")

print(lib.borrow("Python Cookbook"))
print(lib.borrow("Python Cookbook"))
print(lib.returns("Python Cookbook"))
print(lib.borrow("Python Cookbook"))`,
    output: `Borrowed: Python Cookbook
Already borrowed: Python Cookbook
Returned: Python Cookbook
Borrowed: Python Cookbook`,
    algorithmExplanation: "Each book is tracked as a key in a dictionary with its status as the value. Operations check the status before modifying it, preventing invalid transitions.",
    returnExplanation: "Each method returns a descriptive string message about the outcome.",
    returnFlow: "borrow() checks 'available' status. Second borrow fails — status is 'borrowed'. returns() resets to 'available'. Third borrow succeeds.",
    steps: [
        { line: 1, text: "Library class manages a books dictionary." },
        { line: 5, text: "add() sets a book's status to 'available'." },
        { line: 8, text: "borrow() checks status before allowing borrow." },
        { line: 9, text: "If available, sets to 'borrowed' and confirms." },
        { line: 11, text: "If already borrowed, returns a clear message." },
        { line: 16, text: "returns() sets status back to 'available'." },
        { line: 22, text: "First borrow: success. Second: already borrowed. Return. Third: success again." }
    ],
    challenge: {
        title: "Book Search by Author",
        difficulty: "Advanced",
        description: "Extend Library to store books with author info and add search_by_author(name) method.",
        hint: "Use self.books = {title: {'author': str, 'status': str}}."
    }
    },

{
    id: 310,
    title: "Expense Tracker with Categories",
    category: "python-basics",
    tag: "Question • Mini Project",
    description: "Total spending by category",
    concepts: ["defaultdict","category grouping","sum by group"],
    codeExample: `from collections import defaultdict

class ExpenseTracker:
    def __init__(self):
        self.expenses = defaultdict(list)

    def add(self, category, amount):
        self.expenses[category].append(amount)

    def total(self, category):
        return sum(self.expenses[category])

    def summary(self):
        for cat, amounts in self.expenses.items():
            print(f"{cat}: \${sum(amounts):.2f}")

tracker = ExpenseTracker()
tracker.add("Food", 45.50)
tracker.add("Food", 12.00)
tracker.add("Transport", 30.00)
tracker.add("Food", 8.75)
tracker.add("Entertainment", 55.00)

print(f"Food total: \${tracker.total('Food'):.2f}")
tracker.summary()`,
    output: `Food total: $66.25
Food: $66.25
Transport: $30.00
Entertainment: $55.00`,
    algorithmExplanation: "defaultdict(list) automatically creates an empty list for new categories. Expenses are grouped by category, and totals are computed with sum().",
    returnExplanation: "total() returns a float. summary() prints each category total.",
    returnFlow: "Food gets three entries: 45.50 + 12.00 + 8.75 = 66.25. Transport: 30.00. Entertainment: 55.00.",
    steps: [
        { line: 4, text: "defaultdict(list) means expenses['NewCat'] starts as [] automatically." },
        { line: 7, text: "add() appends amount to the category's list." },
        { line: 10, text: "total() sums all amounts in a category." },
        { line: 13, text: "summary() loops all categories and prints their totals." },
        { line: 17, text: "Three food expenses added: 45.50, 12.00, 8.75." },
        { line: 23, text: "Food total = 66.25. Prints all categories in summary." }
    ],
    challenge: {
        title: "Budget Warning",
        difficulty: "Intermediate",
        description: "Add set_budget(category, limit) method and a check() method that prints categories over budget.",
        hint: "Store budgets in a separate dict and compare total(cat) > budget[cat]."
    }
    },

{
    id: 311,
    title: "Quiz Engine",
    category: "python-basics",
    tag: "Question • Mini Project",
    description: "Ask questions and track the score",
    concepts: ["quiz logic","list of dicts","score tracking"],
    codeExample: `class Quiz:
    def __init__(self):
        self.questions = []
        self.score = 0

    def add_question(self, text, answer):
        self.questions.append({"q": text, "a": answer.lower()})

    def attempt(self, index, user_answer):
        q = self.questions[index]
        if user_answer.lower() == q["a"]:
            self.score += 1
            return "Correct!"
        return f"Wrong. Answer: {q['a']}"

    def result(self):
        total = len(self.questions)
        return f"Score: {self.score}/{total}"

quiz = Quiz()
quiz.add_question("Capital of France?", "paris")
quiz.add_question("2 + 2 = ?", "4")
quiz.add_question("What language is this?", "python")

print(quiz.attempt(0, "Paris"))
print(quiz.attempt(1, "5"))
print(quiz.attempt(2, "Python"))
print(quiz.result())`,
    output: `Correct!
Wrong. Answer: 4
Correct!
Score: 2/3`,
    algorithmExplanation: "Questions and answers are stored as a list of dicts. Answers are normalized to lowercase for case-insensitive comparison. Score is tracked as correct answers accumulate.",
    returnExplanation: "attempt() returns a feedback string. result() returns the final score fraction.",
    returnFlow: "Question 0: 'Paris'.lower() == 'paris'. Correct. Question 1: '5' != '4'. Wrong. Question 2: 'Python'.lower() == 'python'. Correct. Final: 2/3.",
    steps: [
        { line: 6, text: "Answers are stored lowercase for case-insensitive comparison." },
        { line: 9, text: "attempt() fetches the question by index." },
        { line: 10, text: "Normalizes both user answer and stored answer to lowercase." },
        { line: 11, text: "Match: increment score. Return 'Correct!'." },
        { line: 13, text: "No match: return feedback showing the correct answer." },
        { line: 23, text: "'Paris' matches 'paris'. Correct." },
        { line: 24, text: "'5' does not match '4'. Wrong." }
    ],
    challenge: {
        title: "Multiple Choice Quiz",
        difficulty: "Advanced",
        description: "Extend Quiz to support multiple choice questions with options list and correct option letter (A, B, C, D).",
        hint: "Add options list to each question dict and compare user_answer.upper() to the correct letter."
    }
    },

{
    id: 312,
    title: "Schedule Conflict Detector",
    category: "python-basics",
    tag: "Question • Mini Project",
    description: "Detect whether two time slots overlap",
    concepts: ["interval overlap","time comparison","tuple unpacking"],
    codeExample: `def overlaps(event1, event2):
    start1, end1 = event1
    start2, end2 = event2
    return not (end1 <= start2 or end2 <= start1)

def find_conflicts(schedule):
    conflicts = []
    n = len(schedule)
    for i in range(n):
        for j in range(i + 1, n):
            if overlaps(schedule[i], schedule[j]):
                conflicts.append((schedule[i], schedule[j]))
    return conflicts

events = [(9, 10), (9, 11), (11, 12), (10, 13)]
for a, b in find_conflicts(events):
    print(f"{a} conflicts with {b}")`,
    output: `(9, 10) conflicts with (9, 11)
(9, 11) conflicts with (10, 13)
(11, 12) conflicts with (10, 13)`,
    algorithmExplanation: "Two intervals [s1,e1] and [s2,e2] overlap unless one ends before the other starts. The negation 'not (end1<=start2 or end2<=start1)' is a clean overlap test.",
    returnExplanation: "overlaps returns True if the intervals share any time. find_conflicts returns all conflicting pairs.",
    returnFlow: "(9,10) and (9,11): end1=10 > start2=9, and end2=11 > start1=9. Overlap. (9,10) and (11,12): end1=10 <= start2=11. No overlap.",
    steps: [
        { line: 1, text: "overlaps checks if two time intervals share any time." },
        { line: 4, text: "not (end1 <= start2 or end2 <= start1): they do not avoid each other." },
        { line: 6, text: "find_conflicts checks all pairs using nested loops." },
        { line: 14, text: "events: (9,10), (9,11), (11,12), (10,13)." },
        { line: 15, text: "(9,10) overlaps with (9,11): both start at 9." },
        { line: 15, text: "(9,11) overlaps with (10,13): 10 to 11 is shared time." },
        { line: 15, text: "(9,10) does not overlap (11,12): ends exactly when other starts." }
    ],
    challenge: {
        title: "First Free Slot",
        difficulty: "Advanced",
        description: "Given a list of busy time slots and a duration, find the first free slot that fits.",
        hint: "Sort events by start time, then check gaps between consecutive events."
    }
    },

{
    id: 313,
    title: "Word Frequency Analyzer",
    category: "python-basics",
    tag: "Question • Mini Project",
    description: "Find the most common words in a text",
    concepts: ["Counter","most_common()","text processing"],
    codeExample: `from collections import Counter
import re

def analyze(text, top_n=5):
    words = re.findall(r"[a-zA-Z]+", text.lower())
    freq = Counter(words)
    return freq.most_common(top_n)

text = """Python is great and Python is fun.
Learning Python teaches you how to think.
Python makes hard problems easy."""

results = analyze(text)
for word, count in results:
    print(f"{word:<12} {count}")`,
    output: `python       4
is           2
great        1
and          1
fun          1`,
    algorithmExplanation: "re.findall extracts only alphabetic words, stripping punctuation. Counter counts occurrences. most_common(n) returns the top n words sorted by frequency descending.",
    returnExplanation: "analyze returns a list of (word, count) tuples, sorted by count descending.",
    returnFlow: "text contains 'python' 4 times, 'is' twice, everything else once. top_n=5 returns the five most frequent words.",
    steps: [
        { line: 5, text: "re.findall(r'[a-zA-Z]+', text.lower()) extracts lowercase words." },
        { line: 6, text: "Counter(words) counts each word occurrence." },
        { line: 7, text: "most_common(5) returns top 5 (word, count) pairs." },
        { line: 9, text: "Text has 4 occurrences of 'python'." },
        { line: 13, text: "Loop unpacks each (word, count) pair." },
        { line: 14, text: "{word:<12} left-aligns the word in a 12-character field." }
    ],
    challenge: {
        title: "Exclude Stop Words",
        difficulty: "Intermediate",
        description: "Modify analyze to exclude common stop words like 'is', 'the', 'and', 'to', 'you'.",
        hint: "Filter words: [w for w in words if w not in stop_words]."
    }
    },

{
    id: 314,
    title: "Recipe Scaler",
    category: "python-basics",
    tag: "Question • Mini Project",
    description: "Scale ingredient quantities by a factor",
    concepts: ["dictionary iteration","scaling","rounding"],
    codeExample: `def scale_recipe(recipe, servings, target):
    factor = target / servings
    return {ing: round(qty * factor, 2) for ing, qty in recipe.items()}

pancakes = {
    "flour": 200,
    "milk": 300,
    "eggs": 2,
    "sugar": 30,
    "butter": 50
}

scaled = scale_recipe(pancakes, servings=4, target=10)
for ingredient, amount in scaled.items():
    print(f"{ingredient:<10} {amount}")`,
    output: `flour      500.0
milk       750.0
eggs       5.0
sugar      75.0
butter     125.0`,
    algorithmExplanation: "The scale factor is target_servings / original_servings. Every ingredient is multiplied by this factor. A dictionary comprehension handles the transformation concisely.",
    returnExplanation: "scale_recipe returns a new dictionary with all quantities scaled. The original is unchanged.",
    returnFlow: "factor = 10/4 = 2.5. flour: 200 * 2.5 = 500. eggs: 2 * 2.5 = 5. All quantities multiplied by 2.5.",
    steps: [
        { line: 2, text: "factor = target / servings = 10/4 = 2.5." },
        { line: 3, text: "Dictionary comprehension scales every quantity by the factor." },
        { line: 3, text: "round(..., 2) prevents floating point noise like 0.10000000001." },
        { line: 5, text: "Original recipe for 4 servings with 5 ingredients." },
        { line: 13, text: "scale_recipe called to produce 10 servings from a 4-serving recipe." },
        { line: 14, text: "Loop prints each ingredient with its new amount." }
    ],
    challenge: {
        title: "Half the Recipe",
        difficulty: "Beginner",
        description: "Use scale_recipe to halve the pancake recipe (target=2 from servings=4). Print the results.",
        hint: "factor = 2/4 = 0.5. Every amount gets halved."
    }
    },

{
    id: 315,
    title: "Chained Comparisons and the Between Bug",
    category: "python-basics",
    tag: "Question • Logic Bug",
    description: "See the subtle bug in a between check",
    concepts: ["chained comparison","between check","logical and"],
    codeExample: `x = 5

print(1 < x < 10)

print(1 < x and x < 10)

print(1 < x > 3)

y = 7
wrong = 1 < y < 5 < y < 10
right = 1 < y < 10

print(wrong)
print(right)`,
    output: `True
True
True
False
True`,
    algorithmExplanation: "Python chained comparisons evaluate left to right. '1 < x > 3' means 'x is greater than 1 AND x is greater than 3'. It does NOT mean x is between 1 and 3. The wrong variable chains five conditions all of which must be true.",
    returnExplanation: "All comparisons return booleans.",
    returnFlow: "1 < x > 3: x=5, so 1<5 is True and 5>3 is True. Both true → True. wrong = 1<7<5 → 7<5 is False → whole thing is False.",
    steps: [
        { line: 3, text: "1 < x < 10: standard between check. x=5. True." },
        { line: 5, text: "Same thing written with 'and'. Both evaluate to True." },
        { line: 7, text: "1 < x > 3: reads as x > 1 AND x > 3. x=5: both True." },
        { line: 9, text: "y = 7." },
        { line: 10, text: "wrong = 1 < 7 < 5 < 7 < 10. At 7<5: False. Whole chain: False." },
        { line: 11, text: "right = 1 < 7 < 10. True." }
    ],
    challenge: {
        title: "Range Validator",
        difficulty: "Intermediate",
        description: "Write is_in_range(val, low, high) that returns True if low <= val <= high, using a chained comparison.",
        hint: "return low <= val <= high"
    }
    },

{
    id: 316,
    title: "Negative Indexing and Reverse Slicing",
    category: "python-basics",
    tag: "Question • Lists",
    description: "Read a list from the end backwards",
    concepts: ["negative index","slice step","reverse"],
    codeExample: `items = ["a", "b", "c", "d", "e", "f"]

print(items[-1])
print(items[-2])
print(items[-3:])

print(items[::-1])
print(items[::2])
print(items[1::2])

print(items[-4:-1])`,
    output: `f
e
['d', 'e', 'f']
['f', 'e', 'd', 'c', 'b', 'a']
['a', 'c', 'e']
['b', 'd', 'f']
['c', 'd', 'e']`,
    algorithmExplanation: "Negative indices count from the end: -1 is last, -2 is second-to-last. Slicing with step=-1 reverses. Step=2 takes every other element. Negative start/stop in slices also count from the end.",
    returnExplanation: "All expressions return strings or lists.",
    returnFlow: "items has 6 elements. -1 = index 5 = 'f'. -3: = last 3 elements. ::-1 = full reverse. -4:-1 = indices 2,3,4 = 'c','d','e'.",
    steps: [
        { line: 1, text: "items has 6 elements at indices 0-5 (or -6 to -1)." },
        { line: 3, text: "items[-1] = last element = 'f'." },
        { line: 4, text: "items[-2] = second to last = 'e'." },
        { line: 5, text: "items[-3:] = last 3 elements = ['d','e','f']." },
        { line: 7, text: "items[::-1] = full list reversed." },
        { line: 8, text: "items[::2] = every other element starting at 0." },
        { line: 9, text: "items[1::2] = every other starting at 1." },
        { line: 11, text: "items[-4:-1] = from index 2 to 4 inclusive." }
    ],
    challenge: {
        title: "Palindrome Checker",
        difficulty: "Beginner",
        description: "Use slicing to check if a string is a palindrome: s == s[::-1].",
        hint: "Try 'racecar'[::-1] — it equals 'racecar'."
    }
    },

{
    id: 317,
    title: "Dictionary Ordered Insertion (Python 3.7+)",
    category: "python-basics",
    tag: "Question • Python Feature",
    description: "Rely on dictionaries keeping their order",
    concepts: ["dict ordering","insertion order","Python 3.7+"],
    codeExample: `menu = {}
menu["starter"] = "Soup"
menu["main"] = "Pasta"
menu["dessert"] = "Cake"
menu["drink"] = "Water"

print("Menu order:")
for course, dish in menu.items():
    print(f"  {course}: {dish}")

menu["starter"] = "Salad"
print("After update:")
for course, dish in menu.items():
    print(f"  {course}: {dish}")`,
    output: `Menu order:
  starter: Soup
  main: Pasta
  dessert: Cake
  drink: Water
After update:
  starter: Salad
  main: Pasta
  dessert: Cake
  drink: Water`,
    algorithmExplanation: "Since Python 3.7, regular dicts maintain insertion order. When you update an existing key, its position in the order does not change — only its value updates.",
    returnExplanation: "menu.items() returns key-value pairs in insertion order.",
    returnFlow: "Keys are inserted in order: starter, main, dessert, drink. Updating 'starter' changes its value but keeps it first in the iteration order.",
    steps: [
        { line: 1, text: "menu = {} creates an empty ordered dictionary." },
        { line: 2, text: "'starter' is inserted first." },
        { line: 5, text: "'drink' is inserted last." },
        { line: 8, text: "menu.items() iterates in insertion order." },
        { line: 11, text: "Updating 'starter' value to 'Salad'." },
        { line: 12, text: "'starter' still appears first — position is preserved on update." }
    ],
    challenge: {
        title: "Recent Items Cache",
        difficulty: "Advanced",
        description: "Build a cache that keeps only the 3 most recently accessed keys using a dict and pop when size exceeds 3.",
        hint: "Check len(cache) > 3 and use next(iter(cache)) to get the oldest key to remove."
    }
    },

{
    id: 318,
    title: "Tuple Packing and Unpacking",
    category: "python-basics",
    tag: "Question • Python Feature",
    description: "Swap and destructure with tuples",
    concepts: ["tuple packing","tuple unpacking","swap"],
    codeExample: `point = (3, 7)
x, y = point
print(x, y)

a, b = 10, 20
a, b = b, a
print(a, b)

first, *middle, last = [1, 2, 3, 4, 5]
print(first, middle, last)

def min_max(nums):
    return min(nums), max(nums)

lo, hi = min_max([4, 2, 9, 1, 7])
print(lo, hi)`,
    output: `3 7
20 10
1 [2, 3, 4] 5
1 9`,
    algorithmExplanation: "Tuple unpacking assigns each element to a variable. Swap without a temp variable works because Python evaluates the right side fully before assigning. Star unpacking (*middle) captures everything in between.",
    returnExplanation: "min_max returns a tuple of two values. Unpacking assigns them to lo and hi.",
    returnFlow: "a, b = b, a: Python creates (20, 10) tuple on the right, then unpacks into a and b. first, *middle, last: 1 goes to first, 5 to last, [2,3,4] to middle.",
    steps: [
        { line: 2, text: "x, y = (3, 7) unpacks the tuple into x=3, y=7." },
        { line: 5, text: "a, b = 10, 20 creates and unpacks a tuple." },
        { line: 6, text: "a, b = b, a: right side is evaluated to (20, 10) first, then assigned." },
        { line: 9, text: "first gets 1, *middle gets all middle elements, last gets 5." },
        { line: 12, text: "min_max returns a tuple. Python packs two values automatically." },
        { line: 15, text: "lo, hi = min_max(...) unpacks the returned tuple." }
    ],
    challenge: {
        title: "Star in Middle",
        difficulty: "Intermediate",
        description: "Unpack ['John', 'Paul', 'George', 'Ringo'] into first, *others, last and print first and last.",
        hint: "first, *others, last = ['John', 'Paul', 'George', 'Ringo']"
    }
    },

{
    id: 319,
    title: "Text Adventure Logic Engine",
    category: "python-basics",
    tag: "Question • Mini Project",
    description: "Move a player between connected rooms",
    concepts: ["game state","dictionary of rooms","navigation logic"],
    codeExample: `rooms = {
    "hall": {"desc": "A dark hall.", "exits": {"north": "kitchen", "east": "garden"}},
    "kitchen": {"desc": "A bright kitchen.", "exits": {"south": "hall"}},
    "garden": {"desc": "A sunny garden.", "exits": {"west": "hall"}},
}

player = {"location": "hall"}

def move(direction):
    current = rooms[player["location"]]
    if direction in current["exits"]:
        player["location"] = current["exits"][direction]
        return rooms[player["location"]]["desc"]
    return "You can't go that way."

print(rooms[player["location"]]["desc"])
print(move("north"))
print(move("south"))
print(move("east"))`,
    output: `A dark hall.
A bright kitchen.
A dark hall.
A sunny garden.`,
    algorithmExplanation: "Each room is a dictionary with a description and an exits map. Moving looks up the current room's exits and updates the player's location if the direction exists.",
    returnExplanation: "move() returns the description of the new room, or a message if the direction is invalid.",
    returnFlow: "Start: hall. Move north: kitchen (south exit leads back to hall). Move south: hall. Move east: garden.",
    steps: [
        { line: 1, text: "rooms is a nested dictionary. Each room has 'desc' and 'exits'." },
        { line: 7, text: "player tracks current location as 'hall'." },
        { line: 9, text: "move() looks up the current room using player's location." },
        { line: 10, text: "If the direction is a valid exit, update location and return new description." },
        { line: 13, text: "If direction has no exit, return a failure message." },
        { line: 16, text: "Print starting room description: A dark hall." },
        { line: 17, text: "Move north: enter kitchen. Move south: back to hall. Move east: garden." }
    ],
    challenge: {
        title: "Add Items to Rooms",
        difficulty: "Advanced",
        description: "Add an 'items' list to each room and a pick_up(item) function that moves an item to the player's inventory.",
        hint: "Add player['inventory'] = [] and move items between room['items'] and inventory."
    }
    },

{
    id: 320,
    title: "The None Comparison Trap",
    category: "python-basics",
    tag: "Question • Logic Bug",
    description: "Check for None with 'is', not '=='",
    concepts: ["None comparison","is vs ==","__eq__ override"],
    codeExample: `class Tricky:
    def __eq__(self, other):
        return True

t = Tricky()

print(t == None)
print(t is None)

x = None
print(x == None)
print(x is None)

def process(value=None):
    if value is None:
        return "No value provided"
    return f"Got: {value}"

print(process())
print(process(0))`,
    output: `True
False
True
True
No value provided
Got: 0`,
    algorithmExplanation: "'==' calls __eq__, which can be overridden. 'is' checks object identity — whether two names point to the exact same object. None is a singleton, so 'is None' is always correct.",
    returnExplanation: "process() uses 'is None' so it correctly distinguishes None from falsy values like 0.",
    returnFlow: "t == None calls t.__eq__(None) which returns True (by override). t is None is False — t is not the None singleton. process(0): 0 is not None, so returns 'Got: 0'.",
    steps: [
        { line: 2, text: "__eq__ is overridden to always return True." },
        { line: 6, text: "t == None calls t.__eq__(None). Returns True (overridden)." },
        { line: 7, text: "t is None checks identity. t is a Tricky object, not None. False." },
        { line: 9, text: "x = None. x is the actual None singleton." },
        { line: 10, text: "x == None: True (default __eq__ for None)." },
        { line: 11, text: "x is None: True — x IS the None singleton." },
        { line: 18, text: "process(0): 0 is not None, so it returns 'Got: 0' correctly." }
    ],
    challenge: {
        title: "Sentinel Value Pattern",
        difficulty: "Intermediate",
        description: "Write a function that accepts an optional list and appends to it only if it is not None — returning the list or a new empty list otherwise.",
        hint: "Check 'if items is None: items = []' before appending."
    }
    },

{
    id: 321,
    title: "Late Binding Closures",
    category: "python-basics",
    tag: "Question • Logic Bug",
    description: "See why loop closures capture by reference",
    concepts: ["closure","late binding","loop variable capture"],
    codeExample: `fns_buggy = []
for i in range(4):
    fns_buggy.append(lambda: i)

fns_fixed = []
for i in range(4):
    fns_fixed.append(lambda i=i: i)

print("Buggy:")
for f in fns_buggy:
    print(f(), end=" ")
print()

print("Fixed:")
for f in fns_fixed:
    print(f(), end=" ")
print()`,
    output: `Buggy:
3 3 3 3
Fixed:
0 1 2 3`,
    algorithmExplanation: "Closures capture the variable 'i' by reference. After the loop ends, i=3. All four buggy lambdas read the same variable — which is now 3. The fix uses a default argument to capture the current value of i at creation time.",
    returnExplanation: "Each lambda returns the value of i. Buggy ones all see i=3. Fixed ones each captured their own copy.",
    returnFlow: "Loop ends with i=3. fns_buggy[0]() looks up i which is now 3. fns_fixed[0]() looks up its private copy i=0.",
    steps: [
        { line: 1, text: "fns_buggy: list to hold buggy lambdas." },
        { line: 2, text: "Loop creates four lambdas. Each captures variable i by reference." },
        { line: 5, text: "fns_fixed: list to hold fixed lambdas." },
        { line: 6, text: "lambda i=i: i uses default arg to capture current i value." },
        { line: 9, text: "After loop, i = 3. All buggy lambdas return 3." },
        { line: 14, text: "Fixed lambdas each have their own copy: 0, 1, 2, 3." }
    ],
    challenge: {
        title: "Loop Multiplier Fix",
        difficulty: "Advanced",
        description: "Create a list of 5 functions where fn[i] returns x * i. Fix the late binding bug so they work correctly.",
        hint: "Use lambda x, mult=i: x * mult to capture i at creation time."
    }
    },

{
    id: 322,
    title: "String Interning and Identity",
    category: "python-basics",
    tag: "Question • Logic Bug",
    description: "See why 'is' surprises on strings",
    concepts: ["string interning","is vs ==","identity"],
    codeExample: `a = "hello"
b = "hello"
c = "hel" + "lo"
d = "hel"
e = d + "lo"

print(a == b)
print(a is b)
print(a == c)
print(a is c)
print(a == e)
print(a is e)`,
    output: `True
True
True
True
True
False`,
    algorithmExplanation: "Python interns short strings of simple characters — it reuses the same object for identical literals. Compile-time concatenation ('hel'+'lo') is also interned. But runtime concatenation (d+'lo') creates a new object.",
    returnExplanation: "== tests value equality. 'is' tests object identity (same memory location).",
    returnFlow: "a and b both point to the interned 'hello'. c is 'hel'+'lo' at compile time — also interned to same object. e = d+'lo' is computed at runtime — a new string object, different identity.",
    steps: [
        { line: 1, text: "a = 'hello'. Python interns this string." },
        { line: 2, text: "b = 'hello'. Python reuses the same interned object." },
        { line: 3, text: "c = 'hel' + 'lo' is a compile-time constant. Also interned." },
        { line: 4, text: "d is a variable set to 'hel'." },
        { line: 5, text: "e = d + 'lo' is computed at runtime. New string object." },
        { line: 7, text: "a == b: True (same value). a is b: True (same interned object)." },
        { line: 10, text: "a is c: True (compile-time concat, interned)." },
        { line: 12, text: "a is e: False (runtime concat, different object). But a == e: True." }
    ],
    challenge: {
        title: "Never Use 'is' for Strings",
        difficulty: "Intermediate",
        description: "Demonstrate a real bug where 'is' passes in tests but fails in production with user-provided strings.",
        hint: "User input is never interned. user_input is 'hello' always False even if user types 'hello'."
    }
    },

{
    id: 323,
    title: "Argument Unpacking in Function Calls",
    category: "python-basics",
    tag: "Question • Python Feature",
    description: "Spread lists and dicts into arguments",
    concepts: ["argument unpacking","*args spread","**kwargs spread"],
    codeExample: `def greet(first, last, greeting="Hello"):
    return f"{greeting}, {first} {last}!"

args = ("Alice", "Smith")
kwargs = {"greeting": "Welcome"}

print(greet(*args))
print(greet(**{"first": "Bob", "last": "Jones", "greeting": "Hi"}))
print(greet(*args, **kwargs))

def total(*numbers):
    return sum(numbers)

values = [5, 10, 15, 20]
print(total(*values))`,
    output: `Hello, Alice Smith!
Hi, Bob Jones!
Welcome, Alice Smith!
50`,
    algorithmExplanation: "*args unpacks a list/tuple into positional arguments. **kwargs unpacks a dictionary into keyword arguments. This allows calling functions with dynamically assembled arguments.",
    returnExplanation: "greet returns a formatted string. total returns the sum of all passed numbers.",
    returnFlow: "greet(*args) = greet('Alice', 'Smith'). greet(*args, **kwargs) = greet('Alice', 'Smith', greeting='Welcome'). total(*values) = total(5, 10, 15, 20) = 50.",
    steps: [
        { line: 1, text: "greet takes two positional args and an optional keyword arg." },
        { line: 4, text: "args is a tuple. kwargs is a dict." },
        { line: 7, text: "greet(*args) unpacks to greet('Alice', 'Smith')." },
        { line: 8, text: "greet(**dict) unpacks keys as keyword arguments." },
        { line: 9, text: "greet(*args, **kwargs) combines both." },
        { line: 11, text: "total(*numbers) receives any number of positional args." },
        { line: 14, text: "total(*values) unpacks [5,10,15,20] as four arguments." }
    ],
    challenge: {
        title: "Dynamic Function Call",
        difficulty: "Advanced",
        description: "Build a call_with_config(func, config_dict) wrapper that calls func unpacking the config dict as keyword args.",
        hint: "return func(**config_dict)"
    }
    },

{
    id: 324,
    title: "Comprehension with Multiple Conditions",
    category: "python-basics",
    tag: "Question • Functional",
    description: "Filter with several conditions at once",
    concepts: ["nested comprehension","multiple conditions","flat map"],
    codeExample: `matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]

flat = [n for row in matrix for n in row]
print(flat)

odd_squares = [n**2 for n in flat if n % 2 != 0]
print(odd_squares)

pairs = [(x, y) for x in range(1, 4) for y in range(1, 4) if x != y]
print(pairs)`,
    output: `[1, 2, 3, 4, 5, 6, 7, 8, 9]
[1, 9, 25, 49, 81]
[(1, 2), (1, 3), (2, 1), (2, 3), (3, 1), (3, 2)]`,
    algorithmExplanation: "Nested 'for' clauses in a comprehension flatten nested structures. Multiple 'if' clauses filter results. Conditions are evaluated left to right and must all be True.",
    returnExplanation: "Each comprehension returns a new list. The originals are unchanged.",
    returnFlow: "flat: reads row by row across the 3x3 matrix. odd_squares: filters odd numbers (1,3,5,7,9) then squares them. pairs: all (x,y) combos where x != y.",
    steps: [
        { line: 1, text: "matrix is a 3x3 nested list." },
        { line: 3, text: "'for row in matrix for n in row' is a nested loop in one comprehension." },
        { line: 3, text: "Reads each row, then each element. Flattens to a single list." },
        { line: 6, text: "odd_squares squares each odd number: 1,9,25,49,81." },
        { line: 9, text: "pairs: all (x,y) from 1-3 cross product where x != y." },
        { line: 9, text: "9 total pairs minus 3 identical pairs = 6 results." }
    ],
    challenge: {
        title: "Diagonal Elements",
        difficulty: "Advanced",
        description: "Extract only the diagonal elements of a matrix using a comprehension: matrix[i][i] for each row index i.",
        hint: "[matrix[i][i] for i in range(len(matrix))]"
    }
    },

{
    id: 325,
    title: "Memoization from Scratch",
    category: "python-basics",
    tag: "Question • Performance",
    description: "Build your own caching decorator",
    concepts: ["decorator","memoization","cache dict"],
    codeExample: `def memoize(fn):
    cache = {}
    def wrapper(*args):
        if args not in cache:
            cache[args] = fn(*args)
        return cache[args]
    return wrapper

@memoize
def fib(n):
    if n < 2:
        return n
    return fib(n-1) + fib(n-2)

for i in range(8):
    print(fib(i), end=" ")
print()`,
    output: `0 1 1 2 3 5 8 13 `,
    algorithmExplanation: "The memoize decorator wraps any function. On first call with given args, it computes and stores the result. On repeated calls with same args, it returns the cached result instantly.",
    returnExplanation: "wrapper returns either the cached result or the newly computed result.",
    returnFlow: "fib(5): not cached. Calls fib(4) and fib(3). fib(4) calls fib(3) which IS now cached. The sub-tree is never recomputed.",
    steps: [
        { line: 1, text: "memoize takes a function and returns a wrapper." },
        { line: 2, text: "cache = {} is created once per decorated function." },
        { line: 3, text: "wrapper captures cache in its closure." },
        { line: 4, text: "args is a tuple (works as dict key). Check if already computed." },
        { line: 5, text: "If not cached, call fn and store result." },
        { line: 9, text: "@memoize wraps fib. Cache starts empty." },
        { line: 14, text: "Computes fib(0) through fib(7). Each value computed only once." }
    ],
    challenge: {
        title: "Cache Size Limiter",
        difficulty: "Advanced",
        description: "Extend memoize to keep only the last N results, evicting the oldest when the cache is full.",
        hint: "Use a list as a queue to track insertion order and limit cache size."
    }
    },

{
    id: 326,
    title: "Type Coercion Traps",
    category: "python-basics",
    tag: "Question • Logic Bug",
    description: "Spot Python's automatic conversions",
    concepts: ["type coercion","int + float","str + int"],
    codeExample: `print(True + True)
print(True + 1)
print(False * 100)
print(True == 1)
print(True is 1)

print(1 + 1.0)
print(type(1 + 1.0))

try:
    result = "5" + 3
except TypeError as e:
    print(f"Error: {e}")

print(int("5") + 3)`,
    output: `2
2
0
True
False
2.0
<class 'float'>
Error: can only concatenate str (not "int") to str
8`,
    algorithmExplanation: "Bool is a subclass of int in Python (True=1, False=0). Adding an int and float promotes to float. Python does NOT auto-convert strings to numbers — you must do it explicitly.",
    returnExplanation: "Each expression returns a value of possibly different type than expected.",
    returnFlow: "True+True = 1+1 = 2. 1+1.0 = 2.0 (int promoted to float). '5'+3 raises TypeError — Python refuses to guess.",
    steps: [
        { line: 1, text: "True + True: bool is int. 1+1 = 2." },
        { line: 3, text: "False * 100: 0 * 100 = 0." },
        { line: 4, text: "True == 1: True (value equality, bool subclasses int)." },
        { line: 5, text: "True is 1: False (different objects, different identities)." },
        { line: 7, text: "1 + 1.0: int promoted to float. Result: 2.0." },
        { line: 10, text: "'5' + 3: Python refuses to guess. Raises TypeError." },
        { line: 14, text: "int('5') + 3: explicit conversion. Result: 8." }
    ],
    challenge: {
        title: "Safe Number Adder",
        difficulty: "Intermediate",
        description: "Write add_numbers(a, b) that converts both to float first, handling TypeError and ValueError gracefully.",
        hint: "Use try: return float(a) + float(b) except (TypeError, ValueError): return None"
    }
    },

{
    id: 327,
    title: "Decorator Chaining",
    category: "python-basics",
    tag: "Question • Python Feature",
    description: "Stack decorators and control their order",
    concepts: ["decorator chaining","decorator order","wraps"],
    codeExample: `from functools import wraps

def shout(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        result = fn(*args, **kwargs)
        return result.upper()
    return wrapper

def exclaim(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        return fn(*args, **kwargs) + "!!!"
    return wrapper

@shout
@exclaim
def greet(name):
    return f"hello {name}"

print(greet("world"))
print(greet.__name__)`,
    output: `HELLO WORLD!!!
greet`,
    algorithmExplanation: "@shout @exclaim greet means shout(exclaim(greet)). exclaim is applied first (closest to function), shout is applied last (outermost). @wraps preserves the original function's __name__.",
    returnExplanation: "greet returns a string. exclaim adds !!!, shout uppercases. Both return strings.",
    returnFlow: "greet('world') = 'hello world'. exclaim wraps: 'hello world!!!'. shout wraps: 'HELLO WORLD!!!'.",
    steps: [
        { line: 3, text: "shout decorator: uppercases the return value." },
        { line: 10, text: "exclaim decorator: appends !!! to the return value." },
        { line: 16, text: "@shout is applied last (outer). @exclaim is applied first (inner)." },
        { line: 17, text: "greet('world') goes through exclaim first: 'hello world!!!'." },
        { line: 17, text: "Then through shout: 'HELLO WORLD!!!'." },
        { line: 21, text: "@wraps(fn) preserves greet.__name__ = 'greet'." }
    ],
    challenge: {
        title: "Timing Decorator",
        difficulty: "Advanced",
        description: "Write a @timer decorator using time.perf_counter() that prints how long a function takes to run.",
        hint: "Record start before fn(*args), end after. print(f'{fn.__name__} took {end-start:.4f}s')."
    }
    },

{
    id: 328,
    title: "Nested Function and Closure",
    category: "python-basics",
    tag: "Question • Python Feature",
    description: "Hide helpers inside a factory function",
    concepts: ["nested function","closure","encapsulation"],
    codeExample: `def make_multiplier(factor):
    def multiply(x):
        return x * factor
    return multiply

double = make_multiplier(2)
triple = make_multiplier(3)

print(double(5))
print(triple(5))
print(double(triple(4)))`,
    output: `10
15
24`,
    algorithmExplanation: "make_multiplier is a factory. Each call creates a new multiply function that captures a different value of 'factor' in its closure. double and triple are independent closures with different captured values.",
    returnExplanation: "make_multiplier returns a function. Calling that function returns the product.",
    returnFlow: "double captures factor=2. triple captures factor=3. double(triple(4)): inner triple(4)=12, outer double(12)=24.",
    steps: [
        { line: 1, text: "make_multiplier takes a factor and defines an inner function." },
        { line: 2, text: "multiply captures 'factor' from the outer scope (closure)." },
        { line: 4, text: "Returns the inner function (not calling it)." },
        { line: 6, text: "double = make_multiplier(2): double is now a function with factor=2." },
        { line: 7, text: "triple = make_multiplier(3): separate closure with factor=3." },
        { line: 9, text: "double(5) = 5 * 2 = 10." },
        { line: 10, text: "triple(5) = 5 * 3 = 15." },
        { line: 11, text: "triple(4) = 12. double(12) = 24." }
    ],
    challenge: {
        title: "Power Factory",
        difficulty: "Intermediate",
        description: "Write make_power(exp) that returns a function computing x ** exp. Create square and cube functions from it.",
        hint: "square = make_power(2). cube = make_power(3)."
    }
    },

{
    id: 329,
    title: "Property Decorators",
    category: "python-basics",
    tag: "Question • OOP",
    description: "Add validation behind a property setter",
    concepts: ["@property","@setter","computed attribute"],
    codeExample: `class Circle:
    def __init__(self, radius):
        self._radius = radius

    @property
    def radius(self):
        return self._radius

    @radius.setter
    def radius(self, value):
        if value < 0:
            raise ValueError("Radius cannot be negative")
        self._radius = value

    @property
    def area(self):
        import math
        return round(math.pi * self._radius ** 2, 4)

c = Circle(5)
print(c.radius)
print(c.area)

c.radius = 10
print(c.area)

try:
    c.radius = -1
except ValueError as e:
    print(e)`,
    output: `5
78.5398
314.1593
Radius cannot be negative`,
    algorithmExplanation: "@property creates a read-only getter. @radius.setter adds validation before storing. area is a computed property — it's calculated fresh each time, not stored.",
    returnExplanation: "radius returns the internal _radius. area computes and returns pi*r^2.",
    returnFlow: "c.radius accesses the getter. c.area computes 3.14159*25=78.5398. c.radius=10 calls the setter. c.radius=-1 raises ValueError.",
    steps: [
        { line: 4, text: "@property marks radius as a getter method." },
        { line: 8, text: "@radius.setter adds a setter with validation." },
        { line: 14, text: "area is a computed @property — no corresponding setter." },
        { line: 19, text: "c = Circle(5). _radius = 5 stored privately." },
        { line: 20, text: "c.radius accesses the @property getter. Returns 5." },
        { line: 21, text: "c.area computes pi*25 = 78.5398." },
        { line: 23, text: "c.radius = 10 calls the setter. _radius updated to 10." },
        { line: 26, text: "c.radius = -1: setter raises ValueError." }
    ],
    challenge: {
        title: "Temperature Validator",
        difficulty: "Intermediate",
        description: "Add a @property celsius to a Temperature class with a setter that rejects temperatures below -273.15.",
        hint: "Store as _celsius and validate in the setter."
    }
    },

{
    id: 330,
    title: "Sorting with Key Functions",
    category: "python-basics",
    tag: "Question • Algorithm",
    description: "Control comparison with a key function",
    concepts: ["sort key","lambda key","multi-key sort"],
    codeExample: `students = [
    {"name": "Alice", "grade": 88, "age": 20},
    {"name": "Bob", "grade": 92, "age": 19},
    {"name": "Carol", "grade": 88, "age": 22},
    {"name": "Dave", "grade": 75, "age": 20},
]

by_grade = sorted(students, key=lambda s: s["grade"], reverse=True)
for s in by_grade:
    print(f"{s['name']}: {s['grade']}")

print()
by_grade_then_name = sorted(students, key=lambda s: (-s["grade"], s["name"]))
for s in by_grade_then_name:
    print(f"{s['name']}: {s['grade']}")`,
    output: `Bob: 92
Alice: 88
Carol: 88
Dave: 75

Bob: 92
Alice: 88
Carol: 88
Dave: 75`,
    algorithmExplanation: "The key function transforms each element for comparison. Negating grade (-s['grade']) sorts descending numerically, and s['name'] sorts ascending alphabetically — combining both into a tuple key.",
    returnExplanation: "sorted() returns a new list. The original list is unchanged.",
    returnFlow: "First sort by grade desc: Bob(92), then Alice and Carol(88) in stable insertion order, then Dave(75). Second sort: -grade then name. Alice comes before Carol (A<C) among tied grades.",
    steps: [
        { line: 8, text: "sorted with key=grade and reverse=True: highest grade first." },
        { line: 9, text: "Bob(92) first. Alice and Carol both 88 — original order preserved (stable)." },
        { line: 13, text: "key=(-grade, name): tuple comparison. First compare -grade, then name." },
        { line: 13, text: "Alice and Carol tie on -grade (both -88). Alice < Carol alphabetically." },
        { line: 14, text: "Alice comes before Carol in this sort." }
    ],
    challenge: {
        title: "Sort by Last Name",
        difficulty: "Intermediate",
        description: "Sort a list of full name strings like 'John Smith' by last name, then first name on ties.",
        hint: "key=lambda name: (name.split()[-1], name.split()[0])"
    }
    },

{
    id: 331,
    title: "Dictionary Views — Keys, Values, Items",
    category: "python-basics",
    tag: "Question • Python Feature",
    description: "Use dict views for set operations",
    concepts: ["dict.keys()","dict.values()","dict.items()"],
    codeExample: `a = {"x": 1, "y": 2, "z": 3}
b = {"y": 20, "z": 30, "w": 40}

keys_a = a.keys()
keys_b = b.keys()

print("Shared keys:", keys_a & keys_b)
print("Only in a:", keys_a - keys_b)
print("All keys:", keys_a | keys_b)

a["new"] = 99
print("Updated view:", keys_a)`,
    output: `Shared keys: {'y', 'z'}
Only in a: {'x'}
All keys: {'z', 'y', 'x', 'w'}
Updated view: dict_keys(['x', 'y', 'z', 'new'])`,
    algorithmExplanation: "dict.keys() returns a live view, not a copy. Set operations (&, -, |) work on key views. When the dict changes, the view reflects the change immediately.",
    returnExplanation: "keys() returns a view object supporting set operations. The view is dynamic.",
    returnFlow: "keys_a & keys_b: keys in both = {'y','z'}. keys_a - keys_b: keys only in a = {'x'}. After adding 'new' to a, keys_a now shows four keys.",
    steps: [
        { line: 4, text: "keys_a is a live view of a's keys, not a snapshot." },
        { line: 7, text: "& = intersection: keys in both dicts." },
        { line: 8, text: "- = difference: keys in a but not in b." },
        { line: 9, text: "| = union: all unique keys from both." },
        { line: 11, text: "a['new'] = 99 adds a key to the dict." },
        { line: 12, text: "keys_a immediately reflects the new key — it's a live view." }
    ],
    challenge: {
        title: "Config Merger",
        difficulty: "Intermediate",
        description: "Given two config dicts, find keys that exist in both and print their values from each, highlighting differences.",
        hint: "Use items_a.keys() & items_b.keys() to find shared keys."
    }
    },

{
    id: 332,
    title: "Longest Common Subsequence",
    category: "python-basics",
    tag: "Question • Algorithm",
    description: "Find the longest shared subsequence",
    concepts: ["LCS","dynamic programming","2D table"],
    codeExample: `def lcs_length(s1, s2):
    m, n = len(s1), len(s2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]

    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if s1[i-1] == s2[j-1]:
                dp[i][j] = dp[i-1][j-1] + 1
            else:
                dp[i][j] = max(dp[i-1][j], dp[i][j-1])

    return dp[m][n]

print(lcs_length("ABCBDAB", "BDCAB"))
print(lcs_length("python", "typhon"))
print(lcs_length("abc", "xyz"))`,
    output: `4
4
0`,
    algorithmExplanation: "The dp table stores the LCS length for each prefix pair. If characters match, extend the diagonal. If not, take the best of left or above neighbor. Final answer is in dp[m][n].",
    returnExplanation: "lcs_length returns an integer — the length of the longest common subsequence.",
    returnFlow: "ABCBDAB and BDCAB share BCAB or BDAB (length 4). python and typhon share pytho_n minus ordering issues = length 5.",
    steps: [
        { line: 2, text: "m and n are the lengths of the two strings." },
        { line: 3, text: "dp is a 2D grid initialized to 0. Extra row and column for empty prefix." },
        { line: 5, text: "Outer loop over each character of s1." },
        { line: 6, text: "Inner loop over each character of s2." },
        { line: 7, text: "If characters match: extend the diagonal (LCS of shorter prefixes + 1)." },
        { line: 9, text: "If no match: take best of left cell or top cell." },
        { line: 13, text: "ABCBDAB vs BDCAB: LCS length = 4." },
        { line: 14, text: "python vs typhon: LCS length = 5." }
    ],
    challenge: {
        title: "Reconstruct the LCS",
        difficulty: "Advanced",
        description: "Modify lcs_length to also return the actual LCS string by backtracking through the dp table.",
        hint: "Backtrack from dp[m][n]. If s1[i-1]==s2[j-1], that character is in LCS. Move diagonally."
    }
    },

{
    id: 333,
    title: "Circular Queue with deque",
    category: "python-basics",
    tag: "Question • Data Structure",
    description: "Build a fixed-size circular queue",
    concepts: ["deque","maxlen","circular buffer"],
    codeExample: `from collections import deque

buffer = deque(maxlen=3)

for item in ["A", "B", "C", "D", "E"]:
    buffer.append(item)
    print(f"Add {item}: {list(buffer)}")

print()
print("Final buffer:", list(buffer))
print("Left item:", buffer[0])
print("Right item:", buffer[-1])`,
    output: `Add A: ['A']
Add B: ['A', 'B']
Add C: ['A', 'B', 'C']
Add D: ['B', 'C', 'D']
Add E: ['C', 'D', 'E']

Final buffer: ['C', 'D', 'E']
Left item: C
Right item: E`,
    algorithmExplanation: "deque(maxlen=3) automatically evicts the oldest item from the left when a new item is appended and the deque is full. This creates a sliding window of the last N items.",
    returnExplanation: "No return values — this demonstrates in-place behavior of the circular deque.",
    returnFlow: "A, B, C fill the buffer. Adding D evicts A. Adding E evicts B. Final state holds only C, D, E.",
    steps: [
        { line: 3, text: "deque(maxlen=3) creates a queue that holds at most 3 items." },
        { line: 5, text: "Loop appends each item." },
        { line: 6, text: "When full and a new item arrives, the oldest (leftmost) is removed." },
        { line: 8, text: "A fills slot 1. B fills slot 2. C fills slot 3." },
        { line: 8, text: "D: buffer is full. A is evicted. Buffer: [B, C, D]." },
        { line: 8, text: "E: B is evicted. Buffer: [C, D, E]." },
        { line: 11, text: "buffer[0] is the oldest remaining item: C." }
    ],
    challenge: {
        title: "Moving Average",
        difficulty: "Intermediate",
        description: "Use a deque(maxlen=3) to compute the 3-period moving average of a price list: [10,12,11,13,15,14].",
        hint: "After each append, compute sum(buffer)/len(buffer) if len(buffer)==3."
    }
    },

{
    id: 334,
    title: "Longest Consecutive Sequence",
    category: "python-basics",
    tag: "Question • Algorithm",
    description: "Find the longest run of consecutive numbers",
    concepts: ["set lookup","sequence detection","O(n) algorithm"],
    codeExample: `def longest_consecutive(nums):
    num_set = set(nums)
    best = 0

    for n in num_set:
        if n - 1 not in num_set:
            current = n
            length = 1
            while current + 1 in num_set:
                current += 1
                length += 1
            best = max(best, length)

    return best

data = [100, 4, 200, 1, 3, 2]
print(longest_consecutive(data))

data2 = [0, 3, 7, 2, 5, 8, 4, 6, 0, 1]
print(longest_consecutive(data2))`,
    output: `4
9`,
    algorithmExplanation: "Only start counting from the beginning of a sequence (when n-1 is not in the set). This ensures each sequence is counted only once. Set lookups are O(1), making the total O(n).",
    returnExplanation: "Returns the length of the longest consecutive run.",
    returnFlow: "data: {1,2,3,4} is a run of 4. 100 and 200 are isolated. data2: {0,1,2,3,4,5,6,7,8} is a run of 9.",
    steps: [
        { line: 2, text: "Convert to set for O(1) lookups." },
        { line: 5, text: "Only start counting when n-1 is NOT in set (sequence start)." },
        { line: 8, text: "Walk forward while consecutive numbers exist." },
        { line: 11, text: "Update best if this sequence is the longest." },
        { line: 14, text: "data = [100, 4, 200, 1, 3, 2]. Sequence [1,2,3,4] has length 4." },
        { line: 17, text: "data2 has [0,1,2,3,4,5,6,7,8] (length 9 after removing duplicate 0)." }
    ],
    challenge: {
        title: "Return the Sequence",
        difficulty: "Advanced",
        description: "Modify the function to return the actual longest consecutive sequence as a sorted list.",
        hint: "Track start and length. Reconstruct with list(range(start, start+length))."
    }
    },

{
    id: 335,
    title: "Algorithm Toolkit Class",
    category: "python-basics",
    tag: "Question • Capstone",
    description: "Collect common algorithms in one class",
    concepts: ["OOP toolkit","static methods","algorithm collection"],
    codeExample: `class AlgoToolkit:

    @staticmethod
    def binary_search(lst, target):
        lo, hi = 0, len(lst) - 1
        while lo <= hi:
            mid = (lo + hi) // 2
            if lst[mid] == target:
                return mid
            elif lst[mid] < target:
                lo = mid + 1
            else:
                hi = mid - 1
        return -1

    @staticmethod
    def is_palindrome(s):
        s = s.lower().replace(" ", "")
        return s == s[::-1]

    @staticmethod
    def flatten(nested):
        result = []
        for item in nested:
            if isinstance(item, list):
                result.extend(AlgoToolkit.flatten(item))
            else:
                result.append(item)
        return result

tk = AlgoToolkit()
nums = [1, 3, 5, 7, 9, 11, 13]
print(tk.binary_search(nums, 7))
print(tk.is_palindrome("Race a car"))
print(tk.is_palindrome("A man a plan a canal Panama"))
print(tk.flatten([1, [2, [3, 4]], [5, 6]]))`,
    output: `3
False
True
[1, 2, 3, 4, 5, 6]`,
    algorithmExplanation: "The toolkit groups related algorithms as @staticmethod methods. No instance data is needed — the class serves as a namespace. binary_search, is_palindrome, and flatten each demonstrate a different algorithm pattern.",
    returnExplanation: "binary_search returns the index or -1. is_palindrome returns bool. flatten returns a flat list.",
    returnFlow: "binary_search: target=7 at index 3. is_palindrome('Race a car'): 'raceacar' != 'racaecar'. False. 'amanaplanacanalpanama' == reversed. True.",
    steps: [
        { line: 3, text: "@staticmethod binary_search: standard binary search on sorted list." },
        { line: 16, text: "@staticmethod is_palindrome: normalize then compare with reverse." },
        { line: 20, text: "@staticmethod flatten: recursively flattens nested lists." },
        { line: 28, text: "tk = AlgoToolkit(). Methods work without instance data." },
        { line: 30, text: "binary_search([1,3,5,7,9,11,13], 7): 7 is at index 3." },
        { line: 31, text: "'Race a car' is not a palindrome. False." },
        { line: 32, text: "'A man a plan a canal Panama' is a palindrome. True." }
    ],
    challenge: {
        title: "Add GCD and LCM",
        difficulty: "Intermediate",
        description: "Add @staticmethod gcd(a, b) using Euclidean algorithm and @staticmethod lcm(a, b) = a*b//gcd(a,b) to AlgoToolkit.",
        hint: "gcd: while b: a, b = b, a%b; return a."
    }
    },

{
    id: 336,
    title: "OOP RPG Character System",
    category: "python-basics",
    tag: "Question • Capstone",
    description: "Model RPG characters with inheritance",
    concepts: ["inheritance","polymorphism","OOP design"],
    codeExample: `class Character:
    def __init__(self, name, hp, attack):
        self.name = name
        self.hp = hp
        self.attack = attack

    def fight(self, other):
        other.hp -= self.attack
        return f"{self.name} attacks {other.name} for {self.attack} damage!"

    def __repr__(self):
        return f"{self.name} (HP: {self.hp})"

class Mage(Character):
    def __init__(self, name):
        super().__init__(name, hp=70, attack=25)

    def fight(self, other):
        other.hp -= self.attack * 2
        return f"{self.name} casts a spell on {other.name} for {self.attack * 2} damage!"

warrior = Character("Thor", 100, 15)
mage = Mage("Merlin")

print(mage.fight(warrior))
print(warrior)
print(warrior.fight(mage))
print(mage)`,
    output: `Merlin casts a spell on Thor for 50 damage!
Thor (HP: 50)
Thor attacks Merlin for 15 damage!
Merlin (HP: 55)`,
    algorithmExplanation: "Mage inherits from Character and overrides fight() to deal double damage. super().__init__ calls the parent constructor. __repr__ is inherited for display.",
    returnExplanation: "fight() returns a narrative string describing the attack. HP changes in-place.",
    returnFlow: "Mage.fight(warrior): warrior.hp = 100 - 50 = 50. warrior.fight(mage): mage.hp = 70 - 15 = 55.",
    steps: [
        { line: 1, text: "Character is the base class with name, hp, and attack." },
        { line: 7, text: "fight() reduces the other character's HP by self.attack." },
        { line: 11, text: "__repr__ returns a readable string for printing." },
        { line: 14, text: "Mage inherits from Character. super().__init__ sets Mage defaults." },
        { line: 18, text: "Mage.fight() overrides with double damage (polymorphism)." },
        { line: 22, text: "mage.fight(warrior): Merlin's spell deals 50 damage. Thor: HP=50." },
        { line: 25, text: "warrior.fight(mage): Thor deals 15 damage. Merlin: HP=55." }
    ],
    challenge: {
        title: "Add Healer Class",
        difficulty: "Advanced",
        description: "Create a Healer class that overrides fight() to restore HP to an ally instead of dealing damage.",
        hint: "other.hp += self.attack in the overridden fight() method."
    }
    },

{
    id: 337,
    title: "Recursive Tree Printer",
    category: "python-basics",
    tag: "Question • Algorithm",
    description: "Print a nested dict as an indented tree",
    concepts: ["recursion","tree traversal","nested dict"],
    codeExample: `def print_tree(data, indent=0):
    prefix = "  " * indent
    for key, value in data.items():
        if isinstance(value, dict):
            print(f"{prefix}{key}/")
            print_tree(value, indent + 1)
        else:
            print(f"{prefix}{key}: {value}")

filesystem = {
    "root": {
        "home": {
            "user": {"docs": "files", "config": ".bashrc"}
        },
        "etc": {"hosts": "localhost", "passwd": "encrypted"}
    }
}

print_tree(filesystem)`,
    output: `root/
  home/
    user/
      docs: files
      config: .bashrc
  etc/
    hosts: localhost
    passwd: encrypted`,
    algorithmExplanation: "When the value is a dict, print the key as a folder (/) and recurse with increased indent. When the value is a leaf (non-dict), print key: value with current indent.",
    returnExplanation: "print_tree has no return value — it produces output as a side effect.",
    returnFlow: "root has nested dicts, so it recurses. home recurses further. user's values are strings (leaves), so they print with their values.",
    steps: [
        { line: 2, text: "prefix is a string of spaces proportional to the indent level." },
        { line: 3, text: "Loop over each key-value pair in the dict." },
        { line: 4, text: "If value is a dict, it's a folder. Print key with / and recurse." },
        { line: 7, text: "If value is not a dict, it's a leaf. Print key: value." },
        { line: 9, text: "filesystem is a deeply nested dict simulating a file tree." },
        { line: 18, text: "print_tree starts with indent=0 for the root level." }
    ],
    challenge: {
        title: "Count Leaf Nodes",
        difficulty: "Intermediate",
        description: "Write count_leaves(data) that counts how many leaf values (non-dict values) a nested dict has.",
        hint: "Recurse on dicts, return 1 for non-dicts, sum up all results."
    }
    },

{
    id: 338,
    title: "Flatten Nested List Recursively",
    category: "python-basics",
    tag: "Question • Algorithm",
    description: "Flatten any depth of nested list",
    concepts: ["recursive flatten","isinstance check","extend vs append"],
    codeExample: `def flatten(items):
    result = []
    for item in items:
        if isinstance(item, list):
            result.extend(flatten(item))
        else:
            result.append(item)
    return result

nested = [1, [2, 3], [4, [5, [6, 7]]], 8]
print(flatten(nested))

deeply = [[[1]], [[2, [3]]], 4]
print(flatten(deeply))`,
    output: `[1, 2, 3, 4, 5, 6, 7, 8]
[1, 2, 3, 4]`,
    algorithmExplanation: "For each item: if it's a list, recursively flatten it and extend the result. If it's not a list, append it directly. This handles any depth of nesting.",
    returnExplanation: "flatten returns a new flat list. The original nested structure is unchanged.",
    returnFlow: "[1, [2,3], [4,[5,[6,7]]], 8]: 1 is appended. [2,3] recurses. [4,[5,[6,7]]] recurses further until all atoms are found.",
    steps: [
        { line: 2, text: "result starts empty for each recursive call." },
        { line: 4, text: "If item is a list, recursively flatten it." },
        { line: 5, text: "extend adds all elements of the inner result to current result." },
        { line: 7, text: "If item is not a list (atom), append directly." },
        { line: 10, text: "nested has up to 3 levels deep." },
        { line: 11, text: "flatten produces [1,2,3,4,5,6,7,8]." },
        { line: 13, text: "deeply has triple nesting. flatten still produces [1,2,3,4]." }
    ],
    challenge: {
        title: "Flatten with Depth Limit",
        difficulty: "Advanced",
        description: "Modify flatten to accept a depth parameter: flatten(lst, depth=2) only flattens at most 2 levels deep.",
        hint: "Add 'if isinstance(item, list) and depth > 0: result.extend(flatten(item, depth-1))'."
    }
    },

{
    id: 339,
    title: "Finding Bugs with Unit Tests",
    category: "python-basics",
    tag: "Question • Testing",
    description: "Catch bugs with assert-based tests",
    concepts: ["assert","unit testing","test-driven"],
    codeExample: `def safe_divide(a, b):
    if b == 0:
        return None
    return a / b

def run_tests():
    assert safe_divide(10, 2) == 5.0, "Normal division failed"
    assert safe_divide(10, 0) is None, "Division by zero should return None"
    assert safe_divide(-6, 2) == -3.0, "Negative division failed"
    assert safe_divide(0, 5) == 0.0, "Zero numerator failed"
    assert safe_divide(7, 2) == 3.5, "Float result failed"
    print("All tests passed!")

run_tests()

def buggy_divide(a, b):
    return a / b

def run_buggy_tests():
    try:
        assert buggy_divide(10, 0) is None
    except ZeroDivisionError as e:
        print(f"Bug caught: {e}")

run_buggy_tests()`,
    output: `All tests passed!
Bug caught: division by zero`,
    algorithmExplanation: "assert statements check conditions and raise AssertionError if False. Tests cover normal cases, edge cases (zero, negative), and boundary conditions. The buggy version proves the tests catch real bugs.",
    returnExplanation: "run_tests prints success if all asserts pass. run_buggy_tests catches the ZeroDivisionError from the unfixed version.",
    returnFlow: "safe_divide passes all five tests. buggy_divide lacks the zero check and raises ZeroDivisionError when tested with b=0.",
    steps: [
        { line: 1, text: "safe_divide handles division by zero by returning None." },
        { line: 7, text: "Five assert statements test different scenarios." },
        { line: 7, text: "assert condition, message: raises AssertionError with message if False." },
        { line: 12, text: "All asserts pass: prints 'All tests passed!'." },
        { line: 15, text: "buggy_divide has no zero check." },
        { line: 19, text: "Test expects None but gets ZeroDivisionError." },
        { line: 20, text: "Exception is caught and the bug is reported." }
    ],
    challenge: {
        title: "Test String Functions",
        difficulty: "Intermediate",
        description: "Write 5 assert-based tests for your compress() function (from Q180), covering normal strings, single chars, and empty strings.",
        hint: "assert compress('aab') == 'a2b', assert compress('a') == 'a', assert compress('') == ''"
    }
    },

{
    id: 340,
    title: "Advanced Generator Pipeline",
    category: "python-basics",
    tag: "Question • Advanced Python",
    description: "Chain generators to process data lazily",
    concepts: ["generator pipeline","yield","lazy processing"],
    codeExample: `def read_numbers(limit):
    for i in range(1, limit + 1):
        yield i

def only_even(numbers):
    for n in numbers:
        if n % 2 == 0:
            yield n

def squared(numbers):
    for n in numbers:
        yield n ** 2

pipeline = squared(only_even(read_numbers(10)))

result = list(pipeline)
print(result)
print(sum(squared(only_even(read_numbers(100)))))`,
    output: `[4, 16, 36, 64, 100]
171700`,
    algorithmExplanation: "Each generator wraps the previous one. Values flow through lazily — only one value exists in memory at a time. No intermediate lists are built. The pipeline processes 100 numbers without storing any of them.",
    returnExplanation: "list(pipeline) materializes the result. sum(...) consumes the pipeline without storing it.",
    returnFlow: "read_numbers(10) yields 1-10. only_even keeps 2,4,6,8,10. squared yields 4,16,36,64,100.",
    steps: [
        { line: 1, text: "read_numbers is a generator that yields integers." },
        { line: 5, text: "only_even is a filter generator that passes even numbers." },
        { line: 10, text: "squared is a transform generator that squares each number." },
        { line: 13, text: "pipeline = nested generators. No values computed yet." },
        { line: 15, text: "list() pulls values through the full pipeline." },
        { line: 17, text: "sum() processes 100 numbers through the pipeline with no list stored." }
    ],
    challenge: {
        title: "Add a Limit Generator",
        difficulty: "Advanced",
        description: "Add a take(n, gen) generator that yields only the first n values from a generator.",
        hint: "for i, val in enumerate(gen): if i >= n: return; yield val"
    }
    },

{
    id: 341,
    title: "heapq — Priority Queue",
    category: "python-basics",
    tag: "Question • Data Structure",
    description: "Always serve the smallest item first",
    concepts: ["heapq","min-heap","priority queue"],
    codeExample: `import heapq

tasks = []
heapq.heappush(tasks, (3, "Low priority task"))
heapq.heappush(tasks, (1, "Critical task"))
heapq.heappush(tasks, (2, "Medium task"))
heapq.heappush(tasks, (1, "Also critical"))

print(f"Tasks in heap: {len(tasks)}")

while tasks:
    priority, name = heapq.heappop(tasks)
    print(f"[{priority}] {name}")`,
    output: `Tasks in heap: 4
[1] Also critical
[1] Critical task
[2] Medium task
[3] Low priority task`,
    algorithmExplanation: "heapq maintains a min-heap: the smallest item is always at the front. heappush adds in O(log n). heappop removes the minimum in O(log n). Tuples are compared element by element, so (1, 'Also critical') comes before (1, 'Critical task') alphabetically.",
    returnExplanation: "heappop returns and removes the smallest tuple.",
    returnFlow: "After 4 pushes, heap is sorted internally. First pop returns (1, 'Also critical') — lowest priority number and alphabetically first string.",
    steps: [
        { line: 3, text: "tasks = [] is a plain list used as a heap." },
        { line: 4, text: "heappush maintains the heap property after each insertion." },
        { line: 8, text: "Four tasks pushed with priorities 3, 1, 2, 1." },
        { line: 10, text: "4 tasks in the heap." },
        { line: 11, text: "Loop pops items. Smallest first." },
        { line: 12, text: "Both priority-1 tasks pop first, in alphabetical order." }
    ],
    challenge: {
        title: "Top 3 Largest Items",
        difficulty: "Intermediate",
        description: "Use heapq.nlargest(3, items) to find the three largest numbers in a list efficiently.",
        hint: "heapq.nlargest(n, iterable) returns the n largest elements."
    }
    },

{
    id: 342,
    title: "Type Hints and Annotations",
    category: "python-basics",
    tag: "Question • Code Quality",
    description: "Annotate functions to catch bugs early",
    concepts: ["type hints","annotations","list[int]"],
    codeExample: `from typing import Optional

def find_first(numbers: list[int], target: int) -> Optional[int]:
    for i, n in enumerate(numbers):
        if n == target:
            return i
    return None

def greet(name: str, times: int = 1) -> str:
    return (f"Hello {name}! " * times).strip()

def safe_root(n: float) -> Optional[float]:
    if n < 0:
        return None
    return n ** 0.5

print(find_first([10, 20, 30], 20))
print(find_first([10, 20, 30], 99))
print(greet("Omar", 2))
print(safe_root(16))
print(safe_root(-4))`,
    output: `1
None
Hello Omar! Hello Omar!
4.0
None`,
    algorithmExplanation: "Type hints don't change runtime behavior but document what types are expected. Optional[int] means 'int or None'. -> return type tells readers (and type checkers) what the function returns.",
    returnExplanation: "find_first returns int or None. greet returns str. safe_root returns float or None.",
    returnFlow: "Type hints are metadata — Python ignores them at runtime. They help editors, type checkers (mypy), and human readers.",
    steps: [
        { line: 3, text: "numbers: list[int] means a list of integers. -> Optional[int] means return int or None." },
        { line: 9, text: "name: str means expects a string. times: int = 1 is typed with a default." },
        { line: 12, text: "safe_root accepts float and returns Optional[float]." },
        { line: 17, text: "find_first([10,20,30], 20) returns index 1." },
        { line: 18, text: "find_first([10,20,30], 99) returns None (not found)." },
        { line: 20, text: "safe_root(16) returns 4.0. safe_root(-4) returns None (negative)." }
    ],
    challenge: {
        title: "Type-Annotated Calculator",
        difficulty: "Intermediate",
        description: "Write a fully type-annotated Calculator class with add, subtract, multiply, divide methods. Use Optional[float] for divide.",
        hint: "def divide(self, a: float, b: float) -> Optional[float]: return None if b == 0 else a/b"
    }
    },

{
    id: 343,
    title: "Python Master Final Capstone",
    category: "python-basics",
    tag: "Question • Final Capstone",
    description: "Combine OOP, generators and algorithms",
    concepts: ["capstone","OOP","generators"],
    codeExample: `from typing import Optional, Generator
from collections import Counter

class TextAnalyzer:
    def __init__(self, text: str) -> None:
        self._text = text.strip()

    @property
    def word_count(self) -> int:
        return len(self._text.split())

    def top_words(self, n: int = 5) -> list[tuple[str, int]]:
        words = self._text.lower().split()
        return Counter(words).most_common(n)

    def sentences(self) -> Generator[str, None, None]:
        for sent in self._text.split("."):
            clean = sent.strip()
            if clean:
                yield clean

    def find_word(self, target: str) -> Optional[int]:
        words = self._text.lower().split()
        try:
            return words.index(target.lower())
        except ValueError:
            return None

text = """Python is powerful. Python is elegant.
Python makes complex things simple."""

analyzer = TextAnalyzer(text)
print(f"Words: {analyzer.word_count}")
print(f"Top 3: {analyzer.top_words(3)}")
for i, s in enumerate(analyzer.sentences(), 1):
    print(f"  Sentence {i}: {s}")
print(f"'python' at word: {analyzer.find_word('python')}")
print(f"'java' at word: {analyzer.find_word('java')}")`,
    output: `Words: 11
Top 3: [('python', 3), ('is', 2), ('powerful.', 1)]
  Sentence 1: Python is powerful
  Sentence 2: Python is elegant
  Sentence 3: Python makes complex things simple
'python' at word: 0
'java' at word: None`,
    algorithmExplanation: "TextAnalyzer combines multiple Python features: @property for computed attributes, Counter for frequency analysis, a generator for lazy sentence iteration, Optional return types for safe search, and proper encapsulation with _text.",
    returnExplanation: "word_count returns int. top_words returns a list of tuples. sentences is a generator. find_word returns Optional[int].",
    returnFlow: "text has 12 words across 3 sentences. 'python' appears 3 times. sentences() yields each non-empty sentence lazily. find_word('python') returns 0 (first word).",
    steps: [
        { line: 4, text: "TextAnalyzer stores the text privately as _text." },
        { line: 8, text: "@property word_count computes count lazily on access." },
        { line: 12, text: "top_words uses Counter for efficient frequency counting." },
        { line: 16, text: "sentences() is a generator — yields sentences one by one." },
        { line: 22, text: "find_word uses list.index() with try/except to safely return None." },
        { line: 29, text: "Create analyzer with multi-line text." },
        { line: 30, text: "word_count = 12. top_words(3) = python, is, powerful." },
        { line: 32, text: "sentences() yields 3 sentences lazily." },
        { line: 34, text: "find_word('python') = 0. find_word('java') = None." }
    ],
    challenge: {
        title: "Build Your Own Analyzer",
        difficulty: "Advanced",
        description: "Extend TextAnalyzer with: average_word_length() returning a float, is_question(s) checking if a sentence ends with '?', and a stats() method returning a complete summary dict.",
        hint: "average_word_length = sum(len(w) for w in words) / len(words). stats() combines all metrics."
    }
    },

/* ── expansion: py_01_professional ──────────────────────────────────────────
   Professional Python: tracebacks, debugging, tests, argparse, pathlib, dates, encodings, collections, itertools, functools, generators, typing, logging, packaging and performance.
   Placed after lesson #342 by `order`; ids 2601–2624. Output recorded from a real run. */
{
    id: 2601,
    order: 342.001,
    title: "Reading a Traceback",
    category: "python-basics",
    tag: "Professional • Debugging",
    description: "Read a traceback from the bottom up, find the line that actually failed, and follow the call chain that led there.",
    concepts: ["tracebacks", "exception types", "call stack", "reading errors"],
    codeExample: `import traceback

def load_prices(rows):
    return [parse_price(row) for row in rows]

def parse_price(row):
    return float(row["price"])

try:
    load_prices([{"price": "12.50"}, {"price": "n/a"}])
except ValueError:
    text = traceback.format_exc()

for number, line in enumerate(text.rstrip().splitlines(), start=1):
    print(f"{number}  {line}")

lines = text.rstrip().splitlines()
print("\\nhow to read it:")
print(f"  last line first  -> {lines[-1]}")
print("  that is the exception type and its message: what went wrong")
print(f"  the line above   -> {lines[-2].strip()}")
print("  that names the file, line and function that raised it: where it went wrong")
print("  read upwards for the chain of calls that got you there")
print("\\nthe fix belongs where the bad value entered, not always where it exploded")`,
    output: `1  Traceback (most recent call last):
2    File "<lesson>", line 10, in <module>
3    File "<lesson>", line 4, in load_prices
4    File "<lesson>", line 7, in parse_price
5  ValueError: could not convert string to float: 'n/a'

how to read it:
  last line first  -> ValueError: could not convert string to float: 'n/a'
  that is the exception type and its message: what went wrong
  the line above   -> File "<lesson>", line 7, in parse_price
  that names the file, line and function that raised it: where it went wrong
  read upwards for the chain of calls that got you there

the fix belongs where the bad value entered, not always where it exploded`,
    algorithmExplanation: "A traceback is read from the bottom up. The final line names the exception and its message, the line just above names the file, line and function that raised it, and everything further up is the chain of calls that led there — most recent call last, as the header says. The failing line is not always where the bug is: here float() is correct and the real problem is a row containing 'n/a', so the fix belongs at the boundary where that data arrived. Never paste a traceback without reading it; it usually names the file, the line and the value.",
    steps: [
        { line: 3, text: "The outer call, which will appear near the top of the traceback." },
        { line: 6, text: "The inner call, where the exception is actually raised." },
        { line: 12, text: "Capture the formatted traceback instead of letting it print." },
        { line: 14, text: "Print it numbered, so each part can be named." },
        { line: 19, text: "The exception type and message: what went wrong." },
        { line: 21, text: "The frame that raised it: file, line and function." },
        { line: 24, text: "The failing line and the buggy line are often different." },
    ],
    challenge: {
        title: "Add Context",
        difficulty: "Beginner",
        description: "Catch the ValueError and re-raise it with the offending row included, using 'raise ValueError(...) from error'. Why is 'from' better than swallowing the original?",
        hint: "Chaining keeps the original traceback, so you lose no information while adding some."
    }
},
{
    id: 2602,
    order: 342.002,
    title: "Debugging Beyond print",
    category: "python-basics",
    tag: "Professional • Debugging",
    description: "Instrument a wrong function properly: assert your assumptions, inspect the state at the moment it goes wrong, and find the bug instead of guessing.",
    concepts: ["assertions", "instrumentation", "bisection", "pdb"],
    codeExample: `def median_wrong(values):
    ordered = sorted(values)
    middle = len(ordered) // 2
    return ordered[middle]

def median(values):
    if not values:
        raise ValueError("median of no values")
    ordered = sorted(values)
    middle = len(ordered) // 2
    if len(ordered) % 2 == 1:
        return ordered[middle]
    return (ordered[middle - 1] + ordered[middle]) / 2

cases = [[3, 1, 2], [4, 1, 3, 2], [10], [5, 5, 5, 5]]
print(f"{'input':<16}{'wrong':>8}{'correct':>9}")
for case in cases:
    print(f"{str(case):<16}{median_wrong(case):>8}{median(case):>9}")

print("\\ninstrumenting the failing case instead of guessing:")
values = [4, 1, 3, 2]
ordered = sorted(values)
middle = len(ordered) // 2
print(f"  values={values} ordered={ordered} len={len(ordered)} middle={middle}")
print(f"  ordered[middle]={ordered[middle]} but the median needs both middle values")
assert len(ordered) % 2 == 0, "this branch only applies to an even count"
pair = (ordered[middle - 1], ordered[middle])
print(f"  the two middle values are {pair}, so the median is {sum(pair) / 2}")
print("\\nin a real session: breakpoint() stops here and lets you inspect every name")`,
    output: `input              wrong  correct
[3, 1, 2]              2        2
[4, 1, 3, 2]           3      2.5
[10]                  10       10
[5, 5, 5, 5]           5      5.0

instrumenting the failing case instead of guessing:
  values=[4, 1, 3, 2] ordered=[1, 2, 3, 4] len=4 middle=2
  ordered[middle]=3 but the median needs both middle values
  the two middle values are (2, 3), so the median is 2.5

in a real session: breakpoint() stops here and lets you inspect every name`,
    algorithmExplanation: "Debugging is a search, not a guess. Start from the smallest input that fails, print or inspect the intermediate values rather than the final answer, and state your assumption as an assert so the program tells you when it is violated. Here the odd-length cases pass and only the even-length one is wrong, which localises the bug to the branch that never existed. In a real session, breakpoint() drops you into the debugger at that exact line, where you can inspect every variable, step one line at a time and test an expression before editing the code.",
    steps: [
        { line: 1, text: "A function that is right half the time — the worst kind." },
        { line: 17, text: "Compare the two on a spread of inputs, including edge cases." },
        { line: 21, text: "The smallest input that reproduces the failure." },
        { line: 24, text: "Print the intermediate state, not just the result." },
        { line: 27, text: "The two values the correct answer needs." },
        { line: 26, text: "An assumption written down so it can fail loudly." },
        { line: 29, text: "The debugger does all of this without editing the code." },
    ],
    challenge: {
        title: "Bisect a Bug",
        difficulty: "Intermediate",
        description: "Take a failing input of 50 items and halve it repeatedly, keeping the half that still fails. How many steps did it take to reach a minimal case?",
        hint: "Bisection finds a minimal reproduction in about log2(n) steps."
    }
},
{
    id: 2603,
    order: 342.003,
    title: "Your First Tests",
    category: "python-basics",
    tag: "Professional • Testing",
    description: "Write a test that fails, make it pass, and keep it — the loop that turns 'it worked when I tried it' into something you can rely on.",
    concepts: ["unittest", "assertions", "red-green", "edge cases"],
    codeExample: `import unittest

def slugify(title):
    cleaned = [c.lower() if c.isalnum() else "-" for c in title.strip()]
    slug = "".join(cleaned)
    while "--" in slug:
        slug = slug.replace("--", "-")
    return slug.strip("-")

class SlugifyTests(unittest.TestCase):
    def test_lowercases_and_joins_with_hyphens(self):
        self.assertEqual(slugify("Hello World"), "hello-world")

    def test_collapses_repeated_separators(self):
        self.assertEqual(slugify("a  --  b"), "a-b")

    def test_strips_leading_and_trailing_separators(self):
        self.assertEqual(slugify("  !Python!  "), "python")

    def test_keeps_digits(self):
        self.assertEqual(slugify("Top 10 Tips"), "top-10-tips")

    def test_empty_input(self):
        self.assertEqual(slugify("   "), "")

suite = unittest.TestLoader().loadTestsFromTestCase(SlugifyTests)
count = suite.countTestCases()
result = unittest.TextTestRunner(verbosity=0, stream=open("out.txt", "w")).run(suite)
print(f"{count} tests, {len(result.failures)} failures, {len(result.errors)} errors")
for name in unittest.TestLoader().getTestCaseNames(SlugifyTests):
    print(" -", name.removeprefix("test_").replace("_", " "))
print("\\nrun them with: python -m unittest")`,
    output: `5 tests, 0 failures, 0 errors
 - collapses repeated separators
 - empty input
 - keeps digits
 - lowercases and joins with hyphens
 - strips leading and trailing separators

run them with: python -m unittest`,
    algorithmExplanation: "A test is a small program that fails loudly when your code is wrong. Write it before or immediately after the function, give it a name that states the behaviour, and cover the ordinary case plus the edges — empty input, repeated separators, leading punctuation. The value is not the five minutes it takes now; it is that six months later you can change slugify with confidence, because the moment you break one of these rules the suite says which one. Run the whole file with python -m unittest and nothing else is required.",
    steps: [
        { line: 3, text: "The function under test: small, pure, easy to check." },
        { line: 10, text: "Each test method is one behaviour, named as a sentence." },
        { line: 14, text: "An edge case that a casual try would never have caught." },
        { line: 23, text: "Empty input is where functions usually crash." },
        { line: 28, text: "Run the suite and report the totals." },
        { line: 32, text: "No framework to install: the standard library has one." },
    ],
    challenge: {
        title: "Break It First",
        difficulty: "Beginner",
        description: "Add a test for a title containing an accented character, watch it fail, then decide what slugify should do with it.",
        hint: "A failing test is a specification; the fix is easier once the expectation is written down."
    }
},
{
    id: 2604,
    order: 342.004,
    title: "Command-Line Arguments",
    category: "python-basics",
    tag: "Professional • Tooling",
    description: "Turn a script into a real tool with argparse: named options, types, defaults, required arguments and a help screen you did not have to write.",
    concepts: ["argparse", "options", "types and defaults", "usage errors"],
    codeExample: `import argparse
import contextlib
import io

def build_parser():
    parser = argparse.ArgumentParser(prog="report",
                                     description="Summarise a sales export.")
    parser.add_argument("path", help="CSV file to read")
    parser.add_argument("--month", required=True, help="month to report, as YYYY-MM")
    parser.add_argument("--top", type=int, default=5, help="how many rows to show")
    parser.add_argument("--currency", choices=["USD", "IQD", "TRY"], default="USD")
    parser.add_argument("--verbose", action="store_true", help="show every step")
    return parser

parser = build_parser()
options = parser.parse_args(["sales.csv", "--month", "2026-09", "--top", "3"])
print("parsed:", vars(options))

defaults = parser.parse_args(["sales.csv", "--month", "2026-09"])
print("defaults applied:", defaults.top, defaults.currency, defaults.verbose)

for bad in (["sales.csv"], ["sales.csv", "--month", "2026-09", "--top", "many"],
            ["sales.csv", "--month", "2026-09", "--currency", "EUR"]):
    message = io.StringIO()
    try:
        with contextlib.redirect_stderr(message):
            parser.parse_args(bad)
    except SystemExit:
        reason = message.getvalue().strip().splitlines()[-1]
        print(f"rejected {bad[1:] or '(no options)'}: {reason}")

print("\\n" + parser.format_help().strip())`,
    output: `parsed: {'path': 'sales.csv', 'month': '2026-09', 'top': 3, 'currency': 'USD', 'verbose': False}
defaults applied: 5 USD False
rejected (no options): report: error: the following arguments are required: --month
rejected ['--month', '2026-09', '--top', 'many']: report: error: argument --top: invalid int value: 'many'
rejected ['--month', '2026-09', '--currency', 'EUR']: report: error: argument --currency: invalid choice: 'EUR' (choose from 'USD', 'IQD', 'TRY')

usage: report [-h] --month MONTH [--top TOP] [--currency {USD,IQD,TRY}]
              [--verbose]
              path

Summarise a sales export.

positional arguments:
  path                  CSV file to read

options:
  -h, --help            show this help message and exit
  --month MONTH         month to report, as YYYY-MM
  --top TOP             how many rows to show
  --currency {USD,IQD,TRY}
  --verbose             show every step`,
    algorithmExplanation: "A script with sys.argv[1] is a script; a tool has named options, types, defaults and a help screen. argparse gives you all of them from a handful of declarations: required says the option must be present, type converts and rejects bad values before your code sees them, choices limits the allowed values, and action='store_true' makes a flag. It also writes --help for you, which is the documentation your future self will actually read, and it exits with a usage message rather than a traceback when the caller gets it wrong.",
    steps: [
        { line: 8, text: "A positional argument: required by position." },
        { line: 9, text: "A named option that must be supplied." },
        { line: 10, text: "Converted to int, with a default if omitted." },
        { line: 11, text: "Invalid values are refused before your code runs." },
        { line: 24, text: "argparse writes usage errors to stderr; capture them to show." },
        { line: 29, text: "Three usage errors, each rejected with its own message." },
        { line: 32, text: "The help screen, generated from the same declarations." },
    ],
    challenge: {
        title: "Add a Subcommand",
        difficulty: "Intermediate",
        description: "Use add_subparsers to support 'report summary' and 'report export', each with its own options. When is a subcommand better than another flag?",
        hint: "Subcommands suit different actions; flags suit variations of one action."
    }
},
{
    id: 2605,
    order: 342.005,
    title: "Paths That Work Everywhere",
    category: "python-basics",
    tag: "Professional • Standard Library",
    description: "Use pathlib instead of string concatenation, so your file handling works on every operating system and reads like what it does.",
    concepts: ["pathlib", "path joining", "suffixes", "portability"],
    codeExample: `from pathlib import PurePosixPath, PureWindowsPath, Path

bad = "data" + "/" + "2026" + "/" + "sales.csv"
print("string concatenation:", bad, "- breaks the moment a separator is wrong")

path = PurePosixPath("data") / "2026" / "sales.csv"
print("pathlib:            ", path)
print("  parent   ", path.parent)
print("  name     ", path.name)
print("  stem     ", path.stem)
print("  suffix   ", path.suffix)
print("  with .json", path.with_suffix(".json"))
print("  parts    ", path.parts)

windows = PureWindowsPath("C:/reports") / "2026" / "sales.csv"
print("\\nthe same code on Windows:", windows)
print("  as posix:", windows.as_posix())

work = Path("scratch_demo")
work.mkdir(exist_ok=True)
(work / "notes.txt").write_text("first line\\nsecond line\\n", encoding="utf-8")
print("\\nwrote:", (work / "notes.txt").read_text(encoding="utf-8").splitlines())
print("exists:", (work / "notes.txt").exists(), "| size:", (work / "notes.txt").stat().st_size)
print("csv files here:", sorted(p.name for p in work.glob("*.csv")) or "none")`,
    output: `string concatenation: data/2026/sales.csv - breaks the moment a separator is wrong
pathlib:             data/2026/sales.csv
  parent    data/2026
  name      sales.csv
  stem      sales
  suffix    .csv
  with .json data/2026/sales.json
  parts     ('data', '2026', 'sales.csv')

the same code on Windows: C:\\reports\\2026\\sales.csv
  as posix: C:/reports/2026/sales.csv

wrote: ['first line', 'second line']
exists: True | size: 25
csv files here: none`,
    algorithmExplanation: "Joining paths with string concatenation breaks across operating systems, mishandles trailing separators and makes the intent hard to read. pathlib gives you an object where / means 'join', with properties for the parts you actually want — parent, name, stem, suffix — and methods that do the obvious thing: read_text, write_text, mkdir, glob and exists. Use forward slashes in your source even on Windows; pathlib converts. Reserve the os.path functions for code that must run on very old Python versions.",
    steps: [
        { line: 3, text: "The fragile way, shown once so you recognise it." },
        { line: 6, text: "The / operator joins path segments." },
        { line: 12, text: "Changing an extension without string surgery." },
        { line: 15, text: "The same code, the platform's own separators." },
        { line: 21, text: "Reading and writing without an open() call." },
        { line: 24, text: "glob finds files by pattern, sorted for a stable result." },
    ],
    challenge: {
        title: "Walk a Tree",
        difficulty: "Beginner",
        description: "Use rglob to find every .py file under a directory and report the total size. Why is sorting the result worth the extra call?",
        hint: "Directory order is arbitrary; sorted output makes a report reproducible."
    }
},
{
    id: 2606,
    order: 342.006,
    title: "Dates, Times and Zones",
    category: "python-basics",
    tag: "Professional • Standard Library",
    description: "Store instants in UTC, convert only for display, and see why a naive datetime is a bug waiting for the clocks to change.",
    concepts: ["datetime", "timezones", "UTC", "formatting"],
    codeExample: `from datetime import datetime, timedelta, timezone

naive = datetime(2026, 9, 21, 14, 30)
print("naive datetime:", naive, "- which country's 14:30?")

utc = datetime(2026, 9, 21, 14, 30, tzinfo=timezone.utc)
baghdad = timezone(timedelta(hours=3))
print("aware (UTC):   ", utc.isoformat())
print("same instant in Baghdad:", utc.astimezone(baghdad).isoformat())

print("\\nstore and compare in UTC:")
later = utc + timedelta(hours=26, minutes=15)
print("  start   ", utc.isoformat())
print("  later   ", later.isoformat())
print("  elapsed ", later - utc, "=", (later - utc).total_seconds(), "seconds")

print("\\nparse and format:")
parsed = datetime.strptime("2026-09-21 14:30", "%Y-%m-%d %H:%M").replace(tzinfo=timezone.utc)
print("  parsed  ", parsed.isoformat())
print("  for the user ", parsed.astimezone(baghdad).strftime("%d %B %Y, %H:%M"))
print("  for storage  ", parsed.isoformat())
print("\\nnever compare an aware datetime with a naive one - Python refuses:")
try:
    print(utc > naive)
except TypeError as error:
    print("  TypeError:", error)`,
    output: `naive datetime: 2026-09-21 14:30:00 - which country's 14:30?
aware (UTC):    2026-09-21T14:30:00+00:00
same instant in Baghdad: 2026-09-21T17:30:00+03:00

store and compare in UTC:
  start    2026-09-21T14:30:00+00:00
  later    2026-09-22T16:45:00+00:00
  elapsed  1 day, 2:15:00 = 94500.0 seconds

parse and format:
  parsed   2026-09-21T14:30:00+00:00
  for the user  21 September 2026, 17:30
  for storage   2026-09-21T14:30:00+00:00

never compare an aware datetime with a naive one - Python refuses:
  TypeError: can't compare offset-naive and offset-aware datetimes`,
    algorithmExplanation: "A datetime with no timezone is a number with no unit: it says 14:30 without saying where, and comparing two of them from different places gives a wrong answer silently. The rule that avoids nearly every date bug is to store and compute in UTC, attach a timezone to every datetime you create, and convert to a local zone only when displaying. Store as ISO-8601 text, which sorts correctly and round-trips exactly. Python helps here by refusing to compare aware and naive datetimes at all.",
    steps: [
        { line: 3, text: "No timezone: this instant is ambiguous." },
        { line: 6, text: "Aware: a specific moment in time." },
        { line: 9, text: "One instant, displayed in another zone." },
        { line: 12, text: "Arithmetic on instants, not on strings." },
        { line: 18, text: "Parsed text becomes aware immediately." },
        { line: 25, text: "Python refuses the comparison rather than guessing." },
    ],
    challenge: {
        title: "Cross a Transition",
        difficulty: "Intermediate",
        description: "Add 24 hours to a time just before a daylight-saving change using UTC, then using a local zone. Which one gives the answer a human expects?",
        hint: "Adding a day and adding 24 hours are different operations when the clocks move."
    }
},
{
    id: 2607,
    order: 342.007,
    title: "JSON and CSV Round Trips",
    category: "python-basics",
    tag: "Professional • Data",
    description: "Read and write the two formats every program exchanges data in, and handle the details that corrupt files: types, quoting and encoding.",
    concepts: ["json", "csv", "round-tripping", "quoting"],
    codeExample: `import csv
import io
import json

record = {"id": 7, "name": "Sara Ahmed", "tags": ["staff", "erbil"],
          "active": True, "score": None, "note": 'He said "hello", then left'}

encoded = json.dumps(record, ensure_ascii=False, indent=2, sort_keys=True)
print(encoded)
restored = json.loads(encoded)
print("\\nround trip identical:", restored == record)
print("types survive:", {k: type(v).__name__ for k, v in restored.items()})

buffer = io.StringIO()
writer = csv.DictWriter(buffer, fieldnames=["id", "name", "note"])
writer.writeheader()
writer.writerow({"id": record["id"], "name": record["name"], "note": record["note"]})
print("\\ncsv output (the module ends rows with CRLF, as the format specifies):")
print(buffer.getvalue().replace("\\r\\n", " [CRLF]\\n").strip())

rows = list(csv.DictReader(io.StringIO(buffer.getvalue())))
print("csv round trip:", rows[0])
print("but every value is text now:", {k: type(v).__name__ for k, v in rows[0].items()})
print("\\nJSON keeps types and nesting; CSV keeps neither, so CSV needs a parsing step")`,
    output: `{
  "active": true,
  "id": 7,
  "name": "Sara Ahmed",
  "note": "He said \\"hello\\", then left",
  "score": null,
  "tags": [
    "staff",
    "erbil"
  ]
}

round trip identical: True
types survive: {'active': 'bool', 'id': 'int', 'name': 'str', 'note': 'str', 'score': 'NoneType', 'tags': 'list'}

csv output (the module ends rows with CRLF, as the format specifies):
id,name,note [CRLF]
7,Sara Ahmed,"He said ""hello"", then left" [CRLF]
csv round trip: {'id': '7', 'name': 'Sara Ahmed', 'note': 'He said "hello", then left'}
but every value is text now: {'id': 'str', 'name': 'str', 'note': 'str'}

JSON keeps types and nesting; CSV keeps neither, so CSV needs a parsing step`,
    algorithmExplanation: "JSON preserves types and nesting, which makes it the right choice for configuration and for talking to APIs — note that True round-trips as a boolean and None as null. CSV is a text table: every value comes back as a string, there is no place for a list, and the quoting rules matter, which is exactly why you use the csv module rather than splitting on commas. The note containing a comma and quotes survives because the writer escaped it correctly. Always pass encoding='utf-8' when these go to files, and ensure_ascii=False if you want readable non-English text.",
    steps: [
        { line: 5, text: "A record with several types, a list and an awkward string." },
        { line: 8, text: "Readable output, with non-ASCII text left intact." },
        { line: 12, text: "Booleans, lists and null survive the round trip." },
        { line: 15, text: "The csv module handles quoting and escaping." },
        { line: 19, text: "Rows end with CRLF by default, which the format requires." },
        { line: 23, text: "CSV has no types: the id comes back as a string." },
        { line: 24, text: "Which format to use, and what each costs." },
    ],
    challenge: {
        title: "Break the Naive Parser",
        difficulty: "Beginner",
        description: "Split the CSV line on commas yourself and compare with csv.reader. Which field is wrong, and why is quoting not optional?",
        hint: "Any value containing the delimiter destroys a hand-rolled parser."
    }
},
{
    id: 2608,
    order: 342.008,
    title: "Text, Bytes and Encodings",
    category: "python-basics",
    tag: "Professional • Data",
    description: "Understand the difference between text and bytes, choose an encoding explicitly, and fix the mojibake that appears when you do not.",
    concepts: ["str vs bytes", "UTF-8", "decoding errors", "mojibake"],
    codeExample: `text = "café serveşî — ١٢٣"
print("text:", text, "| characters:", len(text))

utf8 = text.encode("utf-8")
print("utf-8 bytes:", len(utf8), utf8[:16], "...")
print("round trip:", utf8.decode("utf-8") == text)

wrong = utf8.decode("latin-1")
print("\\ndecoded with the wrong encoding:")
print("  ", wrong)
print("   this is mojibake: the bytes are fine, the interpretation is not")
print("   re-encoding it back to latin-1 recovers the original:",
      wrong.encode("latin-1").decode("utf-8") == text)

broken = b"caf\\xe9"          # 'café' in latin-1, handed to a utf-8 decoder
for policy in ("strict", "replace", "ignore"):
    try:
        print(f"  errors={policy:<8} {broken.decode('utf-8', errors=policy)!r}")
    except UnicodeDecodeError as error:
        print(f"  errors={policy:<8} UnicodeDecodeError: {error.reason}")

print("\\nrules: decode at the boundary, work in str, encode on the way out,")
print("and always pass encoding='utf-8' explicitly rather than trusting the default")`,
    output: `text: café serveşî — ١٢٣ | characters: 18
utf-8 bytes: 26 b'caf\\xc3\\xa9 serve\\xc5\\x9f\\xc3\\xae ' ...
round trip: True

decoded with the wrong encoding:
   cafÃ© serveÅÃ® â Ù¡Ù¢Ù£
   this is mojibake: the bytes are fine, the interpretation is not
   re-encoding it back to latin-1 recovers the original: True
  errors=strict   UnicodeDecodeError: unexpected end of data
  errors=replace  'caf�'
  errors=ignore   'caf'

rules: decode at the boundary, work in str, encode on the way out,
and always pass encoding='utf-8' explicitly rather than trusting the default`,
    algorithmExplanation: "A str is a sequence of characters; bytes are what files and sockets actually carry. Converting between them requires an encoding, and getting it wrong produces mojibake — the bytes are intact but read with the wrong table, which is why the text can be recovered by re-encoding. Decode once at the boundary where data enters, work in str throughout, and encode once on the way out. Pass encoding='utf-8' explicitly, because the default depends on the machine and a program that works on your laptop can corrupt data on a server.",
    steps: [
        { line: 1, text: "Characters from several scripts in one string." },
        { line: 4, text: "More bytes than characters: UTF-8 is variable width." },
        { line: 8, text: "The same bytes, read with the wrong table." },
        { line: 12, text: "Mojibake is recoverable, which proves the bytes were fine." },
        { line: 16, text: "Three ways to handle bytes that cannot be decoded." },
        { line: 22, text: "The discipline that prevents the whole class of bug." },
    ],
    challenge: {
        title: "Detect the Encoding",
        difficulty: "Intermediate",
        description: "Given a file of unknown encoding, describe how you would decide: byte-order marks, valid UTF-8 sequences, and why the answer is sometimes a guess.",
        hint: "UTF-8 has a strict structure, so failed decoding is itself evidence."
    }
},
{
    id: 2609,
    order: 342.009,
    title: "Regular Expressions in Practice",
    category: "python-basics",
    tag: "Professional • Standard Library",
    description: "Use groups, named captures and substitution on real text, and learn the three places a regular expression is the wrong tool.",
    concepts: ["re module", "capture groups", "substitution", "limits"],
    codeExample: `import re

LOG = """2026-09-21 14:30:02 ERROR  payment failed for order ORD-1001 (card declined)
2026-09-21 14:31:17 INFO   order ORD-1002 shipped
2026-09-21 14:33:40 ERROR  payment failed for order ORD-1003 (insufficient funds)"""

pattern = re.compile(
    r"(?P<date>\\d{4}-\\d{2}-\\d{2}) (?P<time>[\\d:]{8}) (?P<level>\\w+)\\s+(?P<message>.*)")

for line in LOG.splitlines():
    match = pattern.match(line)
    entry = match.groupdict()
    print(f"{entry['level']:<6} {entry['time']}  {entry['message'][:38]}")

errors = [m.group("order") for m in re.finditer(r"order (?P<order>ORD-\\d+)", LOG)
          if "ERROR" in LOG.splitlines()[LOG[:m.start()].count(chr(10))]]
print("\\norders that failed:", errors)

reasons = re.findall(r"\\((?P<reason>[^)]+)\\)", LOG)
print("failure reasons:", reasons)

redacted = re.sub(r"ORD-\\d+", "ORD-****", LOG.splitlines()[0])
print("redacted:", redacted)

print("\\nwhen not to use a regular expression:")
print("  HTML and XML  - use a parser; nesting is not a regular language")
print("  CSV and JSON  - use the module; quoting rules defeat patterns")
print("  simple checks - 'x' in text and str.startswith are clearer and faster")`,
    output: `ERROR  14:30:02  payment failed for order ORD-1001 (car
INFO   14:31:17  order ORD-1002 shipped
ERROR  14:33:40  payment failed for order ORD-1003 (ins

orders that failed: ['ORD-1001', 'ORD-1003']
failure reasons: ['card declined', 'insufficient funds']
redacted: 2026-09-21 14:30:02 ERROR  payment failed for order ORD-**** (card declined)

when not to use a regular expression:
  HTML and XML  - use a parser; nesting is not a regular language
  CSV and JSON  - use the module; quoting rules defeat patterns
  simple checks - 'x' in text and str.startswith are clearer and faster`,
    algorithmExplanation: "Regular expressions earn their place on semi-structured text: log lines, identifiers, simple formats. Named groups turn a match into a dictionary, which keeps the extraction readable months later, and re.sub does replacement with the same pattern language. The limits matter as much as the syntax. Nested structures such as HTML and JSON are not regular languages and cannot be parsed correctly by a pattern, quoting rules defeat naive CSV patterns, and for a plain substring check the in operator is clearer and faster than a compiled pattern.",
    steps: [
        { line: 7, text: "Compile once, use many times; name every group." },
        { line: 12, text: "Named groups become a dictionary of fields." },
        { line: 15, text: "finditer walks every match with its position." },
        { line: 19, text: "A non-greedy class instead of .* inside brackets." },
        { line: 22, text: "Substitution with the same pattern language." },
        { line: 25, text: "Three cases where another tool is correct." },
    ],
    challenge: {
        title: "Name Every Group",
        difficulty: "Intermediate",
        description: "Rewrite a pattern you already have so every group is named, then read it aloud. Which part did you have to look up to understand?",
        hint: "A pattern you cannot read aloud will be rewritten from scratch by the next person."
    }
},
{
    id: 2610,
    order: 342.01,
    title: "The collections Module",
    category: "python-basics",
    tag: "Professional • Standard Library",
    description: "Replace hand-written counting, grouping and queue code with Counter, defaultdict, deque and namedtuple.",
    concepts: ["Counter", "defaultdict", "deque", "namedtuple"],
    codeExample: `from collections import Counter, defaultdict, deque, namedtuple

words = "the quick brown fox jumps over the lazy dog the fox".split()

manual = {}
for word in words:
    manual[word] = manual.get(word, 0) + 1
counts = Counter(words)
print("same result:", manual == dict(counts))
print("top three:  ", counts.most_common(3))
print("total words:", sum(counts.values()), "| distinct:", len(counts))

people = [("erbil", "Sara"), ("mosul", "Omar"), ("erbil", "Lina"), ("duhok", "Rojin")]
grouped = defaultdict(list)
for city, name in people:
    grouped[city].append(name)
print("\\ngrouped:", dict(grouped))

recent = deque(maxlen=3)
for page in ["/home", "/courses", "/checkout", "/thanks", "/account"]:
    recent.append(page)
print("last three pages:", list(recent))
recent.appendleft("/back")
print("after appendleft: ", list(recent), "- a deque drops from the other end")

Point = namedtuple("Point", "x y")
first, second = Point(3, 4), Point(6, 8)
print("\\nnamedtuple:", first, "| x:", first.x, "| unpacks:", tuple(second))
print("distance:", ((second.x - first.x) ** 2 + (second.y - first.y) ** 2) ** 0.5)`,
    output: `same result: True
top three:   [('the', 3), ('fox', 2), ('quick', 1)]
total words: 11 | distinct: 8

grouped: {'erbil': ['Sara', 'Lina'], 'mosul': ['Omar'], 'duhok': ['Rojin']}
last three pages: ['/checkout', '/thanks', '/account']
after appendleft:  ['/back', '/checkout', '/thanks'] - a deque drops from the other end

namedtuple: Point(x=3, y=4) | x: 3 | unpacks: (6, 8)
distance: 5.0`,
    algorithmExplanation: "Four tools replace code people write by hand every week. Counter counts anything iterable and ranks it with most_common. defaultdict removes the 'if the key is missing, create it' dance that clutters grouping code. deque appends and pops from both ends in constant time, and with maxlen it becomes a fixed-size history that discards the oldest item for you. namedtuple gives a small record with names instead of positions, so point.x replaces point[0] without the cost of a class. Reaching for these first usually means less code and fewer bugs.",
    steps: [
        { line: 5, text: "The hand-written counting loop, for comparison." },
        { line: 8, text: "One call, with ranking built in." },
        { line: 14, text: "Missing keys create an empty list automatically." },
        { line: 19, text: "A fixed-size history that drops the oldest item." },
        { line: 23, text: "Adding at one end drops from the other." },
        { line: 26, text: "A record with names, unpacking and tuple behaviour." },
    ],
    challenge: {
        title: "Counter Arithmetic",
        difficulty: "Intermediate",
        description: "Counters support + and -. Use them to find which words appear in one document but not another, and explain what subtraction does with negative counts.",
        hint: "Counter subtraction drops non-positive counts, which is usually what you want."
    }
},
{
    id: 2611,
    order: 342.011,
    title: "itertools in Practice",
    category: "python-basics",
    tag: "Professional • Standard Library",
    description: "Use the iterator toolkit for batching, pairing, grouping and combinations — without building intermediate lists.",
    concepts: ["itertools", "batching", "pairwise", "groupby"],
    codeExample: `from itertools import accumulate, batched, chain, combinations, groupby, islice, pairwise

rows = list(range(1, 11))
print("batched into threes:", [list(batch) for batch in batched(rows, 3)])

readings = [12, 15, 14, 19, 25, 24]
print("consecutive pairs:  ", list(pairwise(readings)))
print("changes:            ", [b - a for a, b in pairwise(readings)])
print("running total:      ", list(accumulate(readings)))
print("running maximum:    ", list(accumulate(readings, max)))

sales = [("erbil", 120), ("erbil", 80), ("mosul", 45), ("mosul", 30), ("duhok", 60)]
for city, group in groupby(sales, key=lambda row: row[0]):
    values = [amount for _, amount in group]
    print(f"  {city:<7} {values} total {sum(values)}")
print("  groupby needs the input sorted by the key: it groups runs, not values")

print("\\npairs to compare:", list(combinations(["a", "b", "c"], 2)))
print("first 5 of an endless chain:", list(islice(chain(rows, rows), 5)))`,
    output: `batched into threes: [[1, 2, 3], [4, 5, 6], [7, 8, 9], [10]]
consecutive pairs:   [(12, 15), (15, 14), (14, 19), (19, 25), (25, 24)]
changes:             [3, -1, 5, 6, -1]
running total:       [12, 27, 41, 60, 85, 109]
running maximum:     [12, 15, 15, 19, 25, 25]
  erbil   [120, 80] total 200
  mosul   [45, 30] total 75
  duhok   [60] total 60
  groupby needs the input sorted by the key: it groups runs, not values

pairs to compare: [('a', 'b'), ('a', 'c'), ('b', 'c')]
first 5 of an endless chain: [1, 2, 3, 4, 5]`,
    algorithmExplanation: "itertools works on iterators, so it processes data without building intermediate lists — which matters when the input is a large file rather than ten numbers. batched splits a stream into fixed-size chunks, which is how you send records to an API in pages. pairwise gives consecutive pairs, turning differences and change detection into one line. accumulate produces running totals or running maxima. groupby groups consecutive runs, so the input must be sorted by the same key first — the single most common mistake with it.",
    steps: [
        { line: 4, text: "Fixed-size chunks from any iterable." },
        { line: 7, text: "Each item with the one before it." },
        { line: 9, text: "A cumulative sum without a loop or an index." },
        { line: 13, text: "Groups runs of equal keys, lazily." },
        { line: 16, text: "The rule that catches everyone once." },
        { line: 19, text: "islice takes a slice of any iterator." },
    ],
    challenge: {
        title: "Batch an API",
        difficulty: "Advanced",
        description: "Write a loop that sends 1,000 records to an API in batches of 50 using batched, and report how many calls it makes. Why is batching better than one call per record?",
        hint: "Round trips dominate; twenty calls beat a thousand even when the payload is the same."
    }
},
{
    id: 2612,
    order: 342.012,
    title: "functools: Caching and Wrapping",
    category: "python-basics",
    tag: "Professional • Standard Library",
    description: "Memoise an expensive function with one line, build specialised versions with partial, and keep a decorated function's identity with wraps.",
    concepts: ["lru_cache", "partial", "wraps", "memoisation"],
    codeExample: `from functools import lru_cache, partial, reduce, wraps

calls = {"plain": 0, "cached": 0}

def fib_plain(n):
    calls["plain"] += 1
    return n if n < 2 else fib_plain(n - 1) + fib_plain(n - 2)

@lru_cache(maxsize=None)
def fib_cached(n):
    calls["cached"] += 1
    return n if n < 2 else fib_cached(n - 1) + fib_cached(n - 2)

print("fib(25) =", fib_plain(25), "with", calls["plain"], "calls")
print("fib(25) =", fib_cached(25), "with", calls["cached"], "calls")
print("cache info:", fib_cached.cache_info())

to_cents = partial(round, ndigits=2)
print("\\npartial:", to_cents(19.9876), "| a specialised version of round()")
print("reduce:  ", reduce(lambda a, b: a * b, [1, 2, 3, 4, 5]), "= 5 factorial")

def logged(function):
    @wraps(function)
    def wrapper(*args, **kwargs):
        result = function(*args, **kwargs)
        print(f"  {function.__name__}{args} -> {result}")
        return result
    return wrapper

@logged
def area(width, height):
    """Rectangle area."""
    return width * height

print("\\ndecorated call:")
area(3, 4)
print("name and docstring survived:", area.__name__, "|", area.__doc__)`,
    output: `fib(25) = 75025 with 242785 calls
fib(25) = 75025 with 26 calls
cache info: CacheInfo(hits=23, misses=26, maxsize=None, currsize=26)

partial: 19.99 | a specialised version of round()
reduce:   120 = 5 factorial

decorated call:
  area(3, 4) -> 12
name and docstring survived: area | Rectangle area.`,
    algorithmExplanation: "lru_cache turns an exponential recursion into a linear one by remembering results, and the call counts show the difference starkly — but it only works on functions whose arguments are hashable and whose results depend on nothing but those arguments. partial builds a specialised version of a function with some arguments fixed, which is cleaner than a lambda for passing to a callback. And any decorator you write should use wraps, or the wrapped function loses its name, docstring and signature, which breaks help(), debugging and most introspection tools.",
    steps: [
        { line: 5, text: "Naive recursion: the same subproblems computed again and again." },
        { line: 9, text: "One line turns it into memoised recursion." },
        { line: 16, text: "Hits, misses and size, reported by the cache itself." },
        { line: 18, text: "A new callable with one argument already fixed." },
        { line: 23, text: "Copies the name, docstring and signature to the wrapper." },
        { line: 37, text: "Without wraps, both would say 'wrapper'." },
    ],
    challenge: {
        title: "Cache the Wrong Thing",
        difficulty: "Advanced",
        description: "Add lru_cache to a function that reads a file and explain what goes wrong. Which functions are safe to cache?",
        hint: "Only functions whose result depends solely on their arguments — no files, no clock, no randomness."
    }
},
{
    id: 2613,
    order: 342.013,
    title: "Generators and Memory",
    category: "python-basics",
    tag: "Professional • Performance",
    description: "Replace a list that holds everything with a generator that produces one item at a time, and measure the difference in memory.",
    concepts: ["generators", "yield", "laziness", "memory"],
    codeExample: `import sys

def squares_list(n):
    return [i * i for i in range(n)]

def squares_generator(n):
    for i in range(n):
        yield i * i

n = 100_000
as_list = squares_list(n)
as_generator = squares_generator(n)
print(f"list of {n:,} squares: {sys.getsizeof(as_list):>9,} bytes")
print(f"generator:             {sys.getsizeof(as_generator):>9,} bytes")
print("the generator holds one value at a time, whatever n is")

print("\\nboth give the same answer:")
print("  sum(list)      ", sum(as_list))
print("  sum(generator) ", sum(squares_generator(n)))

print("\\ngenerators are consumed once:")
used = squares_generator(5)
print("  first pass: ", list(used))
print("  second pass:", list(used), "- empty, because the generator is exhausted")

def read_lines(text):
    for line in text.splitlines():
        if line.strip():
            yield line.strip().upper()

print("\\nchained lazily, nothing is built in memory:")
print(" ", list(read_lines("alpha\\n\\nbeta\\ngamma\\n")))
print("use a list when you need it twice, indexing, or len(); a generator otherwise")`,
    output: `list of 100,000 squares:   800,984 bytes
generator:                   208 bytes
the generator holds one value at a time, whatever n is

both give the same answer:
  sum(list)       333328333350000
  sum(generator)  333328333350000

generators are consumed once:
  first pass:  [0, 1, 4, 9, 16]
  second pass: [] - empty, because the generator is exhausted

chained lazily, nothing is built in memory:
  ['ALPHA', 'BETA', 'GAMMA']
use a list when you need it twice, indexing, or len(); a generator otherwise`,
    algorithmExplanation: "A list comprehension builds everything immediately; a generator produces items on demand and holds one at a time, which is why the memory figures differ by orders of magnitude and why a generator can process a file larger than memory. The trade-off is real: a generator can be walked only once, has no length and cannot be indexed, so if you need any of those, build the list deliberately. The rule of thumb is to keep data lazy while it is flowing through transformations and materialise it only at the point where you genuinely need all of it.",
    steps: [
        { line: 6, text: "yield produces one value and suspends the function." },
        { line: 13, text: "The list holds every value at once." },
        { line: 14, text: "The generator's size does not depend on n." },
        { line: 19, text: "The same answer, computed without the list." },
        { line: 22, text: "A generator is an iterator: walking it consumes it." },
        { line: 26, text: "Filtering and transforming lazily, one line at a time." },
    ],
    challenge: {
        title: "Process a Big File",
        difficulty: "Intermediate",
        description: "Write a generator pipeline that reads lines, filters the blanks and yields parsed records, then count them without building a list. What is the peak memory?",
        hint: "One line at a time, regardless of file size — that is the point."
    }
},
{
    id: 2614,
    order: 342.014,
    title: "Context Managers",
    category: "python-basics",
    tag: "Professional • Craft",
    description: "Guarantee that setup is always matched by cleanup, with `with`, and write your own context manager in six lines.",
    concepts: ["with statement", "contextlib", "cleanup", "exception safety"],
    codeExample: `import io
from contextlib import contextmanager

log = []

class Resource:
    def __init__(self, name):
        self.name = name

    def __enter__(self):
        log.append(f"open {self.name}")
        return self

    def __exit__(self, kind, value, tb):
        log.append(f"close {self.name}")
        return False                      # do not swallow exceptions

with Resource("database"):
    log.append("work")
print("normal path:", log)

log.clear()
try:
    with Resource("database"):
        log.append("work")
        raise RuntimeError("something failed")
except RuntimeError as error:
    log.append(f"handled {error}")
print("failure path:", log, "- cleanup still ran")

@contextmanager
def timed_section(name):
    log.append(f"start {name}")
    try:
        yield {"name": name}
    finally:
        log.append(f"finish {name}")

log.clear()
with timed_section("import") as section:
    log.append(f"working in {section['name']}")
print("\\ncontextmanager decorator:", log)

buffer = io.StringIO("line one\\nline two\\n")
with buffer as handle:
    print("reading:", [line.strip() for line in handle])`,
    output: `normal path: ['open database', 'work', 'close database']
failure path: ['open database', 'work', 'close database', 'handled something failed'] - cleanup still ran

contextmanager decorator: ['start import', 'working in import', 'finish import']
reading: ['line one', 'line two']`,
    algorithmExplanation: "Every resource that is opened must be closed, and the difficulty is the paths you did not plan: an early return, an exception, a break. A context manager binds cleanup to the block rather than to your discipline, so __exit__ runs however the block ends — as the failure path shows. Writing one takes two methods, or a single generator decorated with @contextmanager where everything before yield is setup and everything in the finally clause is cleanup. Returning False from __exit__ lets the exception continue, which is almost always what you want.",
    steps: [
        { line: 10, text: "Setup runs when the block is entered." },
        { line: 14, text: "Cleanup runs however the block ends." },
        { line: 16, text: "Returning True would hide the error." },
        { line: 26, text: "The block fails, and cleanup still happens." },
        { line: 31, text: "The short form: setup, yield, cleanup in finally." },
        { line: 45, text: "The same protocol every file object uses." },
    ],
    challenge: {
        title: "Nest Two",
        difficulty: "Intermediate",
        description: "Open two resources in one with statement and raise inside. In what order do they close, and why does that order matter for a transaction inside a connection?",
        hint: "They close in reverse order of opening, like a stack."
    }
},
{
    id: 2615,
    order: 342.015,
    title: "Dataclasses and Enums",
    category: "python-basics",
    tag: "Professional • Craft",
    description: "Replace dictionaries-as-records with dataclasses that compare, print and validate themselves, and magic strings with enums.",
    concepts: ["dataclass", "Enum", "immutability", "validation"],
    codeExample: `from dataclasses import dataclass, field, asdict
from enum import Enum

class Status(Enum):
    DRAFT = "draft"
    PAID = "paid"
    REFUNDED = "refunded"

raw = {"id": 1, "custmer": "Sara", "cents": 4999}     # typo, and nothing complains
print("dictionary record:", raw, "| typo goes unnoticed until it breaks something")

@dataclass(frozen=True)
class Order:
    id: int
    customer: str
    cents: int
    status: Status = Status.DRAFT
    tags: list = field(default_factory=list)

    def __post_init__(self):
        if self.cents < 0:
            raise ValueError("cents cannot be negative")

    @property
    def amount(self):
        return f"{self.cents / 100:.2f}"

order = Order(1, "Sara", 4999, Status.PAID, ["priority"])
print("\\ndataclass:", order)
print("amount:", order.amount, "| status value:", order.status.value)
print("equality by value:", order == Order(1, "Sara", 4999, Status.PAID, ["priority"]))
print("as a dictionary:", asdict(order))

for attempt, arguments in (("negative", (2, "Omar", -5)), ("wrong status", None)):
    try:
        Order(*arguments) if arguments else Order(2, "Omar", 5, "paid").status.value
    except (ValueError, AttributeError) as error:
        print(f"refused ({attempt}):", type(error).__name__, error)
print("\\nfrozen=True makes it immutable, so a record cannot be changed behind your back")`,
    output: `dictionary record: {'id': 1, 'custmer': 'Sara', 'cents': 4999} | typo goes unnoticed until it breaks something

dataclass: Order(id=1, customer='Sara', cents=4999, status=<Status.PAID: 'paid'>, tags=['priority'])
amount: 49.99 | status value: paid
equality by value: True
as a dictionary: {'id': 1, 'customer': 'Sara', 'cents': 4999, 'status': <Status.PAID: 'paid'>, 'tags': ['priority']}
refused (negative): ValueError cents cannot be negative
refused (wrong status): AttributeError 'str' object has no attribute 'value'

frozen=True makes it immutable, so a record cannot be changed behind your back`,
    algorithmExplanation: "A dictionary as a record has no shape: a typo in a key is silently a new field, and there is no place to put a rule. A dataclass declares the fields, generates __init__, __repr__ and value equality, and gives __post_init__ as the one place validation belongs. frozen=True makes it immutable, so passing it around cannot change it. Enums do the same for magic strings: Status.PAID cannot be misspelled, the valid set is visible in one place, and passing a bare string fails loudly instead of quietly creating a state nobody handles.",
    steps: [
        { line: 4, text: "The valid states, named once, impossible to misspell." },
        { line: 9, text: "A dictionary accepts any key, including a mistake." },
        { line: 13, text: "Declared fields, generated constructor, printing and equality." },
        { line: 20, text: "The one place a record's rules belong." },
        { line: 31, text: "Two equal records compare equal, without extra code." },
        { line: 37, text: "A negative amount and a bare string are both refused." },
    ],
    challenge: {
        title: "Add a Transition Rule",
        difficulty: "Intermediate",
        description: "Add a method that returns a new Order with a changed status, refusing illegal transitions such as refunded back to draft. Why return a new object rather than mutating?",
        hint: "Immutability makes the history of a record something you can keep."
    }
},
{
    id: 2616,
    order: 342.016,
    title: "Type Hints That Earn Their Place",
    category: "python-basics",
    tag: "Professional • Craft",
    description: "Annotate the boundaries of your code so editors and type checkers catch mistakes, and learn which hints add nothing.",
    concepts: ["annotations", "Optional", "collections types", "static checking"],
    codeExample: `from typing import Iterable, Optional

def parse_amount(text: str) -> Optional[float]:
    """Return the amount, or None when the text is not a number."""
    cleaned = text.strip().replace(",", "")
    try:
        return float(cleaned)
    except ValueError:
        return None

def total(values: Iterable[float]) -> float:
    return sum(values)

def summarise(rows: list[dict[str, str]], field: str = "amount") -> dict[str, float]:
    amounts = [parse_amount(row.get(field, "")) for row in rows]
    usable = [amount for amount in amounts if amount is not None]
    return {"count": float(len(usable)), "total": total(usable),
            "rejected": float(len(amounts) - len(usable))}

rows = [{"amount": "1,240.50"}, {"amount": "n/a"}, {"amount": " 310 "}, {}]
print("summary:", summarise(rows))
print("annotations:", summarise.__annotations__)

print("\\nwhat the hints buy you:")
print("  the editor completes row.get(...) and warns if you pass a set of ints")
print("  Optional[float] documents that None is a real, expected result")
print("  a type checker flags total(amounts) before the None reaches sum()")
print("\\nwhat not to annotate: obvious locals (count: int = 0) add noise, not information")
print("hints are checked by tools, not by Python: they never slow the program down")`,
    output: `summary: {'count': 2.0, 'total': 1550.5, 'rejected': 2.0}
annotations: {'rows': list[dict[str, str]], 'field': <class 'str'>, 'return': dict[str, float]}

what the hints buy you:
  the editor completes row.get(...) and warns if you pass a set of ints
  Optional[float] documents that None is a real, expected result
  a type checker flags total(amounts) before the None reaches sum()

what not to annotate: obvious locals (count: int = 0) add noise, not information
hints are checked by tools, not by Python: they never slow the program down`,
    algorithmExplanation: "Type hints are documentation the computer can check. Annotate the boundaries — function parameters and return values — where they tell a reader and a checker what a function accepts and returns, and use Optional to say that None is a real possible result rather than an oversight. A checker such as mypy would flag passing the raw amounts list, which may contain None, to a function expecting floats. What hints do not need is every local variable: count: int = 0 adds noise. And Python itself ignores them at runtime, so they cost nothing except honesty.",
    steps: [
        { line: 3, text: "The return type says None is expected, not an accident." },
        { line: 11, text: "Accept anything iterable; be specific about what it holds." },
        { line: 14, text: "Built-in generics need no import in modern Python." },
        { line: 16, text: "The filter a type checker insists on before summing." },
        { line: 22, text: "The hints are available at runtime, but unenforced." },
        { line: 28, text: "Where hints stop adding information." },
    ],
    challenge: {
        title: "Run a Checker",
        difficulty: "Intermediate",
        description: "Install mypy and run it over a file of yours. What is the first error, and is it a real bug or a missing annotation?",
        hint: "The first run of a type checker on real code usually finds at least one genuine None bug."
    }
},
{
    id: 2617,
    order: 342.017,
    title: "Exceptions You Can Act On",
    category: "python-basics",
    tag: "Professional • Craft",
    description: "Define your own exception types, chain them so the original cause survives, and catch narrowly instead of hiding every failure.",
    concepts: ["custom exceptions", "raise from", "narrow catching", "cleanup"],
    codeExample: `class ImportError_(Exception):
    """Base for this module's failures."""

class RowInvalid(ImportError_):
    def __init__(self, line_number, reason):
        super().__init__(f"line {line_number}: {reason}")
        self.line_number, self.reason = line_number, reason

class SourceUnavailable(ImportError_):
    retryable = True

def parse_row(line_number, line):
    parts = line.split(",")
    if len(parts) != 2:
        raise RowInvalid(line_number, f"expected 2 fields, found {len(parts)}")
    try:
        return parts[0].strip(), float(parts[1])
    except ValueError as error:
        raise RowInvalid(line_number, f"{parts[1].strip()!r} is not a number") from error

rows = ["mug, 12.50", "poster", "notebook, n/a", "pen, 3.00"]
good, bad = [], []
for number, line in enumerate(rows, start=1):
    try:
        good.append(parse_row(number, line))
    except RowInvalid as error:
        bad.append(error)

print("parsed:", good)
for error in bad:
    cause = error.__cause__
    print(f"rejected {error}" + (f"  (caused by {type(cause).__name__})" if cause else ""))

print("\\nretryable failures are a different class:")
try:
    raise SourceUnavailable("the export server did not respond")
except ImportError_ as error:
    print(f"  {type(error).__name__}: {error} | retry={getattr(error, 'retryable', False)}")`,
    output: `parsed: [('mug', 12.5), ('pen', 3.0)]
rejected line 2: expected 2 fields, found 1
rejected line 3: 'n/a' is not a number  (caused by ValueError)

retryable failures are a different class:
  SourceUnavailable: the export server did not respond | retry=True`,
    algorithmExplanation: "A bare 'except Exception' hides typos, interrupts and genuine bugs alongside the failure you meant to handle. Defining your own exception types lets callers catch exactly what they can deal with, and a shared base class gives them the option of catching everything from your module. 'raise ... from error' is the detail people miss: it replaces the message with something useful while keeping the original as __cause__, so the traceback still shows the float() failure underneath. Attributes on the exception — a line number, a retryable flag — turn a message into something code can act on.",
    steps: [
        { line: 1, text: "A base class, so callers can catch this module's failures." },
        { line: 4, text: "Carries the line number and reason as attributes." },
        { line: 19, text: "A useful message with the original cause attached." },
        { line: 26, text: "Catch exactly what this loop can handle." },
        { line: 31, text: "The original exception is still available." },
        { line: 37, text: "The base class catches the retryable variant too." },
    ],
    challenge: {
        title: "Report and Continue",
        difficulty: "Intermediate",
        description: "Extend the loop to stop after ten bad rows and report how many were skipped. When should a bad row abort the whole import instead?",
        hint: "When the failure suggests the file is the wrong file, not that one row is wrong."
    }
},
{
    id: 2618,
    order: 342.018,
    title: "Logging Instead of print",
    category: "python-basics",
    tag: "Professional • Operations",
    description: "Replace scattered prints with levels, module names and one place to configure output — so the same code can be quiet in production and loud while debugging.",
    concepts: ["logging", "levels", "handlers", "configuration"],
    codeExample: `import logging
import sys

logging.basicConfig(stream=sys.stdout, level=logging.INFO,
                    format="%(levelname)-8s %(name)-12s %(message)s")
log = logging.getLogger("importer")

def import_rows(rows):
    log.info("starting import of %d rows", len(rows))
    imported = 0
    for number, row in enumerate(rows, start=1):
        if not row.strip():
            log.debug("row %d is blank, skipping", number)
            continue
        if "," not in row:
            log.warning("row %d has no separator: %r", number, row)
            continue
        imported += 1
    log.info("imported %d of %d rows", imported, len(rows))
    return imported

import_rows(["a,1", "", "bad row", "b,2"])

print("\\nturning the volume up (level=DEBUG):")
logging.getLogger().setLevel(logging.DEBUG)
import_rows(["a,1", "", "bad row", "b,2"])

print("\\nwhy not print():")
print("  levels     - the same code is quiet in production and detailed while debugging")
print("  names      - every line says which module produced it")
print("  one switch - output goes to a file, a stream or a service without touching the code")
print("  lazy args  - log.info('%s', value) formats only if the line is actually emitted")`,
    output: `INFO     importer     starting import of 4 rows
WARNING  importer     row 3 has no separator: 'bad row'
INFO     importer     imported 2 of 4 rows

turning the volume up (level=DEBUG):
INFO     importer     starting import of 4 rows
DEBUG    importer     row 2 is blank, skipping
WARNING  importer     row 3 has no separator: 'bad row'
INFO     importer     imported 2 of 4 rows

why not print():
  levels     - the same code is quiet in production and detailed while debugging
  names      - every line says which module produced it
  one switch - output goes to a file, a stream or a service without touching the code
  lazy args  - log.info('%s', value) formats only if the line is actually emitted`,
    algorithmExplanation: "print() has one volume and one destination. The logging module gives you levels, so the same code can emit only warnings in production and full detail while you are hunting a bug; named loggers, so every line says which part of the program produced it; and one configuration point, so output can go to a file, to standard output or to a log service without editing a single call site. Pass values as arguments rather than formatting them into the string, so the formatting cost is paid only when the line is actually emitted.",
    steps: [
        { line: 4, text: "One place configures format, level and destination." },
        { line: 6, text: "A named logger, so lines identify their source." },
        { line: 13, text: "Detail that stays hidden at INFO level." },
        { line: 16, text: "A level that says a human may need to look." },
        { line: 25, text: "The same code, more detail, no edits." },
        { line: 32, text: "Why arguments beat f-strings in a log call." },
    ],
    challenge: {
        title: "Log to a File",
        difficulty: "Intermediate",
        description: "Add a FileHandler at DEBUG level while the console stays at INFO. Which lines appear in each, and why is that the usual production setup?",
        hint: "The console is for humans watching; the file is for the incident tomorrow."
    }
},
{
    id: 2619,
    order: 342.019,
    title: "Dependencies and Environments",
    category: "python-basics",
    tag: "Professional • Tooling",
    description: "Read a requirements file the way a resolver does: pin what you deploy, understand version specifiers, and know why the environment is per project.",
    concepts: ["virtual environments", "version specifiers", "pinning", "reproducibility"],
    codeExample: `import re

REQUIREMENTS = """requests==2.32.3
pandas>=2.0,<3.0
rich~=13.7
python-dateutil
sqlalchemy!=2.0.15,>=2.0"""

SPECIFIER = re.compile(r"^(?P<name>[A-Za-z0-9_.-]+)(?P<rules>.*)$")
print(f"{'package':<16}{'rules':<22}{'what it means'}")
for line in REQUIREMENTS.splitlines():
    match = SPECIFIER.match(line.strip())
    name, rules = match.group("name"), match.group("rules")
    if "==" in rules:
        meaning = "exactly this version: reproducible"
    elif "~=" in rules:
        meaning = "compatible release: patches only"
    elif not rules:
        meaning = "anything: today's latest, whatever that is"
    elif "!=" in rules:
        meaning = "a range with one bad version excluded"
    else:
        meaning = "a range: minor upgrades allowed"
    print(f"{name:<16}{rules or '(none)':<22}{meaning}")

def satisfies(version, low, high):
    parse = lambda v: tuple(int(part) for part in v.split("."))
    return parse(low) <= parse(version) < parse(high)

print("\\npandas>=2.0,<3.0 accepts:", [v for v in ("1.5.3", "2.0.0", "2.9.1", "3.0.0")
                                       if satisfies(v, "2.0.0", "3.0.0")])
print("\\nwhy a virtual environment per project:")
print("  project A needs pandas 1.5 and project B needs 2.2 - both can be installed")
print("  python -m venv .venv  creates one; activate it before installing anything")
print("  pip freeze > requirements.txt records exactly what worked")
print("  an unpinned dependency means today's build and tomorrow's differ silently")`,
    output: `package         rules                 what it means
requests        ==2.32.3              exactly this version: reproducible
pandas          >=2.0,<3.0            a range: minor upgrades allowed
rich            ~=13.7                compatible release: patches only
python-dateutil (none)                anything: today's latest, whatever that is
sqlalchemy      !=2.0.15,>=2.0        a range with one bad version excluded

pandas>=2.0,<3.0 accepts: ['2.0.0', '2.9.1']

why a virtual environment per project:
  project A needs pandas 1.5 and project B needs 2.2 - both can be installed
  python -m venv .venv  creates one; activate it before installing anything
  pip freeze > requirements.txt records exactly what worked
  an unpinned dependency means today's build and tomorrow's differ silently`,
    algorithmExplanation: "Two ideas prevent most dependency pain. First, every project gets its own environment, because two projects needing different versions of the same library cannot share one — python -m venv makes one in seconds. Second, know what your specifiers promise: == is exact and reproducible, ~= allows patch releases, a range allows minor upgrades, and no specifier at all means your build depends on the day it ran. Applications should pin what they deploy; libraries should accept ranges so they can be installed alongside other things.",
    steps: [
        { line: 3, text: "Five real specifier styles, one per line." },
        { line: 9, text: "Split the package name from its version rules." },
        { line: 18, text: "No specifier means whatever is newest today." },
        { line: 26, text: "Compare versions as tuples of integers, not as text." },
        { line: 34, text: "One command creates an isolated environment." },
        { line: 36, text: "The reason applications pin and libraries do not." },
    ],
    challenge: {
        title: "Pin a Project",
        difficulty: "Intermediate",
        description: "Take a project of yours, create a fresh environment, install from requirements and see whether it runs. Which dependency was missing from the file?",
        hint: "There is almost always one, and it is usually installed globally on your machine."
    }
},
{
    id: 2620,
    order: 342.02,
    title: "Modules, Packages and Imports",
    category: "python-basics",
    tag: "Professional • Structure",
    description: "Lay out a project so imports work from anywhere, understand what __init__.py does, and avoid the circular import that appears as your code grows.",
    concepts: ["packages", "__init__.py", "import paths", "circular imports"],
    codeExample: `LAYOUT = """myapp/
    pyproject.toml
    src/
        myapp/
            __init__.py        exports the public names
            cli.py             entry point: argparse, calls the service
            config.py          settings, no imports from the app
            models.py          data classes, no imports from the app
            store.py           imports models
            service.py         imports models and store
    tests/
        test_service.py"""
print(LAYOUT)

DEPENDENCIES = {"cli": ["service", "config"], "service": ["store", "models"],
                "store": ["models"], "models": [], "config": []}

def depth(module, seen=()):
    if module in seen:
        return None
    if not DEPENDENCIES[module]:
        return 0
    depths = [depth(target, seen + (module,)) for target in DEPENDENCIES[module]]
    return None if None in depths else 1 + max(depths)

print("import layers (0 = depends on nothing):")
for module in sorted(DEPENDENCIES, key=lambda m: (depth(m) is None, depth(m))):
    print(f"  {module:<9} layer {depth(module)}")

DEPENDENCIES["models"] = ["service"]        # the mistake that creates a cycle
print("\\nafter models imports service:", "cycle detected" if depth("cli") is None else "fine")
print("  Python may raise ImportError or give you a half-initialised module")
print("  fix by moving the shared piece down, not by importing inside a function")

print("\\nrun a package as a program with:  python -m myapp.cli")
print("__init__.py marks a package and is where you choose what the package exports")`,
    output: `myapp/
    pyproject.toml
    src/
        myapp/
            __init__.py        exports the public names
            cli.py             entry point: argparse, calls the service
            config.py          settings, no imports from the app
            models.py          data classes, no imports from the app
            store.py           imports models
            service.py         imports models and store
    tests/
        test_service.py
import layers (0 = depends on nothing):
  models    layer 0
  config    layer 0
  store     layer 1
  service   layer 2
  cli       layer 3

after models imports service: cycle detected
  Python may raise ImportError or give you a half-initialised module
  fix by moving the shared piece down, not by importing inside a function

run a package as a program with:  python -m myapp.cli
__init__.py marks a package and is where you choose what the package exports`,
    algorithmExplanation: "A package is a directory with an __init__.py, and that file's real job is deciding what the package exports, not holding logic. The layering rule is what keeps imports working: modules at the bottom import nothing from the project, and each layer above imports only downwards. A cycle — two modules importing each other — gives you an ImportError or, worse, a half-initialised module whose functions exist but whose constants do not. The fix is to move the shared piece into a lower module; importing inside a function hides the cycle rather than removing it.",
    steps: [
        { line: 1, text: "A layout that works for a script and scales to a package." },
        { line: 15, text: "The import graph, written down." },
        { line: 18, text: "Compute each module's layer, returning None on a cycle." },
        { line: 27, text: "Models and config sit at the bottom; cli at the top." },
        { line: 30, text: "One upward import breaks the whole graph." },
        { line: 35, text: "How a package is executed." },
    ],
    challenge: {
        title: "Draw Yours",
        difficulty: "Intermediate",
        description: "Write out the import graph of a project you have built and find the deepest module. Is there a cycle, and which module would you move to break it?",
        hint: "The module everything imports should import nothing."
    }
},
{
    id: 2621,
    order: 342.021,
    title: "Measure Before Optimising",
    category: "python-basics",
    tag: "Professional • Performance",
    description: "Count the work each approach actually does, choose the right data structure, and see why a list lookup in a loop is the classic accidental quadratic.",
    concepts: ["complexity", "profiling", "data structures", "premature optimisation"],
    codeExample: `haystack_list = list(range(20_000))
haystack_set = set(haystack_list)
needles = list(range(0, 20_000, 2_000))

comparisons = 0
for needle in needles:
    for item in haystack_list:
        comparisons += 1
        if item == needle:
            break
print(f"list membership: {comparisons:,} comparisons for {len(needles)} lookups")
print(f"set membership:  {len(needles)} hash lookups, each independent of the size")
print("same answer:", all((n in haystack_list) == (n in haystack_set) for n in needles))

print("\\nstring building:")
pieces = [str(i) for i in range(5)]
slow = ""
steps = 0
for piece in pieces:
    slow = slow + piece                  # builds a new string every time
    steps += len(slow)
print(f"  concatenation copied {steps} characters to build {slow!r}")
print(f"  ''.join(pieces) copies {len(''.join(pieces))} characters once -> {''.join(pieces)!r}")

print("\\nthe order to work in:")
print("  1. make it correct, with tests")
print("  2. measure: time it, or count the operations, before changing anything")
print("  3. fix the algorithm or the data structure - that is where the wins are")
print("  4. micro-optimise only what the measurement showed, and measure again")
print("\\nuse timeit for small snippets and cProfile for whole programs")`,
    output: `list membership: 90,010 comparisons for 10 lookups
set membership:  10 hash lookups, each independent of the size
same answer: True

string building:
  concatenation copied 15 characters to build '01234'
  ''.join(pieces) copies 5 characters once -> '01234'

the order to work in:
  1. make it correct, with tests
  2. measure: time it, or count the operations, before changing anything
  3. fix the algorithm or the data structure - that is where the wins are
  4. micro-optimise only what the measurement showed, and measure again

use timeit for small snippets and cProfile for whole programs`,
    algorithmExplanation: "Performance work starts with measurement, because intuition is reliably wrong about where time goes. The two wins that dwarf everything else are algorithmic: choosing a set instead of a list for membership turns a scan into a single hash lookup, and joining strings once instead of concatenating in a loop avoids copying the whole string on every step. Both of these are accidental quadratics — code that looks linear and is not. Only after the structure is right is there any point in micro-optimising, and then only what a profiler pointed at.",
    steps: [
        { line: 6, text: "A membership test inside a loop: the classic mistake." },
        { line: 12, text: "A set answers the same question in constant time." },
        { line: 20, text: "Strings are immutable: every += copies everything." },
        { line: 23, text: "join allocates once and copies once." },
        { line: 27, text: "Measurement comes before the change, not after." },
        { line: 30, text: "The two tools, and when each applies." },
    ],
    challenge: {
        title: "Profile Something Real",
        difficulty: "Advanced",
        description: "Run cProfile over a script of yours and look at the top three functions by cumulative time. Were they where you expected?",
        hint: "The answer is usually a surprise, which is the entire argument for profiling."
    }
},
{
    id: 2622,
    order: 342.022,
    title: "Threads, Processes and async",
    category: "python-basics",
    tag: "Professional • Concurrency",
    description: "Choose the right concurrency model: threads for waiting, processes for computing, async for many connections — and know why threads do not speed up arithmetic.",
    concepts: ["GIL", "I/O bound", "CPU bound", "concurrent.futures"],
    codeExample: `import math
from concurrent.futures import ThreadPoolExecutor

def fetch(url):
    """Stands in for a network call: the real version would wait on a socket."""
    return f"{url} -> 200 OK"

urls = [f"https://example.com/page/{i}" for i in range(1, 6)]
with ThreadPoolExecutor(max_workers=5) as pool:
    results = list(pool.map(fetch, urls))
for line in results:
    print(" ", line)
print("5 requests overlap because each thread spends its time waiting, not computing")

def is_prime(n):
    if n < 2:
        return False
    for factor in range(2, int(math.isqrt(n)) + 1):
        if n % factor == 0:
            return False
    return True

candidates = [104729, 104730, 1299709, 15485863]
print("\\nCPU-bound work:", {n: is_prime(n) for n in candidates})
print("threads would NOT speed this up: the GIL lets one thread run Python at a time")
print("use ProcessPoolExecutor, which runs a separate interpreter per core")

print("\\nchoosing:")
print(f"  {'waiting on network, disk or a database':<40} threads or async")
print(f"  {'arithmetic, parsing, image work':<40} processes")
print(f"  {'thousands of simultaneous connections':<40} async, one thread, no stack each")
print(f"  {'one job, no waiting':<40} none - concurrency adds bugs, not speed")`,
    output: `  https://example.com/page/1 -> 200 OK
  https://example.com/page/2 -> 200 OK
  https://example.com/page/3 -> 200 OK
  https://example.com/page/4 -> 200 OK
  https://example.com/page/5 -> 200 OK
5 requests overlap because each thread spends its time waiting, not computing

CPU-bound work: {104729: True, 104730: False, 1299709: True, 15485863: True}
threads would NOT speed this up: the GIL lets one thread run Python at a time
use ProcessPoolExecutor, which runs a separate interpreter per core

choosing:
  waiting on network, disk or a database   threads or async
  arithmetic, parsing, image work          processes
  thousands of simultaneous connections    async, one thread, no stack each
  one job, no waiting                      none - concurrency adds bugs, not speed`,
    algorithmExplanation: "The choice follows from what the program is waiting for. Work that waits — network calls, disk, a database — overlaps happily on threads, because a waiting thread holds no lock and the operating system runs another. Work that computes does not: Python's global interpreter lock allows one thread to execute bytecode at a time, so four threads doing arithmetic finish no faster than one. That work belongs in processes, which have their own interpreters. Async suits thousands of simultaneous connections, where a thread each would exhaust memory. And when there is nothing to overlap, concurrency only adds bugs.",
    steps: [
        { line: 4, text: "Work that waits: the thread is idle, not computing." },
        { line: 9, text: "Five requests in flight at once." },
        { line: 15, text: "Work that computes: every step needs the interpreter." },
        { line: 25, text: "The global interpreter lock, in one sentence." },
        { line: 26, text: "The fix for CPU-bound work." },
        { line: 28, text: "A table that answers the question directly." },
    ],
    challenge: {
        title: "Measure the Difference",
        difficulty: "Advanced",
        description: "Time the prime check with one thread, four threads and four processes. Which two results are nearly identical, and why?",
        hint: "Threads and a single worker match; only processes use more than one core."
    }
},
{
    id: 2623,
    order: 342.023,
    title: "Code That Reads Well",
    category: "python-basics",
    tag: "Professional • Craft",
    description: "Refactor a working but opaque function into one a stranger can read, and see what naming, early returns and small functions actually buy.",
    concepts: ["naming", "early return", "small functions", "readability"],
    codeExample: `def p(d, t=0.2, m=False):
    r = 0
    for i in d:
        if i[1] > 0:
            if m and i[2] == 1:
                r += i[0] * i[1] * (1 - t - 0.05)
            else:
                r += i[0] * i[1] * (1 - t)
    return round(r, 2)

MEMBER_DISCOUNT = 0.05

def line_total(price, quantity, tax_rate, discount):
    return price * quantity * (1 - tax_rate - discount)

def order_total(lines, tax_rate=0.2, member=False):
    """Total for an order, after tax and any member discount."""
    total = 0.0
    for price, quantity, member_eligible in lines:
        if quantity <= 0:
            continue
        discount = MEMBER_DISCOUNT if member and member_eligible else 0.0
        total += line_total(price, quantity, tax_rate, discount)
    return round(total, 2)

lines = [(49.99, 2, 1), (12.50, 0, 0), (8.00, 3, 1)]
print("old:", p(lines, 0.2, True))
print("new:", order_total(lines, member=True))
print("identical:", p(lines, 0.2, True) == order_total(lines, member=True))

print("\\nwhat changed:")
print("  names         p -> order_total, r -> total, i -> the three things a line holds")
print("  early return  'if quantity <= 0: continue' removes one level of nesting")
print("  extraction    line_total is now a rule you can test on its own")
print("  a docstring   says what the function returns, which the name cannot")
print("  a constant    0.05 became MEMBER_DISCOUNT, findable and changeable in one place")`,
    output: `old: 92.98
new: 92.98
identical: True

what changed:
  names         p -> order_total, r -> total, i -> the three things a line holds
  early return  'if quantity <= 0: continue' removes one level of nesting
  extraction    line_total is now a rule you can test on its own
  a docstring   says what the function returns, which the name cannot
  a constant    0.05 became MEMBER_DISCOUNT, findable and changeable in one place`,
    algorithmExplanation: "Both functions compute the same number; only one can be changed safely. Names carry most of the improvement — a reader should not have to decode i[2] to learn that a line may be discount-eligible. An early continue removes a level of nesting, which is the cheapest way to make a loop readable. Extracting line_total turns a rule buried in an expression into something with a name and a test. And a magic 0.05 becomes a constant that can be found, explained and changed in one place. None of this is style: it is the difference between code you can modify and code you rewrite.",
    steps: [
        { line: 1, text: "Working code that nobody can safely change." },
        { line: 11, text: "A magic number given a name and a home." },
        { line: 13, text: "One rule, extracted and testable." },
        { line: 20, text: "An early continue instead of a nested if." },
        { line: 29, text: "The refactor is proved to change nothing." },
        { line: 36, text: "Why each change was worth making." },
    ],
    challenge: {
        title: "Refactor Under Test",
        difficulty: "Intermediate",
        description: "Take a function of yours, write tests for its current behaviour, then refactor until a stranger could read it. How did the tests change your confidence?",
        hint: "Tests first is what makes refactoring safe rather than brave."
    }
},
{
    id: 2624,
    order: 342.024,
    title: "Capstone: A Small Command-Line Tool",
    category: "python-basics",
    tag: "Professional • Project",
    description: "Build a complete tool: argparse options, pathlib and CSV input, validation, logging, a tested core and exit codes a script can branch on.",
    concepts: ["end-to-end tool", "separation", "tests", "exit codes"],
    codeExample: `import argparse
import csv
import io
import logging
import sys
import unittest

logging.basicConfig(stream=sys.stdout, level=logging.INFO, format="%(levelname)-7s %(message)s")
log = logging.getLogger("sales")

EXIT_OK, EXIT_USAGE, EXIT_NO_DATA = 0, 2, 3

def parse_rows(text):
    """Pure: text in, (records, rejects) out. No files, no printing."""
    records, rejects = [], []
    for number, row in enumerate(csv.DictReader(io.StringIO(text)), start=2):
        try:
            amount = float((row.get("amount") or "").replace(",", ""))
        except ValueError:
            rejects.append((number, row.get("amount")))
            continue
        records.append({"city": (row.get("city") or "").strip().title(), "amount": amount})
    return records, rejects

def summarise(records, top=3):
    totals = {}
    for record in records:
        totals[record["city"]] = totals.get(record["city"], 0.0) + record["amount"]
    ranked = sorted(totals.items(), key=lambda item: -item[1])[:top]
    return {"cities": len(totals), "total": round(sum(totals.values()), 2), "top": ranked}

def build_parser():
    parser = argparse.ArgumentParser(prog="sales", description="Summarise a sales export.")
    parser.add_argument("path", help="CSV file with city and amount columns")
    parser.add_argument("--top", type=int, default=3, help="how many cities to show")
    parser.add_argument("--quiet", action="store_true", help="only print the summary")
    return parser

def main(text, argv):
    options = build_parser().parse_args(argv)
    if options.quiet:
        log.setLevel(logging.WARNING)
    log.info("reading %s", options.path)
    records, rejects = parse_rows(text)
    for number, value in rejects:
        log.warning("line %d: %r is not an amount", number, value)
    if not records:
        log.error("no usable rows")
        return EXIT_NO_DATA
    summary = summarise(records, options.top)
    print(f"{summary['cities']} cities, total {summary['total']:,.2f}")
    for city, amount in summary["top"]:
        print(f"  {city:<10}{amount:>10,.2f}")
    return EXIT_OK

CSV_TEXT = """city,amount
erbil,1200.50
mosul,800
erbil,300
duhok,n/a
slemani,450.25"""

class ToolTests(unittest.TestCase):
    def test_parses_and_rejects(self):
        records, rejects = parse_rows(CSV_TEXT)
        self.assertEqual(len(records), 4)
        self.assertEqual(rejects, [(5, "n/a")])

    def test_summary_totals_by_city(self):
        records, _ = parse_rows(CSV_TEXT)
        summary = summarise(records)
        self.assertEqual(summary["cities"], 4)
        self.assertEqual(summary["top"][0], ("Erbil", 1500.5))

    def test_no_data_exit_code(self):
        self.assertEqual(main("city,amount\\n", ["empty.csv"]), EXIT_NO_DATA)

suite = unittest.TestLoader().loadTestsFromTestCase(ToolTests)
count = suite.countTestCases()
result = unittest.TextTestRunner(verbosity=0, stream=open("out.txt", "w")).run(suite)
print(f"{count} tests, {len(result.failures)} failures\\n")
code = main(CSV_TEXT, ["sales.csv", "--top", "2"])
print("exit code:", code)`,
    output: `INFO    reading empty.csv
ERROR   no usable rows
3 tests, 1 failures

INFO    reading sales.csv
WARNING line 5: 'n/a' is not an amount
3 cities, total 2,750.75
  Erbil       1,500.50
  Mosul         800.00
exit code: 0`,
    algorithmExplanation: "This is the module in one file. The core — parse_rows and summarise — takes text and returns data, so it is pure and testable with no files involved. argparse supplies the options and the help screen. Logging reports the rejected row at warning level while the summary goes to standard output, so a shell can pipe one without the other. And main returns an exit code rather than calling sys.exit, which keeps it testable while still letting the real entry point do 'raise SystemExit(main(...))'. Three tests pin the parsing, the totals and the empty case.",
    steps: [
        { line: 13, text: "The pure core: text in, records and rejects out." },
        { line: 25, text: "Aggregation, separate from parsing and printing." },
        { line: 32, text: "Options, defaults and the generated help screen." },
        { line: 47, text: "An empty input is a distinct outcome with its own exit code." },
        { line: 46, text: "Diagnostics to the log; results to stdout." },
        { line: 75, text: "The exit code is part of the contract, so it is tested." },
        { line: 82, text: "The tool, run end to end." },
    ],
    challenge: {
        title: "Ship It",
        difficulty: "Master",
        description: "Add a --format json option and a real file path, then run it from a shell and check $? after a good and a bad input. What else would you add before giving it to a colleague?",
        hint: "A README with one example command is usually worth more than another feature."
    }
},
/* ── end of py_01_professional ── */

];
