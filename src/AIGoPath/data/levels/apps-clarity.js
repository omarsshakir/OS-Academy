/* ============================================================
   AlgoPath level data — Concept Clarity (Apps)
   ------------------------------------------------------------
   Concept Clarity for Application Development: a concept library, not a course.
   Every level is a short, SELF-CONTAINED example of exactly one
   idea, with nothing carried over from the level before it and
   nothing left dangling for the level after it. A learner who
   does not understand one concept can open that concept alone
   and read it, without working through anything numbered below.

   These levels are never locked (data/lesson-order.js lists this
   track in CLARITY_TRACKS). There is no `newLines` field on
   purpose: the UI's "new vs. old code" highlighting does not
   apply when nothing is ever old.

   46 levels, ids 3601-3646. Every codeExample runs on its
   own, top to bottom, on the standard library alone; `output` is
   the real, verified stdout of running that exact code.
   ============================================================ */

export default [

{
  id: 3601,
  title: "Module",
  category: "apps-clarity",
  tag: "Clarity 1 • Module",
  description: "A file with a name and a boundary, so code can be found and reused rather than repeated.",
  concepts: ["namespace", "import", "boundary"],
  codeExample: `import json, math, sys

print("json is a module:", json.__name__)
print("math.pi lives in its own namespace:", round(math.pi, 4))

# Two modules can define the same name without colliding.
print("json.dumps      :", json.dumps({"a": 1}))
print("has a 'dumps'?  :", hasattr(math, "dumps"))

top_level = [m for m in sys.modules if "." not in m]
print("\\ntop-level modules already loaded:", len(top_level) > 10)`,
  output: `json is a module: json
math.pi lives in its own namespace: 3.1416
json.dumps      : {"a": 1}
has a 'dumps'?  : False

top-level modules already loaded: True`,
  algorithmExplanation: "A module is the smallest unit of organisation: one file, one namespace, one set of related things. It gives every name an address, so two libraries can each have a function called dumps without either breaking the other, and it gives a reader somewhere to look. The discipline is about boundaries rather than files — a module that imports half the application is a file, not a module.",
  steps: [
    { line: 1, text: "Three modules, each its own namespace." },
    { line: 4, text: "Names are reached through the module that owns them." },
    { line: 8, text: "The same name in two modules never collides." },
    { line: 10, text: "A running program is a graph of modules." },
  ],
  challenge: {
    title: "Draw the Boundary",
    difficulty: "Beginner",
    description: "You have functions for parsing invoices, emailing them and storing them. How many modules, and what decides?",
    hint: "What would you want to change without touching the rest?"
  }
},

{
  id: 3602,
  title: "Package",
  category: "apps-clarity",
  tag: "Clarity 2 • Package",
  description: "A directory of modules with a shared name, so a growing codebase stays navigable.",
  concepts: ["directory", "dotted name", "structure"],
  codeExample: `import email.mime.text as mimetext
import xml.etree.ElementTree as elementtree

print("xml.etree.ElementTree :", elementtree.__name__)
print("email.mime.text       :", mimetext.__name__)
print("the package holding it:", elementtree.__name__.rsplit(".", 1)[0])

layout = """
billing/
    __init__.py       <- makes 'billing' importable as a package
    invoices.py       <- import billing.invoices
    tax.py            <- import billing.tax
    export/
        csv.py        <- import billing.export.csv
"""
print(layout)`,
  output: `xml.etree.ElementTree : xml.etree.ElementTree
email.mime.text       : email.mime.text
the package holding it: xml.etree

billing/
    __init__.py       <- makes 'billing' importable as a package
    invoices.py       <- import billing.invoices
    tax.py            <- import billing.tax
    export/
        csv.py        <- import billing.export.csv`,
  algorithmExplanation: "A package is a directory that behaves like a module, so related modules can share a prefix: billing.invoices, billing.tax, billing.export.csv. The dotted path is both an address and a statement about structure, which is why the layout is worth designing rather than growing by accident. Directories should follow the domain — billing, shipping, accounts — rather than the technical kind, which is how a project ends up with a models directory containing everything.",
  steps: [
    { line: 1, text: "Two packages from the standard library, each several levels deep." },
    { line: 6, text: "The dotted name is the path through the directories." },
    { line: 8, text: "A package is a directory with modules inside it." },
    { line: 16, text: "The structure of the directory is the structure of the code." },
  ],
  challenge: {
    title: "By Domain or By Kind?",
    difficulty: "Beginner",
    description: "Compare a layout with models/, views/, services/ against one with billing/, shipping/, accounts/. Which makes a feature change smaller?",
    hint: "Count how many directories one feature touches in each."
  }
},

{
  id: 3603,
  title: "Dependency",
  category: "apps-clarity",
  tag: "Clarity 3 • Dependency",
  description: "Code you did not write but your program cannot run without — an asset and a liability at once.",
  concepts: ["third party", "surface", "cost"],
  codeExample: `import sys

# Standard library: shipped with Python, versioned with it.
standard = ["json", "sqlite3", "hashlib", "pathlib"]
third_party = ["requests", "fastapi", "pandas"]

for name in standard:
    print(f"{name:<10} available without installing anything: {name in sys.stdlib_module_names}")

print("\\nthird-party packages must be installed, pinned and updated:")
for name in third_party:
    print(f"  {name:<10} not in the standard library: {name not in sys.stdlib_module_names}")`,
  output: `json       available without installing anything: True
sqlite3    available without installing anything: True
hashlib    available without installing anything: True
pathlib    available without installing anything: True

third-party packages must be installed, pinned and updated:
  requests   not in the standard library: True
  fastapi    not in the standard library: True
  pandas     not in the standard library: True`,
  algorithmExplanation: "Every dependency is code you are responsible for without having written it: its bugs are your bugs, its security advisories are your emergencies, and its next release is your migration. That is often a good trade — writing your own HTTP client is worse — but it is a trade. The questions worth asking before adding one are how much of it you will use, who maintains it, and what it would cost to remove.",
  steps: [
    { line: 4, text: "The standard library comes with the runtime." },
    { line: 8, text: "No install step, and one version to think about." },
    { line: 10, text: "Anything else has a lifecycle you now own." },
    { line: 12, text: "Each one is a separate thing to keep current." },
  ],
  challenge: {
    title: "Justify One",
    difficulty: "Beginner",
    description: "A package saves you thirty lines. Name three costs it adds over the next two years.",
    hint: "Updates, security advisories, and what happens when it stops being maintained."
  }
},

{
  id: 3604,
  title: "Version Pinning",
  category: "apps-clarity",
  tag: "Clarity 4 • Version Pinning",
  description: "Recording exact versions, so the build that worked yesterday still works tomorrow.",
  concepts: ["reproducible builds", "lock file", "ranges"],
  codeExample: `loose = {"requests": ">=2.0", "fastapi": "*"}
pinned = {"requests": "==2.31.0", "fastapi": "==0.110.1"}

def resolves_to(spec, available):
    if spec == "*" or spec.startswith(">="):
        return max(available)          # whatever is newest at install time
    return spec.removeprefix("==")

available = ["2.30.0", "2.31.0", "2.32.0"]
print("loose  requests ->", resolves_to(loose["requests"], available))
print("pinned requests ->", resolves_to(pinned["requests"], available))

print("\\na new release changes the loose build and not the pinned one")
print("same commit, different dependencies, different behaviour")`,
  output: `loose  requests -> 2.32.0
pinned requests -> 2.31.0

a new release changes the loose build and not the pinned one
same commit, different dependencies, different behaviour`,
  algorithmExplanation: "An unpinned dependency means the build depends on what day it is. That turns an upstream release into a surprise failure in your pipeline, and it makes a bug unreproducible because your machine and the server resolved different versions. Pinning exact versions in a lock file makes the build a function of the commit alone; updating then becomes a deliberate change with its own review rather than something that happens to you.",
  steps: [
    { line: 1, text: "A range accepts whatever is newest at install time." },
    { line: 2, text: "An exact version is the same on every machine." },
    { line: 10, text: "A release upstream silently changes this build." },
    { line: 13, text: "Reproducibility is the whole reason to pin." },
  ],
  challenge: {
    title: "Pinned and Stale",
    difficulty: "Intermediate",
    description: "Pinning makes builds reproducible and dependencies go out of date. How do you get both?",
    hint: "Automate the update as a proposed change rather than avoiding it."
  }
},

{
  id: 3605,
  title: "Virtual Environment",
  category: "apps-clarity",
  tag: "Clarity 5 • Virtual Environment",
  description: "A per-project set of installed packages, so two projects can need different versions of the same thing.",
  concepts: ["isolation", "per project", "activation"],
  codeExample: `import sys

print("running inside a virtual environment:", sys.prefix != sys.base_prefix)
print("the whole check is sys.prefix against sys.base_prefix")

projects = {
    "invoicing": {"requests": "2.28.0"},
    "reporting": {"requests": "2.31.0"},
}
for name, packages in projects.items():
    print(f"{name:<10} needs requests {packages['requests']}")

print("\\nwith one shared install, only one of these projects can run")
print("with an environment each, both do")`,
  output: `running inside a virtual environment: False
the whole check is sys.prefix against sys.base_prefix
invoicing  needs requests 2.28.0
reporting  needs requests 2.31.0

with one shared install, only one of these projects can run
with an environment each, both do`,
  algorithmExplanation: "Installing packages globally means every project shares one set of versions, so the moment two projects need different ones something breaks. A virtual environment gives each project its own directory of installed packages and its own interpreter path, which makes the conflict impossible. It also makes the dependency list honest: whatever is not installed in the environment is not available, so a missing entry fails immediately rather than on someone else's machine.",
  steps: [
    { line: 3, text: "Which Python is running decides which packages are visible." },
    { line: 4, text: "A prefix different from the base means an isolated environment." },
    { line: 6, text: "Two projects needing incompatible versions." },
    { line: 13, text: "Isolation is what makes both possible at once." },
  ],
  challenge: {
    title: "It Works on My Machine",
    difficulty: "Beginner",
    description: "A colleague's script fails on your laptop with ImportError. Name two causes, and which the environment fixes.",
    hint: "A missing package, or a different version of a present one."
  }
},

{
  id: 3606,
  title: "Configuration",
  category: "apps-clarity",
  tag: "Clarity 6 • Configuration",
  description: "The values that change between environments, kept out of the code that uses them.",
  concepts: ["environment", "defaults", "separation"],
  codeExample: `import os

def config(name, default=None, required=False):
    value = os.environ.get(name, default)
    if required and value is None:
        raise RuntimeError(f"{name} is required and was not set")
    return value

os.environ["DATABASE_URL"] = "postgres://localhost/dev"

print("database :", config("DATABASE_URL", required=True))
print("log level:", config("LOG_LEVEL", default="INFO"))
print("page size:", int(config("PAGE_SIZE", default="50")))

try:
    config("PAYMENT_KEY", required=True)
except RuntimeError as error:
    print("\\nstartup check:", error)`,
  output: `database : postgres://localhost/dev
log level: INFO
page size: 50

startup check: PAYMENT_KEY is required and was not set`,
  algorithmExplanation: "Configuration is everything that differs between a laptop, a staging server and production: database addresses, log levels, feature switches, credentials. Keeping it out of the code means one build can be deployed anywhere, and validating it at startup means a missing value stops the process immediately instead of failing on the first request that needs it. Sensible defaults belong in the code; secrets never do.",
  steps: [
    { line: 3, text: "One place that reads configuration, with defaults." },
    { line: 12, text: "A default keeps the common case simple." },
    { line: 16, text: "A required value that is absent." },
    { line: 18, text: "Failing at startup beats failing on the first request." },
  ],
  challenge: {
    title: "Three Buckets",
    difficulty: "Beginner",
    description: "Sort these: database URL, tax rate, retry count, API secret, timezone. Which are config, which are code, which are data?",
    hint: "Ask whether it differs by environment, by deployment, or not at all."
  }
},

{
  id: 3607,
  title: "Entry Point",
  category: "apps-clarity",
  tag: "Clarity 7 • Entry Point",
  description: "The one place a program starts, kept separate from the code that does the work.",
  concepts: ["main", "importable", "side effects"],
  codeExample: `def add_tax(amount, rate=0.15):
    return round(amount * (1 + rate), 2)

def main():
    print("running as a program")
    print("120 with tax ->", add_tax(120))

# Only runs when executed directly, not when imported.
print("__name__ is:", __name__)
if __name__ == "__main__":
    main()
else:
    print("imported as a module -- main() was not called")`,
  output: `__name__ is: __main__
running as a program
120 with tax -> 138.0`,
  algorithmExplanation: "Code at the top level of a file runs on import, which means importing a module to reuse one function can start a server, open a database or print a banner. Putting the program's start inside a main function and guarding it makes the file two things at once: a program when run and a library when imported. That separation is also what makes the logic testable, since a test can import add_tax without triggering anything else.",
  steps: [
    { line: 1, text: "The work, importable on its own." },
    { line: 4, text: "The program, gathered in one function." },
    { line: 9, text: "Python sets this to __main__ only for the file being run." },
    { line: 10, text: "The guard that separates running from importing." },
  ],
  challenge: {
    title: "Import the Side Effect",
    difficulty: "Beginner",
    description: "A module connects to a database at the top level. What happens when a test imports it, and what would you change?",
    hint: "Move the connection into a function the caller invokes."
  }
},

{
  id: 3608,
  title: "Command-Line Interface",
  category: "apps-clarity",
  tag: "Clarity 8 • Command-Line Interface",
  description: "Declaring the arguments a tool accepts, so it validates, documents and explains itself.",
  concepts: ["arguments", "validation", "help"],
  codeExample: `import argparse, contextlib, io

parser = argparse.ArgumentParser(prog="report", description="Build a sales report.")
parser.add_argument("month", help="month to report, as YYYY-MM")
parser.add_argument("--format", choices=["csv", "json"], default="csv")
parser.add_argument("--limit", type=int, default=100)

args = parser.parse_args(["2026-03", "--format", "json"])
print("parsed:", vars(args))

with contextlib.redirect_stderr(io.StringIO()) as captured:
    with contextlib.suppress(SystemExit):
        parser.parse_args(["2026-03", "--format", "pdf"])
print("\\nrejected automatically:", captured.getvalue().strip().splitlines()[-1])`,
  output: `parsed: {'month': '2026-03', 'format': 'json', 'limit': 100}

rejected automatically: report: error: argument --format: invalid choice: 'pdf' (choose from 'csv', 'json')`,
  algorithmExplanation: "Reading sys.argv by hand means writing your own validation, your own type conversion and your own help text, and getting all three slightly wrong. A declarative parser states what the tool accepts once and derives the rest: unknown options are rejected, types are converted, invalid choices produce a clear message, and --help is written for you. The declaration is also the documentation, so it cannot drift from the behaviour.",
  steps: [
    { line: 4, text: "A required positional argument, with its own help text." },
    { line: 5, text: "Allowed values declared, not checked by hand." },
    { line: 8, text: "Parsing returns typed, validated values." },
    { line: 13, text: "An invalid choice is refused without any code of yours." },
  ],
  challenge: {
    title: "Add a Flag",
    difficulty: "Intermediate",
    description: "Add a --dry-run flag that is true when present. Which argparse action does that, and why is a flag not a choice?",
    hint: "Its presence is the value."
  }
},

{
  id: 3609,
  title: "Layers",
  category: "apps-clarity",
  tag: "Clarity 9 • Layers",
  description: "Separating what the application does from how it talks and where it stores, so each can change alone.",
  concepts: ["separation", "direction", "dependency rule"],
  codeExample: `# Storage layer: knows about rows, nothing about business rules.
class Repository:
    def __init__(self):
        self.rows = {1: {"id": 1, "balance": 100}}
    def get(self, account_id):
        return self.rows.get(account_id)

# Domain layer: knows the rules, nothing about storage or HTTP.
def can_withdraw(account, amount):
    return account is not None and amount <= account["balance"]

# Interface layer: knows about requests, nothing about the rules.
def handle(repository, account_id, amount):
    account = repository.get(account_id)
    return (200, "ok") if can_withdraw(account, amount) else (400, "refused")

repo = Repository()
for account_id, amount in [(1, 50), (1, 500), (9, 10)]:
    print(f"account {account_id}, withdraw {amount:>3} -> {handle(repo, account_id, amount)}")`,
  output: `account 1, withdraw  50 -> (200, 'ok')
account 1, withdraw 500 -> (400, 'refused')
account 9, withdraw  10 -> (400, 'refused')`,
  algorithmExplanation: "Layering is a rule about which direction knowledge flows. The interface layer knows about requests and calls the domain; the domain knows the rules and calls storage through an interface; storage knows about rows and knows nothing above it. Kept honestly, it means the rule can be tested without a web server or a database, and the storage can be replaced without touching the rule. Broken — a rule that formats an HTTP response — the layers exist only in the directory names.",
  steps: [
    { line: 2, text: "Storage knows about rows and nothing else." },
    { line: 9, text: "The rule, testable with a plain dictionary." },
    { line: 13, text: "The interface translates between requests and the rule." },
    { line: 18, text: "A missing account is handled by the rule, not by the handler." },
  ],
  challenge: {
    title: "Find the Leak",
    difficulty: "Intermediate",
    description: "If can_withdraw returned an HTTP 400, which layer would it be in? What would that break?",
    hint: "You could no longer use the rule from a scheduled job or a command-line tool."
  }
},

{
  id: 3610,
  title: "Dependency Injection",
  category: "apps-clarity",
  tag: "Clarity 10 • Dependency Injection",
  description: "Passing collaborators in instead of creating them inside, which is what makes code testable.",
  concepts: ["inversion", "substitution", "testing"],
  codeExample: `class RealClock:
    def now(self):
        return "the actual current time"

class FixedClock:
    def __init__(self, value):
        self.value = value
    def now(self):
        return self.value

def greeting(clock):
    hour = 9 if clock.now().startswith("2026-03-01T09") else 20
    return "Good morning" if hour < 12 else "Good evening"

print("with a fixed morning clock:", greeting(FixedClock("2026-03-01T09:15")))
print("with a fixed evening clock:", greeting(FixedClock("2026-03-01T20:15")))
print("\\nthe real clock would make this test pass only before noon:", RealClock().now())`,
  output: `with a fixed morning clock: Good morning
with a fixed evening clock: Good evening

the real clock would make this test pass only before noon: the actual current time`,
  algorithmExplanation: "Code that constructs its own collaborators — opening a connection, calling now(), instantiating a client — cannot be exercised without them. Taking them as parameters lets the caller decide, so a test can pass a fixed clock, an in-memory store or a fake payment client. The design benefit outlives the testing one: anything that can be substituted in a test can be substituted in production, which is how a second storage backend gets added without a rewrite.",
  steps: [
    { line: 5, text: "A substitute that behaves like the real thing." },
    { line: 11, text: "The function asks for a clock instead of finding one." },
    { line: 15, text: "Both branches are reachable, at any time of day." },
    { line: 17, text: "Without injection the test depends on when it runs." },
  ],
  challenge: {
    title: "Three Hidden Dependencies",
    difficulty: "Intermediate",
    description: "Name three things code commonly creates internally that make it hard to test.",
    hint: "The clock, randomness, and anything that opens a connection."
  }
},

{
  id: 3611,
  title: "Interface",
  category: "apps-clarity",
  tag: "Clarity 11 • Interface",
  description: "An agreed set of methods, so a caller can work with anything that provides them.",
  concepts: ["contract", "substitution", "duck typing"],
  codeExample: `class MemoryStore:
    def __init__(self):
        self.data = {}
    def save(self, key, value):
        self.data[key] = value
    def load(self, key):
        return self.data.get(key)

class LoggingStore:
    def __init__(self, inner):
        self.inner = inner
        self.log = []
    def save(self, key, value):
        self.log.append(f"save {key}")
        self.inner.save(key, value)
    def load(self, key):
        self.log.append(f"load {key}")
        return self.inner.load(key)

def run(store):
    store.save("a", 1)
    return store.load("a")

wrapped = LoggingStore(MemoryStore())
print("result:", run(wrapped), " log:", wrapped.log)`,
  output: `result: 1  log: ['save a', 'load a']`,
  algorithmExplanation: "An interface is the set of methods a caller relies on, whether or not the language makes you declare it. Anything providing save and load can be handed to run: an in-memory store for tests, a database-backed one in production, a wrapper that adds logging or retries around either. The wrapper here changes nothing about the caller, which is the point — the contract is small enough that several things can honour it.",
  steps: [
    { line: 1, text: "One implementation of save and load." },
    { line: 9, text: "Another, which wraps the first and adds behaviour." },
    { line: 20, text: "The caller depends on the two methods, not on a class." },
    { line: 25, text: "The wrapper is invisible to the caller and still did its job." },
  ],
  challenge: {
    title: "Add Retries",
    difficulty: "Intermediate",
    description: "Write a wrapper that retries save once on failure. What must be true of save for that to be safe?",
    hint: "Repeating it must not do the work twice — see Idempotency."
  }
},

{
  id: 3612,
  title: "Serialisation",
  category: "apps-clarity",
  tag: "Clarity 12 • Serialisation",
  description: "Turning objects into bytes that can be stored or sent, and back again.",
  concepts: ["encoding", "round trip", "type loss"],
  codeExample: `import json
from datetime import date

record = {"id": 7, "name": "Omar", "tags": ["a", "b"], "active": True, "score": None}
text = json.dumps(record)
print("serialised  :", text)
print("round trip  :", json.loads(text) == record)

try:
    json.dumps({"when": date(2026, 3, 9)})
except TypeError as error:
    print("\\nnot every type survives:", error)
print("so dates are written as text:", json.dumps({"when": date(2026, 3, 9).isoformat()}))`,
  output: `serialised  : {"id": 7, "name": "Omar", "tags": ["a", "b"], "active": true, "score": null}
round trip  : True

not every type survives: Object of type date is not JSON serializable
so dates are written as text: {"when": "2026-03-09"}`,
  algorithmExplanation: "Serialisation converts in-memory objects into a form that can cross a boundary — a file, a socket, a queue — and deserialisation converts them back. The important property is the round trip, and the usual trouble is that the format supports fewer types than the language: JSON has no date, no decimal and no set, so those must be represented as something it does have and reconstructed on the way in. Choose the representation deliberately, because whatever you pick becomes part of the contract.",
  steps: [
    { line: 5, text: "The object becomes a string of bytes." },
    { line: 7, text: "Deserialising returns an equal object." },
    { line: 10, text: "The format has no notion of a date." },
    { line: 13, text: "A convention is chosen, and becomes part of the contract." },
  ],
  challenge: {
    title: "Lossy Round Trip",
    difficulty: "Beginner",
    description: "Serialise a Python set and a tuple to JSON and back. What comes out, and what would you do about it?",
    hint: "Both become lists, and the difference is not recoverable from the JSON alone."
  }
},

{
  id: 3613,
  title: "Schema",
  category: "apps-clarity",
  tag: "Clarity 13 • Schema",
  description: "A declared shape for data, checked at the boundary so bad records never enter the system.",
  concepts: ["declaration", "validation", "contract"],
  codeExample: `SCHEMA = {
    "id":     (int,  True),
    "email":  (str,  True),
    "age":    (int,  False),
}

def validate(record):
    problems = []
    for field, (kind, required) in SCHEMA.items():
        if field not in record:
            if required:
                problems.append(f"{field} is required")
            continue
        if not isinstance(record[field], kind):
            problems.append(f"{field} must be {kind.__name__}")
    extra = set(record) - set(SCHEMA)
    return problems + [f"unexpected field: {f}" for f in sorted(extra)]

for record in [{"id": 1, "email": "a@b.c"}, {"id": "1", "nickname": "x"}]:
    print(record, "->", validate(record) or "ok")`,
  output: `{'id': 1, 'email': 'a@b.c'} -> ok
{'id': '1', 'nickname': 'x'} -> ['id must be int', 'email is required', 'unexpected field: nickname']`,
  algorithmExplanation: "A schema says what a record must contain, what types those fields have and which are optional. Checking it at the boundary — on arrival from a request, a file or a queue — means every layer beneath can assume the shape rather than defending against it. Rejecting unexpected fields as well as missing ones is worth the strictness, because a silently ignored field is usually a rename nobody noticed.",
  steps: [
    { line: 1, text: "The shape, declared once in one place." },
    { line: 14, text: "A string where an integer belongs is caught here." },
    { line: 16, text: "Unexpected fields are reported, not ignored." },
    { line: 19, text: "One record passes, one fails with three reasons." },
  ],
  challenge: {
    title: "Add a Field",
    difficulty: "Intermediate",
    description: "You add an optional 'country' field. What breaks for old clients, and what would break if it were required?",
    hint: "Optional additions are backward compatible; required ones are not."
  }
},

{
  id: 3614,
  title: "Migration",
  category: "apps-clarity",
  tag: "Clarity 14 • Migration",
  description: "A recorded, ordered change to the database shape, applied once and never edited.",
  concepts: ["ordered steps", "applied once", "history"],
  codeExample: `import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE applied (name TEXT PRIMARY KEY)")

MIGRATIONS = [
    ("001_create_users", "CREATE TABLE users (id INTEGER PRIMARY KEY, email TEXT)"),
    ("002_add_country",  "ALTER TABLE users ADD COLUMN country TEXT"),
]

def migrate():
    done = {row[0] for row in db.execute("SELECT name FROM applied")}
    for name, statement in MIGRATIONS:
        if name in done:
            print(f"{name}: already applied, skipped")
            continue
        db.execute(statement)
        db.execute("INSERT INTO applied VALUES (?)", (name,))
        print(f"{name}: applied")

migrate()
print("--- running again ---")
migrate()`,
  output: `001_create_users: applied
002_add_country: applied
--- running again ---
001_create_users: already applied, skipped
002_add_country: already applied, skipped`,
  algorithmExplanation: "The database shape has to change as the application does, and doing it by hand means every environment drifts. A migration is a numbered, immutable step recorded once it has run, so applying them is idempotent and the schema becomes a function of the migration list. Never edit an applied migration — write another one — because the edited version will never run anywhere it has already been applied.",
  steps: [
    { line: 4, text: "A record of what has already run." },
    { line: 6, text: "Ordered steps, each with a stable name." },
    { line: 14, text: "Already-applied steps are skipped, so rerunning is safe." },
    { line: 22, text: "The second run applies nothing and fails nothing." },
  ],
  challenge: {
    title: "Undo One",
    difficulty: "Intermediate",
    description: "A migration dropped a column and production needs it back. Why is editing that migration the wrong fix?",
    hint: "It has already run; only a new migration can change anything now."
  }
},

{
  id: 3615,
  title: "Transaction",
  category: "apps-clarity",
  tag: "Clarity 15 • Transaction",
  description: "A group of changes that all happen or none do, so a failure halfway leaves nothing half-done.",
  concepts: ["atomicity", "rollback", "commit"],
  codeExample: `import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE accounts (name TEXT PRIMARY KEY, balance INTEGER)")
db.executemany("INSERT INTO accounts VALUES (?, ?)", [("omar", 100), ("sara", 50)])
db.commit()

def transfer(amount, fail_midway):
    try:
        db.execute("UPDATE accounts SET balance = balance - ? WHERE name = 'omar'", (amount,))
        if fail_midway:
            raise RuntimeError("network died before the credit")
        db.execute("UPDATE accounts SET balance = balance + ? WHERE name = 'sara'", (amount,))
        db.commit()
    except RuntimeError as error:
        db.rollback()
        print("rolled back:", error)

transfer(30, fail_midway=True)
print("after the failure:", db.execute("SELECT * FROM accounts").fetchall())
transfer(30, fail_midway=False)
print("after the success:", db.execute("SELECT * FROM accounts").fetchall())`,
  output: `rolled back: network died before the credit
after the failure: [('omar', 100), ('sara', 50)]
after the success: [('omar', 70), ('sara', 80)]`,
  algorithmExplanation: "Some operations only make sense as a unit: money leaving one account and arriving in another, an order and its line items, a user and their default settings. A transaction makes that unit atomic — every change is applied at commit, and a rollback discards all of them. The rule that follows is practical: keep transactions short, and never hold one open across a network call you do not control.",
  steps: [
    { line: 10, text: "The first half of the change." },
    { line: 12, text: "A failure after the debit and before the credit." },
    { line: 16, text: "Rollback discards the debit as well." },
    { line: 20, text: "Balances are untouched: no money disappeared." },
  ],
  challenge: {
    title: "Outside the Transaction",
    difficulty: "Intermediate",
    description: "Where should an email confirming the transfer be sent — inside or after the transaction? What goes wrong the other way?",
    hint: "One risks emailing about a rolled-back transfer; the other risks a transfer with no email."
  }
},

{
  id: 3616,
  title: "Index",
  category: "apps-clarity",
  tag: "Clarity 16 • Index",
  description: "A lookup structure that turns scanning every row into going straight to it, paid for on every write.",
  concepts: ["lookup", "scan", "trade-off"],
  codeExample: `rows = [{"id": i, "email": f"user{i}@example.com"} for i in range(1, 10_001)]

def scan(email):
    checked = 0
    for row in rows:
        checked += 1
        if row["email"] == email:
            return row["id"], checked
    return None, checked

by_email = {row["email"]: row["id"] for row in rows}

target = "user9999@example.com"
found, checked = scan(target)
print(f"scan   : found id {found} after checking {checked} rows")
print(f"indexed: found id {by_email[target]} after checking 1")
print("\\ncost: the index must be updated on every insert, update and delete")`,
  output: `scan   : found id 9999 after checking 9999 rows
indexed: found id 9999 after checking 1

cost: the index must be updated on every insert, update and delete`,
  algorithmExplanation: "Without an index the database examines every row to answer a query, which is fine at a thousand rows and ruinous at ten million. An index is a separate sorted structure that makes lookups on one column immediate. It is not free: it consumes space and every write has to update it too, so indexing every column makes reads fast and writes slow. Index what you actually filter and join on, and measure rather than guess.",
  steps: [
    { line: 3, text: "Without an index, every row has to be examined." },
    { line: 11, text: "The index: a lookup built once, keyed by the search column." },
    { line: 15, text: "Ten thousand comparisons for one answer." },
    { line: 17, text: "Faster reads, slower writes, more storage." },
  ],
  challenge: {
    title: "Which Columns?",
    difficulty: "Intermediate",
    description: "A table is filtered by status and sorted by created_at. Which index helps, and would two separate ones do the same job?",
    hint: "The order of columns in a composite index matters."
  }
},

{
  id: 3617,
  title: "Client and Server",
  category: "apps-clarity",
  tag: "Clarity 17 • Client and Server",
  description: "One side asks, the other answers, and neither shares memory with the other.",
  concepts: ["request", "response", "separation"],
  codeExample: `server_state = {"counter": 0}

def server(request):
    if request["path"] == "/increment":
        server_state["counter"] += 1
        return {"status": 200, "body": {"counter": server_state["counter"]}}
    return {"status": 404, "body": {"error": "not found"}}

for path in ("/increment", "/increment", "/unknown"):
    request = {"method": "GET", "path": path}
    response = server(request)
    print(f"{path:<12} -> {response['status']} {response['body']}")

print("\\nthe client holds no state; everything it knows arrived in a response")`,
  output: `/increment   -> 200 {'counter': 1}
/increment   -> 200 {'counter': 2}
/unknown     -> 404 {'error': 'not found'}

the client holds no state; everything it knows arrived in a response`,
  algorithmExplanation: "A client sends a request and receives a response, and that is the whole relationship. The two sides run in different processes, usually on different machines, and share nothing: the client cannot read the server's variables and the server forgets the client the moment it replies. Every other concept in this area — status codes, sessions, idempotency, timeouts — exists because that gap is real and sometimes unreliable.",
  steps: [
    { line: 1, text: "State lives on the server, not in the client." },
    { line: 3, text: "A request in, a response out, and nothing shared." },
    { line: 11, text: "Each request is answered independently." },
    { line: 14, text: "The client's picture of the world is whatever it was last told." },
  ],
  challenge: {
    title: "Two Clients",
    difficulty: "Beginner",
    description: "A second client calls /increment. What does the first client see, and when does it find out?",
    hint: "Only on its next request, which is why stale views exist."
  }
},

{
  id: 3618,
  title: "HTTP Methods",
  category: "apps-clarity",
  tag: "Clarity 18 • HTTP Methods",
  description: "GET, POST, PUT, PATCH and DELETE state what a request intends, and the intent has consequences.",
  concepts: ["verbs", "safety", "intent"],
  codeExample: `methods = {
    "GET":    ("read only",      "safe, cacheable, repeatable"),
    "POST":   ("create or act",  "not safe, not repeatable"),
    "PUT":    ("replace whole",  "not safe, repeatable"),
    "PATCH":  ("change part",    "not safe, usually not repeatable"),
    "DELETE": ("remove",         "not safe, repeatable"),
}
for method, (meaning, properties) in methods.items():
    print(f"{method:<7} {meaning:<15} {properties}")

print("\\nsending the same DELETE twice leaves the same state")
print("sending the same POST twice usually creates two things")`,
  output: `GET     read only       safe, cacheable, repeatable
POST    create or act   not safe, not repeatable
PUT     replace whole   not safe, repeatable
PATCH   change part     not safe, usually not repeatable
DELETE  remove          not safe, repeatable

sending the same DELETE twice leaves the same state
sending the same POST twice usually creates two things`,
  algorithmExplanation: "The method is a promise about what the request does. GET must not change anything, which is what lets browsers, proxies and crawlers repeat it freely — a GET that deletes a record will eventually be triggered by something that was only looking. PUT and DELETE are repeatable: doing them twice leaves the same state as doing them once. POST is not, which is why duplicate submissions are a real problem and idempotency keys exist.",
  steps: [
    { line: 1, text: "Five verbs, each promising something different." },
    { line: 2, text: "Safe means it changes nothing, so anything may repeat it." },
    { line: 8, text: "The properties are what callers and proxies rely on." },
    { line: 12, text: "Which is the reason for the next two concepts." },
  ],
  challenge: {
    title: "Pick the Verb",
    difficulty: "Beginner",
    description: "Choose methods for: fetch an order, cancel it, change only its address, replace it entirely.",
    hint: "One of these is genuinely ambiguous — say which and why."
  }
},

{
  id: 3619,
  title: "Status Codes",
  category: "apps-clarity",
  tag: "Clarity 19 • Status Codes",
  description: "A three-digit answer to 'what happened', where the first digit says who to blame.",
  concepts: ["classes", "client error", "server error"],
  codeExample: `codes = {
    200: "OK -- here is the thing",
    201: "Created -- and here is where it lives",
    400: "Bad Request -- you sent something invalid",
    401: "Unauthorized -- we do not know who you are",
    403: "Forbidden -- we know, and you may not",
    404: "Not Found -- no such thing",
    409: "Conflict -- it clashes with the current state",
    500: "Internal Server Error -- we broke",
}
for code, meaning in codes.items():
    who = {2: "success", 4: "caller's fault", 5: "server's fault"}[code // 100]
    print(f"{code}  {who:<15} {meaning}")`,
  output: `200  success         OK -- here is the thing
201  success         Created -- and here is where it lives
400  caller's fault  Bad Request -- you sent something invalid
401  caller's fault  Unauthorized -- we do not know who you are
403  caller's fault  Forbidden -- we know, and you may not
404  caller's fault  Not Found -- no such thing
409  caller's fault  Conflict -- it clashes with the current state
500  server's fault  Internal Server Error -- we broke`,
  algorithmExplanation: "The first digit classifies the outcome: 2xx worked, 4xx means the caller sent something wrong and retrying unchanged will not help, 5xx means the server failed and retrying might. That distinction is what lets a client decide automatically whether to retry, and it is why returning 200 with an error message in the body breaks every caller's error handling. 401 and 403 are the pair most often confused: one means unidentified, the other means identified and not permitted.",
  steps: [
    { line: 1, text: "Eight codes covering nearly every ordinary case." },
    { line: 5, text: "Unidentified, so authenticating may help." },
    { line: 6, text: "Identified and refused, so authenticating again will not." },
    { line: 12, text: "The first digit decides whether a retry is worth attempting." },
  ],
  challenge: {
    title: "Choose Three",
    difficulty: "Beginner",
    description: "Which code for: a missing required field, a duplicate email on signup, a database that is down?",
    hint: "One is 4xx and specific, one is 4xx and about conflict, one is 5xx."
  }
},

{
  id: 3620,
  title: "REST Resources",
  category: "apps-clarity",
  tag: "Clarity 20 • REST Resources",
  description: "Naming things rather than actions, so the verb carries the operation and the path carries the noun.",
  concepts: ["nouns", "collections", "uniformity"],
  codeExample: `rpc_style = ["/getOrder?id=7", "/createOrder", "/deleteOrder?id=7", "/updateOrderAddress"]
rest_style = [
    ("GET",    "/orders/7",         "fetch one order"),
    ("POST",   "/orders",           "create an order in the collection"),
    ("DELETE", "/orders/7",         "remove that order"),
    ("PATCH",  "/orders/7",         "change part of it"),
    ("GET",    "/orders/7/items",   "the items belonging to it"),
]
print("action in the path:", rpc_style)

collection, item = "/orders", "/orders/7"
print("\\nnoun in the path, action in the method:")
for method, path, meaning in rest_style:
    print(f"  {method:<7} {path:<18} {meaning}")
print("\\nnesting expresses a relationship:", item + "/items")`,
  output: `action in the path: ['/getOrder?id=7', '/createOrder', '/deleteOrder?id=7', '/updateOrderAddress']

noun in the path, action in the method:
  GET     /orders/7          fetch one order
  POST    /orders            create an order in the collection
  DELETE  /orders/7          remove that order
  PATCH   /orders/7          change part of it
  GET     /orders/7/items    the items belonging to it

nesting expresses a relationship: /orders/7/items`,
  algorithmExplanation: "A resource-oriented design puts the thing in the path and the operation in the method, which keeps the vocabulary small: a collection, an item within it, and sub-collections beneath that. The payoff is uniformity — a caller who has used one endpoint can guess the rest — and the cost is that operations which are not naturally a noun, like 'send the invoice by email', need a judgement call. Consistency matters more than purity.",
  steps: [
    { line: 1, text: "Four paths, four vocabularies to learn." },
    { line: 11, text: "A collection and an item within it: the whole vocabulary." },
    { line: 15, text: "Nesting expresses the relationship." },
    { line: 13, text: "One noun, five operations, nothing new to memorise." },
  ],
  challenge: {
    title: "The Awkward One",
    difficulty: "Intermediate",
    description: "Design an endpoint for 'resend the confirmation email for order 7'. What makes it awkward, and what would you choose?",
    hint: "It is an action, not a noun — decide whether to invent a sub-resource."
  }
},

{
  id: 3621,
  title: "Request Validation",
  category: "apps-clarity",
  tag: "Clarity 21 • Request Validation",
  description: "Refusing malformed input at the edge, with a message that says exactly what was wrong.",
  concepts: ["edge", "error message", "400"],
  codeExample: `def create_order(payload):
    errors = {}
    if not isinstance(payload.get("quantity"), int):
        errors["quantity"] = "must be an integer"
    elif payload["quantity"] < 1:
        errors["quantity"] = "must be at least 1"
    if not payload.get("sku"):
        errors["sku"] = "is required"
    if errors:
        return 400, {"errors": errors}
    return 201, {"id": 7, "sku": payload["sku"], "quantity": payload["quantity"]}

for payload in [{"sku": "MUG-1", "quantity": 2},
                {"sku": "MUG-1", "quantity": 0},
                {"quantity": "two"}]:
    print(payload, "->", create_order(payload))`,
  output: `{'sku': 'MUG-1', 'quantity': 2} -> (201, {'id': 7, 'sku': 'MUG-1', 'quantity': 2})
{'sku': 'MUG-1', 'quantity': 0} -> (400, {'errors': {'quantity': 'must be at least 1'}})
{'quantity': 'two'} -> (400, {'errors': {'quantity': 'must be an integer', 'sku': 'is required'}})`,
  algorithmExplanation: "Validation belongs at the boundary, before anything is written, so the rest of the application can assume a well-formed request. Two things make the difference between a usable API and a frustrating one: reporting every problem at once rather than one per round trip, and naming the field rather than saying 'invalid input'. The status code matters too — a malformed request is a 400, and returning 500 for it sends the caller looking in the wrong place.",
  steps: [
    { line: 3, text: "Type first: a string is not a quantity." },
    { line: 7, text: "Every field is checked, not just the first failure." },
    { line: 10, text: "A 400 with the field names is actionable." },
    { line: 13, text: "Three requests: one valid, two rejected for different reasons." },
  ],
  challenge: {
    title: "Two Round Trips",
    difficulty: "Intermediate",
    description: "A caller fixes one error and resubmits, only to be told about the next. How does collecting all errors change their day?",
    hint: "One round trip instead of one per mistake."
  }
},

{
  id: 3622,
  title: "Pagination",
  category: "apps-clarity",
  tag: "Clarity 22 • Pagination",
  description: "Returning results in pages, because a collection that fits today will not fit next year.",
  concepts: ["limit", "cursor", "stability"],
  codeExample: `items = [f"item-{i}" for i in range(1, 12)]

def page(after=None, limit=4):
    start = 0 if after is None else items.index(after) + 1
    window = items[start:start + limit]
    next_cursor = window[-1] if start + limit < len(items) else None
    return {"data": window, "next": next_cursor}

cursor, seen = None, 0
while True:
    result = page(cursor)
    seen += len(result["data"])
    print(f"page: {result['data']}  next: {result['next']}")
    cursor = result["next"]
    if cursor is None:
        break
print("total seen:", seen)`,
  output: `page: ['item-1', 'item-2', 'item-3', 'item-4']  next: item-4
page: ['item-5', 'item-6', 'item-7', 'item-8']  next: item-8
page: ['item-9', 'item-10', 'item-11']  next: None
total seen: 11`,
  algorithmExplanation: "An endpoint that returns everything works until the collection grows, and then it times out for exactly the customers who matter most. Pagination bounds the response, and the choice of mechanism matters: offset-based paging is simple and skips or repeats rows when the data changes underneath, while cursor-based paging anchors to the last item seen and stays correct. Always return the cursor rather than asking the caller to construct it.",
  steps: [
    { line: 3, text: "Each call returns a bounded window." },
    { line: 6, text: "The cursor is the last item seen, not a row number." },
    { line: 11, text: "The caller follows the cursor it was given." },
    { line: 15, text: "A null cursor is how the end is signalled." },
  ],
  challenge: {
    title: "Rows Move",
    difficulty: "Intermediate",
    description: "Someone deletes item-2 while a client is paging with offsets. Which row does the client skip, and why is a cursor immune?",
    hint: "An offset counts positions; a cursor names a row."
  }
},

{
  id: 3623,
  title: "Idempotency",
  category: "apps-clarity",
  tag: "Clarity 23 • Idempotency",
  description: "An operation that can be repeated safely, which is the only way to retry over an unreliable network.",
  concepts: ["repeat safely", "keys", "retry"],
  codeExample: `charges = {}
seen_keys = {}

def charge(amount, key=None):
    if key is not None and key in seen_keys:
        return "already processed", seen_keys[key]
    charge_id = len(charges) + 1
    charges[charge_id] = amount
    if key is not None:
        seen_keys[key] = charge_id
    return "charged", charge_id

print(charge(100))                       # client retries after a timeout
print(charge(100))
print("charges recorded:", charges)

charges.clear(); seen_keys.clear()
print("\\nwith an idempotency key:")
print(charge(100, key="abc-123"))
print(charge(100, key="abc-123"))
print("charges recorded:", charges)`,
  output: `('charged', 1)
('charged', 2)
charges recorded: {1: 100, 2: 100}

with an idempotency key:
('charged', 1)
('already processed', 1)
charges recorded: {1: 100}`,
  algorithmExplanation: "A response that never arrives is indistinguishable from a request that never arrived, so a client with a timeout has to choose between retrying and possibly charging twice, or not retrying and possibly not charging at all. An idempotency key resolves it: the client generates one per intent, the server records it with the result, and a repeat returns the original outcome instead of doing the work again. This is why payment APIs require the header.",
  steps: [
    { line: 4, text: "Without a key, every call is a new charge." },
    { line: 13, text: "A timeout is not a failure — the work may have happened." },
    { line: 5, text: "A recorded key makes the repeat a lookup." },
    { line: 19, text: "Two identical calls, one charge." },
  ],
  challenge: {
    title: "Who Generates It?",
    difficulty: "Advanced",
    description: "Should the client or the server produce the idempotency key? What breaks if the server does?",
    hint: "The key has to survive the client's retry, so it must exist before the first attempt."
  }
},

{
  id: 3624,
  title: "Timeout",
  category: "apps-clarity",
  tag: "Clarity 24 • Timeout",
  description: "A deadline on waiting, because a call with no limit turns one slow service into an outage everywhere.",
  concepts: ["deadline", "resource exhaustion", "budget"],
  codeExample: `POOL = 4                      # concurrent requests this service can hold
slow_calls = [30, 30, 30, 30, 30, 30]     # a dependency that has stalled

def worker_seconds(timeout):
    # A worker is held for the whole call, or until the deadline cuts it off.
    return sum(call if timeout is None else min(call, timeout) for call in slow_calls)

for label, timeout in [("no timeout", None), ("2s timeout", 2)]:
    held = worker_seconds(timeout)
    print(f"{label:<11} {held:>3} worker-seconds -> pool of {POOL} busy for {held / POOL:.0f}s")

print("\\nwithout a deadline the whole pool is blocked for most of a minute")
print("and every unrelated request waits behind it")`,
  output: `no timeout  180 worker-seconds -> pool of 4 busy for 45s
2s timeout   12 worker-seconds -> pool of 4 busy for 3s

without a deadline the whole pool is blocked for most of a minute
and every unrelated request waits behind it`,
  algorithmExplanation: "Every outgoing call needs a deadline. Without one, a dependency that becomes slow rather than failing will hold your workers indefinitely, and requests that had nothing to do with it start queueing — which is how one degraded service takes down four. The timeout should be shorter than your own caller's, so that failing fast leaves them time to react, and it belongs on every network call including database queries.",
  steps: [
    { line: 1, text: "A finite number of workers." },
    { line: 6, text: "A deadline caps how long any one call can hold a worker." },
    { line: 8, text: "Six slow calls against a pool of four." },
    { line: 9, text: "With a deadline the same six calls cost fifteen times less." },
  ],
  challenge: {
    title: "Pick a Number",
    difficulty: "Intermediate",
    description: "Your caller times out after 3 seconds. What deadline do you set on your own dependency, and why not 3?",
    hint: "Leave yourself time to respond with something."
  }
},

{
  id: 3625,
  title: "Retry with Backoff",
  category: "apps-clarity",
  tag: "Clarity 25 • Retry with Backoff",
  description: "Trying again after a growing delay, so a struggling service is not finished off by its own clients.",
  concepts: ["backoff", "jitter", "thundering herd"],
  codeExample: `def delays(attempts, base=0.5, factor=2):
    return [round(base * factor ** n, 2) for n in range(attempts)]

print("immediate retries :", [0] * 5, "-- five hits in an instant")
print("exponential backoff:", delays(5))

clients = 100
print(f"\\n{clients} clients retrying at the same instant: {clients} simultaneous requests")
print("with jitter, each waits a random fraction of its delay, spreading the load")
print("retry only on 5xx and timeouts -- a 400 will fail identically forever")`,
  output: `immediate retries : [0, 0, 0, 0, 0] -- five hits in an instant
exponential backoff: [0.5, 1.0, 2.0, 4.0, 8.0]

100 clients retrying at the same instant: 100 simultaneous requests
with jitter, each waits a random fraction of its delay, spreading the load
retry only on 5xx and timeouts -- a 400 will fail identically forever`,
  algorithmExplanation: "Retrying immediately turns a transient failure into a flood, and every client retrying on the same schedule produces a synchronised wave that arrives exactly when the service is trying to recover. Exponential backoff spreads attempts out over time, jitter spreads them across clients, and a cap keeps the delay bounded. Just as important is what not to retry: a 4xx will fail the same way forever, and retrying a non-idempotent POST can double the work.",
  steps: [
    { line: 1, text: "Each attempt waits longer than the last." },
    { line: 5, text: "Half a second, then one, two, four, eight." },
    { line: 8, text: "Synchronised clients arrive as one wave." },
    { line: 10, text: "What you retry matters as much as when." },
  ],
  challenge: {
    title: "Bound It",
    difficulty: "Advanced",
    description: "Add a maximum delay and a maximum number of attempts. What should happen after the last one?",
    hint: "Giving up is a decision that needs its own handling, not an exception nobody catches."
  }
},

{
  id: 3626,
  title: "Caching",
  category: "apps-clarity",
  tag: "Clarity 26 • Caching",
  description: "Keeping an answer so the work is not repeated, and accepting that it may go out of date.",
  concepts: ["hit and miss", "staleness", "invalidation"],
  codeExample: `calls = {"count": 0}

def expensive(key):
    calls["count"] += 1
    return f"value-for-{key}"

cache = {}
def cached(key):
    if key in cache:
        return cache[key], "hit"
    value = expensive(key)
    cache[key] = value
    return value, "miss"

for key in ("a", "a", "b", "a", "b"):
    value, kind = cached(key)
    print(f"{key} -> {value:<14} {kind}")

print("\\nexpensive() ran", calls["count"], "times for 5 requests")`,
  output: `a -> value-for-a    miss
a -> value-for-a    hit
b -> value-for-b    miss
a -> value-for-a    hit
b -> value-for-b    hit

expensive() ran 2 times for 5 requests`,
  algorithmExplanation: "A cache trades freshness for speed. The arithmetic is usually overwhelming — five requests, two computations — and the difficulty is never the storing but the invalidating: how long may an answer be wrong, and what event should throw it away. Start by deciding the acceptable staleness for that particular data, because a cache with no expiry and no invalidation eventually serves an answer nobody can explain.",
  steps: [
    { line: 3, text: "The work you are trying to avoid repeating." },
    { line: 9, text: "A hit returns the stored answer and does no work." },
    { line: 15, text: "Five requests over two distinct keys." },
    { line: 19, text: "Two computations instead of five." },
  ],
  challenge: {
    title: "How Stale?",
    difficulty: "Intermediate",
    description: "Give an acceptable staleness for: a currency rate, a user's display name, an account balance.",
    hint: "One of them should probably not be cached at all."
  }
},

{
  id: 3627,
  title: "Rate Limits",
  category: "apps-clarity",
  tag: "Clarity 27 • Rate Limits",
  description: "Capping how much one caller may consume, so no single client can starve the rest.",
  concepts: ["quota", "fairness", "429"],
  codeExample: `LIMIT, WINDOW = 3, 60
used = {}

def handle(client, minute):
    key = (client, minute)
    used[key] = used.get(key, 0) + 1
    if used[key] > LIMIT:
        return 429, f"rate limited, retry after {WINDOW}s"
    return 200, f"request {used[key]} of {LIMIT}"

traffic = [("noisy", 1), ("noisy", 1), ("noisy", 1), ("noisy", 1), ("quiet", 1)]
for client, minute in traffic:
    status, message = handle(client, minute)
    print(f"{client:<6} -> {status} {message}")`,
  output: `noisy  -> 200 request 1 of 3
noisy  -> 200 request 2 of 3
noisy  -> 200 request 3 of 3
noisy  -> 429 rate limited, retry after 60s
quiet  -> 200 request 1 of 3`,
  algorithmExplanation: "Without limits, one misbehaving client — a runaway loop, an aggressive integration, a scraper — consumes the capacity everyone else needs. A per-caller quota keeps the failure contained to whoever caused it, which is both fairer and easier to diagnose. Return 429 rather than a generic error, and include a retry-after value, because a well-behaved client can then back off correctly instead of guessing.",
  steps: [
    { line: 1, text: "A budget per caller, and the window it refills over." },
    { line: 7, text: "The fourth request from the noisy client is refused." },
    { line: 11, text: "One heavy client and one light one." },
    { line: 12, text: "The quiet client is unaffected, which is the point." },
  ],
  challenge: {
    title: "Limit By What?",
    difficulty: "Intermediate",
    description: "Per API key, per IP address, or per account? Give a case where each is the wrong choice.",
    hint: "Think about shared offices, rotating addresses, and a single key used by many users."
  }
},

{
  id: 3628,
  title: "Health Check",
  category: "apps-clarity",
  tag: "Clarity 28 • Health Check",
  description: "An endpoint that says whether this instance should receive traffic, and means it.",
  concepts: ["liveness", "readiness", "dependencies"],
  codeExample: `state = {"started": True, "database": False, "queue": True}

def liveness():
    return (200, "alive") if state["started"] else (500, "dead")

def readiness():
    failing = [name for name in ("database", "queue") if not state[name]]
    if failing:
        return 503, f"not ready: {', '.join(failing)}"
    return 200, "ready"

print("liveness :", liveness())
print("readiness:", readiness())
state["database"] = True
print("after the database reconnects:", readiness())`,
  output: `liveness : (200, 'alive')
readiness: (503, 'not ready: database')
after the database reconnects: (200, 'ready')`,
  algorithmExplanation: "Two different questions get confused into one endpoint. Liveness asks whether the process should be restarted; readiness asks whether it should receive traffic right now. A service whose database has gone is alive and not ready — restarting it will not help and removing it from the load balancer will. A health check that returns 200 unconditionally is worse than none, because it makes the orchestrator confident about an instance that cannot serve anything.",
  steps: [
    { line: 3, text: "Is the process itself functioning?" },
    { line: 6, text: "Can it actually serve a request right now?" },
    { line: 7, text: "Readiness depends on what the service needs." },
    { line: 15, text: "Readiness recovers on its own; no restart was needed." },
  ],
  challenge: {
    title: "Cascading Checks",
    difficulty: "Intermediate",
    description: "Your readiness check calls three downstream services' health endpoints. What happens when one of them is slow?",
    hint: "You have just made their latency your readiness."
  }
},

{
  id: 3629,
  title: "Structured Logging",
  category: "apps-clarity",
  tag: "Clarity 29 • Structured Logging",
  description: "Logging fields rather than sentences, so logs can be searched and counted instead of read.",
  concepts: ["fields", "correlation", "levels"],
  codeExample: `import json, logging, sys

logging.basicConfig(stream=sys.stdout, level=logging.INFO, format="%(message)s")

def log(level, event, **fields):
    logging.log(level, json.dumps({"event": event, **fields}))

log(logging.INFO, "order.created", order_id=7, user="omar", request_id="r-91")
log(logging.WARNING, "payment.retry", order_id=7, attempt=2, request_id="r-91")
log(logging.ERROR, "payment.failed", order_id=7, reason="card_declined", request_id="r-91")

print("\\nunstructured equivalent:")
print("Order 7 created for omar, then payment retried, then it failed")`,
  output: `{"event": "order.created", "order_id": 7, "user": "omar", "request_id": "r-91"}
{"event": "payment.retry", "order_id": 7, "attempt": 2, "request_id": "r-91"}
{"event": "payment.failed", "order_id": 7, "reason": "card_declined", "request_id": "r-91"}

unstructured equivalent:
Order 7 created for omar, then payment retried, then it failed`,
  algorithmExplanation: "A log line written as prose can be read by a person and not much else. Structured fields let you count how many payments failed, filter to one order, or follow a single request across services by its correlation id — none of which is possible when the same facts are embedded in a sentence. Use levels honestly, include an identifier that ties related lines together, and never log secrets or personal data you would not want in a search index.",
  steps: [
    { line: 5, text: "An event name plus fields, not a sentence." },
    { line: 8, text: "The request id is what ties the three lines together." },
    { line: 10, text: "A machine-readable reason, not prose." },
    { line: 12, text: "The same facts, unsearchable and uncountable." },
  ],
  challenge: {
    title: "Answer a Question",
    difficulty: "Intermediate",
    description: "How many orders failed for card_declined yesterday? Answer it from each format and compare the effort.",
    hint: "One is a filter and a count; the other is reading."
  }
},

{
  id: 3630,
  title: "Error Handling",
  category: "apps-clarity",
  tag: "Clarity 30 • Error Handling",
  description: "Catching what you can actually do something about, and letting the rest travel.",
  concepts: ["specific exceptions", "context", "swallowing"],
  codeExample: `def parse_port(value):
    try:
        port = int(value)
    except ValueError:
        raise ValueError(f"port must be a number, got {value!r}") from None
    if not 1 <= port <= 65535:
        raise ValueError(f"port must be 1-65535, got {port}")
    return port

for value in ("8080", "http", "99999"):
    try:
        print(f"{value!r:<9} -> {parse_port(value)}")
    except ValueError as error:
        print(f"{value!r:<9} -> rejected: {error}")

def swallow(value):
    try:
        return int(value)
    except Exception:
        return None                     # every failure now looks identical

print("\\nswallowed:", swallow("http"), swallow(None))`,
  output: `'8080'    -> 8080
'http'    -> rejected: port must be a number, got 'http'
'99999'   -> rejected: port must be 1-65535, got 99999

swallowed: None None`,
  algorithmExplanation: "A bare except catches everything, including the bugs you needed to see, and turning every failure into None means the caller cannot tell a bad input from a broken dependency. Catch the specific exception you know how to handle, add the context the caller lacks — which value, which field — and let anything else propagate. An error that reaches the top with a clear message is far more useful than one quietly converted into a wrong answer.",
  steps: [
    { line: 4, text: "One specific failure, handled deliberately." },
    { line: 5, text: "The message names the value that was wrong." },
    { line: 6, text: "A valid integer can still be an invalid port." },
    { line: 19, text: "This catches typos and outages alike, and reports neither." },
  ],
  challenge: {
    title: "Three Failures",
    difficulty: "Intermediate",
    description: "A function reads a config file. Which failures would you catch, and which should reach the caller?",
    hint: "A missing optional file is different from a permission error."
  }
},

{
  id: 3631,
  title: "Graceful Degradation",
  category: "apps-clarity",
  tag: "Clarity 31 • Graceful Degradation",
  description: "Serving something useful when a non-essential part fails, instead of failing the whole request.",
  concepts: ["essential", "optional", "fallback"],
  codeExample: `def render(product_ok, reviews_ok, recommendations_ok):
    if not product_ok:
        return 500, "cannot show a product page without the product"
    page = ["product details"]
    page.append("reviews" if reviews_ok else "reviews unavailable right now")
    if recommendations_ok:
        page.append("you might also like...")
    return 200, " | ".join(page)

scenarios = [(True, True, True), (True, False, True),
             (True, False, False), (False, True, True)]
for scenario in scenarios:
    print(scenario, "->", render(*scenario))`,
  output: `(True, True, True) -> (200, 'product details | reviews | you might also like...')
(True, False, True) -> (200, 'product details | reviews unavailable right now | you might also like...')
(True, False, False) -> (200, 'product details | reviews unavailable right now')
(False, True, True) -> (500, 'cannot show a product page without the product')`,
  algorithmExplanation: "Not every dependency is essential to every request. A product page without its recommendations is still a product page; without the product itself it is nothing. Deciding in advance which parts are required and which are decoration turns a total outage into a slightly reduced experience — and makes the failure visible to the user in a way that is honest, rather than an empty section that looks like a bug.",
  steps: [
    { line: 2, text: "The one dependency the page genuinely cannot do without." },
    { line: 5, text: "A missing optional part is stated, not hidden." },
    { line: 6, text: "Pure decoration: omitted silently when unavailable." },
    { line: 12, text: "Three of the four scenarios still serve a useful page." },
  ],
  challenge: {
    title: "Classify the Parts",
    difficulty: "Advanced",
    description: "For a checkout page, mark each as essential or optional: price, stock level, delivery estimate, related products.",
    hint: "One of them is arguably either, depending on what you are willing to promise."
  }
},

{
  id: 3632,
  title: "Unit Test",
  category: "apps-clarity",
  tag: "Clarity 32 • Unit Test",
  description: "A small check that one piece of code does what it claims, run automatically every time.",
  concepts: ["assertion", "isolation", "regression"],
  codeExample: `import io, unittest

def split_bill(total, people):
    if people < 1:
        raise ValueError("need at least one person")
    return round(total / people, 2)

class TestSplitBill(unittest.TestCase):
    def test_divides_evenly(self):
        self.assertEqual(split_bill(100, 4), 25.0)
    def test_rounds_to_cents(self):
        self.assertEqual(split_bill(100, 3), 33.33)
    def test_rejects_zero_people(self):
        with self.assertRaises(ValueError):
            split_bill(100, 0)

names = unittest.TestLoader().getTestCaseNames(TestSplitBill)
suite = unittest.TestLoader().loadTestsFromTestCase(TestSplitBill)
result = unittest.TextTestRunner(stream=io.StringIO(), verbosity=0).run(suite)
print("tests:", names)
print("run:", result.testsRun, " failures:", len(result.failures))`,
  output: `tests: ['test_divides_evenly', 'test_rejects_zero_people', 'test_rounds_to_cents']
run: 3  failures: 0`,
  algorithmExplanation: "A unit test states an expectation about one function and fails loudly when that expectation stops holding. Its real value is not finding bugs today but catching the ones introduced next year by someone who did not know the rule existed. Good tests name a behaviour rather than a function, cover the edges as well as the happy path, and run fast enough that nobody is tempted to skip them.",
  steps: [
    { line: 3, text: "The behaviour under test, including its error case." },
    { line: 9, text: "One expectation per test, named for the behaviour." },
    { line: 14, text: "The failure path is part of the contract too." },
    { line: 19, text: "Three checks, run automatically, in milliseconds." },
  ],
  challenge: {
    title: "Find the Gap",
    difficulty: "Beginner",
    description: "What input would break split_bill in a way none of these tests catches?",
    hint: "Consider a negative total, or a total that cannot be split evenly into cents."
  }
},

{
  id: 3633,
  title: "Test Fixture",
  category: "apps-clarity",
  tag: "Clarity 33 • Test Fixture",
  description: "The known starting state a test needs, created fresh for each test and torn down afterwards.",
  concepts: ["setup", "teardown", "independence"],
  codeExample: `import io, unittest

class TestBasket(unittest.TestCase):
    def setUp(self):
        self.basket = ["mug"]           # fresh for every test
    def test_add(self):
        self.basket.append("pen")
        self.assertEqual(len(self.basket), 2)
    def test_starts_with_one(self):
        self.assertEqual(self.basket, ["mug"])

shared = ["mug"]                        # the mistake: state shared between tests
def bad_test_add():
    shared.append("pen")
    return len(shared)

suite = unittest.TestLoader().loadTestsFromTestCase(TestBasket)
result = unittest.TextTestRunner(stream=io.StringIO(), verbosity=0).run(suite)
print("isolated tests -> run:", result.testsRun, "failures:", len(result.failures))
print("shared state   -> first call:", bad_test_add(), " second call:", bad_test_add())`,
  output: `isolated tests -> run: 2 failures: 0
shared state   -> first call: 2  second call: 3`,
  algorithmExplanation: "Tests that share mutable state pass or fail depending on the order they run in, which makes a failure impossible to reproduce and a green suite meaningless. A fixture builds the world each test needs from scratch and tears it down afterwards, so every test starts from the same place. The same applies to databases and files: a test that leaves rows behind is a test that will eventually break a different one.",
  steps: [
    { line: 4, text: "Runs before each test, so nothing carries over." },
    { line: 9, text: "This passes regardless of what the other test did." },
    { line: 12, text: "One list, mutated by everything that touches it." },
    { line: 20, text: "The same call, two different answers — order now decides the result." },
  ],
  challenge: {
    title: "Order Dependence",
    difficulty: "Intermediate",
    description: "How would you detect that a suite depends on test order without reading any of it?",
    hint: "Run it in a different order and see whether it still passes."
  }
},

{
  id: 3634,
  title: "Test Double",
  category: "apps-clarity",
  tag: "Clarity 34 • Test Double",
  description: "A stand-in for a real collaborator, so a test can run without the network, the clock or the bank.",
  concepts: ["stub", "fake", "spy"],
  codeExample: `class SpyMailer:
    def __init__(self):
        self.sent = []
    def send(self, to, subject):
        self.sent.append((to, subject))
        return True

class FailingMailer:
    def send(self, to, subject):
        raise ConnectionError("mail server unreachable")

def confirm_order(mailer, email):
    try:
        mailer.send(email, "Your order is confirmed")
        return "confirmed and notified"
    except ConnectionError:
        return "confirmed, notification queued"

spy = SpyMailer()
print(confirm_order(spy, "omar@example.com"), "| sent:", spy.sent)
print(confirm_order(FailingMailer(), "omar@example.com"))`,
  output: `confirmed and notified | sent: [('omar@example.com', 'Your order is confirmed')]
confirmed, notification queued`,
  algorithmExplanation: "A test double replaces something real with something controllable. A stub returns a canned answer, a fake is a working but simplified implementation, and a spy records what it was asked to do so the test can assert on it. The decisive advantage is the failure path: making a real mail server unreachable on demand is hard, and a double that raises on command makes that branch as easy to test as the happy one.",
  steps: [
    { line: 1, text: "A double that records the calls it receives." },
    { line: 8, text: "A double whose whole purpose is to fail." },
    { line: 12, text: "The code under test cannot tell the difference." },
    { line: 21, text: "The error branch is exercised without breaking anything real." },
  ],
  challenge: {
    title: "Too Many Doubles",
    difficulty: "Intermediate",
    description: "A test replaces every collaborator with a double and passes. What is it actually verifying?",
    hint: "At some point the test only checks that the mocks were configured as written."
  }
},

{
  id: 3635,
  title: "Integration Test",
  category: "apps-clarity",
  tag: "Clarity 35 • Integration Test",
  description: "Checking that two real pieces work together, which unit tests by construction cannot.",
  concepts: ["seams", "real dependencies", "cost"],
  codeExample: `import io, sqlite3, unittest

def save_user(db, email):
    db.execute("INSERT INTO users (email) VALUES (?)", (email,))
    return db.execute("SELECT id, email FROM users WHERE email = ?", (email,)).fetchone()

class TestSaveUser(unittest.TestCase):
    def setUp(self):
        self.db = sqlite3.connect(":memory:")     # a real database, in memory
        self.db.execute("CREATE TABLE users (id INTEGER PRIMARY KEY, email TEXT UNIQUE)")
    def test_saves_and_reads_back(self):
        self.assertEqual(save_user(self.db, "a@b.c"), (1, "a@b.c"))
    def test_rejects_duplicate(self):
        save_user(self.db, "a@b.c")
        with self.assertRaises(sqlite3.IntegrityError):
            save_user(self.db, "a@b.c")

suite = unittest.TestLoader().loadTestsFromTestCase(TestSaveUser)
result = unittest.TextTestRunner(stream=io.StringIO(), verbosity=0).run(suite)
print("run:", result.testsRun, " failures:", len(result.failures), " errors:", len(result.errors))`,
  output: `run: 2  failures: 0  errors: 0`,
  algorithmExplanation: "Unit tests replace the database, so they cannot discover that the unique constraint is missing, the column is the wrong type or the query has a typo. An integration test uses the real thing and checks the seam between the code and its dependency. They are slower and need setup, so the usual shape is many fast unit tests and a smaller number of integration tests over the places where two systems actually meet.",
  steps: [
    { line: 9, text: "A real database engine, created per test." },
    { line: 10, text: "The schema is part of what is being tested." },
    { line: 13, text: "A constraint no unit test could have verified." },
    { line: 15, text: "The database enforces the rule, and the test proves it." },
  ],
  challenge: {
    title: "Which Layer?",
    difficulty: "Intermediate",
    description: "Where would you catch each of these: a wrong tax calculation, a missing index, a broken foreign key?",
    hint: "Only one of the three is visible without a real database."
  }
},

{
  id: 3636,
  title: "Test Coverage",
  category: "apps-clarity",
  tag: "Clarity 36 • Test Coverage",
  description: "The share of lines a test suite executes, which is a useful floor and a terrible target.",
  concepts: ["lines executed", "branches", "false confidence"],
  codeExample: `def discount(total, member):
    if member:
        total = total * 0.9
    if total > 100:
        total = total - 5
    return round(total, 2)

executed = set()
def traced(total, member):            # which branches this input reaches
    executed.add("member" if member else "not member")
    executed.add("over 100" if (total * (0.9 if member else 1)) > 100 else "under 100")
    return discount(total, member)

print("one input :", traced(50, False), "-> branches seen:", sorted(executed))
executed.clear()
for total, member in [(50, False), (200, True)]:
    traced(total, member)
print("two inputs:", "branches seen:", sorted(executed))`,
  output: `one input : 50 -> branches seen: ['not member', 'under 100']
two inputs: branches seen: ['member', 'not member', 'over 100', 'under 100']`,
  algorithmExplanation: "Coverage measures which lines ran, not whether anything was checked — a test that calls a function and asserts nothing reports full coverage. It is genuinely useful in one direction: uncovered lines are definitely untested, so the report is a good list of places to look. Turned into a target, it produces tests written to touch lines rather than to verify behaviour, and branch coverage is the more honest measure because a single input can execute a line without exploring the decision on it.",
  steps: [
    { line: 1, text: "Two independent conditions, so four paths through it." },
    { line: 14, text: "One input touches every line and only one path." },
    { line: 16, text: "Two inputs, chosen to differ on both conditions." },
    { line: 18, text: "Branch coverage asks a harder question than line coverage." },
  ],
  challenge: {
    title: "100% and Broken",
    difficulty: "Intermediate",
    description: "Write a test that covers every line of discount and would pass even if the 0.9 became 0.8.",
    hint: "Coverage without assertions proves only that the code ran."
  }
},

{
  id: 3637,
  title: "Regression Test",
  category: "apps-clarity",
  tag: "Clarity 37 • Regression Test",
  description: "A test written for a bug you have already fixed, so it can never quietly come back.",
  concepts: ["bug", "proof", "permanence"],
  codeExample: `import io, unittest

def initials(name):
    # The bug: a trailing space produced an empty final initial.
    return ".".join(part[0].upper() for part in name.split() if part) + "."

class TestInitials(unittest.TestCase):
    def test_normal(self):
        self.assertEqual(initials("omar shakir"), "O.S.")
    def test_trailing_space_bug_2026_03_09(self):
        self.assertEqual(initials("omar shakir "), "O.S.")
    def test_multiple_spaces(self):
        self.assertEqual(initials("omar  shakir"), "O.S.")

suite = unittest.TestLoader().loadTestsFromTestCase(TestInitials)
result = unittest.TextTestRunner(stream=io.StringIO(), verbosity=0).run(suite)
print("run:", result.testsRun, " failures:", len(result.failures))
print("initials('omar shakir ') ->", initials("omar shakir "))`,
  output: `run: 3  failures: 0
initials('omar shakir ') -> O.S.`,
  algorithmExplanation: "Every bug found in production is evidence that the suite had a gap. Writing the failing test first proves you have understood the cause, and keeping it afterwards is what stops the same mistake returning in a refactor two years later. Name it after the case rather than the ticket number where you can — a reader should be able to tell what the test protects without opening an issue tracker.",
  steps: [
    { line: 3, text: "The fix: empty parts are filtered out." },
    { line: 10, text: "The exact input that failed in production." },
    { line: 12, text: "The neighbouring case, which usually shares the cause." },
    { line: 18, text: "The reported input now produces the right answer." },
  ],
  challenge: {
    title: "Write It First",
    difficulty: "Beginner",
    description: "Why write the regression test before the fix rather than after?",
    hint: "A test that fails first has proved it is testing the right thing."
  }
},

{
  id: 3638,
  title: "Refactoring",
  category: "apps-clarity",
  tag: "Clarity 38 • Refactoring",
  description: "Changing how code is written without changing what it does, verified by tests that do not move.",
  concepts: ["behaviour preserved", "safety net", "small steps"],
  codeExample: `def before(items):
    total = 0
    for item in items:
        if item["qty"] > 0:
            total = total + item["price"] * item["qty"]
    return round(total, 2)

def after(items):
    return round(sum(i["price"] * i["qty"] for i in items if i["qty"] > 0), 2)

basket = [{"price": 9.99, "qty": 2}, {"price": 4.50, "qty": 0}, {"price": 12.00, "qty": 1}]
cases = [basket, [], [{"price": 1.0, "qty": -1}], [{"price": 0.1, "qty": 3}]]
for case in cases:
    old, new = before(case), after(case)
    print(f"before {old:>6}   after {new:>6}   same: {old == new}")`,
  output: `before  31.98   after  31.98   same: True
before      0   after      0   same: True
before      0   after      0   same: True
before    0.3   after    0.3   same: True`,
  algorithmExplanation: "Refactoring means the observable behaviour is identical before and after; anything else is a rewrite, and should be called one. The tests are what make it safe, because they are the definition of 'identical' — if they have to change, the behaviour changed. Work in small steps with a green suite between each, so that when something breaks the cause is the last thing you did rather than one of forty.",
  steps: [
    { line: 1, text: "The original: explicit loop and accumulator." },
    { line: 8, text: "The same rule, expressed in one line." },
    { line: 12, text: "Including the edge cases and the rounding, not just the ordinary one." },
    { line: 14, text: "Identical answers on every case, which is the definition." },
  ],
  challenge: {
    title: "When It Is Not a Refactor",
    difficulty: "Intermediate",
    description: "The new version rounds differently on one input. Is that still a refactor? What should you do?",
    hint: "A behaviour change needs its own decision and its own test."
  }
},

{
  id: 3639,
  title: "Continuous Integration",
  category: "apps-clarity",
  tag: "Clarity 39 • Continuous Integration",
  description: "Running the checks automatically on every change, so a broken build is found in minutes.",
  concepts: ["automation", "gate", "fast feedback"],
  codeExample: `def pipeline(change):
    stages = [
        ("lint",      change["style_ok"]),
        ("typecheck", change["types_ok"]),
        ("tests",     change["tests_pass"]),
        ("build",     change["builds"]),
    ]
    for name, passed in stages:
        print(f"  {name:<10} {'pass' if passed else 'FAIL -- stopping here'}")
        if not passed:
            return "rejected"
    return "mergeable"

print("change A:"); print(" ->", pipeline({"style_ok": True, "types_ok": True,
                                           "tests_pass": True, "builds": True}))
print("change B:"); print(" ->", pipeline({"style_ok": True, "types_ok": False,
                                           "tests_pass": True, "builds": True}))`,
  output: `change A:
  lint       pass
  typecheck  pass
  tests      pass
  build      pass
 -> mergeable
change B:
  lint       pass
  typecheck  FAIL -- stopping here
 -> rejected`,
  algorithmExplanation: "Continuous integration is the discipline of merging small changes often and having a machine check each one the same way every time. The value is in the timing: a failure found two minutes after the change is a one-line fix, and the same failure found two weeks later is an archaeology project. Order the stages cheapest first so feedback arrives quickly, and keep the pipeline trustworthy — a suite that fails randomly gets ignored, which is worse than having none.",
  steps: [
    { line: 2, text: "Cheapest checks first, so failures surface fast." },
    { line: 10, text: "The first failure stops the pipeline." },
    { line: 14, text: "A change that passes every gate is mergeable." },
    { line: 16, text: "A type error is caught before anyone reviews it." },
  ],
  challenge: {
    title: "The Flaky Test",
    difficulty: "Intermediate",
    description: "One test fails about one run in ten for no reason. What does the team start doing, and why is that the real damage?",
    hint: "They start rerunning until it goes green, which removes the gate entirely."
  }
},

{
  id: 3640,
  title: "Build Artifact",
  category: "apps-clarity",
  tag: "Clarity 40 • Build Artifact",
  description: "The one packaged output that gets tested and then deployed, unchanged, to every environment.",
  concepts: ["build once", "promotion", "identity"],
  codeExample: `import hashlib

source = "print('hello')"
def build(source):
    return {"digest": hashlib.sha256(source.encode()).hexdigest()[:12], "source": source}

artifact = build(source)
print("built once:", artifact["digest"])

for environment in ("staging", "production"):
    print(f"  deploy to {environment:<11} {artifact['digest']}  (same bytes)")

rebuilt = build(source + "  # tiny change")
print("\\nrebuilding for production instead:", rebuilt["digest"])
print("different bytes, so staging tested something that never shipped")`,
  output: `built once: 96f43d529af3
  deploy to staging     96f43d529af3  (same bytes)
  deploy to production  96f43d529af3  (same bytes)

rebuilding for production instead: d367b95198dc
different bytes, so staging tested something that never shipped`,
  algorithmExplanation: "Build once, deploy many. If each environment builds its own copy, then staging tested something that is not what production runs, and the difference can be a dependency version resolved on a different day. A single immutable artifact, identified by its digest, is promoted from environment to environment — so 'it worked in staging' means something, and a rollback is redeploying a previous digest rather than rebuilding an old commit.",
  steps: [
    { line: 7, text: "One build, producing one identifiable set of bytes." },
    { line: 10, text: "The same artifact is promoted, never rebuilt." },
    { line: 13, text: "A rebuild produces different bytes." },
    { line: 15, text: "Which is why the digest is the thing that gets promoted." },
  ],
  challenge: {
    title: "Roll Back",
    difficulty: "Intermediate",
    description: "Production is broken and you must revert in two minutes. Compare redeploying a digest with rebuilding the previous commit.",
    hint: "One is a download; the other is a full pipeline run and a new set of resolved dependencies."
  }
},

{
  id: 3641,
  title: "Environments",
  category: "apps-clarity",
  tag: "Clarity 41 • Environments",
  description: "Separate copies of the system for development, testing and real users, differing only in configuration.",
  concepts: ["parity", "isolation", "promotion"],
  codeExample: `ENVIRONMENTS = {
    "development": {"database": "local.db",       "real_payments": False, "debug": True},
    "staging":     {"database": "staging.db",     "real_payments": False, "debug": True},
    "production":  {"database": "prod-cluster",   "real_payments": True,  "debug": False},
}
for name, settings in ENVIRONMENTS.items():
    print(f"{name:<12} {settings}")

differences = {key for key in ENVIRONMENTS["staging"]
               if ENVIRONMENTS["staging"][key] != ENVIRONMENTS["production"][key]}
print("\\nstaging differs from production in:", sorted(differences))
print("everything else -- code, dependencies, schema -- should be identical")`,
  output: `development  {'database': 'local.db', 'real_payments': False, 'debug': True}
staging      {'database': 'staging.db', 'real_payments': False, 'debug': True}
production   {'database': 'prod-cluster', 'real_payments': True, 'debug': False}

staging differs from production in: ['database', 'debug', 'real_payments']
everything else -- code, dependencies, schema -- should be identical`,
  algorithmExplanation: "Environments exist so that mistakes happen somewhere harmless. They are only useful in proportion to how similar they are: a staging system with a tenth of the data, an older schema or a different runtime will miss exactly the problems it was built to catch. Keep the differences to configuration, keep the list of differences short and written down, and never let debug settings or test payment credentials cross into production.",
  steps: [
    { line: 1, text: "The same system, three configurations." },
    { line: 4, text: "Only production touches anything real." },
    { line: 9, text: "The gap between staging and production, made explicit." },
    { line: 12, text: "Every additional difference is a class of bug staging cannot catch." },
  ],
  challenge: {
    title: "The Dangerous Difference",
    difficulty: "Beginner",
    description: "Which is more likely to let a bug through: a smaller dataset, an older schema, or a different Python version?",
    hint: "Think about which one changes behaviour rather than scale."
  }
},

{
  id: 3642,
  title: "Feature Flag",
  category: "apps-clarity",
  tag: "Clarity 42 • Feature Flag",
  description: "A switch that turns behaviour on without a deploy, separating shipping code from releasing it.",
  concepts: ["toggle", "gradual rollout", "cleanup"],
  codeExample: `FLAGS = {"new_checkout": {"enabled": True, "percent": 25}}

def enabled(flag, user_id):
    setting = FLAGS.get(flag)
    if not setting or not setting["enabled"]:
        return False
    return user_id % 100 < setting["percent"]

for user_id in (7, 24, 25, 60, 99):
    which = "new checkout" if enabled("new_checkout", user_id) else "old checkout"
    print(f"user {user_id:>2} -> {which}")

FLAGS["new_checkout"]["enabled"] = False
print("\\nflag off, no deploy needed -> user 7 now gets:",
      "new" if enabled("new_checkout", 7) else "old")`,
  output: `user  7 -> new checkout
user 24 -> new checkout
user 25 -> old checkout
user 60 -> old checkout
user 99 -> old checkout

flag off, no deploy needed -> user 7 now gets: old`,
  algorithmExplanation: "A flag separates deploying code from exposing it, which makes a rollback a configuration change rather than a release. That enables a gradual rollout — a percentage of users, then more — so a problem is discovered by a few people instead of everyone. The cost is real and usually underestimated: every flag doubles the paths through the system, and flags nobody removes become permanent complexity, so each one needs an owner and a removal date.",
  steps: [
    { line: 1, text: "One switch, held outside the code." },
    { line: 7, text: "A stable rule, so a user does not flip between versions." },
    { line: 9, text: "A quarter of users see the new path." },
    { line: 13, text: "Turning it off takes effect immediately, with no deploy." },
  ],
  challenge: {
    title: "Count the Paths",
    difficulty: "Intermediate",
    description: "Three independent flags are live at once. How many combinations exist, and how many have you tested?",
    hint: "Flags multiply, which is why removing them is part of the work."
  }
},

{
  id: 3643,
  title: "Metrics",
  category: "apps-clarity",
  tag: "Clarity 43 • Metrics",
  description: "Numbers collected continuously about a running system, which is how you know it is healthy.",
  concepts: ["counters", "latency", "aggregation"],
  codeExample: `from statistics import quantiles

requests = [
    {"path": "/orders", "status": 200, "ms": ms}
    for ms in (40, 55, 60, 45, 52, 48, 70, 58, 900)
]
requests.append({"path": "/orders", "status": 500, "ms": 30})
total = len(requests)
errors = sum(1 for r in requests if r["status"] >= 500)
latencies = sorted(r["ms"] for r in requests)

print("requests   :", total)
print("error rate :", f"{errors / total:.0%}")
print("mean ms    :", sum(latencies) / total)
print("p90 ms     :", quantiles(latencies, n=10, method="inclusive")[8])`,
  output: `requests   : 10
error rate : 10%
mean ms    : 135.8
p90 ms     : 153.0`,
  algorithmExplanation: "Logs tell you what happened in one request; metrics tell you what is happening across all of them. Three numbers cover most of it — how many requests, how many failed, and how long they took at a high percentile — and the percentile matters because one slow request in ten is invisible in a mean. Metrics answer 'is something wrong', logs and traces answer 'what exactly', and a system needs both.",
  steps: [
    { line: 7, text: "Ten requests, one of which failed." },
    { line: 9, text: "A counter for failures; divided by the total, it is the error rate." },
    { line: 14, text: "The mean is dragged up by the one slow request." },
    { line: 15, text: "The percentile is what users actually experience at the tail." },
  ],
  challenge: {
    title: "Three Alerts",
    difficulty: "Intermediate",
    description: "Which three numbers would you alert on for a web service, and what threshold for each?",
    hint: "Error rate, latency at a percentile, and something about traffic disappearing entirely."
  }
},

{
  id: 3644,
  title: "Background Job",
  category: "apps-clarity",
  tag: "Clarity 44 • Background Job",
  description: "Work taken out of the request and done later, so the caller is not kept waiting.",
  concepts: ["queue", "asynchronous", "decoupling"],
  codeExample: `queue = []

def place_order(items):
    order_id = len(queue) + 1
    queue.append({"job": "send_confirmation", "order_id": order_id})
    queue.append({"job": "update_analytics", "order_id": order_id})
    return f"201 Created (order {order_id}) -- returned immediately"

print(place_order(["mug"]))
print("queued jobs:", len(queue))

print("\\nworker runs later:")
while queue:
    job = queue.pop(0)
    print(f"  {job['job']} for order {job['order_id']}")`,
  output: `201 Created (order 1) -- returned immediately
queued jobs: 2

worker runs later:
  send_confirmation for order 1
  update_analytics for order 1`,
  algorithmExplanation: "Not everything a request triggers has to finish before the response. Sending an email, generating a report, updating an index — these can go on a queue and be done by a worker, which keeps the response fast and stops a slow dependency from failing the user's action. What you take on is a second kind of failure: jobs that fail after the response was sent, which need retries, a dead-letter queue and a way to notice when work is piling up.",
  steps: [
    { line: 3, text: "The request does the essential part only." },
    { line: 5, text: "The rest is recorded as work to do later." },
    { line: 9, text: "The caller gets an answer without waiting for the email." },
    { line: 13, text: "A separate worker does the queued work afterwards." },
  ],
  challenge: {
    title: "It Failed",
    difficulty: "Intermediate",
    description: "The confirmation job fails three times. The user already saw a success page. What should happen next?",
    hint: "Retries, then a dead-letter queue, then something that tells a human."
  }
},

{
  id: 3645,
  title: "Race Condition",
  category: "apps-clarity",
  tag: "Clarity 45 • Race Condition",
  description: "Two operations interleaving in a way neither expected, so the result depends on timing.",
  concepts: ["read-modify-write", "interleaving", "atomicity"],
  codeExample: `stock = {"mug": 2}

def buy_unsafe(item):
    available = stock[item]              # read
    if available > 0:
        stock[item] = available - 1      # write, using a value that may be stale
        return "sold"
    return "out of stock"

print("one customer at a time:", buy_unsafe("mug"), "-> stock now", stock["mug"])

# Now two customers read before either writes.
a_saw = stock["mug"]
b_saw = stock["mug"]
stock["mug"] = a_saw - 1
stock["mug"] = b_saw - 1
print("both customers saw:", a_saw, b_saw, " stock now:", stock["mug"])
print("one mug, two sales, and the count is still 0")
print("\\nthe fix is one atomic step: UPDATE stock SET n = n - 1 WHERE n > 0")`,
  output: `one customer at a time: sold -> stock now 1
both customers saw: 1 1  stock now: 0
one mug, two sales, and the count is still 0

the fix is one atomic step: UPDATE stock SET n = n - 1 WHERE n > 0`,
  algorithmExplanation: "A read-modify-write sequence is only safe if nothing else touches the value in between, and under concurrency something always eventually does. Two requests both read one mug in stock, both decide a sale is possible, and both write — selling an item that does not exist. The fix is never more careful ordering; it is making the check and the change one indivisible operation, with a conditional update, a transaction at the right isolation level, or a lock.",
  steps: [
    { line: 4, text: "The value is read into a local variable." },
    { line: 6, text: "By the time it is written, the world may have moved." },
    { line: 16, text: "The second write is based on a value read before the first." },
    { line: 18, text: "Two sales from one item, and the arithmetic hides it." },
  ],
  challenge: {
    title: "Spot the Pattern",
    difficulty: "Advanced",
    description: "Name two other places this shape appears: check-then-act on a file, and incrementing a counter. What do they share?",
    hint: "A gap between deciding and doing."
  }
},

{
  id: 3646,
  title: "Technical Debt",
  category: "apps-clarity",
  tag: "Clarity 46 • Technical Debt",
  description: "A shortcut taken deliberately, with interest paid on every change until it is repaid.",
  concepts: ["trade-off", "interest", "deliberate"],
  codeExample: `def change_cost(base_hours, shortcuts):
    return round(base_hours * (1.15 ** shortcuts), 1)

print("cost of one change, as shortcuts accumulate:")
for shortcuts in (0, 2, 5, 10):
    print(f"  {shortcuts:>2} shortcuts -> {change_cost(4, shortcuts):>5} hours")

print("\\ntaking one shortcut saved 2 hours today")
print("if you make 20 changes afterwards, it costs:",
      round(20 * (change_cost(4, 1) - change_cost(4, 0)), 1), "hours")`,
  output: `cost of one change, as shortcuts accumulate:
   0 shortcuts ->   4.0 hours
   2 shortcuts ->   5.3 hours
   5 shortcuts ->   8.0 hours
  10 shortcuts ->  16.2 hours

taking one shortcut saved 2 hours today
if you make 20 changes afterwards, it costs: 12.0 hours`,
  algorithmExplanation: "The metaphor is exact: borrowing time now is often the right decision, and the debt is repaid with interest on every subsequent change. What separates debt from mess is the word deliberate — a shortcut taken knowingly, written down, with an intention to return. The danger is not any single shortcut but the compounding, because past a certain point most of the team's effort goes on interest and features stop arriving.",
  steps: [
    { line: 1, text: "Each shortcut makes every later change a little slower." },
    { line: 5, text: "The cost compounds rather than adding up." },
    { line: 8, text: "The saving is immediate and visible." },
    { line: 9, text: "The cost arrives later, spread across everyone." },
  ],
  challenge: {
    title: "Worth Borrowing",
    difficulty: "Intermediate",
    description: "Give a case where taking on debt is clearly right, and say what would have to be true for it to stay right.",
    hint: "A deadline you cannot move, and a plan that actually gets executed."
  }
}

];
