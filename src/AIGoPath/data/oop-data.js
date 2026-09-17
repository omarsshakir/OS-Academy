/* ============================================================
   AlgoPath — Python Objects & Data Model: CONCEPT DATA
   ------------------------------------------------------------
   Every concept in the Objects & Data Model section lives here
   as one array. Edit / add / remove concepts in this file only.
   Loaded before oop.js (the list page) and before
   oop-concept.js (the single-concept page) — both read this data.

   Every "output" below is the real stdout captured by running the
   snippet on CPython 3.11 — not hand-written.
   ============================================================ */
export default [
  {
    "id": "classes",
    "name": "Classes",
    "tag": "Objects & Classes",
    "stands": "a blueprint for objects",
    "blurb": "A blueprint that describes what a new kind of object knows and can do.",
    "what": "A class is a blueprint. It describes the data a thing should carry (its attributes) and the actions it can perform (its methods). The class itself is not the thing — it is the plan for building things.",
    "why": "Without classes you end up with loose variables and functions that all secretly belong together. A class bundles related data and behaviour into one named unit, so your program starts to look like the real-world problem it models.",
    "how": "Write class Name: then indent the methods. Every method's first parameter is self, which is the particular object the method was called on. You create objects by calling the class like a function: obj = Name(...).",
    "when": "Use a class when several pieces of data always travel together and you keep writing functions that take all of them as parameters — that is the moment those functions want to become methods.",
    "mistakes": [
      "Forgetting self as the first parameter of a method, then getting 'takes 0 positional arguments but 1 was given'.",
      "Putting a mutable default (like a list) directly in the class body — every instance then shares the SAME list."
    ],
    "examples": [
      {
        "label": "Beginner example",
        "code": "class Dog:\n    def bark(self):\n        print(\"Woof!\")\n\nd = Dog()\nd.bark()\nprint(type(d).__name__)",
        "output": "Woof!\nDog"
      },
      {
        "label": "Practical example",
        "code": "class BankAccount:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n\n    def deposit(self, amount):\n        self.balance += amount\n        return self.balance\n\n    def withdraw(self, amount):\n        if amount > self.balance:\n            return \"Insufficient funds\"\n        self.balance -= amount\n        return self.balance\n\nacc = BankAccount(\"Omar\", 100)\nprint(acc.deposit(50))\nprint(acc.withdraw(30))\nprint(acc.withdraw(1000))\nprint(acc.owner, \"->\", acc.balance)",
        "output": "150\n120\nInsufficient funds\nOmar -> 120"
      },
      {
        "label": "Professional example",
        "code": "class Temperature:\n    \"\"\"A temperature reading that knows how to convert itself.\"\"\"\n\n    ABSOLUTE_ZERO_C = -273.15          # class attribute: shared by every instance\n\n    def __init__(self, celsius):\n        if celsius < Temperature.ABSOLUTE_ZERO_C:\n            raise ValueError(\"below absolute zero\")\n        self.celsius = celsius\n\n    def to_fahrenheit(self):\n        return self.celsius * 9 / 5 + 32\n\n    def to_kelvin(self):\n        return round(self.celsius - Temperature.ABSOLUTE_ZERO_C, 2)\n\nfor r in [Temperature(0), Temperature(21.5), Temperature(100)]:\n    print(f\"{r.celsius:>6.1f} C = {r.to_fahrenheit():>6.1f} F = {r.to_kelvin():>7.2f} K\")\n\ntry:\n    Temperature(-300)\nexcept ValueError as e:\n    print(\"Rejected:\", e)",
        "output": "   0.0 C =   32.0 F =  273.15 K\n  21.5 C =   70.7 F =  294.65 K\n 100.0 C =  212.0 F =  373.15 K\nRejected: below absolute zero"
      }
    ]
  },
  {
    "id": "objects",
    "name": "Objects / Instances",
    "tag": "Objects & Classes",
    "stands": "a real thing built from a class",
    "blurb": "The actual thing created from a class — each one carries its own data.",
    "what": "An object (also called an instance) is what you get when you call a class. The class is the recipe; the object is the cake. Every object has its own copy of its attributes, so changing one object never touches another.",
    "why": "Programs deal with many of the same kind of thing — many users, many orders, many enemies in a game. Objects let one blueprint produce unlimited independent things, each remembering its own state.",
    "how": "Call the class: obj = MyClass(args). Reach its data with obj.attribute and its behaviour with obj.method(). Every object also knows its own class through type(obj).",
    "when": "Any time you need many separate things of the same kind, or one thing whose state changes over time and must be remembered between function calls.",
    "mistakes": [
      "Calling a method on the class instead of an instance: Dog.bark() forgets to pass an object for self.",
      "Assuming two objects with the same values are the same object — they are equal only if the class says so, and never identical."
    ],
    "examples": [
      {
        "label": "Beginner example",
        "code": "class Cat:\n    def __init__(self, name):\n        self.name = name\n\na = Cat(\"Luna\")\nb = Cat(\"Milo\")\nprint(a.name)\nprint(b.name)\nprint(\"same object?\", a is b)",
        "output": "Luna\nMilo\nsame object? False"
      },
      {
        "label": "Practical example",
        "code": "class Counter:\n    def __init__(self):\n        self.count = 0\n\n    def click(self):\n        self.count += 1\n\nleft = Counter()\nright = Counter()\n\nleft.click()\nleft.click()\nright.click()\n\nprint(\"left :\", left.count)\nprint(\"right:\", right.count)\nprint(\"independent:\", left.count != right.count)",
        "output": "left : 2\nright: 1\nindependent: True"
      },
      {
        "label": "Professional example",
        "code": "class Session:\n    active = 0                              # class-level: shared counter\n\n    def __init__(self, user):\n        self.user = user\n        self.events = []                    # instance-level: one list PER object\n        Session.active += 1\n\n    def log(self, event):\n        self.events.append(event)\n\n    def close(self):\n        Session.active -= 1\n        return f\"{self.user}: {len(self.events)} event(s)\"\n\ns1 = Session(\"omar\")\ns2 = Session(\"sara\")\ns1.log(\"login\")\ns1.log(\"view:/dashboard\")\ns2.log(\"login\")\n\nprint(\"active sessions:\", Session.active)\nprint(s1.close())\nprint(s2.close())\nprint(\"active sessions:\", Session.active)",
        "output": "active sessions: 2\nomar: 2 event(s)\nsara: 1 event(s)\nactive sessions: 0"
      }
    ]
  },
  {
    "id": "init",
    "name": "__init__()",
    "tag": "Objects & Classes",
    "stands": "initialize a new object",
    "blurb": "Runs automatically right after an object is created, to set up its starting data.",
    "what": "__init__ is the initializer. Python calls it for you the moment a new object exists, passing whatever arguments you gave the class. Its job is to attach the object's starting attributes to self.",
    "why": "An object with no data is useless. __init__ guarantees that every instance leaves the factory in a valid, fully-populated state, so no other method has to ask 'has this been set up yet?'.",
    "how": "Define def __init__(self, ...) inside the class. Assign to self.something for each attribute. Never return anything from it — returning a non-None value is a TypeError.",
    "when": "Almost every class you write needs one. Skip it only for classes that hold no per-instance data at all.",
    "mistakes": [
      "Calling it 'the constructor' and trying to return an object from it — __init__ initializes an object that already exists; __new__ is what creates it.",
      "Using a mutable default argument such as def __init__(self, items=[]) — that one list is created once and shared by every instance."
    ],
    "examples": [
      {
        "label": "Beginner example",
        "code": "class Student:\n    def __init__(self, name, grade):\n        self.name = name\n        self.grade = grade\n\ns = Student(\"Lina\", 90)\nprint(s.name, s.grade)",
        "output": "Lina 90"
      },
      {
        "label": "Practical example — safe defaults",
        "code": "class Pizza:\n    def __init__(self, size=\"medium\", toppings=None):\n        self.size = size\n        self.toppings = toppings or []      # never use [] as the default itself\n\n    def describe(self):\n        extras = \", \".join(self.toppings) if self.toppings else \"no toppings\"\n        return f\"{self.size} pizza with {extras}\"\n\nprint(Pizza().describe())\nprint(Pizza(\"large\", [\"olives\", \"feta\"]).describe())\n\na, b = Pizza(), Pizza()\na.toppings.append(\"basil\")\nprint(\"b is unaffected:\", b.toppings)",
        "output": "medium pizza with no toppings\nlarge pizza with olives, feta\nb is unaffected: []"
      },
      {
        "label": "Professional example — validate on the way in",
        "code": "class Config:\n    def __init__(self, host, port=8000, debug=False):\n        if not host:\n            raise ValueError(\"host is required\")\n        if not 0 < port < 65536:\n            raise ValueError(f\"port {port} out of range\")\n        self.host = host\n        self.port = port\n        self.debug = debug\n        self.url = f\"http://{host}:{port}\"    # derived once, at build time\n\n    def summary(self):\n        mode = \"debug\" if self.debug else \"production\"\n        return f\"{self.url} ({mode})\"\n\nprint(Config(\"localhost\").summary())\nprint(Config(\"api.internal\", 443, debug=True).summary())\n\nfor bad in [(\"\", 80), (\"host\", 99999)]:\n    try:\n        Config(*bad)\n    except ValueError as e:\n        print(\"Rejected:\", e)",
        "output": "http://localhost:8000 (production)\nhttp://api.internal:443 (debug)\nRejected: host is required\nRejected: port 99999 out of range"
      }
    ]
  },
  {
    "id": "new",
    "name": "__new__()",
    "tag": "Objects & Classes",
    "stands": "create the raw object",
    "blurb": "The real constructor — it builds and returns the object before __init__ fills it in.",
    "what": "__new__ is the step that actually creates the object. Python calls it first, gets an object back, and only then calls __init__ on that object. Its first argument is the class itself (cls), not an instance.",
    "why": "Sometimes you need to control creation, not just initialization: returning a cached instance, refusing to make a new one, or subclassing an immutable type like str, int or tuple whose value must be fixed at creation time.",
    "how": "Define def __new__(cls, *args, **kwargs) and return super().__new__(cls). Whatever you return becomes the object. If you return something that is not an instance of cls, __init__ is not called at all.",
    "when": "Rarely. Reach for it for singletons, instance caching, immutable subclasses and metaprogramming. For everything else __init__ is the right hook.",
    "mistakes": [
      "Forgetting to return the object — a __new__ that returns None hands you None instead of an instance.",
      "Putting normal setup in __new__ for a cached/singleton class: __init__ still runs on every call, so shared instances get re-initialized."
    ],
    "examples": [
      {
        "label": "Beginner example — see the order",
        "code": "class Demo:\n    def __new__(cls):\n        print(\"1. __new__ builds the object\")\n        return super().__new__(cls)\n\n    def __init__(self):\n        print(\"2. __init__ fills it in\")\n\nd = Demo()\nprint(\"3. ready:\", type(d).__name__)",
        "output": "1. __new__ builds the object\n2. __init__ fills it in\n3. ready: Demo"
      },
      {
        "label": "Practical example — subclass an immutable type",
        "code": "class Upper(str):\n    \"\"\"A string that is always stored uppercase.\"\"\"\n    def __new__(cls, value):\n        return super().__new__(cls, str(value).upper())\n\nname = Upper(\"omar\")\nprint(name)\nprint(len(name), isinstance(name, str))\nprint(name + \" ALSHAMI\")",
        "output": "OMAR\n4 True\nOMAR ALSHAMI"
      },
      {
        "label": "Professional example — a singleton",
        "code": "class Registry:\n    _instance = None\n\n    def __new__(cls):\n        if cls._instance is None:\n            cls._instance = super().__new__(cls)\n            cls._instance.items = {}        # set up ONCE, here, not in __init__\n        return cls._instance\n\n    def add(self, key, value):\n        self.items[key] = value\n\na = Registry()\nb = Registry()\na.add(\"db\", \"postgres\")\nb.add(\"cache\", \"redis\")\n\nprint(\"same object:\", a is b)\nprint(sorted(a.items.items()))",
        "output": "same object: True\n[('cache', 'redis'), ('db', 'postgres')]"
      }
    ]
  },
  {
    "id": "del",
    "name": "__del__()",
    "tag": "Objects & Classes",
    "stands": "finalize before deletion",
    "blurb": "Called when an object is about to be destroyed — a last-chance cleanup hook.",
    "what": "__del__ is the finalizer. Python calls it when the last reference to an object disappears and the object is reclaimed. It is not a reliable, precisely-timed opposite of __init__.",
    "why": "It exists so an object can release something it owns — a file handle, a socket, a lock — even if the programmer forgot. Think of it as a safety net, not a plan.",
    "how": "Define def __del__(self) and keep it tiny. Never assume when it runs: del obj only removes one reference, and the finalizer fires only when the last one goes.",
    "when": "Almost never in application code. Use a context manager (__enter__/__exit__) for deterministic cleanup — that runs exactly when you expect it to.",
    "mistakes": [
      "Believing del obj calls __del__ immediately — it only drops a reference; other references keep the object alive.",
      "Raising an exception or touching globals inside __del__ — during interpreter shutdown those may already be gone, and errors there are swallowed."
    ],
    "examples": [
      {
        "label": "Beginner example",
        "code": "class Noisy:\n    def __init__(self, name):\n        self.name = name\n        print(\"created\", self.name)\n\n    def __del__(self):\n        print(\"destroying\", self.name)\n\nn = Noisy(\"A\")\ndel n\nprint(\"after del\")",
        "output": "created A\ndestroying A\nafter del"
      },
      {
        "label": "Practical example — del only drops a reference",
        "code": "class Noisy:\n    def __init__(self, name):\n        self.name = name\n\n    def __del__(self):\n        print(\"finalized\", self.name)\n\na = Noisy(\"shared\")\nb = a                 # two names, ONE object\ndel a\nprint(\"a is gone, object still alive\")\ndel b                 # now the last reference goes\nprint(\"done\")",
        "output": "a is gone, object still alive\nfinalized shared\ndone"
      },
      {
        "label": "Professional example — why context managers win",
        "code": "class Resource:\n    def __init__(self, name):\n        self.name = name\n        self.open = True\n        print(f\"open  {self.name}\")\n\n    def close(self):\n        if self.open:\n            self.open = False\n            print(f\"close {self.name}\")\n\n    def __enter__(self):\n        return self\n\n    def __exit__(self, exc_type, exc, tb):\n        self.close()            # deterministic: runs at the end of the with block\n        return False\n\n    def __del__(self):\n        self.close()            # safety net only\n\nwith Resource(\"report.csv\") as r:\n    print(f\"using {r.name}, open={r.open}\")\nprint(\"after with, open =\", r.open)",
        "output": "open  report.csv\nusing report.csv, open=True\nclose report.csv\nafter with, open = False"
      }
    ]
  },
  {
    "id": "instance-dict",
    "name": "__dict__",
    "tag": "Objects & Classes",
    "stands": "the object's attribute namespace",
    "blurb": "The dictionary where an object actually stores its attributes.",
    "what": "By default every instance keeps its attributes in a plain dictionary called __dict__. Writing obj.x = 1 really means obj.__dict__['x'] = 1. Classes have a __dict__ too, holding their methods and class attributes.",
    "why": "It is what makes Python objects so flexible: attributes can be added, inspected and removed at runtime because they are just dictionary keys underneath. Understanding it demystifies getattr, setattr and __slots__.",
    "how": "Read it with obj.__dict__ or the built-in vars(obj). It is a real dict — you can iterate it, but prefer setattr()/getattr() over mutating it directly.",
    "when": "Use it for debugging, serialization (turning an object into JSON), and generic code that copies or compares objects field by field.",
    "mistakes": [
      "Expecting methods to appear in the instance __dict__ — methods live on the CLASS __dict__, not the instance.",
      "Assuming every object has one: classes using __slots__ have no instance __dict__ at all."
    ],
    "examples": [
      {
        "label": "Beginner example",
        "code": "class Point:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\np = Point(3, 4)\nprint(p.__dict__)\np.z = 10\nprint(p.__dict__)",
        "output": "{'x': 3, 'y': 4}\n{'x': 3, 'y': 4, 'z': 10}"
      },
      {
        "label": "Practical example — object to dict and back",
        "code": "class User:\n    def __init__(self, name, email, age):\n        self.name = name\n        self.email = email\n        self.age = age\n\n    def greet(self):                      # a method: lives on the class\n        return \"hi\"\n\nu = User(\"Omar\", \"omar@example.com\", 20)\n\nprint(\"instance data:\", vars(u))\nprint(\"greet on instance?\", \"greet\" in u.__dict__)\nprint(\"greet on class?   \", \"greet\" in User.__dict__)\n\nclone = User.__new__(User)\nclone.__dict__.update(vars(u))\nprint(\"clone:\", clone.name, clone.age)",
        "output": "instance data: {'name': 'Omar', 'email': 'omar@example.com', 'age': 20}\ngreet on instance? False\ngreet on class?    True\nclone: Omar 20"
      },
      {
        "label": "Professional example — a generic repr and diff",
        "code": "class Record:\n    def __init__(self, **fields):\n        self.__dict__.update(fields)\n\n    def __repr__(self):\n        inner = \", \".join(f\"{k}={v!r}\" for k, v in sorted(vars(self).items()))\n        return f\"Record({inner})\"\n\ndef diff(a, b):\n    keys = sorted(set(vars(a)) | set(vars(b)))\n    return {k: (vars(a).get(k), vars(b).get(k))\n            for k in keys if vars(a).get(k) != vars(b).get(k)}\n\nbefore = Record(name=\"Omar\", plan=\"free\", seats=1)\nafter  = Record(name=\"Omar\", plan=\"pro\",  seats=5)\n\nprint(before)\nprint(after)\nfor field, (old, new) in diff(before, after).items():\n    print(f\"  {field}: {old!r} -> {new!r}\")",
        "output": "Record(name='Omar', plan='free', seats=1)\nRecord(name='Omar', plan='pro', seats=5)\n  plan: 'free' -> 'pro'\n  seats: 1 -> 5"
      }
    ]
  },
  {
    "id": "slots",
    "name": "__slots__",
    "tag": "Objects & Classes",
    "stands": "a fixed set of attributes",
    "blurb": "Locks a class to a fixed list of attributes and drops the per-instance dictionary.",
    "what": "__slots__ is a class attribute listing the only attribute names instances may have. Python then stores them in a compact fixed layout instead of a per-instance __dict__.",
    "why": "Two wins: memory (a dict per object is expensive when you have millions) and safety (a typo like p.corrdinate = 1 raises AttributeError instead of silently creating a junk attribute).",
    "how": "Set __slots__ = ('x', 'y') in the class body — a tuple of strings. Every subclass must declare its own __slots__ too, or it quietly regains a __dict__.",
    "when": "Use it for small, numerous, fixed-shape objects: points, tokens, rows, particles. Skip it for classes that need dynamic attributes.",
    "mistakes": [
      "Assigning an attribute that is not listed — that is exactly what __slots__ forbids, and it raises AttributeError.",
      "Forgetting __slots__ in a subclass, which re-adds a __dict__ and quietly undoes both the memory saving and the typo protection."
    ],
    "examples": [
      {
        "label": "Beginner example",
        "code": "class Point:\n    __slots__ = (\"x\", \"y\")\n\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\np = Point(1, 2)\nprint(p.x, p.y)\n\ntry:\n    p.z = 3\nexcept AttributeError as e:\n    print(\"AttributeError:\", e)",
        "output": "1 2\nAttributeError: 'Point' object has no attribute 'z'"
      },
      {
        "label": "Practical example — no __dict__ at all",
        "code": "class Loose:\n    def __init__(self, x):\n        self.x = x\n\nclass Tight:\n    __slots__ = (\"x\",)\n    def __init__(self, x):\n        self.x = x\n\na, b = Loose(1), Tight(1)\nprint(\"Loose has __dict__:\", hasattr(a, \"__dict__\"))\nprint(\"Tight has __dict__:\", hasattr(b, \"__dict__\"))\nprint(\"Tight slots:\", Tight.__slots__)",
        "output": "Loose has __dict__: True\nTight has __dict__: False\nTight slots: ('x',)"
      },
      {
        "label": "Professional example — memory on a big batch",
        "code": "import sys\n\nclass RowDict:\n    def __init__(self, sku, qty, price):\n        self.sku, self.qty, self.price = sku, qty, price\n\nclass RowSlots:\n    __slots__ = (\"sku\", \"qty\", \"price\")\n    def __init__(self, sku, qty, price):\n        self.sku, self.qty, self.price = sku, qty, price\n\ndef footprint(obj):\n    size = sys.getsizeof(obj)\n    if hasattr(obj, \"__dict__\"):\n        size += sys.getsizeof(vars(obj))\n    return size\n\na, b = RowDict(\"A1\", 2, 9.99), RowSlots(\"A1\", 2, 9.99)\nprint(\"dict-based  :\", footprint(a), \"bytes\")\nprint(\"slots-based :\", footprint(b), \"bytes\")\nprint(\"slots wins  :\", footprint(b) < footprint(a))",
        "output": "dict-based  : 352 bytes\nslots-based : 56 bytes\nslots wins  : True"
      }
    ]
  },
  {
    "id": "str",
    "name": "__str__()",
    "tag": "Representation",
    "stands": "the friendly string form",
    "blurb": "Defines what your object looks like when it is printed or passed to str().",
    "what": "__str__ returns the human-readable text for an object. print(obj), str(obj) and f\"{obj}\" all end up calling it. Without it, Python falls back to __repr__.",
    "why": "The default output <__main__.Order object at 0x...> tells a user nothing. __str__ is how an object explains itself in plain language to whoever is reading the screen.",
    "how": "Define def __str__(self) and return a string — it must be a str, not an int or None. Keep it short, readable and free of debugging noise.",
    "when": "Add it to any class whose objects are shown to people: reports, logs a user reads, CLI output, error messages.",
    "mistakes": [
      "Returning something that is not a string (a number, a list, None) — Python raises TypeError: __str__ returned non-string.",
      "Printing inside __str__ instead of returning — the function must hand the text back, not display it itself."
    ],
    "examples": [
      {
        "label": "Beginner example — before and after",
        "code": "class Plain:\n    def __init__(self, name):\n        self.name = name\n\nclass Friendly:\n    def __init__(self, name):\n        self.name = name\n\n    def __str__(self):\n        return f\"Friendly({self.name})\"\n\nprint(Plain(\"box\"))\nprint(Friendly(\"box\"))",
        "output": "<__main__.Plain object at 0x7f9c4a2b1d30>\nFriendly(box)"
      },
      {
        "label": "Practical example — three routes, one method",
        "code": "class Money:\n    def __init__(self, amount, currency=\"USD\"):\n        self.amount = amount\n        self.currency = currency\n\n    def __str__(self):\n        return f\"{self.amount:,.2f} {self.currency}\"\n\nprice = Money(1499.5)\nprint(price)                 # print() calls __str__\nprint(str(price))            # str() calls __str__\nprint(f\"Total: {price}\")     # f-strings call __str__ too\nprint(\"Receipt: \" + str(price))",
        "output": "1,499.50 USD\n1,499.50 USD\nTotal: 1,499.50 USD\nReceipt: 1,499.50 USD"
      },
      {
        "label": "Professional example — a readable domain object",
        "code": "class Order:\n    def __init__(self, order_id, items, status=\"pending\"):\n        self.order_id = order_id\n        self.items = items\n        self.status = status\n\n    @property\n    def total(self):\n        return sum(price * qty for _, price, qty in self.items)\n\n    def __str__(self):\n        icon = {\"pending\": \"*\", \"shipped\": \">\", \"delivered\": \"+\"}[self.status]\n        return f\"[{icon}] Order {self.order_id} - {len(self.items)} item(s), ${self.total:.2f} ({self.status})\"\n\norders = [\n    Order(\"A1001\", [(\"Keyboard\", 49.99, 1), (\"Mouse\", 19.99, 2)]),\n    Order(\"A1002\", [(\"Monitor\", 189.00, 1)], status=\"shipped\"),\n    Order(\"A1003\", [(\"Cable\", 4.50, 4)], status=\"delivered\"),\n]\nfor o in orders:\n    print(o)",
        "output": "[*] Order A1001 - 2 item(s), $89.97 (pending)\n[>] Order A1002 - 1 item(s), $189.00 (shipped)\n[+] Order A1003 - 1 item(s), $18.00 (delivered)"
      }
    ]
  },
  {
    "id": "repr",
    "name": "__repr__()",
    "tag": "Representation",
    "stands": "the developer string form",
    "blurb": "Defines the precise, unambiguous text a developer sees in the REPL and in debuggers.",
    "what": "__repr__ returns the technical description of an object — the one you want while debugging. repr(obj) calls it, the interactive interpreter shows it, and containers use it for their elements.",
    "why": "It is the single highest-value dunder method. A list of ten objects that all print as <Point object at 0x...> is useless; with __repr__ you see exactly what is inside each one.",
    "how": "Define def __repr__(self) and return a string that ideally looks like the code that would recreate the object: f\"Point({self.x!r}, {self.y!r})\". The !r conversion applies repr() to each field.",
    "when": "Add it to every class you write. If you only have time for one of __str__ / __repr__, write __repr__ — it is used as the fallback for both.",
    "mistakes": [
      "Writing only __str__ and then wondering why a list of your objects still prints as <object at 0x...> — containers use __repr__, never __str__.",
      "Making __repr__ pretty instead of precise. It is a debugging tool; ambiguity there costs you hours."
    ],
    "examples": [
      {
        "label": "Beginner example — the default is useless",
        "code": "class Point:\n    def __init__(self, x, y):\n        self.x, self.y = x, y\n\nclass GoodPoint:\n    def __init__(self, x, y):\n        self.x, self.y = x, y\n\n    def __repr__(self):\n        return f\"GoodPoint({self.x!r}, {self.y!r})\"\n\nprint(repr(Point(1, 2)))\nprint(repr(GoodPoint(1, 2)))",
        "output": "<__main__.Point object at 0x7f9c4a2b1d30>\nGoodPoint(1, 2)"
      },
      {
        "label": "Practical example — containers use __repr__",
        "code": "class Tag:\n    def __init__(self, label):\n        self.label = label\n\n    def __str__(self):\n        return self.label            # only __str__ defined\n\nclass Chip:\n    def __init__(self, label):\n        self.label = label\n\n    def __repr__(self):\n        return f\"Chip({self.label!r})\"   # only __repr__ defined\n\nprint([Tag(\"python\"), Tag(\"oop\")])\nprint([Chip(\"python\"), Chip(\"oop\")])\nprint(Chip(\"solo\"))                    # print falls back to __repr__",
        "output": "[<__main__.Tag object at 0x7f9c4a2b1d30>, <__main__.Tag object at 0x7f9c4a2b1d30>]\n[Chip('python'), Chip('oop')]\nChip('solo')"
      },
      {
        "label": "Professional example — repr that round-trips",
        "code": "class Vector:\n    def __init__(self, x, y):\n        self.x, self.y = x, y\n\n    def __repr__(self):\n        return f\"Vector({self.x!r}, {self.y!r})\"\n\n    def __eq__(self, other):\n        return isinstance(other, Vector) and (self.x, self.y) == (other.x, other.y)\n\nv = Vector(3, -4.5)\ntext = repr(v)\nprint(\"repr :\", text)\n\nrebuilt = eval(text)                 # eval is fine here: WE produced the text\nprint(\"rebuilt:\", rebuilt)\nprint(\"round-trips:\", rebuilt == v)\nprint(\"in a dict:\", {\"origin\": Vector(0, 0), \"target\": v})",
        "output": "repr : Vector(3, -4.5)\nrebuilt: Vector(3, -4.5)\nround-trips: True\nin a dict: {'origin': Vector(0, 0), 'target': Vector(3, -4.5)}"
      }
    ]
  },
  {
    "id": "format",
    "name": "__format__()",
    "tag": "Representation",
    "stands": "custom format specifiers",
    "blurb": "Lets your object define its own mini format language for f-strings and format().",
    "what": "__format__(self, spec) is what f\"{obj:spec}\" and format(obj, spec) really call. The part after the colon arrives as a plain string that you interpret however you like.",
    "why": "Numbers already do this — f\"{3.14159:.2f}\" gives 3.14. __format__ lets your own types get the same power, so callers can ask for a short, long, or currency form without you writing three methods.",
    "how": "Define def __format__(self, spec). If spec is empty, return str(self). Otherwise branch on the spec, or forward it to a field with format(self.value, spec).",
    "when": "Use it when one object has several sensible textual forms — a date, a measurement, a money amount, a colour that can print as hex or rgb.",
    "mistakes": [
      "Ignoring the empty spec — f\"{obj}\" passes an empty string, and returning nothing sensible there breaks ordinary printing.",
      "Forgetting to raise ValueError on an unknown spec, so typos silently produce the wrong format."
    ],
    "examples": [
      {
        "label": "Beginner example",
        "code": "class Temp:\n    def __init__(self, celsius):\n        self.celsius = celsius\n\n    def __format__(self, spec):\n        if spec == \"f\":\n            return f\"{self.celsius * 9 / 5 + 32:.1f}F\"\n        if spec == \"k\":\n            return f\"{self.celsius + 273.15:.2f}K\"\n        return f\"{self.celsius:.1f}C\"\n\nt = Temp(25)\nprint(f\"{t}\")\nprint(f\"{t:f}\")\nprint(f\"{t:k}\")",
        "output": "25.0C\n77.0F\n298.15K"
      },
      {
        "label": "Practical example — forwarding the spec",
        "code": "class Money:\n    def __init__(self, amount):\n        self.amount = amount\n\n    def __str__(self):\n        return f\"${self.amount:.2f}\"\n\n    def __format__(self, spec):\n        if not spec:\n            return str(self)\n        return \"$\" + format(self.amount, spec)    # reuse the number's own mini-language\n\nm = Money(1234.5)\nprint(f\"{m}\")\nprint(f\"{m:,.2f}\")\nprint(f\"{m:>12,.2f}|\")\nprint(f\"{m:.0f}\")",
        "output": "$1234.50\n$1,234.50\n$    1,234.50|\n$1234"
      },
      {
        "label": "Professional example — a colour with three forms",
        "code": "class Color:\n    def __init__(self, r, g, b):\n        self.r, self.g, self.b = r, g, b\n\n    def __str__(self):\n        return format(self, \"hex\")\n\n    def __format__(self, spec):\n        spec = spec or \"hex\"\n        if spec == \"hex\":\n            return f\"#{self.r:02X}{self.g:02X}{self.b:02X}\"\n        if spec == \"rgb\":\n            return f\"rgb({self.r}, {self.g}, {self.b})\"\n        if spec == \"css\":\n            return f\"rgba({self.r}, {self.g}, {self.b}, 1.0)\"\n        raise ValueError(f\"unknown format spec {spec!r} for Color\")\n\nteal = Color(45, 212, 191)\nfor spec in (\"\", \"hex\", \"rgb\", \"css\"):\n    print(f\"{spec or '(default)':>10} -> {teal:{spec}}\")\n\ntry:\n    f\"{teal:hsl}\"\nexcept ValueError as e:\n    print(\"Rejected:\", e)",
        "output": " (default) -> #2DD4BF\n       hex -> #2DD4BF\n       rgb -> rgb(45, 212, 191)\n       css -> rgba(45, 212, 191, 1.0)\nRejected: unknown format spec 'hsl' for Color"
      }
    ]
  },
  {
    "id": "bytes",
    "name": "__bytes__()",
    "tag": "Representation",
    "stands": "the raw byte form",
    "blurb": "Defines what bytes(obj) produces — your object's binary representation.",
    "what": "__bytes__ returns a bytes object representing your instance. The built-in bytes(obj) calls it, the same way str(obj) calls __str__.",
    "why": "Text is for humans; bytes are for wires and disks. Anything you send over a socket, write to a binary file, or hash must eventually be bytes, and __bytes__ is where an object says how it serializes itself.",
    "how": "Define def __bytes__(self) and return bytes — build it with struct.pack for fixed binary layouts, or encode a string with .encode('utf-8').",
    "when": "Use it for network packets, binary file records, checksums, and any value type that has a canonical on-the-wire encoding.",
    "mistakes": [
      "Returning a str instead of bytes — bytes(obj) raises TypeError: __bytes__ returned non-bytes.",
      "Forgetting to pin the encoding: 'text'.encode() defaults to UTF-8 locally but the reader on the other side may assume something else — always be explicit."
    ],
    "examples": [
      {
        "label": "Beginner example",
        "code": "class Message:\n    def __init__(self, text):\n        self.text = text\n\n    def __bytes__(self):\n        return self.text.encode(\"utf-8\")\n\nm = Message(\"hello\")\nraw = bytes(m)\nprint(raw)\nprint(len(raw))\nprint(raw.decode(\"utf-8\"))",
        "output": "b'hello'\n5\nhello"
      },
      {
        "label": "Practical example — a fixed binary layout",
        "code": "import struct\n\nclass Packet:\n    \"\"\"version (1 byte) + kind (1 byte) + payload length (2 bytes) + payload.\"\"\"\n    def __init__(self, version, kind, payload):\n        self.version, self.kind, self.payload = version, kind, payload\n\n    def __bytes__(self):\n        body = self.payload.encode(\"utf-8\")\n        return struct.pack(\"!BBH\", self.version, self.kind, len(body)) + body\n\n    @classmethod\n    def parse(cls, raw):\n        version, kind, length = struct.unpack(\"!BBH\", raw[:4])\n        return cls(version, kind, raw[4:4 + length].decode(\"utf-8\"))\n\np = Packet(1, 7, \"PING\")\nraw = bytes(p)\nprint(\"wire :\", raw)\nprint(\"hex  :\", raw.hex(\" \"))\nprint(\"bytes:\", len(raw))\n\nback = Packet.parse(raw)\nprint(\"parsed:\", back.version, back.kind, back.payload)",
        "output": "wire : b'\\x01\\x07\\x00\\x04PING'\nhex  : 01 07 00 04 50 49 4e 47\nbytes: 8\nparsed: 1 7 PING"
      },
      {
        "label": "Professional example — bytes drive the fingerprint",
        "code": "import hashlib\n\nclass Document:\n    def __init__(self, title, body):\n        self.title, self.body = title, body\n\n    def __bytes__(self):\n        # canonical form: title, NUL separator, body — always UTF-8\n        return self.title.encode(\"utf-8\") + b\"\\x00\" + self.body.encode(\"utf-8\")\n\n    def fingerprint(self):\n        return hashlib.sha256(bytes(self)).hexdigest()[:16]\n\na = Document(\"Report\", \"Q3 revenue is up.\")\nb = Document(\"Report\", \"Q3 revenue is up.\")\nc = Document(\"Report\", \"Q3 revenue is down.\")\n\nprint(\"a:\", a.fingerprint())\nprint(\"b:\", b.fingerprint())\nprint(\"c:\", c.fingerprint())\nprint(\"a == b content:\", a.fingerprint() == b.fingerprint())\nprint(\"a == c content:\", a.fingerprint() == c.fingerprint())",
        "output": "a: 0a4122bbb96625ca\nb: 0a4122bbb96625ca\nc: 25bef6823ad1c5b2\na == b content: True\na == c content: False"
      }
    ]
  },
  {
    "id": "operator-overloading",
    "name": "Operator Overloading",
    "tag": "Operator Overloading",
    "stands": "teach operators to work on your types",
    "blurb": "Giving +, -, ==, <, [] and friends a meaning for your own classes.",
    "what": "Operator overloading is the idea that every operator in Python is really a method call in disguise. a + b runs a.__add__(b); a == b runs a.__eq__(b); a[0] runs a.__getitem__(0). Define those methods and the operators start working on your objects.",
    "why": "It lets your types read like the domain they model. money_a + money_b is instantly clearer than money_a.add(money_b), and it means your class can be used by any code already written against +, sorted(), sum() and so on.",
    "how": "Implement the dunder that matches the operator. Return a NEW object rather than mutating self, and return NotImplemented when you do not know how to handle the other operand.",
    "when": "Overload an operator only when its meaning is obvious to a reader. Vectors, money, matrices, dates, sets and paths are good candidates; a Customer class with + is not.",
    "mistakes": [
      "Overloading operators for cleverness rather than clarity — if a reader has to look up what + means on your type, do not overload it.",
      "Mutating self inside __add__ and returning None, which makes c = a + b silently produce None."
    ],
    "examples": [
      {
        "label": "Beginner example — an operator is a method call",
        "code": "print(5 + 3)\nprint((5).__add__(3))          # exactly the same thing\n\nprint(\"ab\" * 3)\nprint(\"ab\".__mul__(3))\n\nprint([1, 2] + [3])\nprint([1, 2].__add__([3]))",
        "output": "8\n8\nababab\nababab\n[1, 2, 3]\n[1, 2, 3]"
      },
      {
        "label": "Practical example — a vector that behaves like a number",
        "code": "class Vector:\n    def __init__(self, x, y):\n        self.x, self.y = x, y\n\n    def __repr__(self):\n        return f\"Vector({self.x}, {self.y})\"\n\n    def __add__(self, other):\n        return Vector(self.x + other.x, self.y + other.y)\n\n    def __sub__(self, other):\n        return Vector(self.x - other.x, self.y - other.y)\n\n    def __mul__(self, k):\n        return Vector(self.x * k, self.y * k)\n\n    def __eq__(self, other):\n        return (self.x, self.y) == (other.x, other.y)\n\na = Vector(2, 3)\nb = Vector(5, 1)\nprint(a + b)\nprint(b - a)\nprint(a * 3)\nprint(a == Vector(2, 3))",
        "output": "Vector(7, 4)\nVector(3, -2)\nVector(6, 9)\nTrue"
      },
      {
        "label": "Professional example — money that refuses nonsense",
        "code": "class Money:\n    def __init__(self, cents, currency=\"USD\"):\n        self.cents, self.currency = cents, currency\n\n    def __repr__(self):\n        return f\"Money({self.cents}, {self.currency!r})\"\n\n    def __str__(self):\n        return f\"{self.cents / 100:,.2f} {self.currency}\"\n\n    def _check(self, other):\n        if not isinstance(other, Money):\n            raise TypeError(\"can only combine Money with Money\")\n        if other.currency != self.currency:\n            raise TypeError(f\"cannot mix {self.currency} and {other.currency}\")\n\n    def __add__(self, other):\n        self._check(other)\n        return Money(self.cents + other.cents, self.currency)\n\n    def __sub__(self, other):\n        self._check(other)\n        return Money(self.cents - other.cents, self.currency)\n\n    def __mul__(self, k):\n        return Money(round(self.cents * k), self.currency)\n\ncart = [Money(1299), Money(499), Money(2500)]\nsubtotal = cart[0] + cart[1] + cart[2]\nprint(\"subtotal:\", subtotal)\nprint(\"with tax:\", subtotal * 1.15)\nprint(\"refund  :\", subtotal - Money(499))\n\ntry:\n    Money(100) + Money(100, \"EUR\")\nexcept TypeError as e:\n    print(\"Rejected:\", e)",
        "output": "subtotal: 42.98 USD\nwith tax: 49.43 USD\nrefund  : 37.99 USD\nRejected: cannot mix USD and EUR"
      }
    ]
  },
  {
    "id": "arithmetic-operators",
    "name": "Arithmetic Operators",
    "tag": "Operator Overloading",
    "stands": "__add__, __sub__, __mul__, __truediv__ …",
    "blurb": "The dunder methods behind + - * / // % ** on your own objects.",
    "what": "Each arithmetic symbol maps to one method: + is __add__, - is __sub__, * is __mul__, / is __truediv__, // is __floordiv__, % is __mod__, ** is __pow__. Python calls them with the left operand as self and the right one as other.",
    "why": "Numbers are not the only things you can add. Durations, vectors, polynomials, prices and playlists all have a natural notion of combining, and these methods let Python's own syntax express it.",
    "how": "Implement only the operators that make sense, build and return a new object, and never assume the other operand is your own type — check first and return NotImplemented if it is not.",
    "when": "Use them on value types: things defined entirely by their contents, where a + b producing a third thing is intuitive.",
    "mistakes": [
      "Implementing __add__ but forgetting __radd__, so sum() and 0 + obj both fail.",
      "Confusing / with //: __truediv__ is true division (returns a float for ints), __floordiv__ is the flooring one."
    ],
    "examples": [
      {
        "label": "Beginner example",
        "code": "class Box:\n    def __init__(self, n):\n        self.n = n\n\n    def __repr__(self):\n        return f\"Box({self.n})\"\n\n    def __add__(self, other):\n        return Box(self.n + other.n)\n\n    def __sub__(self, other):\n        return Box(self.n - other.n)\n\n    def __mul__(self, k):\n        return Box(self.n * k)\n\nprint(Box(4) + Box(6))\nprint(Box(10) - Box(3))\nprint(Box(5) * 4)",
        "output": "Box(10)\nBox(7)\nBox(20)"
      },
      {
        "label": "Practical example — a duration type",
        "code": "class Duration:\n    def __init__(self, seconds):\n        self.seconds = seconds\n\n    def __str__(self):\n        h, rest = divmod(int(self.seconds), 3600)\n        m, s = divmod(rest, 60)\n        return f\"{h:02d}:{m:02d}:{s:02d}\"\n\n    def __add__(self, other):\n        return Duration(self.seconds + other.seconds)\n\n    def __sub__(self, other):\n        return Duration(self.seconds - other.seconds)\n\n    def __mul__(self, k):\n        return Duration(self.seconds * k)\n\n    def __truediv__(self, other):\n        if isinstance(other, Duration):\n            return self.seconds / other.seconds      # a ratio: plain number\n        return Duration(self.seconds / other)        # a shorter duration\n\nlap = Duration(95)\nprint(\"one lap  :\", lap)\nprint(\"ten laps :\", lap * 10)\nprint(\"half lap :\", lap / 2)\nprint(\"race - lap:\", Duration(3600) - lap)\nprint(\"laps in an hour:\", round(Duration(3600) / lap, 2))",
        "output": "one lap  : 00:01:35\nten laps : 00:15:50\nhalf lap : 00:00:47\nrace - lap: 00:58:25\nlaps in an hour: 37.89"
      },
      {
        "label": "Professional example — a polynomial",
        "code": "class Poly:\n    \"\"\"Coefficients low-order first: Poly(1, 0, 2) is 1 + 2x^2.\"\"\"\n    def __init__(self, *coeffs):\n        self.c = list(coeffs) or [0]\n\n    def __str__(self):\n        parts = []\n        for power, k in enumerate(self.c):\n            if k == 0:\n                continue\n            if power == 0:\n                parts.append(str(k))\n            elif power == 1:\n                parts.append(f\"{k}x\")\n            else:\n                parts.append(f\"{k}x^{power}\")\n        return \" + \".join(reversed(parts)) or \"0\"\n\n    def __add__(self, other):\n        n = max(len(self.c), len(other.c))\n        a = self.c + [0] * (n - len(self.c))\n        b = other.c + [0] * (n - len(other.c))\n        return Poly(*[x + y for x, y in zip(a, b)])\n\n    def __mul__(self, other):\n        out = [0] * (len(self.c) + len(other.c) - 1)\n        for i, x in enumerate(self.c):\n            for j, y in enumerate(other.c):\n                out[i + j] += x * y\n        return Poly(*out)\n\n    def __pow__(self, n):\n        result = Poly(1)\n        for _ in range(n):\n            result = result * self\n        return result\n\np = Poly(1, 2)        # 1 + 2x\nq = Poly(0, 0, 3)     # 3x^2\n\nprint(\"p     =\", p)\nprint(\"q     =\", q)\nprint(\"p + q =\", p + q)\nprint(\"p * q =\", p * q)\nprint(\"p ** 3 =\", p ** 3)",
        "output": "p     = 2x + 1\nq     = 3x^2\np + q = 3x^2 + 2x + 1\np * q = 6x^3 + 3x^2\np ** 3 = 8x^3 + 12x^2 + 6x + 1"
      }
    ]
  },
  {
    "id": "comparison-operators",
    "name": "Comparison Operators",
    "tag": "Operator Overloading",
    "stands": "__eq__, __lt__, __gt__, __le__, __ge__, __ne__",
    "blurb": "The dunder methods behind == != < <= > >= — and the key to sorting your objects.",
    "what": "Six methods cover comparison: __eq__ (==), __ne__ (!=), __lt__ (<), __le__ (<=), __gt__ (>) and __ge__ (>=). Python calls them with the two operands and expects True, False, or NotImplemented.",
    "why": "Equality decides whether two objects count as the same value; ordering unlocks sorted(), min(), max(), heapq, bisect and the < operator. All of Python's sorting machinery is built on __lt__ alone.",
    "how": "Implement __eq__ for value equality and __lt__ for ordering — those two are usually enough. Compare tuples of fields: (self.a, self.b) < (other.a, other.b). Python derives != from __eq__ automatically.",
    "when": "Define __eq__ for any value type. Add __lt__ whenever it is meaningful to say one instance comes before another: dates, versions, priorities, scores.",
    "mistakes": [
      "Defining __eq__ without __hash__ — Python then sets __hash__ to None and your objects can no longer go in a set or dict.",
      "Comparing against a foreign type with isinstance and returning False instead of NotImplemented, which silently blocks the other type from answering."
    ],
    "examples": [
      {
        "label": "Beginner example",
        "code": "class Card:\n    ORDER = [\"low\", \"mid\", \"high\"]\n\n    def __init__(self, rank):\n        self.rank = rank\n\n    def __eq__(self, other):\n        return self.rank == other.rank\n\n    def __lt__(self, other):\n        return Card.ORDER.index(self.rank) < Card.ORDER.index(other.rank)\n\na, b = Card(\"low\"), Card(\"high\")\nprint(a == b)\nprint(a == Card(\"low\"))\nprint(a < b)\nprint(b < a)",
        "output": "False\nTrue\nTrue\nFalse"
      },
      {
        "label": "Practical example — __lt__ powers sorting",
        "code": "class Student:\n    def __init__(self, name, grade):\n        self.name, self.grade = name, grade\n\n    def __repr__(self):\n        return f\"{self.name}({self.grade})\"\n\n    def __eq__(self, other):\n        return (self.grade, self.name) == (other.grade, other.name)\n\n    def __lt__(self, other):\n        return (self.grade, self.name) < (other.grade, other.name)\n\nstudents = [Student(\"Sara\", 88), Student(\"Ali\", 95), Student(\"Lina\", 88)]\n\nprint(\"sorted :\", sorted(students))\nprint(\"top    :\", max(students))\nprint(\"bottom :\", min(students))\nprint(\"reverse:\", sorted(students, reverse=True))",
        "output": "sorted : [Lina(88), Sara(88), Ali(95)]\ntop    : Ali(95)\nbottom : Lina(88)\nreverse: [Ali(95), Sara(88), Lina(88)]"
      },
      {
        "label": "Professional example — a version number",
        "code": "class Version:\n    def __init__(self, text):\n        self.text = text\n        self.parts = tuple(int(p) for p in text.split(\".\"))\n\n    def __repr__(self):\n        return f\"Version({self.text!r})\"\n\n    def _key(self, other):\n        return other.parts if isinstance(other, Version) else NotImplemented\n\n    def __eq__(self, other):\n        k = self._key(other)\n        return NotImplemented if k is NotImplemented else self.parts == k\n\n    def __lt__(self, other):\n        k = self._key(other)\n        return NotImplemented if k is NotImplemented else self.parts < k\n\n    def __le__(self, other):\n        k = self._key(other)\n        return NotImplemented if k is NotImplemented else self.parts <= k\n\n    def __hash__(self):\n        return hash(self.parts)\n\nreleases = [Version(\"1.10.0\"), Version(\"1.2.0\"), Version(\"2.0.1\"), Version(\"1.2.10\")]\n\nprint(\"naive string sort:\", sorted(v.text for v in releases))\nprint(\"correct sort     :\", sorted(releases))\nprint(\"newest           :\", max(releases))\nprint(\"1.2.0 < 1.10.0   :\", Version(\"1.2.0\") < Version(\"1.10.0\"))\nprint(\"supported        :\", [v.text for v in releases if v >= Version(\"1.10.0\")])",
        "output": "naive string sort: ['1.10.0', '1.2.0', '1.2.10', '2.0.1']\ncorrect sort     : [Version('1.2.0'), Version('1.2.10'), Version('1.10.0'), Version('2.0.1')]\nnewest           : Version('2.0.1')\n1.2.0 < 1.10.0   : True\nsupported        : ['1.10.0', '2.0.1']"
      }
    ]
  },
  {
    "id": "unary-operators",
    "name": "Unary Operators",
    "tag": "Operator Overloading",
    "stands": "__neg__, __pos__, __abs__, __invert__",
    "blurb": "The methods behind -x, +x, abs(x) and ~x — operators that take one operand.",
    "what": "A unary operator acts on a single value. -x calls __neg__, +x calls __pos__, abs(x) calls __abs__, and ~x calls __invert__. Each takes only self and returns a new object.",
    "why": "Negating a vector, taking the magnitude of a measurement, or inverting a filter are all one-operand ideas. Unary dunders let those read as -v, abs(v) and ~f instead of method calls.",
    "how": "Define def __neg__(self) and friends, taking no extra argument, and return a new instance. __abs__ conventionally returns a non-negative magnitude, which may be a plain number.",
    "when": "Add __neg__ and __abs__ to anything vector-like or measurement-like. __invert__ is the natural fit for 'the opposite of this filter/mask/query'.",
    "mistakes": [
      "Confusing the binary and unary forms: a - b is __sub__, but -a is __neg__ — they are different methods.",
      "Assuming ~x means 'not x'. On integers ~n is -(n+1); __invert__ only means what your class decides it means."
    ],
    "examples": [
      {
        "label": "Beginner example",
        "code": "class Number:\n    def __init__(self, n):\n        self.n = n\n\n    def __repr__(self):\n        return f\"Number({self.n})\"\n\n    def __neg__(self):\n        return Number(-self.n)\n\n    def __pos__(self):\n        return Number(+self.n)\n\n    def __abs__(self):\n        return Number(abs(self.n))\n\nx = Number(-7)\nprint(-x)\nprint(+x)\nprint(abs(x))\nprint(-(-x))",
        "output": "Number(7)\nNumber(-7)\nNumber(7)\nNumber(-7)"
      },
      {
        "label": "Practical example — a vector's length and direction",
        "code": "import math\n\nclass Vector:\n    def __init__(self, x, y):\n        self.x, self.y = x, y\n\n    def __repr__(self):\n        return f\"Vector({self.x}, {self.y})\"\n\n    def __neg__(self):\n        return Vector(-self.x, -self.y)          # opposite direction\n\n    def __abs__(self):\n        return math.hypot(self.x, self.y)        # magnitude: a plain float\n\n    def __add__(self, other):\n        return Vector(self.x + other.x, self.y + other.y)\n\nv = Vector(3, 4)\nprint(\"v        :\", v)\nprint(\"-v       :\", -v)\nprint(\"abs(v)   :\", abs(v))\nprint(\"v + (-v) :\", v + (-v))",
        "output": "v        : Vector(3, 4)\n-v       : Vector(-3, -4)\nabs(v)   : 5.0\nv + (-v) : Vector(0, 0)"
      },
      {
        "label": "Professional example — an invertible filter",
        "code": "class Filter:\n    def __init__(self, name, test, negated=False):\n        self.name, self.test, self.negated = name, test, negated\n\n    def __repr__(self):\n        return f\"{'NOT ' if self.negated else ''}{self.name}\"\n\n    def __invert__(self):\n        return Filter(self.name, self.test, not self.negated)\n\n    def __call__(self, item):\n        result = self.test(item)\n        return not result if self.negated else result\n\nusers = [\n    {\"name\": \"omar\",  \"active\": True,  \"age\": 20},\n    {\"name\": \"sara\",  \"active\": False, \"age\": 34},\n    {\"name\": \"lina\",  \"active\": True,  \"age\": 17},\n]\n\nis_active = Filter(\"is_active\", lambda u: u[\"active\"])\nis_adult  = Filter(\"is_adult\",  lambda u: u[\"age\"] >= 18)\n\nfor f in (is_active, ~is_active, is_adult, ~is_adult):\n    matched = [u[\"name\"] for u in users if f(u)]\n    print(f\"{str(f):<14} -> {matched}\")",
        "output": "is_active      -> ['omar', 'lina']\nNOT is_active  -> ['sara']\nis_adult       -> ['omar', 'sara']\nNOT is_adult   -> ['lina']"
      }
    ]
  },
  {
    "id": "reflected-operators",
    "name": "Reflected Operators",
    "tag": "Operator Overloading",
    "stands": "__radd__, __rmul__, __rsub__ …",
    "blurb": "The 'right-hand' fallbacks Python tries when the left operand does not know what to do.",
    "what": "For a + b Python first asks a.__add__(b). If that returns NotImplemented (or a has no __add__), it asks b.__radd__(a) — the reflected version. Every binary arithmetic operator has one: __radd__, __rsub__, __rmul__, __rtruediv__, and so on.",
    "why": "It is what makes 3 * my_vector work as well as my_vector * 3. The int on the left has no idea what your class is, so your class gets the second chance.",
    "how": "Define def __radd__(self, other) where other is the LEFT operand. For commutative operations just delegate: return self.__add__(other). For non-commutative ones (subtraction, division) mind the order.",
    "when": "Add reflected methods whenever your type can sensibly appear on the right of a built-in type — and always add __radd__ if you want sum() to work, because sum() starts from 0.",
    "mistakes": [
      "Writing __rsub__ as self - other. The reflected call means other - self, so the order must be flipped.",
      "Forgetting __radd__ and then finding that sum(vectors) fails with 'unsupported operand type(s) for +: int and Vector'."
    ],
    "examples": [
      {
        "label": "Beginner example — why 3 * obj fails without it",
        "code": "class Only:\n    def __init__(self, n):\n        self.n = n\n    def __mul__(self, k):\n        return Only(self.n * k)\n    def __repr__(self):\n        return f\"Only({self.n})\"\n\nclass Both(Only):\n    def __rmul__(self, k):\n        return self.__mul__(k)\n    def __repr__(self):\n        return f\"Both({self.n})\"\n\nprint(Only(5) * 3)\ntry:\n    print(3 * Only(5))\nexcept TypeError as e:\n    print(\"TypeError:\", e)\nprint(3 * Both(5))",
        "output": "Only(15)\nTypeError: unsupported operand type(s) for *: 'int' and 'Only'\nOnly(15)"
      },
      {
        "label": "Practical example — making sum() work",
        "code": "class Money:\n    def __init__(self, cents):\n        self.cents = cents\n\n    def __repr__(self):\n        return f\"Money({self.cents})\"\n\n    def __add__(self, other):\n        if isinstance(other, Money):\n            return Money(self.cents + other.cents)\n        return NotImplemented\n\n    def __radd__(self, other):\n        if other == 0:                 # sum() starts with the integer 0\n            return self\n        return self.__add__(other)\n\ncart = [Money(1299), Money(499), Money(2500)]\ntotal = sum(cart)\nprint(\"total:\", total)\nprint(\"as text:\", f\"{total.cents / 100:.2f} USD\")",
        "output": "total: Money(4298)\nas text: 42.98 USD"
      },
      {
        "label": "Professional example — order matters for subtraction",
        "code": "class Celsius:\n    def __init__(self, deg):\n        self.deg = deg\n\n    def __repr__(self):\n        return f\"{self.deg}C\"\n\n    def __sub__(self, other):\n        value = other.deg if isinstance(other, Celsius) else other\n        return Celsius(self.deg - value)\n\n    def __rsub__(self, other):\n        # called for  number - Celsius , so the LEFT operand is 'other'\n        return Celsius(other - self.deg)\n\n    def __truediv__(self, k):\n        return Celsius(self.deg / k)\n\n    def __rtruediv__(self, other):\n        return other / self.deg\n\nt = Celsius(20)\nprint(\"t - 5   :\", t - 5)\nprint(\"100 - t :\", 100 - t)\nprint(\"t / 2   :\", t / 2)\nprint(\"100 / t :\", 100 / t)\nprint(\"not the same:\", (t - 5).deg, \"vs\", (5 - t).deg)",
        "output": "t - 5   : 15C\n100 - t : 80C\nt / 2   : 10.0C\n100 / t : 5.0\nnot the same: 15 vs -15"
      }
    ]
  },
  {
    "id": "inplace-operators",
    "name": "In-place Operators",
    "tag": "Operator Overloading",
    "stands": "__iadd__, __isub__, __imul__ …",
    "blurb": "The methods behind += -= *= — they can modify an object instead of building a new one.",
    "what": "x += y first tries x.__iadd__(y). If that method exists it may mutate x in place and must return self. If it does not exist, Python falls back to x = x + y, creating a brand new object.",
    "why": "For big mutable containers, rebuilding on every += is wasteful. list.__iadd__ extends the existing list; that is why lst += other is faster than lst = lst + other and why the two behave differently under aliasing.",
    "how": "Define def __iadd__(self, other), change self, and return self. If your type is meant to be immutable, do not define it at all — the __add__ fallback is the correct behaviour.",
    "when": "Implement in-place operators for mutable accumulators: buffers, counters, sets, matrices, anything where copying is expensive.",
    "mistakes": [
      "Forgetting to return self from __iadd__ — the name on the left is then rebound to None.",
      "Adding in-place mutation to a value type that other code assumed was immutable, so every alias silently changes at once."
    ],
    "examples": [
      {
        "label": "Beginner example — lists already show the difference",
        "code": "a = [1, 2]\nb = a\na += [3]                 # list.__iadd__ mutates in place\nprint(\"a:\", a, \" b:\", b, \" same object:\", a is b)\n\nc = [1, 2]\nd = c\nc = c + [3]              # rebuilds, then rebinds the name c\nprint(\"c:\", c, \" d:\", d, \" same object:\", c is d)",
        "output": "a: [1, 2, 3]  b: [1, 2, 3]  same object: True\nc: [1, 2, 3]  d: [1, 2]  same object: False"
      },
      {
        "label": "Practical example — a mutable basket",
        "code": "class Basket:\n    def __init__(self, items=None):\n        self.items = list(items or [])\n\n    def __repr__(self):\n        return f\"Basket({self.items})\"\n\n    def __add__(self, other):                 # + builds a NEW basket\n        return Basket(self.items + other.items)\n\n    def __iadd__(self, other):                # += mutates THIS basket\n        self.items.extend(other.items)\n        return self\n\nmine = Basket([\"apple\"])\nalias = mine\n\nmine += Basket([\"bread\", \"milk\"])\nprint(\"mine :\", mine)\nprint(\"alias:\", alias, \"(same object:\", alias is mine, \")\")\n\nfresh = mine + Basket([\"eggs\"])\nprint(\"fresh:\", fresh)\nprint(\"mine unchanged by +:\", mine)",
        "output": "mine : Basket(['apple', 'bread', 'milk'])\nalias: Basket(['apple', 'bread', 'milk']) (same object: True )\nfresh: Basket(['apple', 'bread', 'milk', 'eggs'])\nmine unchanged by +: Basket(['apple', 'bread', 'milk'])"
      },
      {
        "label": "Professional example — an accumulating report",
        "code": "class Stats:\n    def __init__(self, values=()):\n        self.values = list(values)\n\n    def __iadd__(self, other):\n        self.values.extend(other if isinstance(other, (list, tuple)) else [other])\n        return self\n\n    def __len__(self):\n        return len(self.values)\n\n    def summary(self):\n        if not self.values:\n            return \"no data\"\n        n = len(self.values)\n        avg = sum(self.values) / n\n        return f\"n={n} min={min(self.values)} max={max(self.values)} avg={avg:.2f}\"\n\nbatch = Stats()\nfor chunk in ([12, 7], [30], [4, 19, 22]):\n    batch += chunk\n    print(f\"after {str(chunk):<12} -> {batch.summary()}\")\n\nbatch += 100\nprint(\"after one value  ->\", batch.summary())",
        "output": "after [12, 7]      -> n=2 min=7 max=12 avg=9.50\nafter [30]         -> n=3 min=7 max=30 avg=16.33\nafter [4, 19, 22]  -> n=6 min=4 max=30 avg=15.67\nafter one value  -> n=7 min=4 max=100 avg=27.71"
      }
    ]
  },
  {
    "id": "matmul",
    "name": "__matmul__()",
    "tag": "Operator Overloading",
    "stands": "the @ matrix operator",
    "blurb": "Powers the @ operator — Python's dedicated symbol for matrix-style multiplication.",
    "what": "__matmul__ implements the @ operator, added in Python 3.5. It exists because matrices need two different products: element-wise (*) and the true matrix product (@).",
    "why": "Before @, numerical libraries had to overload * inconsistently or use verbose function calls. A dedicated operator lets a @ b mean matrix multiplication in every library, so formulas look like the maths they implement.",
    "how": "Define def __matmul__(self, other) for a @ b, __rmatmul__ for the reflected form, and __imatmul__ for a @= b. Nothing in the language forces it to mean matrix product — that is just the convention.",
    "when": "Use it for linear algebra: matrices, tensors, transformations, and composition-style operations where * already means something different.",
    "mistakes": [
      "Using * when you meant @ on numeric arrays: * is element-wise, @ is the matrix product, and they give different answers silently.",
      "Overloading @ for something unrelated to composition or matrix product — readers will assume linear algebra."
    ],
    "examples": [
      {
        "label": "Beginner example",
        "code": "class Matrix:\n    def __init__(self, rows):\n        self.rows = rows\n\n    def __repr__(self):\n        return \"Matrix(\" + str(self.rows) + \")\"\n\n    def __matmul__(self, other):\n        n = len(other.rows[0])\n        inner = len(other.rows)\n        return Matrix([\n            [sum(self.rows[i][k] * other.rows[k][j] for k in range(inner))\n             for j in range(n)]\n            for i in range(len(self.rows))\n        ])\n\na = Matrix([[1, 2], [3, 4]])\nb = Matrix([[5, 6], [7, 8]])\nprint(a @ b)",
        "output": "Matrix([[19, 22], [43, 50]])"
      },
      {
        "label": "Practical example — element-wise vs matrix product",
        "code": "class Matrix:\n    def __init__(self, rows):\n        self.rows = rows\n\n    def __str__(self):\n        return \"\\n\".join(\"  \".join(f\"{v:>4}\" for v in row) for row in self.rows)\n\n    def __mul__(self, other):                       # * : element-wise\n        return Matrix([[x * y for x, y in zip(r1, r2)]\n                       for r1, r2 in zip(self.rows, other.rows)])\n\n    def __matmul__(self, other):                    # @ : matrix product\n        inner = len(other.rows)\n        return Matrix([[sum(self.rows[i][k] * other.rows[k][j] for k in range(inner))\n                        for j in range(len(other.rows[0]))]\n                       for i in range(len(self.rows))])\n\na = Matrix([[1, 2], [3, 4]])\nb = Matrix([[5, 6], [7, 8]])\n\nprint(\"a * b  (element-wise)\")\nprint(a * b)\nprint(\"a @ b  (matrix product)\")\nprint(a @ b)",
        "output": "a * b  (element-wise)\n   5    12\n  21    32\na @ b  (matrix product)\n  19    22\n  43    50"
      },
      {
        "label": "Professional example — composing 2D transforms",
        "code": "class Transform:\n    \"\"\"A 3x3 affine transform applied to 2D points.\"\"\"\n    def __init__(self, m, label=\"T\"):\n        self.m, self.label = m, label\n\n    def __repr__(self):\n        return self.label\n\n    def __matmul__(self, other):\n        if isinstance(other, Transform):\n            n = [[sum(self.m[i][k] * other.m[k][j] for k in range(3))\n                  for j in range(3)] for i in range(3)]\n            return Transform(n, f\"({self.label}@{other.label})\")\n        x, y = other                                  # apply to a point\n        return (self.m[0][0] * x + self.m[0][1] * y + self.m[0][2],\n                self.m[1][0] * x + self.m[1][1] * y + self.m[1][2])\n\ndef scale(k):  return Transform([[k, 0, 0], [0, k, 0], [0, 0, 1]], f\"scale{k}\")\ndef move(dx, dy): return Transform([[1, 0, dx], [0, 1, dy], [0, 0, 1]], f\"move{dx},{dy}\")\n\npoint = (2, 3)\ncombined = move(10, 5) @ scale(2)\n\nprint(\"scale then move :\", combined, \"->\", combined @ point)\nprint(\"move then scale :\", (scale(2) @ move(10, 5)) @ point)\nprint(\"order matters   :\", (combined @ point) != ((scale(2) @ move(10, 5)) @ point))",
        "output": "scale then move : (move10,5@scale2) -> (14, 11)\nmove then scale : (24, 16)\norder matters   : True"
      }
    ]
  },
  {
    "id": "notimplemented",
    "name": "NotImplemented",
    "tag": "Operator Overloading",
    "stands": "\"I cannot handle this operand\"",
    "blurb": "The special value an operator method returns to let the OTHER operand try.",
    "what": "NotImplemented is a unique built-in sentinel. Returning it from __add__, __eq__ or any binary dunder tells Python 'I do not know how to do this with that operand' — so Python tries the reflected method on the other object, and only then raises TypeError.",
    "why": "It keeps types cooperative. Your class does not need to know every type in the world; it just steps aside politely, and any type that DOES know can answer.",
    "how": "return NotImplemented (no exception, no quotes). Do not confuse it with NotImplementedError, which is an exception raised inside abstract methods.",
    "when": "Return it from any binary operator or rich-comparison method when isinstance(other, ...) fails. Never return it from a normal (non-operator) method.",
    "mistakes": [
      "Returning False instead of NotImplemented from __eq__ — that permanently blocks the other type from answering the comparison.",
      "Mixing it up with NotImplementedError: the sentinel is returned, the exception is raised."
    ],
    "examples": [
      {
        "label": "Beginner example — the two look-alikes",
        "code": "print(\"value    :\", NotImplemented, \"->\", type(NotImplemented).__name__)\nprint(\"exception:\", NotImplementedError, \"->\", NotImplementedError.__mro__[1].__name__)\n\nclass Abstract:\n    def area(self):\n        raise NotImplementedError(\"subclasses must implement area()\")\n\ntry:\n    Abstract().area()\nexcept NotImplementedError as e:\n    print(\"NotImplementedError:\", e)",
        "output": "value    : NotImplemented -> NotImplementedType\nexception: <class 'NotImplementedError'> -> RuntimeError\nNotImplementedError: subclasses must implement area()"
      },
      {
        "label": "Practical example — stepping aside politely",
        "code": "class Meters:\n    def __init__(self, v):\n        self.v = v\n\n    def __repr__(self):\n        return f\"{self.v}m\"\n\n    def __add__(self, other):\n        if isinstance(other, Meters):\n            return Meters(self.v + other.v)\n        return NotImplemented          # let the other side try\n\nprint(Meters(3) + Meters(4))\n\ntry:\n    Meters(3) + \"four\"\nexcept TypeError as e:\n    print(\"TypeError:\", e)             # raised only after BOTH sides declined",
        "output": "7m\nTypeError: unsupported operand type(s) for +: 'Meters' and 'str'"
      },
      {
        "label": "Professional example — why False breaks equality",
        "code": "class Strict:\n    \"\"\"Returns False for foreign types — blocks cooperation.\"\"\"\n    def __init__(self, v): self.v = v\n    def __eq__(self, other):\n        if not isinstance(other, Strict):\n            return False\n        return self.v == other.v\n\nclass Polite:\n    \"\"\"Returns NotImplemented — lets the other side answer.\"\"\"\n    def __init__(self, v): self.v = v\n    def __eq__(self, other):\n        if not isinstance(other, Polite):\n            return NotImplemented\n        return self.v == other.v\n\nclass Wrapper:\n    \"\"\"Knows how to compare itself with anything holding .v\"\"\"\n    def __init__(self, v): self.v = v\n    def __eq__(self, other):\n        return self.v == getattr(other, \"v\", other)\n\nprint(\"Strict == Wrapper :\", Strict(5) == Wrapper(5))\nprint(\"Polite == Wrapper :\", Polite(5) == Wrapper(5))\nprint(\"Wrapper == Strict :\", Wrapper(5) == Strict(5))\nprint()\nprint(\"Strict says False, so Python never asks Wrapper.\")\nprint(\"Polite says NotImplemented, so Python asks Wrapper -> True.\")",
        "output": "Strict == Wrapper : False\nPolite == Wrapper : True\nWrapper == Strict : True\n\nStrict says False, so Python never asks Wrapper.\nPolite says NotImplemented, so Python asks Wrapper -> True."
      }
    ]
  },
  {
    "id": "total-ordering",
    "name": "@total_ordering",
    "tag": "Operator Overloading",
    "stands": "fill in the missing comparisons",
    "blurb": "A decorator that writes <= > >= for you once you supply __eq__ and one of < or >.",
    "what": "functools.total_ordering is a class decorator. Give it __eq__ plus any one of __lt__, __le__, __gt__ or __ge__, and it generates the remaining comparison methods from those two.",
    "why": "Writing all six comparisons by hand is repetitive and easy to get subtly wrong — a mismatch between < and >= produces objects that sort inconsistently. One decorator removes the whole class of bug.",
    "how": "from functools import total_ordering, then put @total_ordering above the class. You still write __eq__ and one ordering method yourself.",
    "when": "Use it for any class that needs full ordering but is not worth a dataclass. For simple field-by-field ordering, @dataclass(order=True) is even less code.",
    "mistakes": [
      "Forgetting __eq__ — the decorator raises ValueError because it cannot derive equality on its own.",
      "Assuming it is free: the generated methods call your one method, so they are slightly slower than hand-written ones in hot loops."
    ],
    "examples": [
      {
        "label": "Beginner example",
        "code": "from functools import total_ordering\n\n@total_ordering\nclass Grade:\n    def __init__(self, score):\n        self.score = score\n\n    def __eq__(self, other):\n        return self.score == other.score\n\n    def __lt__(self, other):\n        return self.score < other.score\n\na, b = Grade(70), Grade(90)\nprint(a < b, a <= b)\nprint(a > b, a >= b)      # generated for you\nprint(a == b, a != b)",
        "output": "True True\nFalse False\nFalse True"
      },
      {
        "label": "Practical example — what is missing without it",
        "code": "from functools import total_ordering\n\nclass Manual:                      # only __eq__ and __lt__\n    def __init__(self, n): self.n = n\n    def __eq__(self, o): return self.n == o.n\n    def __lt__(self, o): return self.n < o.n\n\n@total_ordering\nclass Auto:                        # same two methods, plus the decorator\n    def __init__(self, n): self.n = n\n    def __eq__(self, o): return self.n == o.n\n    def __lt__(self, o): return self.n < o.n\n\n# > works even without the decorator: Python reflects a > b into b < a\nprint(\"Manual 1 > 2 :\", Manual(1) > Manual(2))\n\n# but <= has no reflection partner, so it fails\ntry:\n    Manual(1) <= Manual(2)\nexcept TypeError as e:\n    print(\"Manual 1 <= 2:\", type(e).__name__, \"-\", e)\n\nprint(\"Auto   1 <= 2:\", Auto(1) <= Auto(2))\nprint(\"Auto   2 >= 2:\", Auto(2) >= Auto(2))\ngenerated = [m for m in (\"__le__\", \"__ge__\", \"__gt__\") if m in Auto.__dict__]\nprint(\"generated by the decorator:\", generated)",
        "output": "Manual 1 > 2 : False\nManual 1 <= 2: TypeError - '<=' not supported between instances of 'Manual' and 'Manual'\nAuto   1 <= 2: True\nAuto   2 >= 2: True\ngenerated by the decorator: ['__le__', '__ge__', '__gt__']"
      },
      {
        "label": "Professional example — a priority queue item",
        "code": "from functools import total_ordering\n\n@total_ordering\nclass Task:\n    LEVELS = {\"critical\": 0, \"high\": 1, \"normal\": 2, \"low\": 3}\n\n    def __init__(self, name, priority):\n        self.name, self.priority = name, priority\n\n    def __repr__(self):\n        return f\"{self.name}[{self.priority}]\"\n\n    def _rank(self):\n        return (Task.LEVELS[self.priority], self.name)\n\n    def __eq__(self, other):\n        return isinstance(other, Task) and self._rank() == other._rank()\n\n    def __lt__(self, other):\n        if not isinstance(other, Task):\n            return NotImplemented\n        return self._rank() < other._rank()\n\n    def __hash__(self):\n        return hash(self._rank())\n\nqueue = [\n    Task(\"deploy\", \"normal\"),\n    Task(\"hotfix\", \"critical\"),\n    Task(\"cleanup\", \"low\"),\n    Task(\"review\", \"high\"),\n]\n\nprint(\"next up :\", min(queue))\nprint(\"order   :\", sorted(queue))\nprint(\"urgent  :\", [t for t in queue if t <= Task(\"\", \"high\")])",
        "output": "next up : hotfix[critical]\norder   : [hotfix[critical], review[high], deploy[normal], cleanup[low]]\nurgent  : [hotfix[critical]]"
      }
    ]
  },
  {
    "id": "bool",
    "name": "__bool__()",
    "tag": "Container Protocols",
    "stands": "truth-value testing",
    "blurb": "Decides whether your object counts as True or False in an if statement.",
    "what": "__bool__ returns True or False and is what Python calls whenever your object is used in a boolean context: if obj, while obj, not obj, and bool(obj).",
    "why": "Python code reads as if empty_cart: rather than if len(cart.items) == 0:. __bool__ lets your type join that idiom and define what 'empty' or 'invalid' means for it.",
    "how": "Define def __bool__(self) and return an actual bool. If you do not define it, Python falls back to __len__ (zero means False). If neither exists, every instance is truthy.",
    "when": "Add it to containers (empty = False), result objects (failed = False), and any type with a natural 'nothing here' state.",
    "mistakes": [
      "Returning a non-bool such as an int or a string — Python raises TypeError: __bool__ should return bool.",
      "Being surprised that a custom object is always truthy: with no __bool__ and no __len__, even an 'empty' object passes if obj."
    ],
    "examples": [
      {
        "label": "Beginner example",
        "code": "class Basket:\n    def __init__(self, items):\n        self.items = items\n\n    def __bool__(self):\n        return len(self.items) > 0\n\nfull = Basket([\"apple\"])\nempty = Basket([])\n\nprint(bool(full), bool(empty))\nif full:\n    print(\"full basket is truthy\")\nif not empty:\n    print(\"empty basket is falsy\")",
        "output": "True False\nfull basket is truthy\nempty basket is falsy"
      },
      {
        "label": "Practical example — the __len__ fallback",
        "code": "class NoDunders:\n    def __init__(self, items):\n        self.items = items\n\nclass WithLen:\n    def __init__(self, items):\n        self.items = items\n    def __len__(self):\n        return len(self.items)\n\nclass WithBool:\n    def __init__(self, items):\n        self.items = items\n    def __len__(self):\n        return len(self.items)\n    def __bool__(self):\n        return True            # __bool__ always wins over __len__\n\nprint(\"no dunders, empty  ->\", bool(NoDunders([])))\nprint(\"only __len__, empty->\", bool(WithLen([])))\nprint(\"only __len__, full ->\", bool(WithLen([1])))\nprint(\"__bool__ overrides ->\", bool(WithBool([])), \"even though len is\", len(WithBool([])))",
        "output": "no dunders, empty  -> True\nonly __len__, empty-> False\nonly __len__, full -> True\n__bool__ overrides -> True even though len is 0"
      },
      {
        "label": "Professional example — a result object",
        "code": "class Result:\n    def __init__(self, value=None, error=None):\n        self.value, self.error = value, error\n\n    def __bool__(self):\n        return self.error is None\n\n    def __repr__(self):\n        return f\"Result(value={self.value!r})\" if self else f\"Result(error={self.error!r})\"\n\ndef parse_port(text):\n    if not text.isdigit():\n        return Result(error=f\"{text!r} is not a number\")\n    port = int(text)\n    if not 0 < port < 65536:\n        return Result(error=f\"port {port} out of range\")\n    return Result(value=port)\n\nfor raw in [\"8080\", \"abc\", \"99999\", \"443\"]:\n    result = parse_port(raw)\n    if result:                                    # reads like plain English\n        print(f\"  ok      {raw:>6} -> {result.value}\")\n    else:\n        print(f\"  failed  {raw:>6} -> {result.error}\")",
        "output": "  ok        8080 -> 8080\n  failed     abc -> 'abc' is not a number\n  failed   99999 -> port 99999 out of range\n  ok         443 -> 443"
      }
    ]
  },
  {
    "id": "len",
    "name": "__len__()",
    "tag": "Container Protocols",
    "stands": "the length protocol",
    "blurb": "Makes len(obj) work — and quietly gives your object a truth value too.",
    "what": "__len__ returns a non-negative integer: how many items your object contains. The built-in len(obj) is just a call to obj.__len__().",
    "why": "len() is one of the most-used built-ins in Python. Implementing it means your class immediately works with code that counts, validates size, or checks emptiness — without that code knowing your type at all.",
    "how": "Define def __len__(self) and return an int >= 0. Usually you just delegate to the collection inside: return len(self._items).",
    "when": "Add it to anything with a countable size: collections, queues, result sets, text-like objects, matrices (rows).",
    "mistakes": [
      "Returning a negative number or a float — Python raises ValueError or TypeError, because len() must be a non-negative int.",
      "Using it for an expensive computation. Callers assume len() is instant; if counting costs a database query, expose a .count() method instead."
    ],
    "examples": [
      {
        "label": "Beginner example",
        "code": "class Playlist:\n    def __init__(self, songs):\n        self.songs = songs\n\n    def __len__(self):\n        return len(self.songs)\n\np = Playlist([\"Intro\", \"Verse\", \"Chorus\"])\nprint(len(p))\nprint(len(Playlist([])))",
        "output": "3\n0"
      },
      {
        "label": "Practical example — len also gives you truthiness",
        "code": "class Inbox:\n    def __init__(self, messages=None):\n        self.messages = messages or []\n\n    def __len__(self):\n        return len(self.messages)\n\n    def add(self, msg):\n        self.messages.append(msg)\n        return self\n\ninbox = Inbox()\nprint(\"empty:\", len(inbox), \"truthy?\", bool(inbox))\n\ninbox.add(\"welcome\").add(\"invoice\")\nprint(\"now  :\", len(inbox), \"truthy?\", bool(inbox))\n\nif inbox:\n    print(f\"You have {len(inbox)} message(s)\")",
        "output": "empty: 0 truthy? False\nnow  : 2 truthy? True\nYou have 2 message(s)"
      },
      {
        "label": "Professional example — one method, many built-ins",
        "code": "class Matrix:\n    def __init__(self, rows):\n        self.rows = rows\n\n    def __len__(self):\n        return len(self.rows)                 # number of rows\n\n    def __getitem__(self, i):\n        return self.rows[i]\n\n    @property\n    def shape(self):\n        return (len(self), len(self.rows[0]) if self.rows else 0)\n\nm = Matrix([[1, 2, 3], [4, 5, 6]])\n\nprint(\"len(m)      :\", len(m))\nprint(\"shape       :\", m.shape)\nprint(\"row lengths :\", [len(row) for row in m])\nprint(\"total cells :\", sum(len(row) for row in m))\n\ndef describe(collection):                      # knows nothing about Matrix\n    return f\"{type(collection).__name__}: {len(collection)} item(s)\"\n\nfor thing in (m, [1, 2], \"hello\", {\"a\": 1}):\n    print(\" \", describe(thing))",
        "output": "len(m)      : 2\nshape       : (2, 3)\nrow lengths : [3, 3]\ntotal cells : 6\n  Matrix: 2 item(s)\n  list: 2 item(s)\n  str: 5 item(s)\n  dict: 1 item(s)"
      }
    ]
  },
  {
    "id": "contains",
    "name": "__contains__()",
    "tag": "Container Protocols",
    "stands": "the in operator",
    "blurb": "Defines what x in obj means for your class.",
    "what": "__contains__(self, item) returns True or False and powers the in and not in operators. Without it, Python falls back to iterating the whole object and comparing each element.",
    "why": "Membership is a first-class question in Python. Defining __contains__ lets you answer it correctly (case-insensitive? by id? within a range?) and often much faster than a linear scan.",
    "how": "Define def __contains__(self, item) and return a bool. Delegate to a fast structure inside — a set or dict lookup — rather than scanning a list.",
    "when": "Add it to collections, ranges, permission sets, caches — anything where 'is this in there?' is a natural question.",
    "mistakes": [
      "Forgetting that Python coerces the return value: returning a list makes x in obj say True for any non-empty list.",
      "Relying on the iteration fallback for a huge collection — that turns an O(1) idea into an O(n) scan on every check."
    ],
    "examples": [
      {
        "label": "Beginner example",
        "code": "class Team:\n    def __init__(self, members):\n        self.members = members\n\n    def __contains__(self, name):\n        return name.lower() in (m.lower() for m in self.members)\n\nteam = Team([\"Omar\", \"Sara\", \"Lina\"])\nprint(\"Omar\" in team)\nprint(\"omar\" in team)        # case-insensitive, thanks to __contains__\nprint(\"Ali\" in team)\nprint(\"Ali\" not in team)",
        "output": "True\nTrue\nFalse\nTrue"
      },
      {
        "label": "Practical example — a numeric range",
        "code": "class Range:\n    def __init__(self, low, high):\n        self.low, self.high = low, high\n\n    def __repr__(self):\n        return f\"[{self.low}, {self.high}]\"\n\n    def __contains__(self, value):\n        return self.low <= value <= self.high\n\nsafe = Range(36.0, 37.5)\nreadings = [35.2, 36.8, 37.4, 39.1]\n\nfor r in readings:\n    status = \"normal\" if r in safe else \"ALERT\"\n    print(f\"  {r:>5} C -> {status}\")\n\nprint(\"range object:\", safe)",
        "output": "   35.2 C -> ALERT\n   36.8 C -> normal\n   37.4 C -> normal\n   39.1 C -> ALERT\nrange object: [36.0, 37.5]"
      },
      {
        "label": "Professional example — fast membership plus the fallback",
        "code": "class Slow:\n    \"\"\"No __contains__: Python iterates and compares every element.\"\"\"\n    def __init__(self, items):\n        self.items = list(items)\n    def __iter__(self):\n        return iter(self.items)\n\nclass Fast:\n    \"\"\"__contains__ delegates to a set: one hash lookup.\"\"\"\n    def __init__(self, items):\n        self.items = list(items)\n        self._index = set(items)\n    def __iter__(self):\n        return iter(self.items)\n    def __contains__(self, item):\n        return item in self._index\n\ndata = range(200_000)\nslow, fast = Slow(data), Fast(data)\ntarget = 199_999\n\nimport time\nt0 = time.perf_counter(); found_slow = target in slow; t1 = time.perf_counter()\nt2 = time.perf_counter(); found_fast = target in fast; t3 = time.perf_counter()\n\nprint(\"fallback scan found it :\", found_slow)\nprint(\"__contains__ found it  :\", found_fast)\nprint(\"__contains__ is faster :\", (t3 - t2) < (t1 - t0))",
        "output": "fallback scan found it : True\n__contains__ found it  : True\n__contains__ is faster : True"
      }
    ]
  },
  {
    "id": "getitem",
    "name": "__getitem__()",
    "tag": "Container Protocols",
    "stands": "indexing with [ ]",
    "blurb": "Makes obj[key] work — indexing, slicing and dictionary-style lookup.",
    "what": "__getitem__(self, key) is called for every obj[key] read. The key can be an integer index, a string, a tuple, or a slice object — your method decides what each one means.",
    "why": "Square brackets are the most familiar way to reach into data. Supporting them makes your type feel native, and it is the single richest protocol: it also gives you iteration for free.",
    "how": "Define def __getitem__(self, key). Use isinstance(key, slice) to handle obj[1:3] separately, and raise IndexError for out-of-range integers or KeyError for missing keys.",
    "when": "Add it to sequences, mappings, grids, matrices, config trees, and anything a user would naturally reach into with brackets.",
    "mistakes": [
      "Returning None instead of raising IndexError/KeyError for a bad key — Python's iteration fallback then loops forever or silently yields Nones.",
      "Forgetting slices: obj[0] works but obj[:2] crashes, because a slice object was passed where an int was expected."
    ],
    "examples": [
      {
        "label": "Beginner example",
        "code": "class Deck:\n    def __init__(self, cards):\n        self.cards = cards\n\n    def __getitem__(self, i):\n        return self.cards[i]\n\nd = Deck([\"A\", \"K\", \"Q\", \"J\"])\nprint(d[0])\nprint(d[-1])\nprint(d[1:3])        # the list inside handles the slice for us",
        "output": "A\nJ\n['K', 'Q']"
      },
      {
        "label": "Practical example — handling ints, slices and strings",
        "code": "class Grid:\n    def __init__(self, rows):\n        self.rows = rows\n\n    def __getitem__(self, key):\n        if isinstance(key, tuple):              # grid[row, col]\n            r, c = key\n            return self.rows[r][c]\n        if isinstance(key, slice):              # grid[0:2]\n            return Grid(self.rows[key])\n        if isinstance(key, int):                # grid[1]\n            return self.rows[key]\n        raise TypeError(f\"bad index type: {type(key).__name__}\")\n\n    def __repr__(self):\n        return f\"Grid({self.rows})\"\n\ng = Grid([[1, 2, 3], [4, 5, 6], [7, 8, 9]])\nprint(\"row 1      :\", g[1])\nprint(\"cell (1,2) :\", g[1, 2])\nprint(\"first two  :\", g[0:2])\n\ntry:\n    g[\"x\"]\nexcept TypeError as e:\n    print(\"Rejected   :\", e)",
        "output": "row 1      : [4, 5, 6]\ncell (1,2) : 6\nfirst two  : Grid([[1, 2, 3], [4, 5, 6]])\nRejected   : bad index type: str"
      },
      {
        "label": "Professional example — a config tree with dotted paths",
        "code": "class Config:\n    def __init__(self, data):\n        self._data = data\n\n    def __getitem__(self, path):\n        node = self._data\n        for part in str(path).split(\".\"):\n            if not isinstance(node, dict) or part not in node:\n                raise KeyError(path)\n            node = node[part]\n        return node\n\n    def get(self, path, default=None):\n        try:\n            return self[path]\n        except KeyError:\n            return default\n\ncfg = Config({\n    \"app\": {\"name\": \"AlgoPath\", \"debug\": False},\n    \"db\": {\"host\": \"localhost\", \"port\": 5432, \"pool\": {\"min\": 1, \"max\": 10}},\n})\n\nprint(\"app.name    :\", cfg[\"app.name\"])\nprint(\"db.port     :\", cfg[\"db.port\"])\nprint(\"db.pool.max :\", cfg[\"db.pool.max\"])\nprint(\"missing     :\", cfg.get(\"db.password\", \"<unset>\"))\n\ntry:\n    cfg[\"db.password\"]\nexcept KeyError as e:\n    print(\"KeyError    :\", e)",
        "output": "app.name    : AlgoPath\ndb.port     : 5432\ndb.pool.max : 10\nmissing     : <unset>\nKeyError    : 'db.password'"
      }
    ]
  },
  {
    "id": "setitem",
    "name": "__setitem__()",
    "tag": "Container Protocols",
    "stands": "item assignment with [ ]",
    "blurb": "Makes obj[key] = value work, and lets you validate or transform on the way in.",
    "what": "__setitem__(self, key, value) is called for every obj[key] = value. It returns nothing — its whole job is the side effect of storing the value.",
    "why": "It is the write half of the bracket protocol. Because it sits between the caller and your storage, it is the perfect place to validate input, normalise keys, or record an audit trail.",
    "how": "Define def __setitem__(self, key, value), check the key and value, then store. Raise KeyError or TypeError for keys your object refuses.",
    "when": "Add it to mutable mappings and sequences, caches with eviction rules, settings objects that must validate, and anything that should log writes.",
    "mistakes": [
      "Returning a value from it — assignment statements ignore return values, so any return is dead code that misleads readers.",
      "Assigning to self[key] inside __setitem__ instead of the underlying storage, which recurses forever."
    ],
    "examples": [
      {
        "label": "Beginner example",
        "code": "class Shelf:\n    def __init__(self):\n        self.slots = {}\n\n    def __setitem__(self, key, value):\n        self.slots[key] = value\n\n    def __getitem__(self, key):\n        return self.slots[key]\n\ns = Shelf()\ns[\"top\"] = \"cookbooks\"\ns[\"bottom\"] = \"novels\"\nprint(s[\"top\"])\nprint(s.slots)",
        "output": "cookbooks\n{'top': 'cookbooks', 'bottom': 'novels'}"
      },
      {
        "label": "Practical example — validating every write",
        "code": "class Settings:\n    ALLOWED = {\"theme\": str, \"font_size\": int, \"autosave\": bool}\n\n    def __init__(self):\n        self._values = {}\n\n    def __setitem__(self, key, value):\n        if key not in Settings.ALLOWED:\n            raise KeyError(f\"unknown setting {key!r}\")\n        expected = Settings.ALLOWED[key]\n        if not isinstance(value, expected):\n            raise TypeError(f\"{key} must be {expected.__name__}, got {type(value).__name__}\")\n        self._values[key] = value\n\n    def __getitem__(self, key):\n        return self._values[key]\n\n    def __repr__(self):\n        return f\"Settings({self._values})\"\n\ns = Settings()\ns[\"theme\"] = \"dark\"\ns[\"font_size\"] = 14\nprint(s)\n\nfor bad_key, bad_val in [(\"colour\", \"red\"), (\"font_size\", \"big\")]:\n    try:\n        s[bad_key] = bad_val\n    except (KeyError, TypeError) as e:\n        print(f\"Rejected {bad_key}={bad_val!r}:\", e)",
        "output": "Settings({'theme': 'dark', 'font_size': 14})\nRejected colour='red': \"unknown setting 'colour'\"\nRejected font_size='big': font_size must be int, got str"
      },
      {
        "label": "Professional example — an auditing cache with eviction",
        "code": "class LRUCache:\n    def __init__(self, capacity):\n        self.capacity = capacity\n        self._data = {}\n        self.log = []\n\n    def __setitem__(self, key, value):\n        if key in self._data:\n            del self._data[key]                        # refresh recency\n        elif len(self._data) >= self.capacity:\n            oldest = next(iter(self._data))\n            del self._data[oldest]\n            self.log.append(f\"evicted {oldest}\")\n        self._data[key] = value\n        self.log.append(f\"set {key}={value}\")\n\n    def __getitem__(self, key):\n        value = self._data.pop(key)\n        self._data[key] = value                        # touch: move to newest\n        return value\n\n    def __contains__(self, key):\n        return key in self._data\n\n    def __len__(self):\n        return len(self._data)\n\ncache = LRUCache(3)\nfor k, v in [(\"a\", 1), (\"b\", 2), (\"c\", 3)]:\n    cache[k] = v\ncache[\"a\"]                                             # 'a' becomes the newest\ncache[\"d\"] = 4                                         # evicts 'b'\n\nprint(\"keys :\", list(cache._data))\nprint(\"size :\", len(cache))\nprint(\"b in cache?\", \"b\" in cache)\nfor line in cache.log:\n    print(\"  \", line)",
        "output": "keys : ['c', 'a', 'd']\nsize : 3\nb in cache? False\n   set a=1\n   set b=2\n   set c=3\n   evicted b\n   set d=4"
      }
    ]
  },
  {
    "id": "delitem",
    "name": "__delitem__()",
    "tag": "Container Protocols",
    "stands": "item deletion with del",
    "blurb": "Makes del obj[key] work — the removal half of the bracket protocol.",
    "what": "__delitem__(self, key) is called for del obj[key]. Like __setitem__ it returns nothing; it exists purely for the side effect of removing something.",
    "why": "A container that can be read and written but not pruned is half-finished. __delitem__ completes the trio and gives you one place to enforce rules about what may be removed.",
    "how": "Define def __delitem__(self, key), remove the entry from your storage, and raise KeyError or IndexError when the key is not there — exactly as dict and list do.",
    "when": "Implement it whenever your class implements __setitem__ and removal is meaningful: caches, registries, editable documents, mutable sequences.",
    "mistakes": [
      "Silently ignoring a missing key. Built-in containers raise; a silent no-op hides bugs from every caller.",
      "Deleting while iterating over your own storage, which raises RuntimeError: dictionary changed size during iteration."
    ],
    "examples": [
      {
        "label": "Beginner example",
        "code": "class Bag:\n    def __init__(self):\n        self.items = {}\n\n    def __setitem__(self, k, v):\n        self.items[k] = v\n\n    def __delitem__(self, k):\n        del self.items[k]\n\nb = Bag()\nb[\"pen\"] = 3\nb[\"book\"] = 1\nprint(b.items)\n\ndel b[\"pen\"]\nprint(b.items)\n\ntry:\n    del b[\"ghost\"]\nexcept KeyError as e:\n    print(\"KeyError:\", e)",
        "output": "{'pen': 3, 'book': 1}\n{'book': 1}\nKeyError: 'ghost'"
      },
      {
        "label": "Practical example — protecting some keys",
        "code": "class Registry:\n    LOCKED = {\"version\", \"id\"}\n\n    def __init__(self, **data):\n        self._data = dict(data)\n\n    def __setitem__(self, k, v):\n        self._data[k] = v\n\n    def __delitem__(self, k):\n        if k in Registry.LOCKED:\n            raise PermissionError(f\"{k!r} is required and cannot be removed\")\n        if k not in self._data:\n            raise KeyError(k)\n        del self._data[k]\n\n    def __repr__(self):\n        return f\"Registry({self._data})\"\n\nr = Registry(id=\"svc-1\", version=\"2.0\", nickname=\"alpha\", note=\"temp\")\nprint(r)\n\ndel r[\"note\"]\nprint(\"after deleting note:\", r)\n\nfor key in (\"version\", \"missing\"):\n    try:\n        del r[key]\n    except (PermissionError, KeyError) as e:\n        print(f\"del {key!r} ->\", type(e).__name__, \"-\", e)",
        "output": "Registry({'id': 'svc-1', 'version': '2.0', 'nickname': 'alpha', 'note': 'temp'})\nafter deleting note: Registry({'id': 'svc-1', 'version': '2.0', 'nickname': 'alpha'})\ndel 'version' -> PermissionError - 'version' is required and cannot be removed\ndel 'missing' -> KeyError - 'missing'"
      },
      {
        "label": "Professional example — a full read/write/delete container",
        "code": "class Document:\n    def __init__(self):\n        self._sections = {}\n        self.history = []\n\n    def __setitem__(self, name, text):\n        action = \"updated\" if name in self._sections else \"added\"\n        self._sections[name] = text\n        self.history.append(f\"{action} {name}\")\n\n    def __getitem__(self, name):\n        return self._sections[name]\n\n    def __delitem__(self, name):\n        if name not in self._sections:\n            raise KeyError(name)\n        del self._sections[name]\n        self.history.append(f\"removed {name}\")\n\n    def __contains__(self, name):\n        return name in self._sections\n\n    def __len__(self):\n        return len(self._sections)\n\n    def __iter__(self):\n        return iter(self._sections)\n\ndoc = Document()\ndoc[\"intro\"] = \"Welcome.\"\ndoc[\"body\"] = \"Details here.\"\ndoc[\"draft\"] = \"TODO\"\ndoc[\"body\"] = \"Details, revised.\"\n\ndel doc[\"draft\"]\n\nprint(\"sections:\", list(doc))\nprint(\"count   :\", len(doc))\nprint(\"draft gone:\", \"draft\" not in doc)\nprint(\"history :\")\nfor line in doc.history:\n    print(\"   -\", line)",
        "output": "sections: ['intro', 'body']\ncount   : 2\ndraft gone: True\nhistory :\n   - added intro\n   - added body\n   - added draft\n   - updated body\n   - removed draft"
      }
    ]
  },
  {
    "id": "missing",
    "name": "__missing__()",
    "tag": "Container Protocols",
    "stands": "handle a missing dict key",
    "blurb": "A dict-subclass hook that runs instead of raising KeyError when a key is absent.",
    "what": "__missing__(self, key) is called by dict.__getitem__ only when the key is not found — and only on subclasses of dict. Whatever it returns becomes the result of d[key].",
    "why": "It is how collections.defaultdict works. Instead of guarding every lookup with an if or a .get(), the container itself decides what an absent key means.",
    "how": "Subclass dict and define def __missing__(self, key). Return a default, compute one, or store-and-return it. Note it does NOT affect .get(), in, or .pop().",
    "when": "Use it for counters, auto-vivifying trees, caches that compute on demand, and templates where an unknown placeholder should render as a marker rather than crash.",
    "mistakes": [
      "Defining __missing__ on a plain class — it is a dict-specific hook and is ignored anywhere else.",
      "Expecting it to fire for 'key' in d or d.get('key') — it only runs for the d[key] form."
    ],
    "examples": [
      {
        "label": "Beginner example",
        "code": "class ZeroDict(dict):\n    def __missing__(self, key):\n        return 0\n\ncounts = ZeroDict(apples=3)\nprint(counts[\"apples\"])\nprint(counts[\"bananas\"])         # no KeyError\nprint(\"stored keys:\", dict(counts))",
        "output": "3\n0\nstored keys: {'apples': 3}"
      },
      {
        "label": "Practical example — it only fires for d[key]",
        "code": "class Marked(dict):\n    def __missing__(self, key):\n        return f\"<no {key}>\"\n\nd = Marked(name=\"Omar\")\nprint(\"bracket :\", d[\"name\"])\nprint(\"bracket :\", d[\"email\"])          # __missing__ runs\nprint(\"get()   :\", d.get(\"email\"))      # __missing__ does NOT run\nprint(\"in      :\", \"email\" in d)        # __missing__ does NOT run\n\nclass Autofill(dict):\n    def __missing__(self, key):\n        self[key] = []                   # store it, then return it\n        return self[key]\n\ngroups = Autofill()\ngroups[\"admins\"].append(\"omar\")\ngroups[\"admins\"].append(\"sara\")\ngroups[\"guests\"].append(\"lina\")\nprint(\"built up:\", dict(groups))",
        "output": "bracket : Omar\nbracket : <no email>\nget()   : None\nin      : False\nbuilt up: {'admins': ['omar', 'sara'], 'guests': ['lina']}"
      },
      {
        "label": "Professional example — a nested auto-tree",
        "code": "class Tree(dict):\n    \"\"\"Any depth of nesting works without pre-creating levels.\"\"\"\n    def __missing__(self, key):\n        self[key] = Tree()\n        return self[key]\n\n    def render(self, indent=0):\n        lines = []\n        for key in sorted(self):\n            value = self[key]\n            if isinstance(value, Tree):\n                lines.append(\"  \" * indent + f\"{key}/\")\n                lines.extend(value.render(indent + 1))\n            else:\n                lines.append(\"  \" * indent + f\"{key} = {value}\")\n        return lines\n\ncfg = Tree()\ncfg[\"server\"][\"http\"][\"port\"] = 8080\ncfg[\"server\"][\"http\"][\"host\"] = \"0.0.0.0\"\ncfg[\"server\"][\"tls\"][\"enabled\"] = True\ncfg[\"logging\"][\"level\"] = \"INFO\"\n\nfor line in cfg.render():\n    print(line)\n\nprint()\nprint(\"no manual setdefault, no KeyError, any depth\")",
        "output": "logging/\n  level = INFO\nserver/\n  http/\n    host = 0.0.0.0\n    port = 8080\n  tls/\n    enabled = True\n\nno manual setdefault, no KeyError, any depth"
      }
    ]
  },
  {
    "id": "hash",
    "name": "__hash__()",
    "tag": "Container Protocols",
    "stands": "hashing for sets and dict keys",
    "blurb": "Produces the integer fingerprint that lets your object live in a set or be a dict key.",
    "what": "__hash__(self) returns an int. Sets and dictionaries use that number to find an object almost instantly instead of comparing it against every other element.",
    "why": "It is what makes x in some_set an O(1) operation. Without a hash, your object simply cannot be stored in a set or used as a dictionary key.",
    "how": "Return hash() of a tuple of the fields that define the object's identity: return hash((self.x, self.y)). Those fields must be immutable, and they must be the same fields __eq__ compares.",
    "when": "Define it for value types you want to deduplicate, cache, group or use as keys — coordinates, versions, currencies, frozen records.",
    "mistakes": [
      "Defining __eq__ without __hash__: Python sets __hash__ to None and the class becomes unhashable, so sets and dicts reject it.",
      "Hashing a mutable field. Change it after insertion and the object is lost inside the set — it hashes to a different bucket than the one it sits in."
    ],
    "examples": [
      {
        "label": "Beginner example — __eq__ alone breaks hashing",
        "code": "class Broken:\n    def __init__(self, x): self.x = x\n    def __eq__(self, other): return self.x == other.x\n\nclass Fixed:\n    def __init__(self, x): self.x = x\n    def __eq__(self, other): return self.x == other.x\n    def __hash__(self): return hash(self.x)\n\ntry:\n    {Broken(1)}\nexcept TypeError as e:\n    print(\"Broken:\", e)\n\nprint(\"Broken.__hash__ is:\", Fixed.__hash__ is not None and Broken.__hash__)\nprint(\"Fixed in a set  :\", {Fixed(1), Fixed(1), Fixed(2)} is not None)\nprint(\"duplicates gone :\", len({Fixed(1), Fixed(1), Fixed(2)}))",
        "output": "Broken: unhashable type: 'Broken'\nBroken.__hash__ is: None\nFixed in a set  : True\nduplicates gone : 2"
      },
      {
        "label": "Practical example — equal objects deduplicate",
        "code": "class Point:\n    def __init__(self, x, y):\n        self.x, self.y = x, y\n\n    def __repr__(self):\n        return f\"({self.x}, {self.y})\"\n\n    def __eq__(self, other):\n        return isinstance(other, Point) and (self.x, self.y) == (other.x, other.y)\n\n    def __hash__(self):\n        return hash((self.x, self.y))        # SAME fields __eq__ uses\n\npath = [Point(0, 0), Point(1, 1), Point(0, 0), Point(2, 2), Point(1, 1)]\n\nprint(\"visited     :\", path)\nprint(\"unique      :\", sorted(set(path), key=lambda p: (p.x, p.y)))\nprint(\"as dict keys:\", {Point(0, 0): \"start\", Point(2, 2): \"end\"})\nprint(\"same hash   :\", hash(Point(1, 1)) == hash(Point(1, 1)))",
        "output": "visited     : [(0, 0), (1, 1), (0, 0), (2, 2), (1, 1)]\nunique      : [(0, 0), (1, 1), (2, 2)]\nas dict keys: {(0, 0): 'start', (2, 2): 'end'}\nsame hash   : True"
      },
      {
        "label": "Professional example — mutation loses the object",
        "code": "class Tag:\n    def __init__(self, name):\n        self.name = name\n\n    def __repr__(self):\n        return f\"Tag({self.name!r})\"\n\n    def __eq__(self, other):\n        return isinstance(other, Tag) and self.name == other.name\n\n    def __hash__(self):\n        return hash(self.name)               # depends on a MUTABLE field\n\nt = Tag(\"python\")\nbucket = {t}\n\nprint(\"found before mutation:\", t in bucket)\n\nt.name = \"rust\"                              # the hash silently changes\nprint(\"found after mutation :\", t in bucket)\nprint(\"still in the set     :\", list(bucket))\nprint(\"but unreachable by hash — this is why hashed fields must be frozen\")\n\nclass FrozenTag:\n    __slots__ = (\"_name\",)\n    def __init__(self, name):\n        object.__setattr__(self, \"_name\", name)\n    def __setattr__(self, k, v):\n        raise AttributeError(\"FrozenTag is immutable\")\n    @property\n    def name(self):\n        return self._name\n    def __eq__(self, other):\n        return isinstance(other, FrozenTag) and self._name == other._name\n    def __hash__(self):\n        return hash(self._name)\n\nf = FrozenTag(\"python\")\nprint()\nprint(\"frozen found:\", f in {f})\ntry:\n    f.name = \"rust\"\nexcept AttributeError as e:\n    print(\"frozen guard:\", e)",
        "output": "found before mutation: True\nfound after mutation : False\nstill in the set     : [Tag('rust')]\nbut unreachable by hash — this is why hashed fields must be frozen\n\nfrozen found: True\nfrozen guard: FrozenTag is immutable"
      }
    ]
  },
  {
    "id": "iter",
    "name": "__iter__()",
    "tag": "Iteration",
    "stands": "the iteration protocol",
    "blurb": "Makes your object work in a for loop, and with list(), sum(), sorted() and unpacking.",
    "what": "__iter__ returns an iterator — an object with a __next__ method. Every for loop, comprehension, and built-in that walks a collection starts by calling iter(obj), which calls obj.__iter__().",
    "why": "Iteration is the backbone of Python. One method plugs your class into for loops, list(), tuple(), sum(), min(), max(), sorted(), zip(), enumerate(), any(), all() and star-unpacking — none of which know your type.",
    "how": "The easy way: make __iter__ a generator with yield. The explicit way: return an object (often self) that implements __next__ and raises StopIteration when finished.",
    "when": "Add it to any class that holds or produces a sequence of values: collections, query results, file readers, paginated APIs, tree walks.",
    "mistakes": [
      "Returning a list from __iter__ instead of an iterator — Python raises TypeError: iter() returned non-iterator.",
      "Returning self from __iter__ while keeping the position in self, which makes the object single-use: the second for loop sees nothing."
    ],
    "examples": [
      {
        "label": "Beginner example",
        "code": "class Countdown:\n    def __init__(self, start):\n        self.start = start\n\n    def __iter__(self):\n        n = self.start\n        while n > 0:\n            yield n\n            n -= 1\n\nfor x in Countdown(4):\n    print(x, end=\" \")\nprint()\nprint(list(Countdown(3)))",
        "output": "4 3 2 1 \n[3, 2, 1]"
      },
      {
        "label": "Practical example — everything you get for free",
        "code": "class Playlist:\n    def __init__(self, songs):\n        self.songs = songs\n\n    def __iter__(self):\n        return iter(self.songs)\n\np = Playlist([(\"Intro\", 92), (\"Verse\", 145), (\"Chorus\", 210)])\n\nfor title, seconds in p:\n    print(f\"  {title:<8} {seconds}s\")\n\nprint(\"count   :\", len(list(p)))\nprint(\"total   :\", sum(s for _, s in p), \"seconds\")\nprint(\"longest :\", max(p, key=lambda t: t[1])[0])\nprint(\"titles  :\", [t for t, _ in p])\nfirst, *rest = p\nprint(\"first   :\", first[0], \"| rest:\", [t for t, _ in rest])",
        "output": "  Intro    92s\n  Verse    145s\n  Chorus   210s\ncount   : 3\ntotal   : 447 seconds\nlongest : Chorus\ntitles  : ['Intro', 'Verse', 'Chorus']\nfirst   : Intro | rest: ['Verse', 'Chorus']"
      },
      {
        "label": "Professional example — reusable vs one-shot",
        "code": "class OneShot:\n    \"\"\"__iter__ returns self and keeps the position -> exhausted after one pass.\"\"\"\n    def __init__(self, items):\n        self.items = list(items)\n        self.i = 0\n    def __iter__(self):\n        return self\n    def __next__(self):\n        if self.i >= len(self.items):\n            raise StopIteration\n        self.i += 1\n        return self.items[self.i - 1]\n\nclass Reusable:\n    \"\"\"__iter__ makes a FRESH iterator every time -> loops as often as you like.\"\"\"\n    def __init__(self, items):\n        self.items = list(items)\n    def __iter__(self):\n        return iter(self.items)\n\none = OneShot([1, 2, 3])\nprint(\"OneShot  pass 1:\", list(one))\nprint(\"OneShot  pass 2:\", list(one))\n\nmany = Reusable([1, 2, 3])\nprint(\"Reusable pass 1:\", list(many))\nprint(\"Reusable pass 2:\", list(many))\nprint(\"nested loop    :\", [(a, b) for a in many for b in many][:4], \"...\")",
        "output": "OneShot  pass 1: [1, 2, 3]\nOneShot  pass 2: []\nReusable pass 1: [1, 2, 3]\nReusable pass 2: [1, 2, 3]\nnested loop    : [(1, 1), (1, 2), (1, 3), (2, 1)] ..."
      }
    ]
  },
  {
    "id": "next",
    "name": "__next__()",
    "tag": "Iteration",
    "stands": "produce the next value",
    "blurb": "The other half of the iterator protocol — hands back one value at a time.",
    "what": "__next__(self) returns the next item, or raises StopIteration when there are no more. The built-in next(it) calls it. A class with both __iter__ and __next__ is an iterator.",
    "why": "It is what makes lazy, endless and streaming data possible. Values are produced one at a time on demand, so you can iterate a 50 GB file, an infinite sequence, or a live feed without loading it all into memory.",
    "how": "Define def __next__(self), track your position in self, return the item, and raise StopIteration when exhausted. Have __iter__ return self so the object works directly in a for loop.",
    "when": "Write it by hand when you need fine control over state or want the object to double as both iterable and iterator. Otherwise a generator function is shorter and harder to get wrong.",
    "mistakes": [
      "Returning None at the end instead of raising StopIteration — the for loop never stops.",
      "Forgetting __iter__: an object with only __next__ is not iterable, so for x in obj fails even though next(obj) works."
    ],
    "examples": [
      {
        "label": "Beginner example",
        "code": "class Counter:\n    def __init__(self, limit):\n        self.limit = limit\n        self.n = 0\n\n    def __iter__(self):\n        return self\n\n    def __next__(self):\n        if self.n >= self.limit:\n            raise StopIteration\n        self.n += 1\n        return self.n\n\nc = Counter(3)\nprint(next(c))\nprint(next(c))\nprint(next(c))\ntry:\n    next(c)\nexcept StopIteration:\n    print(\"StopIteration - the loop would end here\")",
        "output": "1\n2\n3\nStopIteration - the loop would end here"
      },
      {
        "label": "Practical example — an endless cycle",
        "code": "class Cycle:\n    def __init__(self, items):\n        self.items = list(items)\n        self.i = 0\n\n    def __iter__(self):\n        return self\n\n    def __next__(self):\n        item = self.items[self.i % len(self.items)]\n        self.i += 1\n        return item                          # never raises: infinite by design\n\ncolors = Cycle([\"red\", \"green\", \"blue\"])\ntasks = [\"build\", \"test\", \"lint\", \"deploy\", \"notify\"]\n\nfor task in tasks:\n    print(f\"  {task:<8} -> {next(colors)}\")\n\nprint(\"still going:\", [next(colors) for _ in range(4)])",
        "output": "  build    -> red\n  test     -> green\n  lint     -> blue\n  deploy   -> red\n  notify   -> green\nstill going: ['blue', 'red', 'green', 'blue']"
      },
      {
        "label": "Professional example — lazy paging",
        "code": "class PagedResults:\n    \"\"\"Fetches one page at a time; nothing loads until you ask.\"\"\"\n    def __init__(self, total, page_size):\n        self.total, self.page_size = total, page_size\n        self.fetched = 0\n        self.calls = 0\n        self._buffer = []\n\n    def _fetch_page(self):\n        self.calls += 1\n        start = self.fetched\n        end = min(start + self.page_size, self.total)\n        self._buffer = [f\"row-{i}\" for i in range(start, end)]\n        self.fetched = end\n        print(f\"    [network] page {self.calls}: rows {start}-{end - 1}\")\n\n    def __iter__(self):\n        return self\n\n    def __next__(self):\n        if not self._buffer:\n            if self.fetched >= self.total:\n                raise StopIteration\n            self._fetch_page()\n        return self._buffer.pop(0)\n\nresults = PagedResults(total=7, page_size=3)\nprint(\"taking the first 4 rows only:\")\nfirst_four = [next(results) for _ in range(4)]\nprint(\"  got:\", first_four)\nprint(\"  network calls so far:\", results.calls)\n\nprint(\"now draining the rest:\")\nrest = list(results)\nprint(\"  got:\", rest)\nprint(\"  network calls total:\", results.calls)",
        "output": "taking the first 4 rows only:\n    [network] page 1: rows 0-2\n    [network] page 2: rows 3-5\n  got: ['row-0', 'row-1', 'row-2', 'row-3']\n  network calls so far: 2\nnow draining the rest:\n    [network] page 3: rows 6-6\n  got: ['row-4', 'row-5', 'row-6']\n  network calls total: 3"
      }
    ]
  },
  {
    "id": "reversed",
    "name": "__reversed__()",
    "tag": "Iteration",
    "stands": "iterate backwards",
    "blurb": "Makes reversed(obj) work, and lets you do it efficiently.",
    "what": "__reversed__(self) returns an iterator that walks your object from the end to the start. The built-in reversed(obj) calls it. Without it, Python can still reverse an object that has both __len__ and __getitem__.",
    "why": "Walking backwards is common — undo stacks, most-recent-first logs, right-to-left parsing. Defining it avoids building a whole reversed copy of the data in memory.",
    "how": "Define def __reversed__(self) and return an iterator, usually as a generator with yield, or by delegating to reversed(self._items).",
    "when": "Add it when reversal is meaningful AND either you lack __getitem__ or you can reverse more cheaply than by index (a linked list, a file read from the end, a deque).",
    "mistakes": [
      "Returning a list rather than an iterator — reversed() requires an iterator back.",
      "Assuming reversed() works on any iterable: a plain generator has no length and no indexing, so reversed(gen) raises TypeError."
    ],
    "examples": [
      {
        "label": "Beginner example",
        "code": "class Stack:\n    def __init__(self, items):\n        self.items = items\n\n    def __reversed__(self):\n        return reversed(self.items)\n\ns = Stack([\"first\", \"second\", \"third\"])\nprint(list(reversed(s)))\nfor item in reversed(s):\n    print(\"  \", item)",
        "output": "['third', 'second', 'first']\n   third\n   second\n   first"
      },
      {
        "label": "Practical example — the automatic fallback",
        "code": "class Fallback:\n    \"\"\"No __reversed__, but __len__ + __getitem__ is enough for Python.\"\"\"\n    def __init__(self, items):\n        self.items = items\n    def __len__(self):\n        return len(self.items)\n    def __getitem__(self, i):\n        print(f\"    (asked for index {i})\")\n        return self.items[i]\n\nclass Direct:\n    \"\"\"__reversed__ avoids all that index poking.\"\"\"\n    def __init__(self, items):\n        self.items = items\n    def __reversed__(self):\n        return reversed(self.items)\n\nprint(\"fallback:\")\nprint(\"  ->\", list(reversed(Fallback([\"a\", \"b\", \"c\"]))))\nprint(\"direct:\")\nprint(\"  ->\", list(reversed(Direct([\"a\", \"b\", \"c\"]))))\n\ndef gen():\n    yield 1\ntry:\n    reversed(gen())\nexcept TypeError as e:\n    print(\"generator:\", e)",
        "output": "fallback:\n    (asked for index 2)\n    (asked for index 1)\n    (asked for index 0)\n  -> ['c', 'b', 'a']\ndirect:\n  -> ['c', 'b', 'a']\ngenerator: 'generator' object is not reversible"
      },
      {
        "label": "Professional example — an undo history",
        "code": "class History:\n    def __init__(self, limit=10):\n        self._events = []\n        self.limit = limit\n\n    def record(self, event):\n        self._events.append(event)\n        if len(self._events) > self.limit:\n            self._events.pop(0)\n        return self\n\n    def __len__(self):\n        return len(self._events)\n\n    def __iter__(self):\n        return iter(self._events)              # oldest first\n\n    def __reversed__(self):\n        return reversed(self._events)          # newest first, no copy made\n\nh = History(limit=4)\nfor e in [\"open file\", \"type text\", \"bold\", \"save\", \"close\"]:\n    h.record(e)\n\nprint(\"chronological :\", list(h))\nprint(\"most recent   :\", list(reversed(h)))\nprint(\"last action   :\", next(reversed(h)))\nprint(\"kept          :\", len(h), \"of 5 (limit trimmed the oldest)\")\n\nprint(\"undoing:\")\nfor step, action in enumerate(reversed(h), 1):\n    print(f\"   {step}. undo {action}\")",
        "output": "chronological : ['type text', 'bold', 'save', 'close']\nmost recent   : ['close', 'save', 'bold', 'type text']\nlast action   : close\nkept          : 4 of 5 (limit trimmed the oldest)\nundoing:\n   1. undo close\n   2. undo save\n   3. undo bold\n   4. undo type text"
      }
    ]
  },
  {
    "id": "call",
    "name": "__call__()",
    "tag": "Callables & Context",
    "stands": "make an object callable",
    "blurb": "Lets you call an instance like a function: obj(args).",
    "what": "__call__(self, ...) turns instances into callables. After defining it, obj(1, 2) runs obj.__call__(1, 2). The built-in callable(obj) reports whether a type has it.",
    "why": "It gives you a function that remembers things. A plain function forgets everything between calls; a callable object carries configuration, caches, counters and state while still being usable anywhere a function is expected.",
    "how": "Define def __call__(self, *args, **kwargs) and return the result. Configure the object in __init__, then call it as many times as you like.",
    "when": "Use it for configurable function factories, stateful validators, decorators written as classes, ML models (model(x)), and any callback that needs setup.",
    "mistakes": [
      "Confusing obj() with the class call MyClass() — the first runs __call__ on an existing instance, the second creates a new one via __new__/__init__.",
      "Reaching for __call__ when a closure or functools.partial would be simpler and clearer."
    ],
    "examples": [
      {
        "label": "Beginner example",
        "code": "class Greeter:\n    def __init__(self, greeting):\n        self.greeting = greeting\n\n    def __call__(self, name):\n        return f\"{self.greeting}, {name}!\"\n\nhello = Greeter(\"Hello\")\nhola = Greeter(\"Hola\")\n\nprint(hello(\"Omar\"))\nprint(hola(\"Sara\"))\nprint(\"callable?\", callable(hello))",
        "output": "Hello, Omar!\nHola, Sara!\ncallable? True"
      },
      {
        "label": "Practical example — a function that remembers",
        "code": "class Multiplier:\n    def __init__(self, factor):\n        self.factor = factor\n        self.calls = 0\n\n    def __call__(self, x):\n        self.calls += 1\n        return x * self.factor\n\ndouble = Multiplier(2)\ntriple = Multiplier(3)\n\nprint([double(n) for n in range(1, 5)])\nprint([triple(n) for n in range(1, 5)])\nprint(\"double was called\", double.calls, \"times\")\n\n# usable anywhere a function is expected\nprint(\"map      :\", list(map(double, [10, 20])))\nprint(\"sorted by:\", sorted([3, 1, 2], key=triple))",
        "output": "[2, 4, 6, 8]\n[3, 6, 9, 12]\ndouble was called 4 times\nmap      : [20, 40]\nsorted by: [1, 2, 3]"
      },
      {
        "label": "Professional example — a caching decorator as a class",
        "code": "class Memoize:\n    def __init__(self, func):\n        self.func = func\n        self.cache = {}\n        self.hits = 0\n        self.misses = 0\n\n    def __call__(self, *args):\n        if args in self.cache:\n            self.hits += 1\n            return self.cache[args]\n        self.misses += 1\n        result = self.func(*args)\n        self.cache[args] = result\n        return result\n\n    def stats(self):\n        return f\"hits={self.hits} misses={self.misses} cached={len(self.cache)}\"\n\n@Memoize\ndef fib(n):\n    return n if n < 2 else fib(n - 1) + fib(n - 2)\n\nprint(\"fib(30) =\", fib(30))\nprint(\"stats   :\", fib.stats())\n\nprint(\"fib(30) again =\", fib(30))\nprint(\"stats   :\", fib.stats())\nprint(\"the decorator object is callable AND inspectable\")",
        "output": "fib(30) = 832040\nstats   : hits=28 misses=31 cached=31\nfib(30) again = 832040\nstats   : hits=29 misses=31 cached=31\nthe decorator object is callable AND inspectable"
      }
    ]
  },
  {
    "id": "enter",
    "name": "__enter__()",
    "tag": "Callables & Context",
    "stands": "enter a with block",
    "blurb": "Runs at the start of a with statement and decides what the as name refers to.",
    "what": "__enter__(self) is called the moment a with block begins. Whatever it returns is bound to the name after as. Together with __exit__ it forms the context-manager protocol.",
    "why": "Setup and teardown belong together. Putting acquisition in __enter__ guarantees the matching release happens in __exit__, even if the block raises — something a try/finally in every caller cannot promise.",
    "how": "Define def __enter__(self), do the setup (open the file, start the timer, take the lock), and return the object the caller should use — usually self.",
    "when": "Use it any time a resource must be acquired and released as a pair: files, sockets, locks, database transactions, temporary directories, timers, patched settings.",
    "mistakes": [
      "Forgetting to return something — __enter__ that returns None makes with X() as x: bind x to None.",
      "Doing the setup in __init__ instead of __enter__, which breaks reusing the same manager for a second with block."
    ],
    "examples": [
      {
        "label": "Beginner example",
        "code": "class Block:\n    def __enter__(self):\n        print(\"entering\")\n        return \"the value from __enter__\"\n\n    def __exit__(self, exc_type, exc, tb):\n        print(\"leaving\")\n        return False\n\nwith Block() as value:\n    print(\"inside:\", value)\nprint(\"after the block\")",
        "output": "entering\ninside: the value from __enter__\nleaving\nafter the block"
      },
      {
        "label": "Practical example — a timer",
        "code": "import time\n\nclass Timer:\n    def __init__(self, label):\n        self.label = label\n\n    def __enter__(self):\n        self.start = time.perf_counter()\n        print(f\"[{self.label}] started\")\n        return self                       # return self so the block can use it\n\n    def __exit__(self, exc_type, exc, tb):\n        self.elapsed = time.perf_counter() - self.start\n        print(f\"[{self.label}] finished\")\n        return False\n\nwith Timer(\"sum-1M\") as t:\n    total = sum(range(1_000_000))\n    print(f\"  computed {total}\")\n\nprint(\"measured something:\", t.elapsed > 0)",
        "output": "[sum-1M] started\n  computed 499999500000\n[sum-1M] finished\nmeasured something: True"
      },
      {
        "label": "Professional example — a transaction",
        "code": "class Transaction:\n    def __init__(self, db):\n        self.db = db\n\n    def __enter__(self):\n        self.snapshot = dict(self.db)     # setup: remember the starting state\n        print(\"BEGIN\")\n        return self.db                    # the block works with the db itself\n\n    def __exit__(self, exc_type, exc, tb):\n        if exc_type is None:\n            print(\"COMMIT\")\n        else:\n            self.db.clear()\n            self.db.update(self.snapshot)\n            print(f\"ROLLBACK ({exc_type.__name__}: {exc})\")\n        return True                       # swallow the error, keep going\n\naccounts = {\"omar\": 100, \"sara\": 50}\n\nwith Transaction(accounts) as db:\n    db[\"omar\"] -= 30\n    db[\"sara\"] += 30\nprint(\"after success :\", accounts)\n\nwith Transaction(accounts) as db:\n    db[\"omar\"] -= 500\n    if db[\"omar\"] < 0:\n        raise ValueError(\"insufficient funds\")\nprint(\"after failure :\", accounts)",
        "output": "BEGIN\nCOMMIT\nafter success : {'omar': 70, 'sara': 80}\nBEGIN\nROLLBACK (ValueError: insufficient funds)\nafter failure : {'omar': 70, 'sara': 80}"
      }
    ]
  },
  {
    "id": "exit",
    "name": "__exit__()",
    "tag": "Callables & Context",
    "stands": "leave a with block",
    "blurb": "Runs when a with block ends — normally or because of an exception — and can swallow the error.",
    "what": "__exit__(self, exc_type, exc_value, traceback) is called at the end of every with block. The three arguments describe the exception that occurred, or are all None if the block finished cleanly. Returning True suppresses the exception.",
    "why": "Guaranteed cleanup. Whether the block returns, breaks, or explodes, __exit__ runs — so files close, locks release and transactions roll back without the caller writing a single try/finally.",
    "how": "Define def __exit__(self, exc_type, exc, tb). Do the teardown, then return False (or nothing) to let any exception propagate, or True to swallow it.",
    "when": "Always pair it with __enter__. Return True only when your manager genuinely handles the error — suppressing exceptions silently is how bugs disappear.",
    "mistakes": [
      "Returning a truthy value by accident (for example returning the result of a cleanup call), which silently swallows every exception in the block.",
      "Forgetting the three parameters — __exit__ is always called with exactly those three arguments."
    ],
    "examples": [
      {
        "label": "Beginner example — it runs even on failure",
        "code": "class Guard:\n    def __enter__(self):\n        print(\"open\")\n        return self\n\n    def __exit__(self, exc_type, exc, tb):\n        print(\"close (always runs)\")\n        print(\"  exception was:\", exc_type.__name__ if exc_type else \"none\")\n        return False              # do not swallow\n\nwith Guard():\n    print(\"clean block\")\n\ntry:\n    with Guard():\n        raise ValueError(\"boom\")\nexcept ValueError as e:\n    print(\"caught outside:\", e)",
        "output": "open\nclean block\nclose (always runs)\n  exception was: none\nopen\nclose (always runs)\n  exception was: ValueError\ncaught outside: boom"
      },
      {
        "label": "Practical example — suppressing on purpose",
        "code": "class Ignore:\n    \"\"\"Swallow only the exception types we were told to ignore.\"\"\"\n    def __init__(self, *types):\n        self.types = types\n\n    def __enter__(self):\n        return self\n\n    def __exit__(self, exc_type, exc, tb):\n        if exc_type is None:\n            return False\n        swallowed = issubclass(exc_type, self.types)\n        print(f\"  {exc_type.__name__}: {'ignored' if swallowed else 'propagating'}\")\n        return swallowed\n\nwith Ignore(ZeroDivisionError):\n    print(\"1/0 ->\", end=\" \")\n    1 / 0\nprint(\"still running\")\n\ntry:\n    with Ignore(ZeroDivisionError):\n        int(\"not a number\")\nexcept ValueError:\n    print(\"ValueError reached the caller\")",
        "output": "1/0 ->   ZeroDivisionError: ignored\nstill running\n  ValueError: propagating\nValueError reached the caller"
      },
      {
        "label": "Professional example — the full lifecycle",
        "code": "class ManagedFile:\n    def __init__(self, name):\n        self.name = name\n        self.buffer = []\n        self.closed = False\n\n    def write(self, line):\n        if self.closed:\n            raise ValueError(\"write on closed file\")\n        self.buffer.append(line)\n\n    def __enter__(self):\n        print(f\"open  {self.name}\")\n        return self\n\n    def __exit__(self, exc_type, exc, tb):\n        self.closed = True\n        if exc_type is None:\n            print(f\"flush {len(self.buffer)} line(s) and close {self.name}\")\n        else:\n            self.buffer.clear()\n            print(f\"discard buffer and close {self.name} ({exc_type.__name__})\")\n        return False\n\nwith ManagedFile(\"report.txt\") as f:\n    f.write(\"line 1\")\n    f.write(\"line 2\")\nprint(\"closed:\", f.closed, \"| buffer:\", f.buffer)\nprint()\n\ntry:\n    with ManagedFile(\"broken.txt\") as f2:\n        f2.write(\"line 1\")\n        raise RuntimeError(\"disk full\")\nexcept RuntimeError as e:\n    print(\"caller saw:\", e)\nprint(\"closed:\", f2.closed, \"| buffer:\", f2.buffer)",
        "output": "open  report.txt\nflush 2 line(s) and close report.txt\nclosed: True | buffer: ['line 1', 'line 2']\n\nopen  broken.txt\ndiscard buffer and close broken.txt (RuntimeError)\ncaller saw: disk full\nclosed: True | buffer: []"
      }
    ]
  },
  {
    "id": "contextmanager",
    "name": "@contextmanager",
    "tag": "Callables & Context",
    "stands": "a context manager from a generator",
    "blurb": "Writes __enter__ and __exit__ for you from a single generator function.",
    "what": "contextlib.contextmanager is a decorator that turns a generator into a context manager. Everything before yield is the __enter__ body, the yielded value is what as binds, and everything after yield is __exit__.",
    "why": "Most context managers are ten lines of ceremony around two lines of real work. The decorator removes the class, the two dunder methods and the boilerplate, leaving just setup, yield, teardown.",
    "how": "from contextlib import contextmanager, decorate a generator that yields exactly once, and wrap the yield in try/finally so cleanup still runs when the block raises.",
    "when": "Reach for it first for simple setup/teardown pairs. Fall back to a class when the manager needs its own methods, attributes or reuse logic.",
    "mistakes": [
      "Yielding more than once — RuntimeError: generator didn't stop, because a with block has exactly one entry and one exit.",
      "Skipping try/finally, so the teardown after yield never runs when the body raises."
    ],
    "examples": [
      {
        "label": "Beginner example",
        "code": "from contextlib import contextmanager\n\n@contextmanager\ndef block(name):\n    print(f\"enter {name}\")\n    yield name.upper()\n    print(f\"exit {name}\")\n\nwith block(\"demo\") as value:\n    print(\"inside:\", value)",
        "output": "enter demo\ninside: DEMO\nexit demo"
      },
      {
        "label": "Practical example — why try/finally matters",
        "code": "from contextlib import contextmanager\n\n@contextmanager\ndef fragile():\n    print(\"  setup\")\n    yield\n    print(\"  teardown (never reached on error)\")\n\n@contextmanager\ndef solid():\n    print(\"  setup\")\n    try:\n        yield\n    finally:\n        print(\"  teardown (always reached)\")\n\nfor manager in (fragile, solid):\n    print(manager.__name__ + \":\")\n    try:\n        with manager():\n            raise RuntimeError(\"boom\")\n    except RuntimeError:\n        print(\"  caught\")",
        "output": "fragile:\n  setup\n  caught\nsolid:\n  setup\n  teardown (always reached)\n  caught"
      },
      {
        "label": "Professional example — temporarily changing state",
        "code": "from contextlib import contextmanager\n\nSETTINGS = {\"debug\": False, \"retries\": 3, \"region\": \"eu-west\"}\n\n@contextmanager\ndef override(**changes):\n    \"\"\"Apply settings for the duration of the block, then restore them.\"\"\"\n    previous = {k: SETTINGS[k] for k in changes}\n    SETTINGS.update(changes)\n    try:\n        yield SETTINGS\n    finally:\n        SETTINGS.update(previous)\n\nprint(\"before:\", SETTINGS)\n\nwith override(debug=True, retries=0) as cfg:\n    print(\"inside:\", cfg)\n\nprint(\"after :\", SETTINGS)\n\ntry:\n    with override(region=\"us-east\"):\n        print(\"inside:\", SETTINGS[\"region\"])\n        raise ConnectionError(\"region down\")\nexcept ConnectionError as e:\n    print(\"error :\", e)\n\nprint(\"after :\", SETTINGS)",
        "output": "before: {'debug': False, 'retries': 3, 'region': 'eu-west'}\ninside: {'debug': True, 'retries': 0, 'region': 'eu-west'}\nafter : {'debug': False, 'retries': 3, 'region': 'eu-west'}\ninside: us-east\nerror : region down\nafter : {'debug': False, 'retries': 3, 'region': 'eu-west'}"
      }
    ]
  },
  {
    "id": "getattr",
    "name": "__getattr__()",
    "tag": "Attribute Access",
    "stands": "dynamic attribute access",
    "blurb": "The fallback Python calls only when a normal attribute lookup fails.",
    "what": "__getattr__(self, name) runs only after the usual lookup — instance __dict__, then class, then bases — has failed. Whatever it returns becomes the value of obj.name.",
    "why": "It lets an object answer for attributes that were never defined: wrapping a dict as dotted attributes, proxying to another object, lazily loading data, or producing a clear error message instead of a bare AttributeError.",
    "how": "Define def __getattr__(self, name), handle the names you support, and raise AttributeError(name) for everything else. Guard dunder names so Python's internals are not confused.",
    "when": "Use it for proxies, adapters over JSON/config data, lazy attributes, and deprecation shims that warn when an old name is used.",
    "mistakes": [
      "Returning None for unknown names instead of raising AttributeError — hasattr() then reports True for attributes that do not exist, and typos become silent bugs.",
      "Touching self.something inside __getattr__ for a name that is also missing, causing infinite recursion."
    ],
    "examples": [
      {
        "label": "Beginner example — only fires when lookup fails",
        "code": "class Demo:\n    def __init__(self):\n        self.real = \"I exist\"\n\n    def __getattr__(self, name):\n        print(f\"  (__getattr__ called for {name!r})\")\n        return f\"default for {name}\"\n\nd = Demo()\nprint(d.real)          # found normally: __getattr__ never runs\nprint(d.anything)      # not found: __getattr__ runs",
        "output": "I exist\n  (__getattr__ called for 'anything')\ndefault for anything"
      },
      {
        "label": "Practical example — dotted access over JSON",
        "code": "class DotDict:\n    def __init__(self, data):\n        self._data = data\n\n    def __getattr__(self, name):\n        if name.startswith(\"_\"):\n            raise AttributeError(name)\n        if name not in self._data:\n            raise AttributeError(f\"no field {name!r}; have {sorted(self._data)}\")\n        value = self._data[name]\n        return DotDict(value) if isinstance(value, dict) else value\n\npayload = {\n    \"user\": {\"name\": \"Omar\", \"email\": \"omar@example.com\"},\n    \"plan\": \"pro\",\n    \"seats\": 5,\n}\ncfg = DotDict(payload)\n\nprint(cfg.plan)\nprint(cfg.user.name)\nprint(cfg.user.email)\nprint(\"hasattr(cfg, 'seats') :\", hasattr(cfg, \"seats\"))\nprint(\"hasattr(cfg, 'ghost') :\", hasattr(cfg, \"ghost\"))\n\ntry:\n    cfg.ghost\nexcept AttributeError as e:\n    print(\"AttributeError:\", e)",
        "output": "pro\nOmar\nomar@example.com\nhasattr(cfg, 'seats') : True\nhasattr(cfg, 'ghost') : False\nAttributeError: no field 'ghost'; have ['plan', 'seats', 'user']"
      },
      {
        "label": "Professional example — a proxy that logs and deprecates",
        "code": "class Service:\n    def fetch(self, key):\n        return f\"value-for-{key}\"\n\n    def save(self, key, value):\n        return f\"saved {key}={value}\"\n\nclass AuditProxy:\n    RENAMED = {\"get\": \"fetch\", \"put\": \"save\"}\n\n    def __init__(self, target):\n        object.__setattr__(self, \"_target\", target)\n        object.__setattr__(self, \"calls\", [])\n\n    def __getattr__(self, name):\n        real = AuditProxy.RENAMED.get(name, name)\n        if real != name:\n            print(f\"  [deprecated] {name}() is now {real}()\")\n        try:\n            attr = getattr(self._target, real)\n        except AttributeError:\n            raise AttributeError(f\"{type(self._target).__name__} has no {name!r}\") from None\n        if not callable(attr):\n            return attr\n\n        def wrapper(*args, **kwargs):\n            self.calls.append(real)\n            return attr(*args, **kwargs)\n        return wrapper\n\nproxy = AuditProxy(Service())\nprint(proxy.fetch(\"user:1\"))\nprint(proxy.get(\"user:2\"))\nprint(proxy.save(\"theme\", \"dark\"))\nprint(\"audit log:\", proxy.calls)\n\ntry:\n    proxy.delete(\"x\")\nexcept AttributeError as e:\n    print(\"AttributeError:\", e)",
        "output": "value-for-user:1\n  [deprecated] get() is now fetch()\nvalue-for-user:2\nsaved theme=dark\naudit log: ['fetch', 'fetch', 'save']\nAttributeError: Service has no 'delete'"
      }
    ]
  },
  {
    "id": "getattribute",
    "name": "__getattribute__()",
    "tag": "Attribute Access",
    "stands": "intercept EVERY attribute read",
    "blurb": "Called for every single attribute access — not just the ones that fail.",
    "what": "__getattribute__(self, name) is the method that actually performs attribute lookup. Python calls it for obj.anything, whether the attribute exists or not. __getattr__ is only the fallback it invokes when it fails.",
    "why": "It is the lowest-level hook for attribute access, which makes it the tool for total control: access logging, security checks, read-only views, and lazy-loading proxies that must catch even existing attributes.",
    "how": "Define def __getattribute__(self, name) and delegate the real work with object.__getattribute__(self, name) or super().__getattribute__(name). Never write self.name inside it.",
    "when": "Almost never. Prefer __getattr__ (cheaper, only fires on misses), properties, or descriptors. Use __getattribute__ only when you truly must see every read.",
    "mistakes": [
      "Writing self.something inside __getattribute__ — that calls __getattribute__ again and recurses until RecursionError.",
      "Forgetting it fires for every access, including methods and dunders, which makes it a real performance cost on hot objects."
    ],
    "examples": [
      {
        "label": "Beginner example — every read is intercepted",
        "code": "class Watched:\n    def __init__(self):\n        self.x = 1\n        self.y = 2\n\n    def __getattribute__(self, name):\n        print(f\"  read: {name}\")\n        return object.__getattribute__(self, name)\n\nw = Watched()\nprint(w.x)\nprint(w.y)",
        "output": "  read: x\n1\n  read: y\n2"
      },
      {
        "label": "Practical example — the recursion trap",
        "code": "class Broken:\n    def __init__(self):\n        self.value = 42\n\n    def __getattribute__(self, name):\n        return self.__dict__[name]        # self.__dict__ calls __getattribute__ again!\n\nclass Fixed:\n    def __init__(self):\n        self.value = 42\n\n    def __getattribute__(self, name):\n        return object.__getattribute__(self, name)   # bypasses the hook\n\ntry:\n    Broken().value\nexcept RecursionError:\n    print(\"Broken  -> RecursionError (self.X inside the hook)\")\n\nprint(\"Fixed   ->\", Fixed().value)",
        "output": "Broken  -> RecursionError (self.X inside the hook)\nFixed   -> 42"
      },
      {
        "label": "Professional example — a read-only audited view",
        "code": "class ReadOnlyView:\n    \"\"\"Wraps an object: every read is logged, every write is refused.\"\"\"\n    _AUDIT = []\n\n    def __init__(self, target):\n        object.__setattr__(self, \"_target\", target)\n\n    def __getattribute__(self, name):\n        if name.startswith(\"_\"):\n            return object.__getattribute__(self, name)\n        target = object.__getattribute__(self, \"_target\")\n        ReadOnlyView._AUDIT.append(name)\n        return getattr(target, name)\n\n    def __setattr__(self, name, value):\n        raise AttributeError(f\"{name!r} is read-only in this view\")\n\nclass Account:\n    def __init__(self, owner, balance):\n        self.owner, self.balance = owner, balance\n    def summary(self):\n        return f\"{self.owner}: {self.balance}\"\n\nview = ReadOnlyView(Account(\"Omar\", 250))\n\nprint(\"owner  :\", view.owner)\nprint(\"balance:\", view.balance)\nprint(\"summary:\", view.summary())\n\ntry:\n    view.balance = 999999\nexcept AttributeError as e:\n    print(\"blocked:\", e)\n\nprint(\"audit  :\", ReadOnlyView._AUDIT)",
        "output": "owner  : Omar\nbalance: 250\nsummary: Omar: 250\nblocked: 'balance' is read-only in this view\naudit  : ['owner', 'balance', 'summary']"
      }
    ]
  },
  {
    "id": "setattr",
    "name": "__setattr__()",
    "tag": "Attribute Access",
    "stands": "control attribute assignment",
    "blurb": "Called for every obj.name = value — your chance to validate, log, or forbid the write.",
    "what": "__setattr__(self, name, value) intercepts every attribute assignment on an instance, including the ones inside __init__. If you define it, nothing gets stored unless you store it yourself.",
    "why": "It is the single choke point for writes. One method can enforce types, freeze an object after construction, mark it dirty for saving, or reject unknown attribute names caused by typos.",
    "how": "Define def __setattr__(self, name, value), do your checks, then store with object.__setattr__(self, name, value) or self.__dict__[name] = value. Never write self.name = value inside it.",
    "when": "Use it for immutable value objects, validated records, change tracking, and classes that must reject attributes they did not declare.",
    "mistakes": [
      "Writing self.name = value inside __setattr__, which calls __setattr__ again and recurses forever.",
      "Forgetting that it also fires during __init__ — a 'frozen after creation' guard must let the initial assignments through."
    ],
    "examples": [
      {
        "label": "Beginner example",
        "code": "class Logged:\n    def __setattr__(self, name, value):\n        print(f\"  set {name} = {value!r}\")\n        object.__setattr__(self, name, value)\n\nobj = Logged()\nobj.color = \"teal\"\nobj.size = 3\nprint(obj.color, obj.size)",
        "output": "  set color = 'teal'\n  set size = 3\nteal 3"
      },
      {
        "label": "Practical example — reject unknown attributes",
        "code": "class Strict:\n    ALLOWED = {\"name\", \"age\", \"email\"}\n\n    def __init__(self, name, age, email):\n        self.name, self.age, self.email = name, age, email\n\n    def __setattr__(self, name, value):\n        if name not in Strict.ALLOWED:\n            raise AttributeError(f\"{type(self).__name__} has no field {name!r}\")\n        object.__setattr__(self, name, value)\n\n    def __repr__(self):\n        return f\"Strict({self.name!r}, {self.age}, {self.email!r})\"\n\ns = Strict(\"Omar\", 20, \"omar@example.com\")\nprint(s)\n\ns.age = 21\nprint(\"updated:\", s.age)\n\ntry:\n    s.aeg = 22               # a typo that would silently succeed by default\nexcept AttributeError as e:\n    print(\"caught typo:\", e)",
        "output": "Strict('Omar', 20, 'omar@example.com')\nupdated: 21\ncaught typo: Strict has no field 'aeg'"
      },
      {
        "label": "Professional example — freeze after construction",
        "code": "class Frozen:\n    \"\"\"Mutable while __init__ runs, immutable forever after.\"\"\"\n    def __init__(self, **fields):\n        for key, value in fields.items():\n            object.__setattr__(self, key, value)\n        object.__setattr__(self, \"_frozen\", True)\n\n    def __setattr__(self, name, value):\n        if getattr(self, \"_frozen\", False):\n            raise AttributeError(f\"{type(self).__name__} is immutable; cannot set {name!r}\")\n        object.__setattr__(self, name, value)\n\n    def __delattr__(self, name):\n        raise AttributeError(f\"{type(self).__name__} is immutable; cannot delete {name!r}\")\n\n    def replace(self, **changes):\n        data = {k: v for k, v in vars(self).items() if k != \"_frozen\"}\n        data.update(changes)\n        return type(self)(**data)\n\n    def __repr__(self):\n        inner = \", \".join(f\"{k}={v!r}\" for k, v in vars(self).items() if k != \"_frozen\")\n        return f\"Frozen({inner})\"\n\np = Frozen(x=3, y=4)\nprint(p)\n\nfor action in (\"set\", \"delete\"):\n    try:\n        if action == \"set\":\n            p.x = 99\n        else:\n            del p.y\n    except AttributeError as e:\n        print(f\"{action:>6}:\", e)\n\nprint(\"copy-with-change:\", p.replace(y=10))\nprint(\"original intact :\", p)",
        "output": "Frozen(x=3, y=4)\n   set: Frozen is immutable; cannot set 'x'\ndelete: Frozen is immutable; cannot delete 'y'\ncopy-with-change: Frozen(x=3, y=10)\noriginal intact : Frozen(x=3, y=4)"
      }
    ]
  },
  {
    "id": "delattr",
    "name": "__delattr__()",
    "tag": "Attribute Access",
    "stands": "control attribute deletion",
    "blurb": "Called for every del obj.name — the guard on removing attributes.",
    "what": "__delattr__(self, name) intercepts del obj.name. Like __setattr__ it fires for every deletion attempt, and nothing is actually removed unless you do it yourself.",
    "why": "Some attributes are load-bearing. __delattr__ lets a class protect them, log removals, or clear a cached value properly instead of leaving the object half-built.",
    "how": "Define def __delattr__(self, name), decide whether to allow it, then delegate with object.__delattr__(self, name). Raise AttributeError to refuse.",
    "when": "Use it for immutable objects, required fields, and cached properties that must invalidate related state when cleared.",
    "mistakes": [
      "Using del self.name inside __delattr__ — that re-enters the same method and recurses forever.",
      "Refusing every deletion without exception, which breaks legitimate cache invalidation and copy/pickle machinery."
    ],
    "examples": [
      {
        "label": "Beginner example",
        "code": "class Protected:\n    REQUIRED = {\"id\"}\n\n    def __init__(self, id, nickname):\n        self.id, self.nickname = id, nickname\n\n    def __delattr__(self, name):\n        if name in Protected.REQUIRED:\n            raise AttributeError(f\"{name!r} is required\")\n        object.__delattr__(self, name)\n\np = Protected(7, \"alpha\")\ndel p.nickname\nprint(\"after delete:\", vars(p))\n\ntry:\n    del p.id\nexcept AttributeError as e:\n    print(\"blocked:\", e)",
        "output": "after delete: {'id': 7}\nblocked: 'id' is required"
      },
      {
        "label": "Practical example — clearing a cache correctly",
        "code": "class Report:\n    def __init__(self, rows):\n        self.rows = rows\n\n    @property\n    def total(self):\n        if not hasattr(self, \"_total\"):\n            print(\"    (computing...)\")\n            object.__setattr__(self, \"_total\", sum(self.rows))\n        return self._total\n\n    def __setattr__(self, name, value):\n        if name == \"rows\" and hasattr(self, \"_total\"):\n            object.__delattr__(self, \"_total\")     # data changed: drop the cache\n            print(\"    (cache invalidated)\")\n        object.__setattr__(self, name, value)\n\n    def __delattr__(self, name):\n        if name == \"total\":\n            name = \"_total\"                        # 'del r.total' clears the cache\n            if not hasattr(self, name):\n                return\n        object.__delattr__(self, name)\n\nr = Report([10, 20, 30])\nprint(\"total:\", r.total)\nprint(\"total:\", r.total)          # cached, no recompute\n\ndel r.total\nprint(\"total:\", r.total)          # recomputed\n\nr.rows = [1, 2]\nprint(\"total:\", r.total)",
        "output": "    (computing...)\ntotal: 60\ntotal: 60\n    (computing...)\ntotal: 60\n    (cache invalidated)\n    (computing...)\ntotal: 3"
      },
      {
        "label": "Professional example — the write/delete pair",
        "code": "class Record:\n    \"\"\"Every mutation goes through one audited path.\"\"\"\n    def __init__(self, **fields):\n        object.__setattr__(self, \"_log\", [])\n        for k, v in fields.items():\n            setattr(self, k, v)\n\n    def __setattr__(self, name, value):\n        if name.startswith(\"_\"):\n            return object.__setattr__(self, name, value)\n        action = \"update\" if hasattr(self, name) else \"create\"\n        object.__setattr__(self, name, value)\n        self._log.append(f\"{action} {name}={value!r}\")\n\n    def __delattr__(self, name):\n        if name.startswith(\"_\"):\n            raise AttributeError(f\"{name!r} is internal\")\n        if not hasattr(self, name):\n            raise AttributeError(f\"no attribute {name!r} to delete\")\n        object.__delattr__(self, name)\n        self._log.append(f\"delete {name}\")\n\n    def __repr__(self):\n        fields = {k: v for k, v in vars(self).items() if not k.startswith(\"_\")}\n        return f\"Record({fields})\"\n\nr = Record(name=\"Omar\", plan=\"free\")\nr.plan = \"pro\"\nr.seats = 5\ndel r.name\n\nprint(r)\nfor line in r._log:\n    print(\"  \", line)\n\ntry:\n    del r._log\nexcept AttributeError as e:\n    print(\"blocked:\", e)",
        "output": "Record({'plan': 'pro', 'seats': 5})\n   create name='Omar'\n   create plan='free'\n   update plan='pro'\n   create seats=5\n   delete name\nblocked: '_log' is internal"
      }
    ]
  },
  {
    "id": "dir",
    "name": "__dir__()",
    "tag": "Attribute Access",
    "stands": "customise dir(obj)",
    "blurb": "Decides what dir(obj) reports — the list tab-completion and introspection tools read.",
    "what": "__dir__(self) returns the sequence of names that dir(obj) shows. Python sorts the result and removes duplicates for you.",
    "why": "Objects that invent attributes through __getattr__ are invisible to dir(), tab-completion and help(). Implementing __dir__ makes those dynamic names discoverable again.",
    "how": "Define def __dir__(self) and return a list of strings. Usually you extend the default: return list(super().__dir__()) + list(self._extra_names).",
    "when": "Add it to any proxy or dynamic-attribute class, so the objects stay explorable in a REPL, a notebook or a debugger.",
    "mistakes": [
      "Returning only your dynamic names and dropping super().__dir__(), which hides every real method from dir() and help().",
      "Expecting dir() to prove an attribute exists — it is a discovery aid, not a guarantee."
    ],
    "examples": [
      {
        "label": "Beginner example",
        "code": "class Tiny:\n    def method(self):\n        pass\n\n    def __dir__(self):\n        return [\"only\", \"these\", \"names\"]\n\nprint(dir(Tiny()))\nprint(\"sorted and de-duplicated automatically\")",
        "output": "['names', 'only', 'these']\nsorted and de-duplicated automatically"
      },
      {
        "label": "Practical example — dynamic names become visible",
        "code": "class Hidden:\n    def __init__(self, data):\n        self._data = data\n    def __getattr__(self, name):\n        if name in self._data:\n            return self._data[name]\n        raise AttributeError(name)\n\nclass Discoverable(Hidden):\n    def __dir__(self):\n        return list(super().__dir__()) + list(self._data)\n\ndata = {\"host\": \"localhost\", \"port\": 5432}\n\nh = Hidden(data)\nd = Discoverable(data)\n\nprint(\"hidden   :\", [n for n in dir(h) if not n.startswith(\"_\")])\nprint(\"visible  :\", [n for n in dir(d) if not n.startswith(\"_\")])\nprint(\"both work:\", h.host, d.host)",
        "output": "hidden   : []\nvisible  : ['host', 'port']\nboth work: localhost localhost"
      },
      {
        "label": "Professional example — a self-documenting plugin API",
        "code": "class Plugin:\n    def __init__(self, name, commands):\n        self.name = name\n        self._commands = commands\n\n    def __getattr__(self, cmd):\n        if cmd in self._commands:\n            return lambda *a: f\"{self.name}.{cmd}({', '.join(map(str, a))}) -> ok\"\n        raise AttributeError(f\"{self.name} has no command {cmd!r}\")\n\n    def __dir__(self):\n        return sorted(set(list(super().__dir__()) + list(self._commands)))\n\n    def help(self):\n        public = [n for n in dir(self) if not n.startswith(\"_\")]\n        return f\"{self.name} commands: {', '.join(public)}\"\n\ngit = Plugin(\"git\", [\"commit\", \"push\", \"status\"])\n\nprint(git.help())\nprint(git.status())\nprint(git.commit(\"initial\"))\n\ntry:\n    git.deploy()\nexcept AttributeError as e:\n    print(\"AttributeError:\", e)",
        "output": "git commands: commit, help, name, push, status\ngit.status() -> ok\ngit.commit(initial) -> ok\nAttributeError: git has no command 'deploy'"
      }
    ]
  },
  {
    "id": "descriptors",
    "name": "Descriptors",
    "tag": "Attribute Access",
    "stands": "__get__, __set__, __set_name__",
    "blurb": "Reusable attribute logic — the machinery behind property, classmethod and slots.",
    "what": "A descriptor is any object that defines __get__, __set__ or __delete__ and is stored as a CLASS attribute. When you touch that attribute on an instance, Python calls the descriptor instead of returning it.",
    "why": "It is the deepest layer of attribute access, and the reason @property, @classmethod, @staticmethod and __slots__ all work. It lets you write validation once and reuse it across many fields and many classes.",
    "how": "Write a class with __get__(self, obj, objtype) and __set__(self, obj, value). Add __set_name__(self, owner, name) so the descriptor learns which attribute name it was assigned to, then store values in obj.__dict__ under a private key.",
    "when": "Use a descriptor when the same attribute behaviour repeats: typed fields, ranged values, units, lazy loading, ORM columns. For a one-off, @property is simpler.",
    "mistakes": [
      "Putting a descriptor on the instance instead of the class — it only works as a class attribute.",
      "Storing the value on the descriptor itself (self.value = ...), which makes every instance of the owner class share one value."
    ],
    "examples": [
      {
        "label": "Beginner example",
        "code": "class Doubler:\n    def __set_name__(self, owner, name):\n        self.key = \"_\" + name\n\n    def __get__(self, obj, objtype=None):\n        if obj is None:\n            return self\n        return getattr(obj, self.key, 0) * 2\n\n    def __set__(self, obj, value):\n        setattr(obj, self.key, value)\n\nclass Box:\n    value = Doubler()\n\nb = Box()\nb.value = 5\nprint(b.value)        # stored 5, returned 10\nb.value = 21\nprint(b.value)",
        "output": "10\n42"
      },
      {
        "label": "Practical example — one validator, many fields",
        "code": "class Ranged:\n    def __init__(self, low, high):\n        self.low, self.high = low, high\n\n    def __set_name__(self, owner, name):\n        self.name = name\n        self.key = \"_\" + name\n\n    def __get__(self, obj, objtype=None):\n        if obj is None:\n            return self\n        return obj.__dict__[self.key]\n\n    def __set__(self, obj, value):\n        if not isinstance(value, (int, float)):\n            raise TypeError(f\"{self.name} must be a number\")\n        if not self.low <= value <= self.high:\n            raise ValueError(f\"{self.name} must be between {self.low} and {self.high}, got {value}\")\n        obj.__dict__[self.key] = value\n\nclass Reading:\n    temperature = Ranged(-50, 60)\n    humidity = Ranged(0, 100)\n\n    def __init__(self, temperature, humidity):\n        self.temperature = temperature\n        self.humidity = humidity\n\n    def __repr__(self):\n        return f\"Reading({self.temperature}C, {self.humidity}%)\"\n\nprint(Reading(21.5, 40))\n\nfor bad in [(999, 40), (20, -5), (\"hot\", 40)]:\n    try:\n        Reading(*bad)\n    except (ValueError, TypeError) as e:\n        print(\"Rejected:\", e)",
        "output": "Reading(21.5C, 40%)\nRejected: temperature must be between -50 and 60, got 999\nRejected: humidity must be between 0 and 100, got -5\nRejected: temperature must be a number"
      },
      {
        "label": "Professional example — a lazy, cached column",
        "code": "class Lazy:\n    \"\"\"Computes once per instance, then gets out of the way.\"\"\"\n    def __init__(self, compute):\n        self.compute = compute\n\n    def __set_name__(self, owner, name):\n        self.name = name\n\n    def __get__(self, obj, objtype=None):\n        if obj is None:\n            return self\n        print(f\"    (computing {self.name}...)\")\n        value = self.compute(obj)\n        obj.__dict__[self.name] = value      # shadows the descriptor from now on\n        return value\n\nclass Dataset:\n    def __init__(self, rows):\n        self.rows = rows\n\n    @Lazy\n    def total(self):\n        return sum(self.rows)\n\n    @Lazy\n    def average(self):\n        return round(self.total / len(self.rows), 2)\n\nd = Dataset([4, 8, 15, 16, 23, 42])\n\nprint(\"total  :\", d.total)\nprint(\"total  :\", d.total)          # cached: no recompute\nprint(\"average:\", d.average)\nprint(\"average:\", d.average)\nprint(\"instance dict now:\", sorted(d.__dict__))\nprint()\nprint(\"property is a descriptor too:\", type(property(lambda s: 1)).__name__)\nprint(\"so is a plain method        :\", hasattr(Dataset.__init__, \"__get__\"))",
        "output": "    (computing total...)\ntotal  : 108\ntotal  : 108\n    (computing average...)\naverage: 18.0\naverage: 18.0\ninstance dict now: ['average', 'rows', 'total']\n\nproperty is a descriptor too: property\nso is a plain method        : True"
      }
    ]
  },
  {
    "id": "duck-typing",
    "name": "Duck Typing",
    "tag": "Typing & Design",
    "stands": "judge by behaviour, not by type",
    "blurb": "If it walks like a duck and quacks like a duck, Python treats it as a duck.",
    "what": "Duck typing means Python never asks what class an object is — it just tries the operation. If the object has the method or supports the operator, it works. The type is irrelevant; the behaviour is everything.",
    "why": "It makes code enormously reusable. A function written for 'something with .read()' works with a file, a socket, an in-memory buffer, or a test double you wrote in three lines — with no inheritance and no interface declaration.",
    "how": "Write functions against the methods you need, not the classes you expect. Prefer trying the operation and catching AttributeError/TypeError (EAFP) over checking isinstance first (LBYL).",
    "when": "Use it as the default style in Python. Reach for isinstance only at trust boundaries — parsing external input, or dispatching on genuinely different shapes.",
    "mistakes": [
      "Sprinkling isinstance() checks everywhere, which rejects perfectly good objects that would have worked and defeats the whole point.",
      "Assuming a method exists because a similar class has it — duck typing shifts the error from compile time to run time, so tests matter more."
    ],
    "examples": [
      {
        "label": "Beginner example",
        "code": "class Duck:\n    def speak(self): return \"Quack\"\n\nclass Dog:\n    def speak(self): return \"Woof\"\n\nclass Robot:\n    def speak(self): return \"BEEP\"\n\ndef make_it_speak(thing):\n    return thing.speak()            # no type check at all\n\nfor obj in (Duck(), Dog(), Robot()):\n    print(f\"{type(obj).__name__:<6} -> {make_it_speak(obj)}\")",
        "output": "Duck   -> Quack\nDog    -> Woof\nRobot  -> BEEP"
      },
      {
        "label": "Practical example — anything with .read()",
        "code": "import io\n\nclass FakeFile:\n    \"\"\"A three-line test double that satisfies the same duck type.\"\"\"\n    def __init__(self, text): self.text = text\n    def read(self): return self.text\n\ndef count_words(source):\n    return len(source.read().split())\n\nreal = io.StringIO(\"the quick brown fox jumps\")\nfake = FakeFile(\"only three words\")\n\nprint(\"StringIO :\", count_words(real))\nprint(\"FakeFile :\", count_words(fake))\n\nclass NoRead:\n    pass\n\ntry:\n    count_words(NoRead())\nexcept AttributeError as e:\n    print(\"AttributeError:\", e)",
        "output": "StringIO : 5\nFakeFile : 3\nAttributeError: 'NoRead' object has no attribute 'read'"
      },
      {
        "label": "Professional example — EAFP beats LBYL",
        "code": "class Legacy:\n    def total(self): return 42\n\nclass Modern:\n    @property\n    def total(self): return 99\n\nclass Mapping:\n    def __getitem__(self, k): return {\"total\": 7}[k]\n\ndef get_total_lbyl(obj):\n    \"\"\"Look before you leap: brittle, has to know every shape.\"\"\"\n    if isinstance(obj, Legacy):\n        return obj.total()\n    if isinstance(obj, Modern):\n        return obj.total\n    return None\n\ndef get_total_eafp(obj):\n    \"\"\"Easier to ask forgiveness: works for shapes we never met.\"\"\"\n    try:\n        return obj[\"total\"]\n    except (TypeError, KeyError, IndexError):\n        pass\n    value = getattr(obj, \"total\", None)\n    return value() if callable(value) else value\n\nfor obj in (Legacy(), Modern(), Mapping()):\n    name = type(obj).__name__\n    print(f\"{name:<8} LBYL={get_total_lbyl(obj)!s:<5} EAFP={get_total_eafp(obj)}\")\n\nprint()\nprint(\"LBYL returns None for Mapping - a shape it was never taught.\")\nprint(\"EAFP just works, which is why Python code is written that way.\")",
        "output": "Legacy   LBYL=42    EAFP=42\nModern   LBYL=99    EAFP=99\nMapping  LBYL=None  EAFP=7\n\nLBYL returns None for Mapping - a shape it was never taught.\nEAFP just works, which is why Python code is written that way."
      }
    ]
  },
  {
    "id": "polymorphism",
    "name": "Polymorphism",
    "tag": "Typing & Design",
    "stands": "one interface, many behaviours",
    "blurb": "The same call does the right thing for every type that supports it.",
    "what": "Polymorphism means one name — a method, an operator, a function — behaves differently depending on the object it acts on. len() on a string counts characters and on a dict counts keys; area() on a Circle and a Square each compute their own way.",
    "why": "It removes the long if/elif chains that ask 'what type is this?'. Adding a new type means writing one new class, not editing every branch in the codebase — the open/closed principle in practice.",
    "how": "Three routes in Python: override a method in a subclass, satisfy a duck type with no inheritance at all, or implement the dunder that a built-in already calls.",
    "when": "Use it wherever a family of things share an operation with different implementations: shapes, exporters, payment methods, notification channels, storage backends.",
    "mistakes": [
      "Believing Python supports method overloading by argument types — a second def with the same name simply replaces the first. Use default arguments or functools.singledispatch.",
      "Overriding a method with a different signature or return type, so callers written against the base class break on the subclass."
    ],
    "examples": [
      {
        "label": "Beginner example — built-ins are polymorphic too",
        "code": "for item in [\"hello\", [1, 2, 3], {\"a\": 1, \"b\": 2}, (1,)]:\n    print(f\"{type(item).__name__:<5} len={len(item)}  reversed={list(reversed(item))}\")\n\nprint()\nprint(\"+ on numbers:\", 2 + 3)\nprint(\"+ on strings:\", \"2\" + \"3\")\nprint(\"+ on lists  :\", [2] + [3])",
        "output": "str   len=5  reversed=['o', 'l', 'l', 'e', 'h']\nlist  len=3  reversed=[3, 2, 1]\ndict  len=2  reversed=['b', 'a']\ntuple len=1  reversed=[1]\n\n+ on numbers: 5\n+ on strings: 23\n+ on lists  : [2, 3]"
      },
      {
        "label": "Practical example — overriding in subclasses",
        "code": "import math\n\nclass Shape:\n    def area(self):\n        raise NotImplementedError\n    def describe(self):\n        return f\"{type(self).__name__:<9} area={self.area():.2f}\"\n\nclass Circle(Shape):\n    def __init__(self, r): self.r = r\n    def area(self): return math.pi * self.r ** 2\n\nclass Rectangle(Shape):\n    def __init__(self, w, h): self.w, self.h = w, h\n    def area(self): return self.w * self.h\n\nclass Triangle(Shape):\n    def __init__(self, b, h): self.b, self.h = b, h\n    def area(self): return self.b * self.h / 2\n\nshapes = [Circle(1), Rectangle(3, 4), Triangle(6, 2)]\n\nfor s in shapes:\n    print(s.describe())\n\nprint(\"total area:\", round(sum(s.area() for s in shapes), 2))\nprint(\"largest   :\", type(max(shapes, key=lambda s: s.area())).__name__)",
        "output": "Circle    area=3.14\nRectangle area=12.00\nTriangle  area=6.00\ntotal area: 21.14\nlargest   : Rectangle"
      },
      {
        "label": "Professional example — replacing an if/elif chain",
        "code": "class Notifier:\n    registry = {}\n\n    def __init_subclass__(cls, channel, **kw):\n        super().__init_subclass__(**kw)\n        Notifier.registry[channel] = cls\n\n    def send(self, message):\n        raise NotImplementedError\n\nclass Email(Notifier, channel=\"email\"):\n    def send(self, message):\n        return f\"SMTP  -> {message}\"\n\nclass SMS(Notifier, channel=\"sms\"):\n    def send(self, message):\n        return f\"Twilio-> {message[:20]}\"\n\nclass Slack(Notifier, channel=\"slack\"):\n    def send(self, message):\n        return f\"Slack -> #alerts: {message}\"\n\ndef notify(channel, message):\n    handler = Notifier.registry[channel]()       # no if/elif anywhere\n    return handler.send(message)\n\nfor ch in (\"email\", \"sms\", \"slack\"):\n    print(f\"{ch:<6}: {notify(ch, 'Build 412 failed on main')}\")\n\nprint()\nprint(\"registered channels:\", sorted(Notifier.registry))\nprint(\"adding a channel = adding a class, not editing a chain\")",
        "output": "email : SMTP  -> Build 412 failed on main\nsms   : Twilio-> Build 412 failed on \nslack : Slack -> #alerts: Build 412 failed on main\n\nregistered channels: ['email', 'slack', 'sms']\nadding a channel = adding a class, not editing a chain"
      }
    ]
  },
  {
    "id": "data-model",
    "name": "Python Data Model",
    "tag": "Typing & Design",
    "stands": "the dunder protocol system",
    "blurb": "The framework of dunder methods that makes your objects behave like built-in types.",
    "what": "The data model is Python's specification of what every dunder method means. Built-in functions and syntax are defined in terms of it: len(x) means x.__len__(), x + y means x.__add__(y), for i in x means iter(x). Implement the dunders and your class plugs straight into the language.",
    "why": "It is why Python feels consistent. You learn len(), in, for and [] once, and they work on every type — built-in or your own. It is also the answer to 'how do I make my class feel Pythonic?': implement the right protocol.",
    "how": "Pick the protocol that matches your object's role — container, iterable, callable, context manager, number — and implement its dunders. Do not call dunders directly; call the built-in that uses them.",
    "when": "Every time you design a class that should feel like a built-in. Ask 'what would a user naturally type?' and implement the dunder behind that syntax.",
    "mistakes": [
      "Calling obj.__len__() instead of len(obj) — the built-in is faster, clearer, and applies extra checks.",
      "Implementing half a protocol: __getitem__ without __len__, or __eq__ without __hash__, leaves the object subtly broken in normal use."
    ],
    "examples": [
      {
        "label": "Beginner example — syntax is dunders",
        "code": "data = [3, 1, 2]\n\nprint(len(data), \"==\", data.__len__())\nprint(data[0], \"==\", data.__getitem__(0))\nprint((2 in data), \"==\", data.__contains__(2))\nprint(str(data), \"==\", data.__str__())\nprint(list(iter(data)), \"==\", list(data.__iter__()))\nprint()\nprint(\"the built-in form is the one you should write\")",
        "output": "3 == 3\n3 == 3\nTrue == True\n[3, 1, 2] == [3, 1, 2]\n[3, 1, 2] == [3, 1, 2]\n\nthe built-in form is the one you should write"
      },
      {
        "label": "Practical example — how much a class inherits for free",
        "code": "class Bare:\n    pass\n\nclass Rich:\n    def __init__(self, items): self.items = list(items)\n    def __len__(self): return len(self.items)\n    def __getitem__(self, i): return self.items[i]\n    def __contains__(self, x): return x in self.items\n    def __iter__(self): return iter(self.items)\n    def __repr__(self): return f\"Rich({self.items})\"\n\nr = Rich([4, 8, 15])\n\nprint(\"repr      :\", r)\nprint(\"len       :\", len(r))\nprint(\"index     :\", r[1])\nprint(\"slice     :\", r[:2])\nprint(\"membership:\", 8 in r)\nprint(\"loop      :\", [x for x in r])\nprint(\"sum       :\", sum(r))\nprint(\"sorted    :\", sorted(r, reverse=True))\nprint(\"unpack    :\", (lambda a, b, c: a + b + c)(*r))\nprint()\nprint(\"Bare supports none of that:\", [m for m in (\"__len__\", \"__iter__\") if m in vars(Bare)])",
        "output": "repr      : Rich([4, 8, 15])\nlen       : 3\nindex     : 8\nslice     : [4, 8]\nmembership: True\nloop      : [4, 8, 15]\nsum       : 27\nsorted    : [15, 8, 4]\nunpack    : 27\n\nBare supports none of that: []"
      },
      {
        "label": "Professional example — a full sequence in one class",
        "code": "class Deck:\n    SUITS = \"♠ ♥ ♦ ♣\".split()\n    RANKS = [str(n) for n in range(2, 11)] + list(\"JQKA\")\n\n    def __init__(self):\n        self.cards = [f\"{r}{s}\" for s in Deck.SUITS for r in Deck.RANKS]\n\n    # --- the sequence protocol ---\n    def __len__(self):          return len(self.cards)\n    def __getitem__(self, key): return self.cards[key]\n    def __contains__(self, c):  return c in self.cards\n    def __repr__(self):         return f\"<Deck of {len(self)} cards>\"\n    # --- and that is all it takes ---\n\ndeck = Deck()\n\nprint(\"repr        :\", deck)\nprint(\"len         :\", len(deck))\nprint(\"first       :\", deck[0])\nprint(\"last        :\", deck[-1])\nprint(\"top 3       :\", deck[:3])\nprint(\"every 13th  :\", deck[::13])\nprint(\"membership  :\", \"A♠\" in deck, \"|\", \"Z♠\" in deck)\nprint(\"iteration   :\", [c for c in deck][:5], \"...\")\nprint(\"reversed    :\", list(reversed(deck))[:3], \"...\")\n\nimport random\nrandom.seed(7)\nprint(\"random.choice works too:\", random.choice(deck))",
        "output": "repr        : <Deck of 52 cards>\nlen         : 52\nfirst       : 2♠\nlast        : A♣\ntop 3       : ['2♠', '3♠', '4♠']\nevery 13th  : ['2♠', '2♥', '2♦', '2♣']\nmembership  : True | False\niteration   : ['2♠', '3♠', '4♠', '5♠', '6♠'] ...\nreversed    : ['A♣', 'K♣', 'Q♣'] ...\nrandom.choice works too: 9♥"
      }
    ]
  },
  {
    "id": "protocols",
    "name": "Protocols",
    "tag": "Typing & Design",
    "stands": "structural typing, checked",
    "blurb": "typing.Protocol writes duck typing down so type checkers and isinstance can verify it.",
    "what": "A Protocol is a class that declares the methods an object must have, without any inheritance. Any class that happens to have those methods satisfies it — that is structural typing, or 'static duck typing'.",
    "why": "Duck typing is powerful but invisible: nothing states what a function actually needs. A Protocol makes the contract explicit and checkable, without forcing every implementer to inherit from a shared base class.",
    "how": "from typing import Protocol, then declare a class with the required method signatures. Add @runtime_checkable if you want isinstance() to work — it checks method NAMES only, not signatures.",
    "when": "Use protocols to document what your functions require, especially in libraries and typed codebases where callers may pass types you have never seen.",
    "mistakes": [
      "Expecting isinstance() against a runtime-checkable Protocol to verify signatures — it only checks that the attribute names exist.",
      "Making implementers inherit from the Protocol. They can, but they do not have to, and forcing it throws away the whole advantage."
    ],
    "examples": [
      {
        "label": "Beginner example",
        "code": "from typing import Protocol, runtime_checkable\n\n@runtime_checkable\nclass Speaker(Protocol):\n    def speak(self) -> str: ...\n\nclass Dog:                       # no inheritance from Speaker\n    def speak(self) -> str: return \"Woof\"\n\nclass Rock:\n    pass\n\nprint(\"Dog  is a Speaker:\", isinstance(Dog(), Speaker))\nprint(\"Rock is a Speaker:\", isinstance(Rock(), Speaker))",
        "output": "Dog  is a Speaker: True\nRock is a Speaker: False"
      },
      {
        "label": "Practical example — a documented contract",
        "code": "from typing import Protocol, runtime_checkable\n\n@runtime_checkable\nclass Serializable(Protocol):\n    def to_dict(self) -> dict: ...\n    def from_dict(self, data: dict) -> None: ...\n\nclass User:\n    def __init__(self, name=\"\", age=0):\n        self.name, self.age = name, age\n    def to_dict(self): return {\"name\": self.name, \"age\": self.age}\n    def from_dict(self, data): self.name, self.age = data[\"name\"], data[\"age\"]\n\nclass Blob:\n    def to_dict(self): return {}\n    # from_dict is missing\n\ndef save(obj):\n    if not isinstance(obj, Serializable):\n        raise TypeError(f\"{type(obj).__name__} does not satisfy Serializable\")\n    return obj.to_dict()\n\nprint(\"User saved:\", save(User(\"Omar\", 20)))\n\ntry:\n    save(Blob())\nexcept TypeError as e:\n    print(\"Rejected  :\", e)\n\nprint(\"Blob has to_dict but not from_dict, so the protocol fails\")",
        "output": "User saved: {'name': 'Omar', 'age': 20}\nRejected  : Blob does not satisfy Serializable\nBlob has to_dict but not from_dict, so the protocol fails"
      },
      {
        "label": "Professional example — protocol vs base class",
        "code": "from typing import Protocol, runtime_checkable\n\n@runtime_checkable\nclass SupportsArea(Protocol):\n    def area(self) -> float: ...\n\nclass LegacyShape:\n    \"\"\"Written years ago by someone else - cannot be changed.\"\"\"\n    def area(self): return 10.0\n\nclass Sprite:\n    \"\"\"From a totally unrelated library.\"\"\"\n    def __init__(self, w, h): self.w, self.h = w, h\n    def area(self): return self.w * self.h\n    def draw(self): return \"drawing\"\n\nclass NotAShape:\n    def size(self): return 5\n\ndef total_area(items):\n    ok = [i for i in items if isinstance(i, SupportsArea)]\n    skipped = [type(i).__name__ for i in items if not isinstance(i, SupportsArea)]\n    if skipped:\n        print(\"  skipped:\", skipped)\n    return sum(i.area() for i in ok)\n\nprint(\"total:\", total_area([LegacyShape(), Sprite(3, 4), NotAShape()]))\nprint()\nprint(\"Neither class inherits anything, yet both satisfy the contract.\")\nprint(\"A shared base class would have required editing both libraries.\")",
        "output": "  skipped: ['NotAShape']\ntotal: 22.0\n\nNeither class inherits anything, yet both satisfy the contract.\nA shared base class would have required editing both libraries."
      }
    ]
  },
  {
    "id": "abc",
    "name": "Abstract Base Classes",
    "tag": "Typing & Design",
    "stands": "enforce an interface at creation",
    "blurb": "abc.ABC plus @abstractmethod makes Python refuse to instantiate an incomplete subclass.",
    "what": "An abstract base class declares methods that subclasses MUST implement. Try to instantiate a subclass that forgot one and Python raises TypeError immediately, rather than failing later at the call site.",
    "why": "It turns a silent runtime bug into a loud creation-time error. ABCs also let unrelated classes register as virtual subclasses, and give isinstance() a meaningful answer for the built-in collection types.",
    "how": "from abc import ABC, abstractmethod, inherit from ABC, and decorate the required methods with @abstractmethod. __subclasshook__ can extend isinstance to classes that merely have the right methods.",
    "when": "Use ABCs for a stable interface inside one codebase with a real inheritance hierarchy. Use Protocols instead when implementers are outside your control.",
    "mistakes": [
      "Decorating with @abstractmethod but forgetting to inherit from ABC — without the ABCMeta metaclass the decorator does nothing.",
      "Stacking decorators in the wrong order: @property must go above @abstractmethod, not below."
    ],
    "examples": [
      {
        "label": "Beginner example",
        "code": "from abc import ABC, abstractmethod\n\nclass Exporter(ABC):\n    @abstractmethod\n    def export(self, rows): ...\n\nclass CSVExporter(Exporter):\n    def export(self, rows):\n        return \"\\n\".join(\",\".join(map(str, r)) for r in rows)\n\nclass BrokenExporter(Exporter):\n    pass                                  # forgot to implement export\n\nprint(CSVExporter().export([[1, 2], [3, 4]]))\n\ntry:\n    BrokenExporter()\nexcept TypeError as e:\n    print(\"TypeError:\", e)",
        "output": "1,2\n3,4\nTypeError: Can't instantiate abstract class BrokenExporter with abstract method export"
      },
      {
        "label": "Practical example — a real interface",
        "code": "from abc import ABC, abstractmethod\n\nclass Storage(ABC):\n    @abstractmethod\n    def save(self, key, value): ...\n\n    @abstractmethod\n    def load(self, key): ...\n\n    def save_many(self, items):           # concrete helper, shared by all\n        return [self.save(k, v) for k, v in items.items()]\n\nclass MemoryStorage(Storage):\n    def __init__(self): self._data = {}\n    def save(self, key, value):\n        self._data[key] = value\n        return f\"mem:{key}\"\n    def load(self, key):\n        return self._data.get(key)\n\nclass FakeS3(Storage):\n    def __init__(self): self._data = {}\n    def save(self, key, value):\n        self._data[key] = value\n        return f\"s3://bucket/{key}\"\n    def load(self, key):\n        return self._data.get(key)\n\nfor backend in (MemoryStorage(), FakeS3()):\n    print(type(backend).__name__)\n    print(\"  \", backend.save_many({\"a\": 1, \"b\": 2}))\n    print(\"   load a ->\", backend.load(\"a\"))",
        "output": "MemoryStorage\n   ['mem:a', 'mem:b']\n   load a -> 1\nFakeS3\n   ['s3://bucket/a', 's3://bucket/b']\n   load a -> 1"
      },
      {
        "label": "Professional example — virtual subclasses",
        "code": "from abc import ABC, abstractmethod\nfrom collections.abc import Sized, Iterable\n\nclass Closable(ABC):\n    @abstractmethod\n    def close(self): ...\n\n    @classmethod\n    def __subclasshook__(cls, C):\n        \"\"\"Anything with a close() method counts, inheritance or not.\"\"\"\n        if cls is Closable:\n            return any(\"close\" in base.__dict__ for base in C.__mro__)\n        return NotImplemented\n\nclass Socket:                       # never heard of Closable\n    def close(self): return \"socket closed\"\n\nclass Rock:\n    pass\n\nprint(\"Socket is Closable:\", isinstance(Socket(), Closable))\nprint(\"Rock   is Closable:\", isinstance(Rock(), Closable))\nprint()\nprint(\"Python's own ABCs work the same way:\")\nfor obj in (\"text\", [1, 2], {\"a\": 1}, 42):\n    print(f\"  {type(obj).__name__:<5} Sized={str(isinstance(obj, Sized)):<5} \"\n          f\"Iterable={isinstance(obj, Iterable)}\")",
        "output": "Socket is Closable: True\nRock   is Closable: False\n\nPython's own ABCs work the same way:\n  str   Sized=True  Iterable=True\n  list  Sized=True  Iterable=True\n  dict  Sized=True  Iterable=True\n  int   Sized=False Iterable=False"
      }
    ]
  },
  {
    "id": "init-subclass",
    "name": "__init_subclass__()",
    "tag": "Typing & Design",
    "stands": "react when a subclass is defined",
    "blurb": "A hook that runs on the PARENT every time someone subclasses it.",
    "what": "__init_subclass__(cls, **kwargs) is called on a base class whenever a new subclass of it is created. It receives the new class and any keyword arguments written in the class header.",
    "why": "It covers most of what people used metaclasses for — auto-registration, validating that subclasses defined what they must, injecting defaults — with a fraction of the complexity.",
    "how": "Define it in the base class (Python makes it an implicit classmethod), call super().__init_subclass__(**kwargs) first, then inspect or modify cls. Class-header keywords like class Child(Base, code='x') arrive as kwargs.",
    "when": "Use it for plugin registries, subclass validation, and stamping metadata onto every subclass automatically.",
    "mistakes": [
      "Forgetting super().__init_subclass__(**kwargs), which breaks cooperation in a multiple-inheritance hierarchy.",
      "Expecting it to run for the base class itself — it fires only for subclasses, never for the class that defines it."
    ],
    "examples": [
      {
        "label": "Beginner example",
        "code": "class Base:\n    def __init_subclass__(cls, **kwargs):\n        super().__init_subclass__(**kwargs)\n        print(f\"  subclass created: {cls.__name__}\")\n\nprint(\"defining subclasses...\")\nclass A(Base): pass\nclass B(Base): pass\nclass C(A): pass\nprint(\"done - Base itself never triggered the hook\")",
        "output": "defining subclasses...\n  subclass created: A\n  subclass created: B\n  subclass created: C\ndone - Base itself never triggered the hook"
      },
      {
        "label": "Practical example — an automatic plugin registry",
        "code": "class Command:\n    registry = {}\n\n    def __init_subclass__(cls, name=None, **kwargs):\n        super().__init_subclass__(**kwargs)\n        key = name or cls.__name__.lower()\n        Command.registry[key] = cls\n\n    def run(self, *args):\n        raise NotImplementedError\n\nclass Build(Command):\n    def run(self, *args): return \"building...\"\n\nclass Test(Command, name=\"check\"):\n    def run(self, *args): return \"running tests...\"\n\nclass Deploy(Command, name=\"ship\"):\n    def run(self, *args): return f\"deploying to {args[0]}\"\n\nprint(\"registered:\", sorted(Command.registry))\n\nfor cmd, args in [(\"build\", ()), (\"check\", ()), (\"ship\", (\"prod\",))]:\n    print(f\"  {cmd:<6} -> {Command.registry[cmd]().run(*args)}\")",
        "output": "registered: ['build', 'check', 'ship']\n  build  -> building...\n  check  -> running tests...\n  ship   -> deploying to prod"
      },
      {
        "label": "Professional example — validating subclasses at definition time",
        "code": "class Model:\n    required_fields = ()\n\n    def __init_subclass__(cls, **kwargs):\n        super().__init_subclass__(**kwargs)\n        missing = [f for f in (\"table\", \"fields\") if not hasattr(cls, f)]\n        if missing:\n            raise TypeError(f\"{cls.__name__} must define: {', '.join(missing)}\")\n        if not isinstance(cls.fields, tuple):\n            raise TypeError(f\"{cls.__name__}.fields must be a tuple\")\n        cls.column_count = len(cls.fields)\n\nclass User(Model):\n    table = \"users\"\n    fields = (\"id\", \"name\", \"email\")\n\nprint(\"User.table       :\", User.table)\nprint(\"User.column_count:\", User.column_count, \"(injected by the hook)\")\n\nprint()\nprint(\"now defining a broken subclass:\")\ntry:\n    class Broken(Model):\n        table = \"broken\"\n        # fields is missing\nexcept TypeError as e:\n    print(\"  TypeError:\", e)\n\ntry:\n    class AlsoBroken(Model):\n        table = \"x\"\n        fields = [\"id\"]                 # a list, not a tuple\nexcept TypeError as e:\n    print(\"  TypeError:\", e)\n\nprint()\nprint(\"The error fires when the class is DEFINED, not when it is used.\")",
        "output": "User.table       : users\nUser.column_count: 3 (injected by the hook)\n\nnow defining a broken subclass:\n  TypeError: Broken must define: fields\n  TypeError: AlsoBroken.fields must be a tuple\n\nThe error fires when the class is DEFINED, not when it is used."
      }
    ]
  },
  {
    "id": "metaclasses",
    "name": "Metaclasses",
    "tag": "Typing & Design",
    "stands": "classes that create classes",
    "blurb": "A class's own class — the deepest hook, controlling how classes themselves are built.",
    "what": "In Python a class is an object, and every object has a type. The type of a class is its metaclass, normally type. A custom metaclass intercepts class creation the way __init__ intercepts object creation.",
    "why": "It is how frameworks build declarative APIs: an ORM turning class attributes into database columns, an enum turning names into singletons, an ABC refusing to instantiate. The class statement becomes a mini configuration language.",
    "how": "Write a class inheriting from type with __new__ or __init__, then use it: class Thing(metaclass=Meta). type(name, bases, namespace) also creates classes directly, at runtime.",
    "when": "Almost never. __init_subclass__, class decorators and descriptors cover nearly every real case with far less complexity. Reach for a metaclass only when you must control the class namespace itself.",
    "mistakes": [
      "Using a metaclass where __init_subclass__ or a class decorator would do — the extra machinery costs readability for no gain.",
      "Metaclass conflicts in multiple inheritance: every base's metaclass must be compatible, or Python raises TypeError."
    ],
    "examples": [
      {
        "label": "Beginner example — a class is an object",
        "code": "class Simple:\n    pass\n\nprint(\"type of an instance:\", type(Simple()).__name__)\nprint(\"type of the class  :\", type(Simple).__name__)\nprint(\"type of type       :\", type(type).__name__)\n\n# a class built at runtime, with no class statement\nRuntime = type(\"Runtime\", (), {\"greet\": lambda self: \"hi from a runtime class\"})\nprint(Runtime().greet())\nprint(\"Runtime is a class:\", isinstance(Runtime, type))",
        "output": "type of an instance: Simple\ntype of the class  : type\ntype of type       : type\nhi from a runtime class\nRuntime is a class: True"
      },
      {
        "label": "Practical example — the metaclass sees the body",
        "code": "class Upper(type):\n    \"\"\"Uppercases every string class-attribute as the class is built.\"\"\"\n    def __new__(mcls, name, bases, namespace, **kwargs):\n        for key, value in list(namespace.items()):\n            if isinstance(value, str) and not key.startswith(\"__\"):\n                namespace[key] = value.upper()\n        namespace[\"created_by\"] = mcls.__name__\n        return super().__new__(mcls, name, bases, namespace)\n\nclass Config(metaclass=Upper):\n    env = \"production\"\n    region = \"eu-west\"\n    retries = 3\n\nprint(\"env       :\", Config.env)\nprint(\"region    :\", Config.region)\nprint(\"retries   :\", Config.retries, \"(untouched: not a string)\")\nprint(\"created_by:\", Config.created_by)\nprint(\"metaclass :\", type(Config).__name__)",
        "output": "env       : PRODUCTION\nregion    : EU-WEST\nretries   : 3 (untouched: not a string)\ncreated_by: Upper\nmetaclass : Upper"
      },
      {
        "label": "Professional example — a tiny declarative ORM",
        "code": "class Field:\n    def __init__(self, kind, primary=False):\n        self.kind, self.primary = kind, primary\n\n    def __set_name__(self, owner, name):\n        self.name = name\n\nclass ModelMeta(type):\n    def __new__(mcls, name, bases, ns):\n        fields = {k: v for k, v in ns.items() if isinstance(v, Field)}\n        cls = super().__new__(mcls, name, bases, ns)\n        cls._fields = fields\n        cls._table = ns.get(\"__table__\", name.lower() + \"s\")\n        if fields:\n            keys = [k for k, f in fields.items() if f.primary]\n            cls._pk = keys[0] if keys else None\n        return cls\n\nclass Model(metaclass=ModelMeta):\n    @classmethod\n    def create_table_sql(cls):\n        cols = \", \".join(\n            f\"{n} {f.kind}\" + (\" PRIMARY KEY\" if f.primary else \"\")\n            for n, f in cls._fields.items()\n        )\n        return f\"CREATE TABLE {cls._table} ({cols});\"\n\nclass User(Model):\n    id = Field(\"INTEGER\", primary=True)\n    name = Field(\"TEXT\")\n    email = Field(\"TEXT\")\n\nclass Post(Model):\n    __table__ = \"blog_posts\"\n    id = Field(\"INTEGER\", primary=True)\n    title = Field(\"TEXT\")\n\nprint(User.create_table_sql())\nprint(Post.create_table_sql())\nprint(\"User primary key:\", User._pk)\nprint(\"Post table name :\", Post._table)",
        "output": "CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, email TEXT);\nCREATE TABLE blog_posts (id INTEGER PRIMARY KEY, title TEXT);\nUser primary key: id\nPost table name : blog_posts"
      }
    ]
  },
  {
    "id": "dataclass",
    "name": "@dataclass",
    "tag": "Typing & Design",
    "stands": "generate the dunders for you",
    "blurb": "One decorator writes __init__, __repr__, __eq__ and optionally ordering and hashing.",
    "what": "dataclasses.dataclass reads the annotated attributes in a class body and generates the boilerplate dunder methods from them: __init__, __repr__, __eq__, and with options __lt__ and friends, plus __hash__.",
    "why": "Most classes that just hold data need the same four methods, written the same way, every time. The decorator removes about thirty lines of error-prone typing and guarantees the generated methods agree with each other.",
    "how": "from dataclasses import dataclass, field, then annotate the fields. Options: order=True for comparisons, frozen=True for immutability and hashing, slots=True for __slots__. Use field(default_factory=list) for mutable defaults.",
    "when": "Use it for records, configuration objects, DTOs, and value types. Write the class by hand when construction needs real logic or the object is more behaviour than data.",
    "mistakes": [
      "Using a mutable default directly (items: list = []) — the decorator raises ValueError and tells you to use default_factory.",
      "Putting a field without a default after one with a default, which is a TypeError just as it is for normal function parameters."
    ],
    "examples": [
      {
        "label": "Beginner example — the same class, twice",
        "code": "from dataclasses import dataclass\n\nclass Manual:\n    def __init__(self, x, y):\n        self.x, self.y = x, y\n    def __repr__(self):\n        return f\"Manual(x={self.x!r}, y={self.y!r})\"\n    def __eq__(self, other):\n        return isinstance(other, Manual) and (self.x, self.y) == (other.x, other.y)\n\n@dataclass\nclass Auto:\n    x: int\n    y: int\n\nprint(Manual(1, 2), \"|\", Manual(1, 2) == Manual(1, 2))\nprint(Auto(1, 2), \"  |\", Auto(1, 2) == Auto(1, 2))\nprint(\"lines of code: 8 vs 3\")",
        "output": "Manual(x=1, y=2) | True\nAuto(x=1, y=2)   | True\nlines of code: 8 vs 3"
      },
      {
        "label": "Practical example — defaults, factories and ordering",
        "code": "from dataclasses import dataclass, field, asdict\n\n@dataclass(order=True)\nclass Task:\n    priority: int\n    name: str\n    tags: list = field(default_factory=list)      # never  tags: list = []\n    done: bool = False\n\nt = Task(2, \"write tests\")\nt.tags.append(\"dev\")\n\nother = Task(1, \"fix build\", [\"urgent\"])\n\nprint(t)\nprint(other)\nprint(\"sorted   :\", [x.name for x in sorted([t, other])])\nprint(\"as dict  :\", asdict(other))\nprint(\"separate lists:\", Task(3, \"a\").tags is Task(3, \"b\").tags)",
        "output": "Task(priority=2, name='write tests', tags=['dev'], done=False)\nTask(priority=1, name='fix build', tags=['urgent'], done=False)\nsorted   : ['fix build', 'write tests']\nas dict  : {'priority': 1, 'name': 'fix build', 'tags': ['urgent'], 'done': False}\nseparate lists: False"
      },
      {
        "label": "Professional example — frozen, hashable, comparable",
        "code": "from dataclasses import dataclass, field, replace\n\n@dataclass(frozen=True, order=True, slots=True)\nclass Version:\n    major: int\n    minor: int\n    patch: int = 0\n    label: str = field(default=\"\", compare=False)   # ignored by == and <\n\n    def __str__(self):\n        base = f\"{self.major}.{self.minor}.{self.patch}\"\n        return f\"{base}-{self.label}\" if self.label else base\n\na = Version(1, 4, 2)\nb = Version(1, 4, 2, label=\"hotfix\")\nc = Version(1, 10, 0)\n\nprint(\"a        :\", a)\nprint(\"b        :\", b)\nprint(\"a == b   :\", a == b, \"(label is compare=False)\")\nprint(\"sorted   :\", [str(v) for v in sorted([c, a, Version(0, 9)])])\nprint(\"hashable :\", len({a, b, c}), \"unique in a set\")\nprint(\"replace  :\", replace(a, patch=3))\n\ntry:\n    a.minor = 99\nexcept Exception as e:\n    print(\"frozen   :\", type(e).__name__, \"-\", e)\n\nprint(\"slots    :\", Version.__slots__)",
        "output": "a        : 1.4.2\nb        : 1.4.2-hotfix\na == b   : True (label is compare=False)\nsorted   : ['0.9.0', '1.4.2', '1.10.0']\nhashable : 2 unique in a set\nreplace  : 1.4.3\nfrozen   : FrozenInstanceError - cannot assign to field 'minor'\nslots    : ('major', 'minor', 'patch', 'label')"
      }
    ]
  },
  {
    "id": "aiter-anext",
    "name": "__aiter__ / __anext__",
    "tag": "Async Protocols",
    "stands": "asynchronous iteration",
    "blurb": "The async twins of __iter__ and __next__ — they power async for.",
    "what": "__aiter__ returns an async iterator and __anext__ is a coroutine returning the next value, raising StopAsyncIteration when finished. Together they make async for item in obj work.",
    "why": "Streaming data usually arrives with waiting in between — a network page, a database cursor, a message queue. Async iteration lets the program do other work during those pauses instead of blocking the whole thread.",
    "how": "Define def __aiter__(self) returning self, and async def __anext__(self) that awaits the next item and raises StopAsyncIteration at the end. Consume it with async for inside an async def.",
    "when": "Use it for paginated HTTP APIs, websocket streams, async database cursors, and anything where each item costs an await.",
    "mistakes": [
      "Raising StopIteration instead of StopAsyncIteration — the async loop does not recognise the synchronous one and the error escapes.",
      "Using a plain for over an async iterator: it raises TypeError, because for calls __iter__, not __aiter__."
    ],
    "examples": [
      {
        "label": "Beginner example",
        "code": "import asyncio\n\nclass Countdown:\n    def __init__(self, start):\n        self.n = start\n\n    def __aiter__(self):\n        return self\n\n    async def __anext__(self):\n        if self.n <= 0:\n            raise StopAsyncIteration\n        await asyncio.sleep(0)          # yield control to the event loop\n        self.n -= 1\n        return self.n + 1\n\nasync def main():\n    async for value in Countdown(3):\n        print(\"tick\", value)\n\nasyncio.run(main())",
        "output": "tick 3\ntick 2\ntick 1"
      },
      {
        "label": "Practical example — a paginated feed",
        "code": "import asyncio\n\nclass Feed:\n    \"\"\"Each page costs an await; nothing is fetched until asked for.\"\"\"\n    def __init__(self, pages):\n        self.pages = pages\n        self.page = 0\n        self.buffer = []\n\n    def __aiter__(self):\n        return self\n\n    async def __anext__(self):\n        if not self.buffer:\n            if self.page >= len(self.pages):\n                raise StopAsyncIteration\n            await asyncio.sleep(0.01)                 # pretend: network latency\n            self.buffer = list(self.pages[self.page])\n            print(f\"   [fetched page {self.page + 1}]\")\n            self.page += 1\n        return self.buffer.pop(0)\n\nasync def main():\n    feed = Feed([[\"a\", \"b\"], [\"c\"], [\"d\", \"e\"]])\n    seen = []\n    async for item in feed:\n        seen.append(item)\n    print(\"all items:\", seen)\n\nasyncio.run(main())",
        "output": "   [fetched page 1]\n   [fetched page 2]\n   [fetched page 3]\nall items: ['a', 'b', 'c', 'd', 'e']"
      },
      {
        "label": "Professional example — async generators are shorter",
        "code": "import asyncio\n\nasync def stream(rows, chunk=2):\n    \"\"\"An async generator: __aiter__ and __anext__ written for you.\"\"\"\n    for i in range(0, len(rows), chunk):\n        await asyncio.sleep(0.01)\n        print(f\"   [batch {i // chunk + 1}]\")\n        for row in rows[i:i + chunk]:\n            yield row\n\nasync def main():\n    total = 0\n    async for value in stream([10, 20, 30, 40, 50]):\n        total += value\n    print(\"total:\", total)\n\n    # async comprehensions work too\n    doubled = [v * 2 async for v in stream([1, 2, 3])]\n    print(\"doubled:\", doubled)\n\nasyncio.run(main())",
        "output": "   [batch 1]\n   [batch 2]\n   [batch 3]\ntotal: 150\n   [batch 1]\n   [batch 2]\ndoubled: [2, 4, 6]"
      }
    ]
  },
  {
    "id": "aenter-aexit",
    "name": "__aenter__ / __aexit__",
    "tag": "Async Protocols",
    "stands": "asynchronous context managers",
    "blurb": "The async twins of __enter__ and __exit__ — they power async with.",
    "what": "__aenter__ and __aexit__ are coroutine versions of the context-manager protocol. async with obj: awaits __aenter__ on the way in and awaits __aexit__ on the way out, exception information included.",
    "why": "Acquiring and releasing async resources — opening a connection pool, taking a distributed lock, starting a transaction — involves waiting. Making the hooks awaitable keeps the event loop free during that wait.",
    "how": "Define async def __aenter__(self) returning the object to bind, and async def __aexit__(self, exc_type, exc, tb) that awaits the cleanup. Return True from __aexit__ to suppress an exception, as in the sync version.",
    "when": "Use it for async database sessions, HTTP client sessions, async locks and semaphores, and any teardown that itself needs an await.",
    "mistakes": [
      "Using a plain with on an async context manager — it raises TypeError because __enter__ does not exist.",
      "Forgetting await inside __aexit__, so the cleanup coroutine is created but never run."
    ],
    "examples": [
      {
        "label": "Beginner example",
        "code": "import asyncio\n\nclass Connection:\n    async def __aenter__(self):\n        await asyncio.sleep(0)\n        print(\"connected\")\n        return self\n\n    async def __aexit__(self, exc_type, exc, tb):\n        await asyncio.sleep(0)\n        print(\"disconnected\")\n        return False\n\n    async def query(self, sql):\n        await asyncio.sleep(0)\n        return f\"rows for {sql!r}\"\n\nasync def main():\n    async with Connection() as conn:\n        print(await conn.query(\"SELECT 1\"))\n\nasyncio.run(main())",
        "output": "connected\nrows for 'SELECT 1'\ndisconnected"
      },
      {
        "label": "Practical example — cleanup still runs on failure",
        "code": "import asyncio\n\nclass Lock:\n    def __init__(self, name):\n        self.name = name\n\n    async def __aenter__(self):\n        await asyncio.sleep(0)\n        print(f\"  acquired {self.name}\")\n        return self\n\n    async def __aexit__(self, exc_type, exc, tb):\n        await asyncio.sleep(0)\n        reason = \"clean\" if exc_type is None else exc_type.__name__\n        print(f\"  released {self.name} ({reason})\")\n        return False\n\nasync def main():\n    async with Lock(\"orders\"):\n        print(\"  working\")\n\n    try:\n        async with Lock(\"payments\"):\n            raise RuntimeError(\"gateway down\")\n    except RuntimeError as e:\n        print(\"caught:\", e)\n\nasyncio.run(main())",
        "output": "  acquired orders\n  working\n  released orders (clean)\n  acquired payments\n  released payments (RuntimeError)\ncaught: gateway down"
      },
      {
        "label": "Professional example — an async transaction",
        "code": "import asyncio\nfrom contextlib import asynccontextmanager\n\nclass DB:\n    def __init__(self):\n        self.rows = {\"omar\": 100, \"sara\": 50}\n        self.log = []\n\n    async def apply(self, who, delta):\n        await asyncio.sleep(0)\n        self.rows[who] += delta\n        self.log.append(f\"{who}{delta:+d}\")\n\n@asynccontextmanager\nasync def transaction(db):\n    \"\"\"asynccontextmanager writes __aenter__/__aexit__ from a generator.\"\"\"\n    snapshot = dict(db.rows)\n    print(\"BEGIN\")\n    try:\n        yield db\n    except Exception as e:\n        db.rows = snapshot\n        print(f\"ROLLBACK ({type(e).__name__}: {e})\")\n    else:\n        print(\"COMMIT\")\n\nasync def main():\n    db = DB()\n\n    async with transaction(db) as t:\n        await t.apply(\"omar\", -30)\n        await t.apply(\"sara\", +30)\n    print(\"after success:\", db.rows)\n\n    async with transaction(db) as t:\n        await t.apply(\"omar\", -500)\n        if t.rows[\"omar\"] < 0:\n            raise ValueError(\"insufficient funds\")\n    print(\"after failure:\", db.rows)\n\nasyncio.run(main())",
        "output": "BEGIN\nCOMMIT\nafter success: {'omar': 70, 'sara': 80}\nBEGIN\nROLLBACK (ValueError: insufficient funds)\nafter failure: {'omar': 70, 'sara': 80}"
      }
    ]
  },
  {
    "id": "await",
    "name": "__await__()",
    "tag": "Async Protocols",
    "stands": "make an object awaitable",
    "blurb": "Lets you write await obj on your own class, not just on coroutines.",
    "what": "__await__(self) returns an iterator. The await expression drives that iterator, and its final value becomes the result. Coroutines, Tasks and Futures are all awaitable because they implement it.",
    "why": "It lets a plain object stand in for an async result — a lazy request that only fires when awaited, a custom future, or an adapter that makes a third-party async primitive usable with await.",
    "how": "Implement def __await__(self) — note: not async def — and return an iterator, most easily by delegating with yield from some_coroutine().__await__().",
    "when": "Rarely. Write async def for normal work. Reach for __await__ when building an async library primitive, or when an object must be both usable directly and awaitable.",
    "mistakes": [
      "Writing async def __await__ — it must be a normal method that returns an iterator, not a coroutine function.",
      "Awaiting an object with no __await__ at all, which raises TypeError: object is not awaitable."
    ],
    "examples": [
      {
        "label": "Beginner example",
        "code": "import asyncio\n\nclass Answer:\n    def __init__(self, value):\n        self.value = value\n\n    def __await__(self):\n        async def work():\n            await asyncio.sleep(0)\n            return self.value\n        return work().__await__()\n\nasync def main():\n    result = await Answer(42)\n    print(\"awaited value:\", result)\n\n    class NotAwaitable:\n        pass\n\n    try:\n        await NotAwaitable()\n    except TypeError as e:\n        print(\"TypeError:\", e)\n\nasyncio.run(main())",
        "output": "awaited value: 42\nTypeError: object NotAwaitable can't be used in 'await' expression"
      },
      {
        "label": "Practical example — a lazy request",
        "code": "import asyncio\n\nclass Request:\n    \"\"\"Building it costs nothing; awaiting it does the work.\"\"\"\n    def __init__(self, url):\n        self.url = url\n        self.sent = False\n\n    def __repr__(self):\n        return f\"<Request {self.url} sent={self.sent}>\"\n\n    def __await__(self):\n        return self._send().__await__()\n\n    async def _send(self):\n        await asyncio.sleep(0.01)\n        self.sent = True\n        return f\"200 OK from {self.url}\"\n\nasync def main():\n    req = Request(\"/api/users\")\n    print(\"created :\", req)\n    print(\"nothing has happened yet\")\n\n    body = await req\n    print(\"awaited :\", body)\n    print(\"now     :\", req)\n\nasyncio.run(main())",
        "output": "created : <Request /api/users sent=False>\nnothing has happened yet\nawaited : 200 OK from /api/users\nnow     : <Request /api/users sent=True>"
      },
      {
        "label": "Professional example — awaiting many at once",
        "code": "import asyncio\n\nclass Job:\n    def __init__(self, name, seconds, result):\n        self.name, self.seconds, self.result = name, seconds, result\n\n    def __await__(self):\n        return self._run().__await__()\n\n    async def _run(self):\n        await asyncio.sleep(self.seconds)\n        return f\"{self.name}={self.result}\"\n\nasync def main():\n    jobs = [Job(\"fast\", 0.01, 1), Job(\"slow\", 0.03, 2), Job(\"mid\", 0.02, 3)]\n\n    # sequentially: one at a time\n    sequential = [await j for j in jobs]\n    print(\"sequential:\", sequential)\n\n    # concurrently: asyncio.gather accepts anything awaitable\n    fresh = [Job(\"fast\", 0.01, 1), Job(\"slow\", 0.03, 2), Job(\"mid\", 0.02, 3)]\n    together = await asyncio.gather(*fresh)\n    print(\"gathered  :\", together)\n    print(\"same results, but gather overlaps the waiting\")\n\nasyncio.run(main())",
        "output": "sequential: ['fast=1', 'slow=2', 'mid=3']\ngathered  : ['fast=1', 'slow=2', 'mid=3']\nsame results, but gather overlaps the waiting"
      }
    ]
  },
  {
    "id": "str-vs-repr",
    "name": "__str__ vs __repr__",
    "tag": "Important Distinction",
    "stands": "friendly text vs precise text",
    "blurb": "One is for the user reading the screen; the other is for the developer reading the debugger.",
    "what": "__str__ is the readable form aimed at end users; __repr__ is the unambiguous form aimed at developers. If __str__ is missing, Python falls back to __repr__ — but never the other way round.",
    "why": "The distinction decides what you see in a log file versus a REPL. Getting it backwards means either users read object addresses or developers debug prettified text that hides the real values.",
    "how": "Write __repr__ first, on every class, as something close to the code that would rebuild the object. Add __str__ only when the human-facing form should differ.",
    "when": "Always define __repr__. Define __str__ when your object appears in user-facing output: reports, CLI messages, templates.",
    "mistakes": [
      "Defining only __str__ and expecting lists of your objects to look nice — containers always use __repr__.",
      "Assuming print() and repr() are interchangeable: print uses __str__, the REPL and containers use __repr__."
    ],
    "examples": [
      {
        "label": "Beginner example — which one wins where",
        "code": "class Both:\n    def __str__(self):  return \"friendly text\"\n    def __repr__(self): return \"Both()\"\n\nb = Both()\nprint(\"print()      ->\", b)\nprint(\"str()        ->\", str(b))\nprint(\"repr()       ->\", repr(b))\nprint(\"f-string     ->\", f\"{b}\")\nprint(\"f-string !r  ->\", f\"{b!r}\")\nprint(\"inside a list->\", [b])\nprint(\"inside a dict->\", {\"key\": b})",
        "output": "print()      -> friendly text\nstr()        -> friendly text\nrepr()       -> Both()\nf-string     -> friendly text\nf-string !r  -> Both()\ninside a list-> [Both()]\ninside a dict-> {'key': Both()}"
      },
      {
        "label": "Practical example — only one defined",
        "code": "class OnlyStr:\n    def __str__(self): return \"pretty\"\n\nclass OnlyRepr:\n    def __repr__(self): return \"OnlyRepr()\"\n\nimport re\ndef mask(text):\n    return re.sub(r\"0x[0-9a-fA-F]+\", \"0x...\", text)\n\ns, r = OnlyStr(), OnlyRepr()\n\nprint(\"OnlyStr  print:\", s)\nprint(\"OnlyStr  repr :\", mask(repr(s)))\nprint(\"OnlyStr  list :\", mask(str([s])))\nprint()\nprint(\"OnlyRepr print:\", r)          # falls back to __repr__\nprint(\"OnlyRepr repr :\", repr(r))\nprint(\"OnlyRepr list :\", [r])\nprint()\nprint(\"__repr__ covers both jobs. __str__ covers only one.\")",
        "output": "OnlyStr  print: pretty\nOnlyStr  repr : <__main__.OnlyStr object at 0x...>\nOnlyStr  list : [<__main__.OnlyStr object at 0x...>]\n\nOnlyRepr print: OnlyRepr()\nOnlyRepr repr : OnlyRepr()\nOnlyRepr list : [OnlyRepr()]\n\n__repr__ covers both jobs. __str__ covers only one."
      },
      {
        "label": "Professional example — the same object, two audiences",
        "code": "from datetime import date\n\nclass Invoice:\n    def __init__(self, number, customer, cents, due):\n        self.number, self.customer, self.cents, self.due = number, customer, cents, due\n\n    def __repr__(self):\n        return (f\"Invoice(number={self.number!r}, customer={self.customer!r}, \"\n                f\"cents={self.cents!r}, due={self.due!r})\")\n\n    def __str__(self):\n        return f\"Invoice {self.number} for {self.customer}: {self.cents / 100:,.2f} USD, due {self.due:%d %b %Y}\"\n\ninv = Invoice(\"INV-0042\", \"Acme Ltd\", 129950, date(2026, 3, 14))\n\nprint(\"what the customer sees:\")\nprint(\"  \", inv)\nprint()\nprint(\"what the developer sees:\")\nprint(\"  \", repr(inv))\nprint()\nprint(\"a list of them in a debugger:\")\nprint(\"  \", [inv, Invoice(\"INV-0043\", \"Globex\", 5000, date(2026, 4, 1))])",
        "output": "what the customer sees:\n   Invoice INV-0042 for Acme Ltd: 1,299.50 USD, due 14 Mar 2026\n\nwhat the developer sees:\n   Invoice(number='INV-0042', customer='Acme Ltd', cents=129950, due=datetime.date(2026, 3, 14))\n\na list of them in a debugger:\n   [Invoice(number='INV-0042', customer='Acme Ltd', cents=129950, due=datetime.date(2026, 3, 14)), Invoice(number='INV-0043', customer='Globex', cents=5000, due=datetime.date(2026, 4, 1))]"
      }
    ]
  },
  {
    "id": "eq-vs-is",
    "name": "== vs is",
    "tag": "Important Distinction",
    "stands": "equal value vs same object",
    "blurb": "== asks 'do these have the same value?'; is asks 'are these the very same object?'",
    "what": "== calls __eq__ and compares values. is compares identity — whether two names point to the exact same object in memory — and can never be overridden.",
    "why": "Mixing them up produces bugs that pass every small test and fail in production, because Python caches small integers and short strings, so is accidentally works for them and then stops working for bigger values.",
    "how": "Use == for values. Use is only for singletons: is None, is True, is False, and comparing against a unique sentinel object you created.",
    "when": "Every value comparison is ==. Every 'is this literally that same object?' check is is — most commonly the None check.",
    "mistakes": [
      "Writing if x is 'admin' or if n is 1000 — it works for cached small values and silently fails for others.",
      "Writing if x == None instead of if x is None; the latter is faster, correct, and cannot be fooled by a custom __eq__."
    ],
    "examples": [
      {
        "label": "Beginner example — the caching trap",
        "code": "a = 256\nb = int(\"256\")            # built at run time, not folded by the compiler\nprint(\"256 : == ->\", a == b, \"| is ->\", a is b)\n\nc = 1000\nd = int(\"1000\")\nprint(\"1000: == ->\", c == d, \"| is ->\", c is d)\n\nx = [1, 2]\ny = [1, 2]\nz = x\nprint(\"list: == ->\", x == y, \"| is ->\", x is y)\nprint(\"same object:\", x is z)\nprint()\nprint(\"Small ints are cached, so 'is' seems to work - until it does not.\")",
        "output": "256 : == -> True | is -> True\n1000: == -> True | is -> False\nlist: == -> True | is -> False\nsame object: True\n\nSmall ints are cached, so 'is' seems to work - until it does not."
      },
      {
        "label": "Practical example — __eq__ vs identity",
        "code": "class Point:\n    def __init__(self, x, y): self.x, self.y = x, y\n    def __eq__(self, other): return (self.x, self.y) == (other.x, other.y)\n    def __hash__(self): return hash((self.x, self.y))\n\np1, p2 = Point(1, 2), Point(1, 2)\np3 = p1\n\nprint(\"p1 == p2 :\", p1 == p2, \"(same value)\")\nprint(\"p1 is p2 :\", p1 is p2, \"(different objects)\")\nprint(\"p1 is p3 :\", p1 is p3, \"(same object)\")\n\nprint()\nMISSING = object()                     # a unique sentinel\ndef get(data, key, default=MISSING):\n    if key in data:\n        return data[key]\n    if default is MISSING:             # 'is' is exactly right here\n        raise KeyError(key)\n    return default\n\ncfg = {\"host\": \"localhost\", \"port\": None}\nprint(\"port present but None:\", get(cfg, \"port\"))\nprint(\"with a default       :\", get(cfg, \"ghost\", \"fallback\"))\ntry:\n    get(cfg, \"ghost\")\nexcept KeyError as e:\n    print(\"no default           : KeyError\", e)",
        "output": "p1 == p2 : True (same value)\np1 is p2 : False (different objects)\np1 is p3 : True (same object)\n\nport present but None: None\nwith a default       : fallback\nno default           : KeyError 'ghost'"
      },
      {
        "label": "Professional example — why 'is None' is the rule",
        "code": "class Weird:\n    \"\"\"A class whose __eq__ says it equals everything.\"\"\"\n    def __eq__(self, other):\n        return True\n\nw = Weird()\n\nprint(\"w == None :\", w == None, \"  <- __eq__ lied\")\nprint(\"w is None :\", w is None, \"  <- identity cannot be faked\")\nprint()\n\ndef process(value=None):\n    if value == None:                  # WRONG: trusts __eq__\n        return \"treated as missing\"\n    return f\"processing {type(value).__name__}\"\n\ndef process_correct(value=None):\n    if value is None:                  # RIGHT: identity check\n        return \"treated as missing\"\n    return f\"processing {type(value).__name__}\"\n\nprint(\"== version :\", process(w))\nprint(\"is version :\", process_correct(w))\nprint()\nprint(\"Always write 'is None', 'is True', 'is False'.\")",
        "output": "w == None : True   <- __eq__ lied\nw is None : False   <- identity cannot be faked\n\n== version : treated as missing\nis version : processing Weird\n\nAlways write 'is None', 'is True', 'is False'."
      }
    ]
  },
  {
    "id": "new-vs-init",
    "name": "__new__ vs __init__",
    "tag": "Important Distinction",
    "stands": "creating vs initializing",
    "blurb": "__new__ makes the object; __init__ fills it in. Only one of them can return anything.",
    "what": "Calling MyClass(...) runs two steps: __new__(cls, ...) creates and returns the object, then __init__(self, ...) sets it up. __new__ is a static method receiving the class; __init__ is an instance method receiving the finished object.",
    "why": "Knowing which is which explains three common puzzles: why you cannot return a value from __init__, why subclassing str or tuple needs __new__, and why a singleton gets re-initialized on every call.",
    "how": "Use __init__ for everything normal. Use __new__ only when you must control what object comes back — and remember __init__ still runs on it if it is an instance of the class.",
    "when": "__init__: always. __new__: immutable subclasses, singletons, instance caching, and metaprogramming.",
    "mistakes": [
      "Trying to return a value from __init__ — Python raises TypeError: __init__() should return None.",
      "Building a singleton in __new__ and putting setup in __init__: __init__ re-runs on every call and wipes the shared state."
    ],
    "examples": [
      {
        "label": "Beginner example — the two-step call",
        "code": "class Demo:\n    def __new__(cls, *args):\n        print(\"  __new__  gets the CLASS   :\", cls.__name__)\n        obj = super().__new__(cls)\n        print(\"  __new__  returns the object\")\n        return obj\n\n    def __init__(self, label):\n        print(\"  __init__ gets the OBJECT  :\", type(self).__name__)\n        self.label = label\n\nprint(\"Demo('x') runs:\")\nd = Demo(\"x\")\nprint(\"result:\", d.label)\n\nclass Bad:\n    def __init__(self):\n        return 42\n\ntry:\n    Bad()\nexcept TypeError as e:\n    print(\"TypeError:\", e)",
        "output": "Demo('x') runs:\n  __new__  gets the CLASS   : Demo\n  __new__  returns the object\n  __init__ gets the OBJECT  : Demo\nresult: x\nTypeError: __init__() should return None, not 'int'"
      },
      {
        "label": "Practical example — the singleton trap",
        "code": "class Trap:\n    _instance = None\n    def __new__(cls):\n        if cls._instance is None:\n            cls._instance = super().__new__(cls)\n        return cls._instance\n    def __init__(self):\n        self.items = []            # runs EVERY time - wipes the shared list\n\nclass Correct:\n    _instance = None\n    def __new__(cls):\n        if cls._instance is None:\n            cls._instance = super().__new__(cls)\n            cls._instance.items = []   # runs ONCE\n        return cls._instance\n\na = Trap(); a.items.append(\"data\")\nb = Trap()\nprint(\"Trap    same object:\", a is b, \"| items:\", a.items)\n\nc = Correct(); c.items.append(\"data\")\nd = Correct()\nprint(\"Correct same object:\", c is d, \"| items:\", c.items)",
        "output": "Trap    same object: True | items: []\nCorrect same object: True | items: ['data']"
      },
      {
        "label": "Professional example — immutable types need __new__",
        "code": "class BadPositive(int):\n    \"\"\"__init__ is too late: the int value is already fixed.\"\"\"\n    def __init__(self, value):\n        self.value = abs(value)          # attribute set, but the int is unchanged\n\nclass Positive(int):\n    \"\"\"__new__ decides the value the int object is BORN with.\"\"\"\n    def __new__(cls, value):\n        return super().__new__(cls, abs(value))\n\nbad = BadPositive(-5)\ngood = Positive(-5)\n\nprint(\"BadPositive(-5) ->\", bad, \"| .value =\", bad.value)\nprint(\"Positive(-5)    ->\", good)\nprint(\"arithmetic on bad :\", bad + 1)\nprint(\"arithmetic on good:\", good + 1)\nprint()\n\nclass Tag(tuple):\n    def __new__(cls, *names):\n        return super().__new__(cls, sorted(set(n.lower() for n in names)))\n    def __repr__(self):\n        return f\"Tag{tuple(self)}\"\n\nt = Tag(\"Python\", \"OOP\", \"python\", \"Data\")\nprint(\"Tag:\", t, \"| len:\", len(t), \"| immutable:\", isinstance(t, tuple))",
        "output": "BadPositive(-5) -> -5 | .value = 5\nPositive(-5)    -> 5\narithmetic on bad : -4\narithmetic on good: 6\n\nTag: Tag('data', 'oop', 'python') | len: 3 | immutable: True"
      }
    ]
  },
  {
    "id": "getattr-vs-getattribute",
    "name": "__getattr__ vs __getattribute__",
    "tag": "Important Distinction",
    "stands": "fallback vs every access",
    "blurb": "__getattr__ runs only when lookup fails; __getattribute__ runs on every single access.",
    "what": "__getattribute__ is called for every obj.name. It performs the real lookup and, if that fails, calls __getattr__ as a last resort. So __getattr__ sees only the misses; __getattribute__ sees everything.",
    "why": "Choosing the wrong one is the difference between a cheap, safe hook and a slow one that recurses infinitely. Nearly every real use case wants __getattr__.",
    "how": "Use __getattr__ for defaults, proxies and lazy attributes. Use __getattribute__ only when you must intercept existing attributes too — and always delegate via object.__getattribute__.",
    "when": "__getattr__: almost always. __getattribute__: access logging, read-only views, security wrappers — and only when nothing simpler works.",
    "mistakes": [
      "Reaching for __getattribute__ when __getattr__ would do, paying a lookup cost on every attribute in the program.",
      "Using self.anything inside __getattribute__, which recurses. Inside __getattr__ it is also dangerous if the name is missing again."
    ],
    "examples": [
      {
        "label": "Beginner example — who fires, and when",
        "code": "class Both:\n    def __init__(self):\n        self.exists = \"real value\"\n\n    def __getattribute__(self, name):\n        print(f\"  __getattribute__({name!r})\")\n        return object.__getattribute__(self, name)\n\n    def __getattr__(self, name):\n        print(f\"  __getattr__({name!r})  <- only after the miss\")\n        return \"fallback\"\n\nb = Both()\nprint(\"b.exists  ->\", b.exists)\nprint()\nprint(\"b.missing ->\", b.missing)",
        "output": "  __getattribute__('exists')\nb.exists  -> real value\n\n  __getattribute__('missing')\n  __getattr__('missing')  <- only after the miss\nb.missing -> fallback"
      },
      {
        "label": "Practical example — the cost of each",
        "code": "class WithGetattr:\n    def __init__(self):\n        self.x = 1\n        self.hits = 0\n    def __getattr__(self, name):\n        object.__setattr__(self, \"hits\", self.__dict__[\"hits\"] + 1)\n        return None\n\nclass WithGetattribute:\n    def __init__(self):\n        object.__setattr__(self, \"x\", 1)\n        object.__setattr__(self, \"hits\", 0)\n    def __getattribute__(self, name):\n        d = object.__getattribute__(self, \"__dict__\")\n        if name != \"__dict__\":\n            d[\"hits\"] = d[\"hits\"] + 1\n        return object.__getattribute__(self, name)\n\na = WithGetattr()\nfor _ in range(5):\n    a.x                       # exists: hook never runs\na.nope                        # missing: hook runs once\nprint(\"__getattr__ fired     :\", a.__dict__[\"hits\"], \"time(s) for 6 accesses\")\n\nb = WithGetattribute()\nfor _ in range(5):\n    b.x\nprint(\"__getattribute__ fired:\", object.__getattribute__(b, \"__dict__\")[\"hits\"], \"times for 5 accesses\")",
        "output": "__getattr__ fired     : 1 time(s) for 6 accesses\n__getattribute__ fired: 5 times for 5 accesses"
      },
      {
        "label": "Professional example — picking the right hook",
        "code": "class LazyConfig:\n    \"\"\"__getattr__: loads a section the first time it is asked for.\"\"\"\n    def __init__(self, sections):\n        self._sections = sections\n        self.loads = 0\n\n    def __getattr__(self, name):\n        if name.startswith(\"_\"):\n            raise AttributeError(name)\n        if name not in self._sections:\n            raise AttributeError(f\"no section {name!r}\")\n        self.loads += 1\n        value = dict(self._sections[name])\n        setattr(self, name, value)          # cache it: __getattr__ never fires again\n        return value\n\ncfg = LazyConfig({\"db\": {\"host\": \"localhost\"}, \"cache\": {\"ttl\": 60}})\n\nprint(\"first  db access:\", cfg.db, \"| loads:\", cfg.loads)\nprint(\"second db access:\", cfg.db, \"| loads:\", cfg.loads, \"(cached)\")\nprint(\"cache access    :\", cfg.cache, \"| loads:\", cfg.loads)\n\ntry:\n    cfg.queue\nexcept AttributeError as e:\n    print(\"missing section :\", e)\n\nprint()\nprint(\"__getattr__ ran 2 times total, not once per attribute read.\")\nprint(\"__getattribute__ would have run on every single access above.\")",
        "output": "first  db access: {'host': 'localhost'} | loads: 1\nsecond db access: {'host': 'localhost'} | loads: 1 (cached)\ncache access    : {'ttl': 60} | loads: 2\nmissing section : no section 'queue'\n\n__getattr__ ran 2 times total, not once per attribute read.\n__getattribute__ would have run on every single access above."
      }
    ]
  },
  {
    "id": "iter-vs-getitem",
    "name": "__iter__ vs __getitem__",
    "tag": "Important Distinction",
    "stands": "the real protocol vs the old fallback",
    "blurb": "__getitem__ alone makes an object iterable — but only __iter__ does it properly.",
    "what": "Python's for loop first looks for __iter__. If it is missing but __getitem__ exists, Python falls back to the legacy protocol: it calls obj[0], obj[1], obj[2] … until IndexError. That fallback predates iterators and still works.",
    "why": "It explains a surprising behaviour — a class with only __getitem__ suddenly works in for loops — and a surprising failure: iter() succeeds but isinstance(obj, Iterable) is False, because the ABC checks for __iter__.",
    "how": "Define __iter__ for anything iterable. Define __getitem__ for indexing and slicing. Provide both when your object is a real sequence.",
    "when": "Rely on the fallback only for tiny throwaway classes. Anything that ships should define __iter__ explicitly.",
    "mistakes": [
      "Forgetting to raise IndexError at the end of __getitem__ — the fallback loop then runs forever.",
      "Assuming isinstance(obj, collections.abc.Iterable) is a reliable iterability test: it returns False for __getitem__-only objects that iterate perfectly well."
    ],
    "examples": [
      {
        "label": "Beginner example — the fallback in action",
        "code": "class OldStyle:\n    \"\"\"No __iter__ at all - but it still works in a for loop.\"\"\"\n    def __init__(self, items):\n        self.items = items\n\n    def __getitem__(self, i):\n        print(f\"    asked for index {i}\")\n        return self.items[i]          # raises IndexError at the end\n\nprint(\"for loop over OldStyle:\")\nfor value in OldStyle([\"a\", \"b\"]):\n    print(\"  got\", value)",
        "output": "for loop over OldStyle:\n    asked for index 0\n  got a\n    asked for index 1\n  got b\n    asked for index 2"
      },
      {
        "label": "Practical example — the infinite-loop trap",
        "code": "from collections.abc import Iterable\n\nclass Safe:\n    def __init__(self, items): self.items = items\n    def __getitem__(self, i): return self.items[i]      # list raises IndexError\n\nclass Endless:\n    def __getitem__(self, i):\n        return \"forever\"                                 # never raises: infinite\n\nprint(\"Safe    :\", list(Safe([1, 2, 3])))\n\ncount = 0\nfor value in Endless():\n    count += 1\n    if count >= 3:\n        print(\"Endless : stopped manually after\", count, \"items\")\n        break\n\nprint()\nprint(\"iter(Safe()) works        :\", iter(Safe([1])) is not None)\nprint(\"isinstance(Safe, Iterable):\", isinstance(Safe([1]), Iterable), \"  <- says False!\")",
        "output": "Safe    : [1, 2, 3]\nEndless : stopped manually after 3 items\n\niter(Safe()) works        : True\nisinstance(Safe, Iterable): False   <- says False!"
      },
      {
        "label": "Professional example — define both, on purpose",
        "code": "from collections.abc import Iterable, Sequence\n\nclass Proper:\n    def __init__(self, items):\n        self._items = list(items)\n\n    def __len__(self):\n        return len(self._items)\n\n    def __getitem__(self, key):\n        return self._items[key]        # indexing AND slicing\n\n    def __iter__(self):\n        return iter(self._items)       # the real protocol\n\n    def __repr__(self):\n        return f\"Proper({self._items})\"\n\np = Proper([10, 20, 30, 40])\n\nprint(\"indexing   :\", p[1])\nprint(\"slicing    :\", p[1:3])\nprint(\"iteration  :\", [x for x in p])\nprint(\"len        :\", len(p))\nprint(\"is Iterable:\", isinstance(p, Iterable))\n\nSequence.register(Proper)              # opt in to the richer ABC\nprint(\"is Sequence:\", isinstance(p, Sequence))\nprint()\nprint(\"__getitem__ gives indexing; __iter__ gives honest, declarable iteration.\")",
        "output": "indexing   : 20\nslicing    : [20, 30]\niteration  : [10, 20, 30, 40]\nlen        : 4\nis Iterable: True\nis Sequence: True\n\n__getitem__ gives indexing; __iter__ gives honest, declarable iteration."
      }
    ]
  },
  {
    "id": "eq-vs-hash",
    "name": "__eq__ and __hash__ together",
    "tag": "Important Distinction",
    "stands": "the equality/hash contract",
    "blurb": "Define one and you must think about the other — sets and dicts depend on both agreeing.",
    "what": "The contract is simple: if a == b then hash(a) must equal hash(b). Python enforces half of it for you — defining __eq__ without __hash__ sets __hash__ to None, making the class unhashable.",
    "why": "Sets and dicts find an object by hashing first and comparing second. If two equal objects hash differently, a dict can hold both as separate keys, and lookups miss objects that are sitting right there.",
    "how": "Derive both from the same tuple of fields: __eq__ compares it, __hash__ hashes it. Keep those fields immutable, or make the whole object immutable and let @dataclass(frozen=True) generate both.",
    "when": "Every value type that goes into a set, a dict key, or a cache. If the object is mutable and identity-based, define neither and inherit the defaults.",
    "mistakes": [
      "Hashing different fields than __eq__ compares, which breaks lookups in ways that look like random data loss.",
      "Adding __hash__ back to a mutable class just to silence the error, then mutating a hashed field and losing the object inside the set."
    ],
    "examples": [
      {
        "label": "Beginner example — Python blocks the unsafe half",
        "code": "class Default:\n    pass\n\nclass OnlyEq:\n    def __init__(self, v): self.v = v\n    def __eq__(self, other): return self.v == other.v\n\nclass Both:\n    def __init__(self, v): self.v = v\n    def __eq__(self, other): return self.v == other.v\n    def __hash__(self): return hash(self.v)\n\nprint(\"Default __hash__:\", Default.__hash__ is not None)\nprint(\"OnlyEq  __hash__:\", OnlyEq.__hash__)\nprint(\"Both    __hash__:\", Both.__hash__ is not None)\n\ntry:\n    {OnlyEq(1)}\nexcept TypeError as e:\n    print(\"TypeError:\", e)",
        "output": "Default __hash__: True\nOnlyEq  __hash__: None\nBoth    __hash__: True\nTypeError: unhashable type: 'OnlyEq'"
      },
      {
        "label": "Practical example — when the two disagree",
        "code": "class Wrong:\n    \"\"\"__eq__ uses (a, b) but __hash__ uses only a.\"\"\"\n    def __init__(self, a, b): self.a, self.b = a, b\n    def __repr__(self): return f\"Wrong({self.a},{self.b})\"\n    def __eq__(self, o): return (self.a, self.b) == (o.a, o.b)\n    def __hash__(self): return hash(self.a)\n\nclass Right:\n    def __init__(self, a, b): self.a, self.b = a, b\n    def __repr__(self): return f\"Right({self.a},{self.b})\"\n    def __eq__(self, o): return (self.a, self.b) == (o.a, o.b)\n    def __hash__(self): return hash((self.a, self.b))\n\n# Wrong is not broken - just slow: everything collides into one bucket\nwrong = {Wrong(1, i) for i in range(4)}\nright = {Right(1, i) for i in range(4)}\nprint(\"Wrong set size:\", len(wrong), \"| distinct hashes:\", len({hash(w) for w in wrong}))\nprint(\"Right set size:\", len(right), \"| distinct hashes:\", len({hash(r) for r in right}))\nprint(\"Both are correct; Wrong degrades every lookup to a linear scan.\")",
        "output": "Wrong set size: 4 | distinct hashes: 1\nRight set size: 4 | distinct hashes: 4\nBoth are correct; Wrong degrades every lookup to a linear scan."
      },
      {
        "label": "Professional example — the mutation bug, and the fix",
        "code": "from dataclasses import dataclass\n\nclass Mutable:\n    def __init__(self, code): self.code = code\n    def __repr__(self): return f\"Mutable({self.code!r})\"\n    def __eq__(self, o): return isinstance(o, Mutable) and self.code == o.code\n    def __hash__(self): return hash(self.code)\n\n@dataclass(frozen=True)\nclass Immutable:\n    code: str\n\nm = Mutable(\"AB\")\nprices = {m: 9.99}\nprint(\"before  -> look up an equal key:\", prices.get(Mutable(\"AB\")))\n\nm.code = \"XY\"              # the stored key's hash changes; the dict does not know\n\nprint(\"after   -> look up the new value:\", prices.get(Mutable(\"XY\")))\nprint(\"after   -> look up the old value:\", prices.get(Mutable(\"AB\")))\nprint(\"the entry is still in the dict  :\", list(prices))\nprint(\"...but no key can reach it any more - the classic silent bug\")\nprint()\n\ni = Immutable(\"AB\")\nfrozen_prices = {i: 9.99}\nprint(\"frozen lookup:\", frozen_prices.get(i))\ntry:\n    i.code = \"XY\"\nexcept Exception as e:\n    print(\"frozen guard :\", type(e).__name__, \"-\", e)\nprint(\"dataclass(frozen=True) generates __eq__ AND __hash__ from the same fields\")",
        "output": "before  -> look up an equal key: 9.99\nafter   -> look up the new value: None\nafter   -> look up the old value: None\nthe entry is still in the dict  : [Mutable('XY')]\n...but no key can reach it any more - the classic silent bug\n\nfrozen lookup: 9.99\nfrozen guard : FrozenInstanceError - cannot assign to field 'code'\ndataclass(frozen=True) generates __eq__ AND __hash__ from the same fields"
      }
    ]
  }
];
