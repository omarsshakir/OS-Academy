/* ============================================================
   AlgoPath level data — Concept Clarity (Security)
   ------------------------------------------------------------
   Concept Clarity for Cybersecurity: a concept library, not a course.
   Every level is a short, SELF-CONTAINED example of exactly one
   idea, with nothing carried over from the level before it and
   nothing left dangling for the level after it. A learner who
   does not understand one concept can open that concept alone
   and read it, without working through anything numbered below.

   These levels are never locked (data/lesson-order.js lists this
   track in CLARITY_TRACKS). There is no `newLines` field on
   purpose: the UI's "new vs. old code" highlighting does not
   apply when nothing is ever old.

   49 levels, ids 3201-3249. Every codeExample runs on its
   own, top to bottom, on the standard library alone; `output` is
   the real, verified stdout of running that exact code.
   ============================================================ */

export default [

{
  id: 3201,
  title: "Confidentiality, Integrity, Availability",
  category: "security-clarity",
  tag: "Clarity 1 • Confidentiality, Integrity, Availability",
  description: "The three things security protects, and the fact that a control usually serves only one of them.",
  concepts: ["confidentiality", "integrity", "availability"],
  codeExample: `record = {"patient": "A. Rahman", "diagnosis": "asthma"}

controls = {
    "encrypt the file at rest":     "confidentiality",
    "store a checksum of the file": "integrity",
    "keep an offline backup":       "availability",
}
for control, protects in controls.items():
    print(f"{control:<32} -> {protects}")

print("\\nan encrypted file can still be deleted:")
print("  confidentiality intact, availability gone")
print("record fields:", list(record))`,
  output: `encrypt the file at rest         -> confidentiality
store a checksum of the file     -> integrity
keep an offline backup           -> availability

an encrypted file can still be deleted:
  confidentiality intact, availability gone
record fields: ['patient', 'diagnosis']`,
  algorithmExplanation: "Security is not one property but three. Confidentiality means only the right people can read it; integrity means nobody can change it undetected; availability means it is there when it is needed. Controls rarely cover more than one — encryption protects confidentiality and does nothing to stop deletion, and a backup protects availability while creating a second copy to keep confidential. Naming which of the three you are protecting is how a control gets evaluated honestly.",
  steps: [
    { line: 1, text: "Something worth protecting, in three different senses." },
    { line: 8, text: "Each control serves one property, not all three." },
    { line: 11, text: "Strong confidentiality with no availability at all." },
    { line: 12, text: "Which is why the three are counted separately." },
  ],
  challenge: {
    title: "Classify Three More",
    difficulty: "Beginner",
    description: "Which property does each of these protect: a read-only database replica, a signed software update, a rate limit on login attempts?",
    hint: "One of them protects two properties at once — say which and why."
  }
},

{
  id: 3202,
  title: "Threat, Vulnerability & Risk",
  category: "security-clarity",
  tag: "Clarity 2 • Threat, Vulnerability & Risk",
  description: "Three words that are not synonyms: who might attack, what weakness they could use, and how much it would cost you.",
  concepts: ["threat", "vulnerability", "risk"],
  codeExample: `threat = "an attacker who has stolen a password list"
vulnerability = "passwords stored without hashing"
likelihood, impact = 0.4, 90_000        # probability, cost in dollars

risk = likelihood * impact
print("threat:       ", threat)
print("vulnerability:", vulnerability)
print(f"risk:          {likelihood:.0%} x \${impact:,} = \${risk:,.0f} expected loss")

print("\\nfix the vulnerability and the threat still exists:")
print(f"  hashed passwords -> likelihood 0.05 -> \${0.05 * impact:,.0f}")`,
  output: `threat:        an attacker who has stolen a password list
vulnerability: passwords stored without hashing
risk:          40% x $90,000 = $36,000 expected loss

fix the vulnerability and the threat still exists:
  hashed passwords -> likelihood 0.05 -> $4,500`,
  algorithmExplanation: "A threat is an actor or event that could cause harm; a vulnerability is the weakness they would exploit; risk is what it would actually cost you, which depends on both. The distinction matters because you cannot remove threats — attackers exist whether or not you acknowledge them — but you can remove vulnerabilities, and you can decide which risks are worth spending money on. Expected loss puts two unlike problems on the same scale so they can be compared.",
  steps: [
    { line: 1, text: "The actor. You do not control this." },
    { line: 2, text: "The weakness. This is the part you can fix." },
    { line: 5, text: "Risk needs both a probability and a cost." },
    { line: 11, text: "Fixing the weakness lowers the risk; the threat is unchanged." },
  ],
  challenge: {
    title: "Rank Two Risks",
    difficulty: "Beginner",
    description: "A 1% chance of a $2,000,000 loss, or a 60% chance of a $20,000 loss. Which would you fund first, and what does expected loss miss?",
    hint: "Expected loss ignores whether you could survive the larger event at all."
  }
},

{
  id: 3203,
  title: "Attack Surface",
  category: "security-clarity",
  tag: "Clarity 3 • Attack Surface",
  description: "Everything an attacker can reach and interact with — and the fact that the smallest one is the safest.",
  concepts: ["exposure", "reduction", "inventory"],
  codeExample: `service = {
    "public HTTP port 443": True,
    "admin panel on 8080":  True,
    "SSH on 22":            True,
    "debug endpoint /dbg":  True,
    "internal metrics":     False,   # not reachable from outside
}

exposed = [name for name, reachable in service.items() if reachable]
print(f"reachable from the internet: {len(exposed)}")
for name in exposed:
    print("  -", name)

hardened = {"public HTTP port 443"}
print(f"\\nafter closing what is not needed: {len(hardened)} way in")`,
  output: `reachable from the internet: 4
  - public HTTP port 443
  - admin panel on 8080
  - SSH on 22
  - debug endpoint /dbg

after closing what is not needed: 1 way in`,
  algorithmExplanation: "The attack surface is the set of places an attacker can send input: open ports, endpoints, file uploads, query parameters, dependencies. Every one of them is a place a bug can be reached from, so the cheapest security work is usually removal rather than defence — an endpoint that does not exist cannot be exploited, and a port that is closed needs no patching. This is why hardening starts with an inventory and not with a scanner.",
  steps: [
    { line: 1, text: "An honest list of everything reachable." },
    { line: 9, text: "Four ways in, each needing its own defences." },
    { line: 14, text: "Removing what is not needed is the strongest fix available." },
    { line: 15, text: "One surface to defend instead of four." },
  ],
  challenge: {
    title: "Find the Forgotten One",
    difficulty: "Beginner",
    description: "Which of these is easiest to forget in an inventory: a port, a dependency, or a staging copy of production data? Say why.",
    hint: "The things nobody deployed on purpose are the ones nobody reviews."
  }
},

{
  id: 3204,
  title: "Defence in Depth",
  category: "security-clarity",
  tag: "Clarity 4 • Defence in Depth",
  description: "Layering independent controls so that one failure is not a breach.",
  concepts: ["layers", "independence", "failure"],
  codeExample: `def reaches_data(past_firewall, past_auth, encrypted):
    if not past_firewall:
        return "blocked at the firewall"
    if not past_auth:
        return "blocked at authentication"
    if not encrypted:
        return "data read in plaintext"
    return "data reached, but unreadable"

# How far an attacker got, layer by layer.
scenarios = [(True, False, True), (True, True, True), (True, True, False)]
for past_firewall, past_auth, encrypted in scenarios:
    print(f"past firewall={past_firewall}, past auth={past_auth}, "
          f"encrypted={encrypted} -> {reaches_data(past_firewall, past_auth, encrypted)}")`,
  output: `past firewall=True, past auth=False, encrypted=True -> blocked at authentication
past firewall=True, past auth=True, encrypted=True -> data reached, but unreadable
past firewall=True, past auth=True, encrypted=False -> data read in plaintext`,
  algorithmExplanation: "A single control will eventually fail: a firewall rule gets loosened, a password is reused, a library has a bug. Defence in depth assumes that and asks what happens next. The layers must be independent to be worth anything — three checks that all rely on the same session cookie are one layer wearing three hats. The question to ask of any design is simply: which single failure would be enough?",
  steps: [
    { line: 1, text: "Three independent checks between an attacker and the data." },
    { line: 4, text: "Past the firewall, authentication still stands in the way." },
    { line: 6, text: "Past authentication, encryption still limits the damage." },
    { line: 12, text: "No single bypass is sufficient on its own." },
  ],
  challenge: {
    title: "Break the Independence",
    difficulty: "Beginner",
    description: "Suppose the firewall rule and the authentication both trust the same internal IP header. How many layers do you actually have?",
    hint: "Controls that share an assumption fail together."
  }
},

{
  id: 3205,
  title: "Least Privilege",
  category: "security-clarity",
  tag: "Clarity 5 • Least Privilege",
  description: "Giving every account exactly the permissions its job needs, and nothing beyond them.",
  concepts: ["permissions", "blast radius", "scoping"],
  codeExample: `jobs = {
    "nightly-report":  {"read:orders"},
    "refund-worker":   {"read:orders", "write:refunds"},
    "admin-console":   {"read:orders", "write:refunds", "write:users", "delete:orders"},
}

def damage_if_stolen(name):
    writes = {p for p in jobs[name] if not p.startswith("read:")}
    return writes or {"nothing -- read only"}

for name in jobs:
    print(f"{name:<16} permissions: {len(jobs[name])}, "
          f"damage if stolen: {sorted(damage_if_stolen(name))}")

print("\\nthe report job needs one permission; giving it four costs nothing until it leaks")`,
  output: `nightly-report   permissions: 1, damage if stolen: ['nothing -- read only']
refund-worker    permissions: 2, damage if stolen: ['write:refunds']
admin-console    permissions: 4, damage if stolen: ['delete:orders', 'write:refunds', 'write:users']

the report job needs one permission; giving it four costs nothing until it leaks`,
  algorithmExplanation: "Least privilege is the practice of scoping every credential to the smallest set of actions that still lets the job run. Its value only shows up after something goes wrong: a leaked read-only token is an incident, and a leaked admin token is a catastrophe. The usual failure is convenience — one credential reused everywhere because it always works — and the usual fix is one credential per job, expiring, with the permission list written down.",
  steps: [
    { line: 1, text: "Three jobs with very different needs." },
    { line: 8, text: "What an attacker could change with this credential." },
    { line: 11, text: "The damage scales with the permissions, not with the job's importance." },
    { line: 15, text: "Unused permissions are pure cost, paid at the worst moment." },
  ],
  challenge: {
    title: "Scope a Token",
    difficulty: "Beginner",
    description: "A backup script needs to read every table once a night. Write the permission set you would issue it, and say what you would set to expire.",
    hint: "Read-only, one database, and a credential that does not outlive the job."
  }
},

{
  id: 3206,
  title: "Threat Model",
  category: "security-clarity",
  tag: "Clarity 6 • Threat Model",
  description: "Writing down what you are protecting, from whom, and what you are choosing not to defend against.",
  concepts: ["assets", "adversary", "scope"],
  codeExample: `model = {
    "asset": "customer email addresses",
    "adversary": "an attacker with a stolen employee laptop",
    "capabilities": ["can read local files", "cannot read server memory"],
    "in scope": ["disk encryption", "short-lived tokens"],
    "out of scope": ["a hostile nation-state", "a malicious employee"],
}

for key, value in model.items():
    print(f"{key:<14}: {value}")

print("\\na control only counts if it stops THIS adversary:")
print("  full-disk encryption stops the laptop thief")
print("  it does not stop the employee who has the password")`,
  output: `asset         : customer email addresses
adversary     : an attacker with a stolen employee laptop
capabilities  : ['can read local files', 'cannot read server memory']
in scope      : ['disk encryption', 'short-lived tokens']
out of scope  : ['a hostile nation-state', 'a malicious employee']

a control only counts if it stops THIS adversary:
  full-disk encryption stops the laptop thief
  it does not stop the employee who has the password`,
  algorithmExplanation: "A threat model is a short written answer to three questions: what is worth protecting, who might go after it, and what they can do. Its most useful part is the line marked out of scope, because a defence that is not aimed at a specific adversary tends to be theatre. The same control can be essential in one model and irrelevant in another, and only the model tells you which.",
  steps: [
    { line: 2, text: "Name the thing, not the system." },
    { line: 4, text: "What this adversary can actually do." },
    { line: 6, text: "Saying what you are not defending against is the honest part." },
    { line: 14, text: "The same control, a different adversary, a different verdict." },
  ],
  challenge: {
    title: "Model a Login Form",
    difficulty: "Intermediate",
    description: "Write four lines: asset, adversary, capabilities, out of scope — for the login form of a small shop.",
    hint: "If everything is in scope, nothing has been decided."
  }
},

{
  id: 3207,
  title: "Trust Boundary",
  category: "security-clarity",
  tag: "Clarity 7 • Trust Boundary",
  description: "The line where data stops being yours and starts being someone else's — and must be validated again.",
  concepts: ["boundaries", "validation", "provenance"],
  codeExample: `def handle(source, value):
    trusted = source in {"database", "config file"}
    if trusted:
        return f"{source}: used directly"
    return f"{source}: validated first -> {validate(value)}"

def validate(value):
    if not value.isdigit() or not 1 <= int(value) <= 999:
        return "rejected"
    return f"accepted ({int(value)})"

inbound = [("config file", "50"), ("query string", "50"),
           ("query string", "5; DROP"), ("another service", "0")]

for source, value in inbound:
    print(handle(source, value))`,
  output: `config file: used directly
query string: validated first -> accepted (50)
query string: validated first -> rejected
another service: validated first -> rejected`,
  algorithmExplanation: "Every system has places where data crosses from somewhere you control into somewhere you do not, or the reverse: a form submission, an API response, a file upload, a message from another team's service. Those crossings are trust boundaries, and validation belongs exactly there. The common mistake is validating once at the edge and then treating the value as safe forever, when it has crossed three more boundaries since.",
  steps: [
    { line: 2, text: "Provenance decides how much checking is needed." },
    { line: 7, text: "Validation is about what the value must be, not what it must not be." },
    { line: 12, text: "Four arrivals, from four different places." },
    { line: 15, text: "The same value is treated differently by where it came from -- another service is still across a boundary." },
  ],
  challenge: {
    title: "Draw the Boundaries",
    difficulty: "Intermediate",
    description: "List the trust boundaries a user's uploaded avatar crosses between their browser and a thumbnail on someone else's screen.",
    hint: "There are more than two, and the file gets read at several of them."
  }
},

{
  id: 3208,
  title: "Security by Obscurity",
  category: "security-clarity",
  tag: "Clarity 8 • Security by Obscurity",
  description: "Relying on a secret design rather than a secret key, and why that fails the moment anyone looks.",
  concepts: ["kerckhoffs", "secrets", "design"],
  codeExample: `# Obscure: the "security" is the method itself.
def obscure(text):
    return "".join(chr(ord(c) + 3) for c in text)

hidden = obscure("transfer")
print("hidden:", hidden)
print("recovered by anyone who guesses the shift:",
      "".join(chr(ord(c) - 3) for c in hidden))

# Keyed: the method is public, the key is not.
def keyed(text, key):
    return bytes(b ^ key for b in text.encode())

print("\\nwith key 42:", keyed("transfer", 42).hex())
print("with key 99:", keyed("transfer", 99).hex())
print("same published method, different secret, different result")`,
  output: `hidden: wudqvihu
recovered by anyone who guesses the shift: transfer

with key 42: 5e584b44594c4f58
with key 99: 1711020d10050611
same published method, different secret, different result`,
  algorithmExplanation: "Kerckhoffs's principle says a system should stay secure even if everything about its design is public — everything except the key. Obscurity fails because designs leak: through decompilation, a departing employee, or someone simply trying the obvious. A key can be rotated when it leaks; a design cannot. Note that the XOR here is not a secure cipher either, only a demonstration that the secret belongs in the key rather than in the method.",
  steps: [
    { line: 2, text: "The shift is the whole secret, and it is in the code." },
    { line: 7, text: "One guess out of a small number recovers everything." },
    { line: 11, text: "The method is published; only the key is withheld." },
    { line: 16, text: "A leaked key can be replaced. A leaked design cannot." },
  ],
  challenge: {
    title: "Rotate It",
    difficulty: "Intermediate",
    description: "You discover the key leaked. What do you do in each design? Which recovery is possible on a Friday afternoon?",
    hint: "Changing a key is an operation; changing a design is a project."
  }
},

{
  id: 3209,
  title: "Encoding vs Encryption",
  category: "security-clarity",
  tag: "Clarity 9 • Encoding vs Encryption",
  description: "Base64 is not a secret — it is a format change anyone can undo, with no key involved.",
  concepts: ["encoding", "encryption", "reversibility"],
  codeExample: `import base64

secret = "password123"

encoded = base64.b64encode(secret.encode()).decode()
print("base64 encoded:", encoded)
print("decoded by anyone:", base64.b64decode(encoded).decode())
print("key required:  none -- which is what makes it an encoding")

# Encryption needs a key, and without it the plaintext is not recoverable.
key = 0x5A
encrypted = bytes(b ^ key for b in secret.encode())
print("\\nxor'd with a key:", encrypted.hex())
print("wrong key gives:  ", bytes(b ^ 0x11 for b in encrypted).decode("latin-1"))`,
  output: `base64 encoded: cGFzc3dvcmQxMjM=
decoded by anyone: password123
key required:  none -- which is what makes it an encoding

xor'd with a key: 2a3b29292d35283e6b6869
wrong key gives:   ;*88<$9/zyx`,
  algorithmExplanation: "Encoding changes how bytes are written so they survive transport — base64, URL encoding, hex. It is fully reversible by design and involves no key, so anything base64-encoded is public. Encryption transforms data so that only a holder of the key can recover it. Confusing the two is a common and expensive mistake: credentials 'obfuscated' with base64 in a config file are stored in plaintext.",
  steps: [
    { line: 5, text: "A format change, not a secret." },
    { line: 7, text: "No key was needed to undo it." },
    { line: 12, text: "Encryption takes a key as an input." },
    { line: 14, text: "Without the right key the output is not the plaintext." },
  ],
  challenge: {
    title: "Spot the Claim",
    difficulty: "Beginner",
    description: "A config file says `password: cGFzc3dvcmQxMjM=` and the ticket says 'credentials are encrypted'. What would you write in the review?",
    hint: "That string is readable by anyone who can read the file."
  }
},

{
  id: 3210,
  title: "Hash Function",
  category: "security-clarity",
  tag: "Clarity 10 • Hash Function",
  description: "A one-way fingerprint: same input, same output, and no way back to the input.",
  concepts: ["one-way", "fixed length", "determinism"],
  codeExample: `import hashlib

for text in ("hello", "hello.", "hello"):
    digest = hashlib.sha256(text.encode()).hexdigest()
    print(f"{text!r:<9} -> {digest[:32]}...")

print("\\nlength of any digest:", len(hashlib.sha256(b"x").hexdigest()), "hex characters")
print("length for a 10 MB input:", len(hashlib.sha256(b"x" * 10_000_000).hexdigest()))
print("one added full stop changes roughly half the bits")`,
  output: `'hello'   -> 2cf24dba5fb0a30e26e83b2ac5b9e29e...
'hello.'  -> 1589999b0ca6ef8814283026a9f166d5...
'hello'   -> 2cf24dba5fb0a30e26e83b2ac5b9e29e...

length of any digest: 64 hex characters
length for a 10 MB input: 64
one added full stop changes roughly half the bits`,
  algorithmExplanation: "A cryptographic hash maps any input to a fixed-length digest. It is deterministic, so the same input always gives the same digest; it is one-way, so the digest does not reveal the input; and a tiny change to the input changes the digest completely. Those three properties are what make it useful for integrity checks, deduplication and password storage — though password storage needs more than a plain hash, which the next concepts cover.",
  steps: [
    { line: 3, text: "The same input twice gives the same digest, always." },
    { line: 4, text: "Any input, one fixed-size output." },
    { line: 8, text: "Ten megabytes in, the same 64 characters out." },
    { line: 9, text: "Small change in, completely different digest out." },
  ],
  challenge: {
    title: "Verify a Download",
    difficulty: "Beginner",
    description: "You have a file and a published SHA-256 digest. Write the two lines that check them, and say what a match does and does not prove.",
    hint: "It proves the bytes match that digest, not that the digest is trustworthy."
  }
},

{
  id: 3211,
  title: "Collision",
  category: "security-clarity",
  tag: "Clarity 11 • Collision",
  description: "Two different inputs producing the same digest, and why a hash's strength is measured by how hard that is.",
  concepts: ["collision", "digest size", "birthday problem"],
  codeExample: `import hashlib

# A deliberately tiny hash: 12 bits, so collisions are easy to find.
def tiny(text):
    return hashlib.sha256(text.encode()).hexdigest()[:3]

seen = {}
for n in range(10_000):
    text = f"item-{n}"
    digest = tiny(text)
    if digest in seen:
        print(f"collision after {n} inputs: {seen[digest]!r} and {text!r} both hash to {digest}")
        break
    seen[digest] = text

print("\\n12-bit space:", 16 ** 3, "possible digests")
print("256-bit space is 2**256, which is why real collisions are not found by searching")`,
  output: `collision after 93 inputs: 'item-82' and 'item-93' both hash to 9ad

12-bit space: 4096 possible digests
256-bit space is 2**256, which is why real collisions are not found by searching`,
  algorithmExplanation: "A collision is two inputs with the same digest. They must exist, because there are more possible inputs than digests; what matters is whether anyone can find one. With a 12-bit digest a laptop finds one in a few thousand tries, and the birthday problem means it takes far fewer tries than the number of digests. SHA-256 has 2**256 digests, which is why no collision has ever been found — and why MD5 and SHA-1, where collisions can be constructed, are no longer acceptable.",
  steps: [
    { line: 4, text: "Three hex characters: only 4,096 possible digests." },
    { line: 11, text: "Watch for any digest appearing twice." },
    { line: 12, text: "Found in far fewer tries than 4,096, as the birthday problem predicts." },
    { line: 17, text: "Widening the digest is what makes the search hopeless." },
  ],
  challenge: {
    title: "Why So Soon?",
    difficulty: "Intermediate",
    description: "The collision appeared after only a few dozen inputs, not 4,096. Look up the birthday problem and explain the square root.",
    hint: "Roughly the square root of the space is enough for a 50% chance."
  }
},

{
  id: 3212,
  title: "Salt",
  category: "security-clarity",
  tag: "Clarity 12 • Salt",
  description: "A unique random value mixed into each password hash, so identical passwords do not look identical.",
  concepts: ["uniqueness", "rainbow tables", "per-user"],
  codeExample: `import hashlib

password = "summer2024"

# Unsalted: two users with the same password get the same digest.
plain = hashlib.sha256(password.encode()).hexdigest()
print("user A:", plain[:24])
print("user B:", plain[:24], "<- identical, and that leaks information")

# Salted: a unique value per user makes the digests unrelated.
def salted(password, salt):
    return hashlib.sha256(salt + password.encode()).hexdigest()

print("\\nuser A:", salted(password, b"\\x1f\\x9a\\x42\\x07")[:24])
print("user B:", salted(password, b"\\xc3\\x55\\xe1\\x88")[:24])
print("same password, unrelated digests")`,
  output: `user A: 7d0c50df99bb292cf41a4ef5
user B: 7d0c50df99bb292cf41a4ef5 <- identical, and that leaks information

user A: b2747ab3adf6bffef5c81b12
user B: 96a69493f913ca6137f183b0
same password, unrelated digests`,
  algorithmExplanation: "Without a salt, a password database tells an attacker which users share a password and lets them attack every account at once with one precomputed table. A salt is a unique random value stored alongside each hash — it is not secret, and it does not need to be. Its job is to make every user's hash a separate problem, so a table built for one account is worthless against the next.",
  steps: [
    { line: 6, text: "One password, one digest, shared by everyone who chose it." },
    { line: 8, text: "The database reveals which accounts share a password." },
    { line: 11, text: "A different random value goes into each user's hash." },
    { line: 16, text: "One precomputed table no longer attacks two accounts." },
  ],
  challenge: {
    title: "Where Does It Live?",
    difficulty: "Intermediate",
    description: "The salt is stored in the database next to the hash, unencrypted. Explain why that is correct rather than a mistake.",
    hint: "Its purpose is uniqueness, not secrecy."
  }
},

{
  id: 3213,
  title: "Password Hashing",
  category: "security-clarity",
  tag: "Clarity 13 • Password Hashing",
  description: "Using a deliberately slow function, so that guessing passwords is expensive rather than instant.",
  concepts: ["key derivation", "work factor", "brute force"],
  codeExample: `import hashlib

password, salt = b"summer2024", b"unique-per-user"
rounds = 200_000

plain = hashlib.sha256(salt + password).hexdigest()
stored = hashlib.pbkdf2_hmac("sha256", password, salt, rounds).hex()
print("plain sha256       :", plain[:32])
print("pbkdf2, 200k rounds:", stored[:32])

print("\\nhash operations needed to check one password guess:")
print("  plain sha256:", 1)
print("  pbkdf2      :", f"{rounds:,}")
print("an attacker guessing against pbkdf2 pays that factor on every guess")`,
  output: `plain sha256       : 9906af18cd8929d5d52abb3daf9a74dc
pbkdf2, 200k rounds: 8deaceeafe57aa913c453cd79696ac4d

hash operations needed to check one password guess:
  plain sha256: 1
  pbkdf2      : 200,000
an attacker guessing against pbkdf2 pays that factor on every guess`,
  algorithmExplanation: "A plain hash is designed to be fast, which is exactly wrong for passwords: an attacker with a stolen database can try billions of guesses per second. A password hash such as PBKDF2, scrypt or Argon2 takes a deliberate work factor, so each guess costs real time. The user notices nothing — one hash per login — while an attacker's guessing rate drops by orders of magnitude. The work factor is raised over the years as hardware gets faster.",
  steps: [
    { line: 6, text: "One hash operation, and it is over." },
    { line: 7, text: "The same idea, repeated two hundred thousand times on purpose." },
    { line: 13, text: "The work factor is the whole defence, and it is a number you choose." },
    { line: 14, text: "Fast hashing is a feature for files and a defect for passwords." },
  ],
  challenge: {
    title: "Pick a Work Factor",
    difficulty: "Advanced",
    description: "Login should feel instant to a user. What per-hash time would you target, and what happens to that choice in five years?",
    hint: "Around a tenth of a second today, raised as hardware improves."
  }
},

{
  id: 3214,
  title: "Symmetric Encryption",
  category: "security-clarity",
  tag: "Clarity 14 • Symmetric Encryption",
  description: "One key both encrypts and decrypts, which makes it fast and makes key delivery the whole problem.",
  concepts: ["shared key", "reversible", "key distribution"],
  codeExample: `# A toy stream cipher, to show the shape. Real systems use AES-GCM.
def crypt(data: bytes, key: bytes) -> bytes:
    return bytes(b ^ key[i % len(key)] for i, b in enumerate(data))

key = b"k3y-material"
message = b"transfer 500 to account 44"

ciphertext = crypt(message, key)
print("ciphertext:", ciphertext.hex()[:48], "...")
print("decrypted: ", crypt(ciphertext, key).decode())
print("wrong key: ", crypt(ciphertext, b"wrong-key-xx")[:12])

print("\\nboth sides need the same key -- delivering it is the hard part")`,
  output: `ciphertext: 1f4118431e071117525c515c4b47160d0c02170a0707154c ...
decrypted:  transfer 500 to account 44
wrong key:  b'h3w-y*zr+q)$'

both sides need the same key -- delivering it is the hard part`,
  algorithmExplanation: "Symmetric encryption uses one key for both directions. It is fast, which is why it protects the actual data in almost every system, including the bulk of a TLS connection. Its difficulty is distribution: both parties need the same key, and any channel you could use to send it is a channel an attacker might be watching. Asymmetric cryptography exists largely to solve that one problem. Note that the XOR here shows the shape only; a real system uses an authenticated cipher such as AES-GCM.",
  steps: [
    { line: 2, text: "The same function both ways — that is what symmetric means." },
    { line: 8, text: "The message is unreadable without the key." },
    { line: 10, text: "The same key recovers the original exactly." },
    { line: 13, text: "Key distribution, not the maths, is the practical problem." },
  ],
  challenge: {
    title: "Count the Keys",
    difficulty: "Intermediate",
    description: "Ten people all need to talk privately in pairs. How many symmetric keys is that, and what happens at a hundred people?",
    hint: "Every pair needs its own key: n times n minus one, over two."
  }
},

{
  id: 3215,
  title: "Nonce",
  category: "security-clarity",
  tag: "Clarity 15 • Nonce",
  description: "A number used once, so that encrypting the same message twice does not produce the same ciphertext.",
  concepts: ["uniqueness", "replay", "determinism"],
  codeExample: `import hashlib

def stream(key: bytes, nonce: bytes, length: int) -> bytes:
    out = b""
    counter = 0
    while len(out) < length:
        out += hashlib.sha256(key + nonce + counter.to_bytes(4, "big")).digest()
        counter += 1
    return out[:length]

key, message = b"shared-key", b"yes"

same = stream(key, b"nonce-1", 3)
print("nonce-1, first send: ", bytes(a ^ b for a, b in zip(message, same)).hex())
print("nonce-1, second send:", bytes(a ^ b for a, b in zip(message, same)).hex())
print("nonce-2:             ",
      bytes(a ^ b for a, b in zip(message, stream(key, b"nonce-2", 3))).hex())
print("\\nrepeat the nonce and an observer sees that the message repeated")`,
  output: `nonce-1, first send:  90995a
nonce-1, second send: 90995a
nonce-2:              232c88

repeat the nonce and an observer sees that the message repeated`,
  algorithmExplanation: "If encryption is deterministic, an observer who sees the same ciphertext twice learns that the same message was sent twice — which, for a message like 'yes' or 'approved', can be the whole secret. A nonce is a value that must never repeat for a given key; it makes each encryption unique without needing a new key. Reusing a nonce is one of the most damaging mistakes in applied cryptography, and it is why nonces are usually counters or random values of sufficient width.",
  steps: [
    { line: 3, text: "Key plus nonce produces the keystream." },
    { line: 14, text: "The same nonce gives the same ciphertext." },
    { line: 15, text: "Identical output — an observer sees the repeat." },
    { line: 16, text: "A fresh nonce hides that the message was the same." },
  ],
  challenge: {
    title: "Reuse It",
    difficulty: "Advanced",
    description: "Two messages are encrypted with the same key and nonce. Work out what XORing the two ciphertexts together gives you.",
    hint: "The keystream cancels, leaving the two plaintexts combined."
  }
},

{
  id: 3216,
  title: "HMAC",
  category: "security-clarity",
  tag: "Clarity 16 • HMAC",
  description: "Proving a message came from someone holding the key, and that nobody changed it on the way.",
  concepts: ["authentication", "integrity", "shared secret"],
  codeExample: `import hmac, hashlib

key = b"shared-secret"
message = b"amount=100&to=alice"

tag = hmac.new(key, message, hashlib.sha256).hexdigest()
print("message:", message.decode())
print("tag:    ", tag[:32], "...")

tampered = b"amount=999&to=mallory"
print("\\ntampered message verifies:",
      hmac.compare_digest(tag, hmac.new(key, tampered, hashlib.sha256).hexdigest()))
print("original message verifies: ",
      hmac.compare_digest(tag, hmac.new(key, message, hashlib.sha256).hexdigest()))`,
  output: `message: amount=100&to=alice
tag:     5e35caf1518460624e7a331c8eeb2af6 ...

tampered message verifies: False
original message verifies:  True`,
  algorithmExplanation: "A plain hash proves nothing about origin: anyone who changes the message can recompute its hash. An HMAC mixes a shared secret into the computation, so only a holder of that key can produce a valid tag. That gives integrity and authenticity together, which is what webhook signatures, API request signing and session cookies rely on. Verification must use a constant-time comparison, which is the next concept.",
  steps: [
    { line: 6, text: "The tag depends on both the message and the secret." },
    { line: 10, text: "An attacker can change the message freely." },
    { line: 11, text: "But cannot produce a tag that matches, without the key." },
    { line: 13, text: "The untouched message still verifies." },
  ],
  challenge: {
    title: "Sign a Webhook",
    difficulty: "Advanced",
    description: "You receive a webhook with an X-Signature header. Write the check, and say what you must do before comparing.",
    hint: "Compute the HMAC over the raw body, then compare in constant time."
  }
},

{
  id: 3217,
  title: "Timing-Safe Comparison",
  category: "security-clarity",
  tag: "Clarity 17 • Timing-Safe Comparison",
  description: "Comparing secrets in constant time, because == stops at the first wrong character and that leaks.",
  concepts: ["side channel", "constant time", "comparison"],
  codeExample: `import hmac

secret = "a" * 32

def naive(candidate):                 # returns at the first difference
    examined = 0
    for mine, theirs in zip(candidate, secret):
        examined += 1
        if mine != theirs:
            return False, examined
    return True, examined

for guess in ("b" + "a" * 31, "a" * 16 + "b" * 16, "a" * 31 + "b", secret):
    matched, examined = naive(guess)
    print(f"guess {guess[:6]}... -> {matched}, after examining {examined} byte(s)")

print("\\nthat byte count is how long the comparison took, and it is visible")
print("constant-time check:", hmac.compare_digest("a" * 32, secret))`,
  output: `guess baaaaa... -> False, after examining 1 byte(s)
guess aaaaaa... -> False, after examining 17 byte(s)
guess aaaaaa... -> False, after examining 32 byte(s)
guess aaaaaa... -> True, after examining 32 byte(s)

that byte count is how long the comparison took, and it is visible
constant-time check: True`,
  algorithmExplanation: "String comparison normally returns as soon as it finds a difference, so a guess that is right for the first twenty characters takes measurably longer than one that is wrong immediately. An attacker who can time many requests can recover a secret one character at a time. hmac.compare_digest always examines the whole value, so the duration carries no information. Use it for every comparison of tokens, signatures and API keys.",
  steps: [
    { line: 5, text: "Returning early is the leak." },
    { line: 9, text: "The moment a byte differs, the work stops." },
    { line: 14, text: "A nearly-correct guess examines more bytes, which takes longer." },
    { line: 18, text: "This one examines every byte whatever the input, so the duration says nothing." },
  ],
  challenge: {
    title: "Where Else?",
    difficulty: "Advanced",
    description: "Name three values in a typical web application that must be compared in constant time.",
    hint: "Anything an attacker can submit repeatedly and time: session tokens, API keys, signatures, reset codes."
  }
},

{
  id: 3218,
  title: "Secure Randomness",
  category: "security-clarity",
  tag: "Clarity 18 • Secure Randomness",
  description: "Why random is not the same as unpredictable, and which module to use when it matters.",
  concepts: ["predictability", "seeding", "secrets module"],
  codeExample: `import random, secrets

# random is reproducible -- that is its purpose, and its disqualification here.
a = random.Random(12345)
b = random.Random(12345)
print("random, seed 12345:", [a.randint(1000, 9999) for _ in range(3)])
print("random, seed 12345:", [b.randint(1000, 9999) for _ in range(3)])
print("identical, because the seed determines everything")

first, second = secrets.token_hex(16), secrets.token_hex(16)
print("\\ntwo secrets.token_hex(16) calls differ:", first != second)
print("length:", len(first), "hex characters =", len(first) * 4, "bits")
print("there is no seed to set, and no way to replay the sequence")`,
  output: `random, seed 12345: [7825, 1166, 5892]
random, seed 12345: [7825, 1166, 5892]
identical, because the seed determines everything

two secrets.token_hex(16) calls differ: True
length: 32 hex characters = 128 bits
there is no seed to set, and no way to replay the sequence`,
  algorithmExplanation: "The random module is a pseudo-random generator built for simulations: given the seed, every value it will ever produce is determined. That is ideal for reproducible experiments and fatal for password reset tokens, session identifiers and API keys, where an attacker who learns or guesses the seed learns every token. The secrets module draws from the operating system's cryptographic source instead, and it is the only correct choice for anything security-relevant.",
  steps: [
    { line: 4, text: "Two generators, the same seed." },
    { line: 8, text: "Predictable by anyone who knows or guesses the seed." },
    { line: 10, text: "Drawn from the operating system's cryptographic source." },
    { line: 13, text: "128 bits, and no seed for an attacker to recover." },
  ],
  challenge: {
    title: "Audit a Line",
    difficulty: "Intermediate",
    description: "You find `token = random.randint(100000, 999999)` in a password reset flow. Name the two separate problems with it.",
    hint: "It is predictable, and it is only a million possibilities."
  }
},

{
  id: 3219,
  title: "Entropy",
  category: "security-clarity",
  tag: "Clarity 19 • Entropy",
  description: "How many guesses a secret is worth, which depends on how it was chosen rather than how it looks.",
  concepts: ["guesses", "search space", "passphrases"],
  codeExample: `import math

def bits(choices, length):
    return length * math.log2(choices)

candidates = [
    ("8 lowercase letters",       bits(26, 8)),
    ("8 mixed-case + digits",     bits(62, 8)),
    ("4 words from a 7776 list",  bits(7776, 4)),
    ("16 random hex characters",  bits(16, 16)),
]
for label, strength in candidates:
    guesses = 2 ** strength
    print(f"{label:<28} {strength:5.1f} bits   ~{guesses:.1e} guesses")

print("\\n'P@ssw0rd!' looks complex and is on every wordlist -- entropy is about the process")`,
  output: `8 lowercase letters           37.6 bits   ~2.1e+11 guesses
8 mixed-case + digits         47.6 bits   ~2.2e+14 guesses
4 words from a 7776 list      51.7 bits   ~3.7e+15 guesses
16 random hex characters      64.0 bits   ~1.8e+19 guesses

'P@ssw0rd!' looks complex and is on every wordlist -- entropy is about the process`,
  algorithmExplanation: "Entropy measures the size of the space a secret was drawn from, in bits. Each extra bit doubles the number of guesses needed. It is a property of how the secret was chosen, not of how it looks: a four-word passphrase picked at random from a large list beats a short string with symbol substitutions, because the substitutions are the first thing a cracking tool tries. Real attackers guess in likelihood order, not alphabetical order.",
  steps: [
    { line: 3, text: "Each position multiplies the space; logs turn that into bits." },
    { line: 12, text: "Four schemes, wildly different guessing costs." },
    { line: 13, text: "One extra bit doubles the work." },
    { line: 16, text: "Looking random and being random are different things." },
  ],
  challenge: {
    title: "Compare Two",
    difficulty: "Intermediate",
    description: "Which is stronger: 12 random lowercase letters, or 5 random words from a 7,776-word list? Compute both.",
    hint: "Work out the bits for each, then compare the guess counts."
  }
},

{
  id: 3220,
  title: "Asymmetric Keys",
  category: "security-clarity",
  tag: "Clarity 20 • Asymmetric Keys",
  description: "A public key anyone may hold and a private key only you hold, so no shared secret has to be delivered.",
  concepts: ["key pair", "public key", "private key"],
  codeExample: `# Textbook RSA with tiny numbers, to show the shape only.
# Real keys are thousands of bits and use padding; this is not usable crypto.
p, q = 61, 53
n = p * q                       # 3233, the modulus -- public
phi = (p - 1) * (q - 1)
e = 17                          # public exponent
d = pow(e, -1, phi)             # private exponent

print(f"public key:  (n={n}, e={e})")
print(f"private key: (n={n}, d={d})")

message = 65
ciphertext = pow(message, e, n)
print(f"\\nencrypt {message} with the PUBLIC key  -> {ciphertext}")
print(f"decrypt {ciphertext} with the PRIVATE key -> {pow(ciphertext, d, n)}")`,
  output: `public key:  (n=3233, e=17)
private key: (n=3233, d=2753)

encrypt 65 with the PUBLIC key  -> 2790
decrypt 2790 with the PRIVATE key -> 65`,
  algorithmExplanation: "Asymmetric cryptography uses a mathematically linked pair: anything encrypted with the public key can only be undone with the private one. That removes the key-delivery problem, since the public key can be published freely. It is far slower than symmetric encryption, so in practice it is used to agree a symmetric key and to sign things, not to encrypt bulk data. The numbers here are tiny to keep the arithmetic visible; real keys are thousands of bits.",
  steps: [
    { line: 4, text: "The public modulus, derived from two primes." },
    { line: 7, text: "The private half, which is never published." },
    { line: 13, text: "Anyone can encrypt, using only public values." },
    { line: 15, text: "Only the private key recovers the message." },
  ],
  challenge: {
    title: "Why Not Everything?",
    difficulty: "Advanced",
    description: "Asymmetric encryption removes the key delivery problem. Why is bulk data still encrypted symmetrically?",
    hint: "Compare the speed of the two, then think about a video stream."
  }
},

{
  id: 3221,
  title: "Digital Signature",
  category: "security-clarity",
  tag: "Clarity 21 • Digital Signature",
  description: "Signing with the private key so that anyone with the public key can check who sent it.",
  concepts: ["signing", "verification", "non-repudiation"],
  codeExample: `p, q = 61, 53                    # tiny numbers again, for visibility only
n, phi = p * q, (p - 1) * (q - 1)
e = 17
d = pow(e, -1, phi)

document = 42
signature = pow(document, d, n)          # signed with the PRIVATE key
print(f"document {document}, signature {signature}")

print("verified by anyone with the public key:", pow(signature, e, n))
forged = signature + 1
print("a forged signature verifies to:        ", pow(forged, e, n), "-- not the document")`,
  output: `document 42, signature 3065
verified by anyone with the public key: 42
a forged signature verifies to:         927 -- not the document`,
  algorithmExplanation: "A signature is asymmetric encryption run the other way round: the private key produces it, and the public key checks it. That gives three things at once — the document has not changed, it came from the holder of the private key, and they cannot later deny signing it. It underpins software updates, certificates and signed tokens. In practice the hash of the document is signed rather than the document itself, because the document is usually far larger than the key.",
  steps: [
    { line: 7, text: "Only the key holder can produce this." },
    { line: 10, text: "Verification recovers the document exactly." },
    { line: 11, text: "An attacker changes one digit of the signature." },
    { line: 12, text: "Verification produces something else, so the check fails." },
  ],
  challenge: {
    title: "Sign the Hash",
    difficulty: "Advanced",
    description: "Real signatures sign a hash of the document rather than the document. Give two reasons.",
    hint: "Size is one of them; think about what else a fixed-length input buys."
  }
},

{
  id: 3222,
  title: "Authentication vs Authorisation",
  category: "security-clarity",
  tag: "Clarity 22 • Authentication vs Authorisation",
  description: "Proving who you are is a separate question from deciding what you may do.",
  concepts: ["identity", "permission", "two checks"],
  codeExample: `users = {"omar": {"password_ok": True, "roles": {"viewer"}},
         "sara": {"password_ok": True, "roles": {"viewer", "editor"}}}

def authenticate(name, password_ok):
    return name in users and password_ok

def authorise(name, action):
    needed = {"read": "viewer", "publish": "editor"}[action]
    return needed in users[name]["roles"]

for name, action in [("omar", "read"), ("omar", "publish"), ("sara", "publish")]:
    signed_in = authenticate(name, users[name]["password_ok"])
    allowed = signed_in and authorise(name, action)
    print(f"{name} wants to {action:<8} signed in: {signed_in}, allowed: {allowed}")`,
  output: `omar wants to read     signed in: True, allowed: True
omar wants to publish  signed in: True, allowed: False
sara wants to publish  signed in: True, allowed: True`,
  algorithmExplanation: "Authentication answers 'who is this?' and authorisation answers 'may they do this particular thing?'. They fail in different ways and are fixed in different places: a login bug lets the wrong person in, while an authorisation bug lets the right person do the wrong thing. The most common web vulnerability of all is a system that authenticates carefully and then never checks whether this user is allowed to touch this record.",
  steps: [
    { line: 4, text: "Check one: is this really who they claim to be?" },
    { line: 7, text: "Check two: is this identity permitted to do this?" },
    { line: 12, text: "Being signed in decides nothing about permissions." },
    { line: 14, text: "Omar is authenticated and still refused." },
  ],
  challenge: {
    title: "The Missing Check",
    difficulty: "Beginner",
    description: "An endpoint is /invoice/<id> and it verifies the session. What second check is missing, and what is an attacker's first experiment?",
    hint: "Changing the id to someone else's invoice number."
  }
},

{
  id: 3223,
  title: "Session",
  category: "security-clarity",
  tag: "Clarity 23 • Session",
  description: "A server-side record that lets one login stand in for every later request.",
  concepts: ["state", "session id", "lookup"],
  codeExample: `import secrets

sessions = {}

def log_in(user):
    sid = secrets.token_hex(8)
    sessions[sid] = {"user": user, "requests": 0}
    return sid

def request(sid):
    if sid not in sessions:
        return "rejected: unknown session"
    sessions[sid]["requests"] += 1
    return f"served for {sessions[sid]['user']} (request {sessions[sid]['requests']})"

sid = log_in("omar")
print("session id length:", len(sid), "hex characters")
print(request(sid))
print(request(sid))
print(request("0000000000000000"))`,
  output: `session id length: 16 hex characters
served for omar (request 1)
served for omar (request 2)
rejected: unknown session`,
  algorithmExplanation: "HTTP does not remember anything between requests, so a login has to be turned into something the browser can present again. A session is the server-side answer: the server keeps the state and hands out an opaque identifier. Everything then rests on that identifier being unguessable, delivered only over TLS, marked HttpOnly so scripts cannot read it, and invalidated on logout — because whoever holds it is the user, as far as the server is concerned.",
  steps: [
    { line: 6, text: "The identifier must be unguessable, so it comes from secrets." },
    { line: 7, text: "The real state stays on the server." },
    { line: 11, text: "An unknown identifier gets nothing." },
    { line: 20, text: "Guessing is the attack, which is why the id is random." },
  ],
  challenge: {
    title: "Log Out Properly",
    difficulty: "Intermediate",
    description: "Write log_out(sid). Why is deleting the server-side record necessary even though the browser also drops the cookie?",
    hint: "The browser is not the only thing that could still hold that value."
  }
},

{
  id: 3224,
  title: "Token Expiry",
  category: "security-clarity",
  tag: "Clarity 24 • Token Expiry",
  description: "Giving credentials a deadline, so a leaked one stops working without anyone noticing the leak.",
  concepts: ["lifetime", "revocation", "blast radius"],
  codeExample: `issued_at = 1_700_000_000          # a fixed instant, so the example is reproducible
short_lived = issued_at + 900      # 15 minutes
long_lived = issued_at + 31_536_000  # one year

def valid(expires_at, now):
    return "valid" if now < expires_at else "expired"

leak_discovered = issued_at + 86_400      # the leak is found a day later
for label, expiry in [("15-minute token", short_lived), ("1-year token", long_lived)]:
    print(f"{label:<16} at the moment of discovery: {valid(expiry, leak_discovered)}")

print("\\nwindow of exposure: 15 minutes, or 365 days")`,
  output: `15-minute token  at the moment of discovery: expired
1-year token     at the moment of discovery: valid

window of exposure: 15 minutes, or 365 days`,
  algorithmExplanation: "Credentials leak: into logs, into screenshots, into a repository, into a support ticket. Expiry decides how long that matters. A short-lived token limits the damage to a window measured in minutes and costs a refresh mechanism; a long-lived one is convenient until the day it is not. The practical rule is that the lifetime should be shorter than the time it typically takes you to notice a leak.",
  steps: [
    { line: 1, text: "A fixed clock keeps the example deterministic." },
    { line: 5, text: "Validity is a comparison against the current time, nothing more." },
    { line: 8, text: "Detection is slow; that is the assumption to design around." },
    { line: 12, text: "The lifetime is the exposure, whether or not anything goes wrong." },
  ],
  challenge: {
    title: "Pick Two Lifetimes",
    difficulty: "Intermediate",
    description: "Choose lifetimes for a browser session token and for a machine-to-machine API key, and justify the difference.",
    hint: "One has a human present to re-authenticate; the other does not."
  }
},

{
  id: 3225,
  title: "Multi-Factor Authentication",
  category: "security-clarity",
  tag: "Clarity 25 • Multi-Factor Authentication",
  description: "Requiring evidence of two different kinds, so a stolen password alone is not enough.",
  concepts: ["factors", "one-time code", "independence"],
  codeExample: `import hashlib, hmac, struct

def totp(secret: bytes, counter: int, digits: int = 6) -> str:
    mac = hmac.new(secret, struct.pack(">Q", counter), hashlib.sha1).digest()
    offset = mac[-1] & 0x0F
    code = struct.unpack(">I", mac[offset:offset + 4])[0] & 0x7FFF_FFFF
    return str(code % 10 ** digits).zfill(digits)

secret = b"shared-device-secret"
for counter in (57_000_000, 57_000_001, 57_000_002):
    print(f"30-second window {counter}: {totp(secret, counter)}")

print("\\nfactor 1: something you know (the password)")
print("factor 2: something you have (the device holding this secret)")`,
  output: `30-second window 57000000: 728409
30-second window 57000001: 617002
30-second window 57000002: 057874

factor 1: something you know (the password)
factor 2: something you have (the device holding this secret)`,
  algorithmExplanation: "A second factor only helps if it is a different kind of evidence. Two passwords are one factor twice over; a password plus a code from a device you hold is two, because compromising both usually requires two different kinds of attack. The code here is standard TOTP: the device and the server share a secret and both derive the same six digits from the current 30-second window, so nothing is transmitted that an attacker could replay later.",
  steps: [
    { line: 3, text: "An HMAC over the time window, truncated to six digits." },
    { line: 5, text: "The last nibble picks where to read the code from." },
    { line: 10, text: "A different code every 30 seconds, from the same secret." },
    { line: 14, text: "The second factor is a different kind of evidence, not a second password." },
  ],
  challenge: {
    title: "Which Are Independent?",
    difficulty: "Advanced",
    description: "Password plus SMS code, password plus security question, password plus hardware key. Rank them and say what breaks each one.",
    hint: "Ask what a single attack — phishing, SIM swap, a data breach — would get in each case."
  }
},

{
  id: 3226,
  title: "Role-Based Access Control",
  category: "security-clarity",
  tag: "Clarity 26 • Role-Based Access Control",
  description: "Attaching permissions to roles and people to roles, instead of to each person directly.",
  concepts: ["roles", "indirection", "maintenance"],
  codeExample: `role_permissions = {
    "viewer": {"read"},
    "editor": {"read", "write"},
    "admin":  {"read", "write", "delete", "manage_users"},
}
people = {"omar": {"viewer"}, "sara": {"editor"}, "dilan": {"editor", "admin"}}

def allowed(person, action):
    granted = set().union(*(role_permissions[r] for r in people[person]))
    return action in granted

for person in people:
    roles = str(sorted(people[person]))
    print(f"{person:<6} roles {roles:<22} can delete: {allowed(person, 'delete')}")

print("\\nadd 'export' to the editor role and two people gain it at once")`,
  output: `omar   roles ['viewer']             can delete: False
sara   roles ['editor']             can delete: False
dilan  roles ['admin', 'editor']    can delete: True

add 'export' to the editor role and two people gain it at once`,
  algorithmExplanation: "Granting permissions directly to people works until there are forty people and nobody remembers why a particular one can delete things. Roles add a layer of indirection: permissions belong to job functions, and people are assigned job functions. Reviewing access becomes reviewing a handful of roles instead of hundreds of individual grants, and removing someone's access becomes removing their role rather than hunting for every grant they collected.",
  steps: [
    { line: 1, text: "Permissions are defined once, per role." },
    { line: 6, text: "People hold roles, not permissions." },
    { line: 9, text: "Someone's permissions are the union of their roles'." },
    { line: 16, text: "One edit, applied consistently — which cuts both ways." },
  ],
  challenge: {
    title: "The Leaver",
    difficulty: "Intermediate",
    description: "Someone changes team. Compare what you must do under direct grants and under roles, and say which is likelier to leave stale access behind.",
    hint: "Count how many places you have to remember to look."
  }
},

{
  id: 3227,
  title: "Rate Limiting",
  category: "security-clarity",
  tag: "Clarity 27 • Rate Limiting",
  description: "Capping how often something can be attempted, which turns an instant attack into an impractical one.",
  concepts: ["throttling", "brute force", "budget"],
  codeExample: `attempts = {}
LIMIT, WINDOW = 5, 60          # five attempts per 60-second window

def try_login(user, now):
    recent = [t for t in attempts.get(user, []) if now - t < WINDOW]
    if len(recent) >= LIMIT:
        attempts[user] = recent
        return "rate limited"
    recent.append(now)
    attempts[user] = recent
    return f"allowed ({LIMIT - len(recent)} left in this window)"

for second in (0, 1, 2, 3, 4, 5, 6, 70):
    print(f"t={second:>3}s: {try_login('omar', second)}")`,
  output: `t=  0s: allowed (4 left in this window)
t=  1s: allowed (3 left in this window)
t=  2s: allowed (2 left in this window)
t=  3s: allowed (1 left in this window)
t=  4s: allowed (0 left in this window)
t=  5s: rate limited
t=  6s: rate limited
t= 70s: allowed (4 left in this window)`,
  algorithmExplanation: "An online guessing attack depends on being able to try quickly. A limit of five attempts a minute reduces a million-guess attack from minutes to years, without inconveniencing a person who mistyped their password twice. Limit by account and by source address — by account alone lets an attacker spread guesses across many accounts, and by address alone lets them rotate through proxies.",
  steps: [
    { line: 2, text: "The budget, and the period it refills over." },
    { line: 5, text: "Only attempts inside the window count." },
    { line: 6, text: "Past the budget, the request is refused without checking the password." },
    { line: 13, text: "The sixth attempt is refused; once the window has passed the budget refills." },
  ],
  challenge: {
    title: "Spread the Guesses",
    difficulty: "Intermediate",
    description: "An attacker tries one password against 10,000 accounts instead of 10,000 passwords against one. Does this limit stop them?",
    hint: "Per-account limits do not see an attack spread across accounts."
  }
},

{
  id: 3228,
  title: "Credential Stuffing",
  category: "security-clarity",
  tag: "Clarity 28 • Credential Stuffing",
  description: "Replaying username and password pairs stolen from one site against another, which works because people reuse.",
  concepts: ["reuse", "breach data", "detection"],
  codeExample: `# Pairs leaked from some other site.
leaked = [("omar@example.com", "summer2024"), ("sara@example.com", "hunter2"),
          ("dilan@example.com", "qwerty123")]

# What this site actually stores.
here = {"omar@example.com": "summer2024",      # reused -- this account falls
        "sara@example.com": "k9!fVqx2#mLp",    # unique -- safe
        "dilan@example.com": "7rTz$eW1&nQ4"}   # unique -- safe

succeeded = [email for email, password in leaked if here.get(email) == password]
print(f"pairs tried: {len(leaked)}")
print(f"accounts taken over: {len(succeeded)} -> {succeeded}")
print("\\nno password was guessed here; they were all already known")`,
  output: `pairs tried: 3
accounts taken over: 1 -> ['omar@example.com']

no password was guessed here; they were all already known`,
  algorithmExplanation: "Credential stuffing is not guessing. The attacker already has valid pairs from someone else's breach and is simply checking where else they work, which is why the success rate is low per attempt and enormous in absolute numbers. Password complexity rules do not help, because the password was strong and still leaked. What helps is a second factor, checking new passwords against known-breached lists, and noticing the traffic pattern: many accounts, one attempt each, all failing.",
  steps: [
    { line: 2, text: "Real pairs, taken from a different site entirely." },
    { line: 6, text: "Reuse is the whole vulnerability." },
    { line: 10, text: "No guessing: the password is simply presented." },
    { line: 13, text: "Which is why complexity rules do not defend against this." },
  ],
  challenge: {
    title: "Detect It",
    difficulty: "Intermediate",
    description: "Describe the traffic pattern of a stuffing attack, and one signal that separates it from many users forgetting their passwords.",
    hint: "Look at how many distinct accounts one source touches, and the attempts per account."
  }
},

{
  id: 3229,
  title: "Port",
  category: "security-clarity",
  tag: "Clarity 29 • Port",
  description: "A numbered door on a host: one address, many services, each listening on its own number.",
  concepts: ["listening", "service", "exposure"],
  codeExample: `well_known = {22: "SSH", 25: "SMTP", 53: "DNS", 80: "HTTP", 443: "HTTPS",
              3306: "MySQL", 5432: "PostgreSQL", 6379: "Redis"}

listening = [22, 80, 443, 6379]
for port in listening:
    service = well_known.get(port, "unknown")
    risk = "should not face the internet" if port in (3306, 5432, 6379) else "expected"
    print(f"port {port:<5} {service:<11} {risk}")

print("\\nthe database port is the finding: Redis on 6379, reachable")`,
  output: `port 22    SSH         expected
port 80    HTTP        expected
port 443   HTTPS       expected
port 6379  Redis       should not face the internet

the database port is the finding: Redis on 6379, reachable`,
  algorithmExplanation: "A host has one address and many services, so ports are how a packet finds the right one. Knowing the common numbers is the fastest security check there is: a web server listening on 80 and 443 is expected, and a database listening where the internet can reach it is a finding regardless of whether it has a password. Everything listening is part of the attack surface, and most scanning is simply asking which ports answer.",
  steps: [
    { line: 1, text: "The numbers are a convention, not a rule." },
    { line: 4, text: "Four services answering on this host." },
    { line: 7, text: "Some services should never be reachable from outside." },
    { line: 10, text: "One line of the list is the whole report." },
  ],
  challenge: {
    title: "Close It Properly",
    difficulty: "Beginner",
    description: "Two fixes: a firewall rule blocking 6379, or binding the service to 127.0.0.1. Which is stronger, and why not both?",
    hint: "One depends on a rule staying correct; the other means it never listens externally at all."
  }
},

{
  id: 3230,
  title: "TCP Handshake",
  category: "security-clarity",
  tag: "Clarity 30 • TCP Handshake",
  description: "Three messages that establish a connection, and the reason a half-open one is a denial-of-service tool.",
  concepts: ["SYN", "SYN-ACK", "ACK"],
  codeExample: `def handshake(client_replies: bool):
    log = ["client -> server: SYN", "server -> client: SYN-ACK"]
    if not client_replies:
        log.append("server: waiting... connection half-open, resources held")
        return log, "never established"
    log.append("client -> server: ACK")
    return log, "established"

for replies in (True, False):
    steps, outcome = handshake(replies)
    for line in steps:
        print("  " + line)
    print(f"  => {outcome}\\n")`,
  output: `  client -> server: SYN
  server -> client: SYN-ACK
  client -> server: ACK
  => established

  client -> server: SYN
  server -> client: SYN-ACK
  server: waiting... connection half-open, resources held
  => never established`,
  algorithmExplanation: "TCP establishes a connection in three messages: the client asks, the server agrees and reserves state, and the client confirms. The asymmetry in the middle is the security point — after the second message the server is holding resources for a connection that may never complete. A flood of first messages from forged addresses fills that table, which is a SYN flood, and the standard defence is SYN cookies, where the server encodes its state into the reply instead of storing it.",
  steps: [
    { line: 1, text: "Three messages, in a fixed order." },
    { line: 3, text: "The client can simply stop after the server has committed." },
    { line: 4, text: "The server is holding state for a connection that will never exist." },
    { line: 9, text: "One completes; one leaves the server waiting." },
  ],
  challenge: {
    title: "Multiply It",
    difficulty: "Intermediate",
    description: "An attacker sends a million first messages from forged addresses. What runs out, and why does the forged address make it worse?",
    hint: "The replies go somewhere else, so nothing ever completes or is cleaned up quickly."
  }
},

{
  id: 3231,
  title: "TLS",
  category: "security-clarity",
  tag: "Clarity 31 • TLS",
  description: "What the S in HTTPS actually provides: a private, unaltered, authenticated channel.",
  concepts: ["confidentiality", "integrity", "identity"],
  codeExample: `guarantees = {
    "nobody on the path can read it":            "confidentiality",
    "nobody on the path can change it silently": "integrity",
    "the server is who the certificate says":    "authentication",
}
for claim, name in guarantees.items():
    print(f"{name:<16} {claim}")

print("\\nwhat TLS does NOT provide:")
for gap in ("the site is honest", "the server stores your data safely",
            "the page has no vulnerabilities"):
    print("  -", gap)`,
  output: `confidentiality  nobody on the path can read it
integrity        nobody on the path can change it silently
authentication   the server is who the certificate says

what TLS does NOT provide:
  - the site is honest
  - the server stores your data safely
  - the page has no vulnerabilities`,
  algorithmExplanation: "TLS protects data in transit and nothing else. It makes the channel private, detects tampering, and confirms that the server presenting the certificate controls that domain. It says nothing about whether the site is trustworthy, whether the data is safe once it arrives, or whether the application has bugs — which is why a padlock on a phishing page is entirely normal and proves only that the phishing page has a valid certificate for its own domain.",
  steps: [
    { line: 1, text: "Three separate guarantees, often spoken of as one." },
    { line: 6, text: "Each one is a distinct property with a distinct mechanism." },
    { line: 9, text: "The limits matter as much as the guarantees." },
    { line: 10, text: "A padlock on a phishing page is perfectly normal." },
  ],
  challenge: {
    title: "Explain the Padlock",
    difficulty: "Intermediate",
    description: "Someone asks whether a padlock means a site is safe to enter card details into. Answer in two sentences.",
    hint: "Say what it proves and what it does not."
  }
},

{
  id: 3232,
  title: "Certificate",
  category: "security-clarity",
  tag: "Clarity 32 • Certificate",
  description: "A signed statement binding a public key to a domain name, and the chain of trust behind it.",
  concepts: ["binding", "chain", "authority"],
  codeExample: `certificate = {
    "subject": "shop.example.com",
    "public_key": "ab12cd34...",
    "issuer": "Example CA",
    "not_after": "2027-01-31",
    "signature": "signed by Example CA's private key",
}
for field, value in certificate.items():
    print(f"{field:<12}: {value}")

checks = {
    "name matches the address you typed": True,
    "not expired":                        True,
    "issuer is in the trust store":       True,
    "signature verifies":                 True,
}
print("\\nbrowser checks, all of which must pass:")
for check, passed in checks.items():
    print(f"  {check:<36} {passed}")`,
  output: `subject     : shop.example.com
public_key  : ab12cd34...
issuer      : Example CA
not_after   : 2027-01-31
signature   : signed by Example CA's private key

browser checks, all of which must pass:
  name matches the address you typed   True
  not expired                          True
  issuer is in the trust store         True
  signature verifies                   True`,
  algorithmExplanation: "A certificate says: this public key belongs to this domain, and an authority the browser already trusts has signed that claim. The browser verifies the signature, the name, the dates and the chain up to a root it ships with. Any one of those failing produces the warning page — and the warning matters, because a certificate that fails the name check is exactly what a machine-in-the-middle attack looks like from the client side.",
  steps: [
    { line: 2, text: "The name the key is bound to." },
    { line: 4, text: "Who vouched for the binding." },
    { line: 6, text: "Verifiable by anyone holding the issuer's public key." },
    { line: 11, text: "Four checks, and all of them must pass." },
  ],
  challenge: {
    title: "The Warning Page",
    difficulty: "Advanced",
    description: "A certificate is valid and unexpired but issued for a different domain. What attack does that look like, and should you click through?",
    hint: "The name check is the part that binds the key to the site you asked for."
  }
},

{
  id: 3233,
  title: "Man-in-the-Middle",
  category: "security-clarity",
  tag: "Clarity 33 • Man-in-the-Middle",
  description: "An attacker sitting on the path, relaying both sides while reading or changing what passes through.",
  concepts: ["relay", "interception", "authentication"],
  codeExample: `def deliver(message, attacker_on_path, authenticated):
    if not attacker_on_path:
        return message
    if authenticated:
        return f"{message}  [tampering detected -- signature no longer valid]"
    return message.replace("account 44", "account 99")

original = "transfer 500 to account 44"
for on_path, authed in [(False, False), (True, False), (True, True)]:
    label = f"attacker={on_path}, authenticated={authed}"
    print(f"{label:<36} -> {deliver(original, on_path, authed)}")`,
  output: `attacker=False, authenticated=False  -> transfer 500 to account 44
attacker=True, authenticated=False   -> transfer 500 to account 99
attacker=True, authenticated=True    -> transfer 500 to account 44  [tampering detected -- signature no longer valid]`,
  algorithmExplanation: "Anyone on the network path — a cafe router, a compromised switch, an ISP — can relay traffic while reading and altering it. Encryption alone is not enough, because an attacker who can substitute their own key can decrypt, change and re-encrypt. What stops it is authentication: verifying that the key belongs to the party you meant to reach, which is precisely the job of certificates, and the reason certificate warnings should never be clicked through on a public network.",
  steps: [
    { line: 1, text: "Whether the message survives depends on two separate things." },
    { line: 4, text: "Authentication is what makes tampering detectable." },
    { line: 6, text: "Unauthenticated traffic can be rewritten silently." },
    { line: 9, text: "Being on the path is only dangerous without authentication." },
  ],
  challenge: {
    title: "Public Wi-Fi",
    difficulty: "Intermediate",
    description: "Which of these still protects you on a hostile network: HTTPS with a valid certificate, a VPN, or a password on the Wi-Fi itself?",
    hint: "Ask in each case who holds the key you are authenticating against."
  }
},

{
  id: 3234,
  title: "Firewall Rule",
  category: "security-clarity",
  tag: "Clarity 34 • Firewall Rule",
  description: "An ordered list of allow and deny decisions, ending in a default that decides everything unmatched.",
  concepts: ["order", "default deny", "matching"],
  codeExample: `rules = [
    ("allow", "0.0.0.0/0",    443),
    ("allow", "10.0.0.0/8",   22),
    ("deny",  "0.0.0.0/0",    22),
]
DEFAULT = "deny"

def decide(source_is_internal, port):
    for action, scope, rule_port in rules:
        internal_only = scope == "10.0.0.0/8"
        if rule_port == port and (not internal_only or source_is_internal):
            return f"{action} (matched {scope}:{rule_port})"
    return f"{DEFAULT} (default)"

for internal, port in [(False, 443), (True, 22), (False, 22), (False, 6379)]:
    print(f"internal={internal!s:<5} port {port:<5} -> {decide(internal, port)}")`,
  output: `internal=False port 443   -> allow (matched 0.0.0.0/0:443)
internal=True  port 22    -> allow (matched 10.0.0.0/8:22)
internal=False port 22    -> deny (matched 0.0.0.0/0:22)
internal=False port 6379  -> deny (default)`,
  algorithmExplanation: "A firewall evaluates rules in order and stops at the first match, so rule order is part of the meaning: moving the deny above the allow changes the policy entirely. The most important line is the last one — a default of deny means anything you forgot is blocked, while a default of allow means anything you forgot is exposed. Every well-run firewall ends in deny, and the rules above it are the explicit exceptions.",
  steps: [
    { line: 1, text: "Evaluated top to bottom; the first match wins." },
    { line: 6, text: "What happens to everything nobody thought about." },
    { line: 11, text: "A rule matches on both the source and the port." },
    { line: 15, text: "Port 6379 matches nothing, so the default decides it." },
  ],
  challenge: {
    title: "Reorder It",
    difficulty: "Intermediate",
    description: "Move the deny rule for port 22 above the allow rule. What breaks, and what does that tell you about reviewing firewall changes?",
    hint: "The first match wins, so the internal allow is never reached."
  }
},

{
  id: 3235,
  title: "SQL Injection",
  category: "security-clarity",
  tag: "Clarity 35 • SQL Injection",
  description: "Input that stops being data and becomes part of the query, because the query was built by gluing strings.",
  concepts: ["string building", "data as code", "injection"],
  codeExample: `import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE users (name TEXT, role TEXT)")
db.executemany("INSERT INTO users VALUES (?, ?)",
               [("omar", "viewer"), ("sara", "editor"), ("root", "admin")])

def unsafe(name):
    query = "SELECT name, role FROM users WHERE name = '" + name + "'"
    return query, db.execute(query).fetchall()

query, rows = unsafe("omar")
print("query:", query)
print("rows :", rows)

query, rows = unsafe("x' OR '1'='1")
print("\\nquery:", query)
print("rows :", rows)`,
  output: `query: SELECT name, role FROM users WHERE name = 'omar'
rows : [('omar', 'viewer')]

query: SELECT name, role FROM users WHERE name = 'x' OR '1'='1'
rows : [('omar', 'viewer'), ('sara', 'editor'), ('root', 'admin')]`,
  algorithmExplanation: "The database is handed one string and has no way to know which parts came from you and which came from the user. Once an apostrophe from the input closes the quote, everything after it is parsed as SQL. The fix is never to escape more carefully — it is to stop building the query from strings at all, so the structure is fixed before any input is seen. That is the next concept.",
  steps: [
    { line: 9, text: "Input is concatenated into the query text." },
    { line: 12, text: "With ordinary input it works, which is why the bug survives review." },
    { line: 16, text: "The apostrophe closes the quote and the rest becomes SQL." },
    { line: 14, text: "Every row is returned, including the admin." },
  ],
  challenge: {
    title: "Try the Other Direction",
    difficulty: "Intermediate",
    description: "What would the input `x'; DROP TABLE users; --` produce as a query string? Why is escaping apostrophes not a complete fix?",
    hint: "There is more than one way for input to change the query's structure."
  }
},

{
  id: 3236,
  title: "Parameterised Query",
  category: "security-clarity",
  tag: "Clarity 36 • Parameterised Query",
  description: "Sending the query and the values separately, so input can never change the structure.",
  concepts: ["placeholders", "binding", "separation"],
  codeExample: `import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE users (name TEXT, role TEXT)")
db.executemany("INSERT INTO users VALUES (?, ?)",
               [("omar", "viewer"), ("sara", "editor"), ("root", "admin")])

def safe(name):
    return db.execute("SELECT name, role FROM users WHERE name = ?", (name,)).fetchall()

print("safe('omar')         ->", safe("omar"))
print("safe(\\"x' OR '1'='1\\") ->", safe("x' OR '1'='1"))
print("\\nthe second input was searched for as a literal name, and matched nothing")`,
  output: `safe('omar')         -> [('omar', 'viewer')]
safe("x' OR '1'='1") -> []

the second input was searched for as a literal name, and matched nothing`,
  algorithmExplanation: "A placeholder tells the database that a value goes here, and the value is sent separately from the query text. The structure is therefore decided before any input arrives, and no input can alter it — not an apostrophe, not a semicolon, not a comment marker. This is the complete fix, it is not slower, and it works the same way in every database library. The one thing placeholders cannot parameterise is a table or column name, which must come from an allowlist instead.",
  steps: [
    { line: 9, text: "The ? is a placeholder; the value travels separately." },
    { line: 11, text: "Ordinary input behaves exactly as before." },
    { line: 12, text: "The attack string is treated as a name to look for." },
    { line: 13, text: "No row is called that, so nothing comes back." },
  ],
  challenge: {
    title: "The One Gap",
    difficulty: "Intermediate",
    description: "You need the sort column to come from a query parameter. Placeholders cannot do that — what do you use instead?",
    hint: "An allowlist of the column names you actually permit."
  }
},

{
  id: 3237,
  title: "Cross-Site Scripting",
  category: "security-clarity",
  tag: "Clarity 37 • Cross-Site Scripting",
  description: "User input echoed into a page as markup, so the attacker's script runs with the site's own privileges.",
  concepts: ["reflected input", "script execution", "context"],
  codeExample: `def render_comment(text):
    return f"<div class='comment'>{text}</div>"

print(render_comment("Nice article!"))
print(render_comment("<script>steal(document.cookie)</script>"))

print("\\nthe second one is no longer a comment -- it is markup the browser will run")
print("and it runs as the site, so it can read the session cookie")`,
  output: `<div class='comment'>Nice article!</div>
<div class='comment'><script>steal(document.cookie)</script></div>

the second one is no longer a comment -- it is markup the browser will run
and it runs as the site, so it can read the session cookie`,
  algorithmExplanation: "Cross-site scripting happens when input is placed into a page without being treated as text. The browser cannot tell the difference between markup you wrote and markup a commenter supplied, so the injected script runs with the page's origin: it can read cookies not marked HttpOnly, alter the page and make requests as the logged-in user. Note that the output above is just a string — nothing is executed here; the danger appears only when a browser parses it.",
  steps: [
    { line: 1, text: "Input is placed straight into the markup." },
    { line: 4, text: "Harmless input produces the intended element." },
    { line: 5, text: "Markup in, markup out, and the browser will parse it." },
    { line: 8, text: "Same origin as the page means the site's own privileges." },
  ],
  challenge: {
    title: "Three Contexts",
    difficulty: "Intermediate",
    description: "The same value could land inside an element, inside an attribute, or inside a script block. Why does each need different treatment?",
    hint: "What terminates the surrounding context is different in each case."
  }
},

{
  id: 3238,
  title: "Output Encoding",
  category: "security-clarity",
  tag: "Clarity 38 • Output Encoding",
  description: "Escaping the characters that carry meaning in the destination, so input renders as text rather than code.",
  concepts: ["escaping", "context", "rendering"],
  codeExample: `import html

comment = "<script>steal(document.cookie)</script>"

escaped = html.escape(comment)
print("raw     :", comment)
print("escaped :", escaped)
print("in page :", f"<div class='comment'>{escaped}</div>")

print("\\nthe browser shows the text and parses no tag")
print("quote handling:", html.escape('a \\" b \\' c', quote=True))`,
  output: `raw     : <script>steal(document.cookie)</script>
escaped : &lt;script&gt;steal(document.cookie)&lt;/script&gt;
in page : <div class='comment'>&lt;script&gt;steal(document.cookie)&lt;/script&gt;</div>

the browser shows the text and parses no tag
quote handling: a &quot; b &#x27; c`,
  algorithmExplanation: "Encoding converts the characters that would be read as structure into their harmless equivalents: < becomes &lt;, & becomes &amp;, and quotes are escaped when the value lands inside an attribute. It must match the destination — HTML escaping does nothing for a value going into a JavaScript string or a URL. The rule is to encode at the moment of output, in the context of that output, rather than trying to sanitise input on the way in.",
  steps: [
    { line: 5, text: "The structural characters become entities." },
    { line: 8, text: "The value now sits inside the element as text." },
    { line: 10, text: "Nothing about it is markup any more." },
    { line: 11, text: "Attribute contexts need the quotes escaped too." },
  ],
  challenge: {
    title: "Wrong Context",
    difficulty: "Intermediate",
    description: "A value is HTML-escaped and then inserted into `<a href=\"...\">`. Name an input that still causes trouble.",
    hint: "URL schemes are not HTML structure, so HTML escaping does not touch them."
  }
},

{
  id: 3239,
  title: "Cross-Site Request Forgery",
  category: "security-clarity",
  tag: "Clarity 39 • Cross-Site Request Forgery",
  description: "Another site causing the browser to send an authenticated request that the user never intended.",
  concepts: ["ambient authority", "csrf token", "origin"],
  codeExample: `session_cookie = "sid=abc123"          # the browser attaches this automatically

def transfer(cookie, csrf_token, expected_token):
    if not cookie:
        return "rejected: not signed in"
    if csrf_token != expected_token:
        return "rejected: CSRF token missing or wrong"
    return "transfer performed"

expected = "t-9f2c"
print("genuine form  :", transfer(session_cookie, "t-9f2c", expected))
print("attacker page :", transfer(session_cookie, None, expected))
print("\\nthe cookie was sent in both cases -- the browser does that automatically")
print("only the token tells the two requests apart")`,
  output: `genuine form  : transfer performed
attacker page : rejected: CSRF token missing or wrong

the cookie was sent in both cases -- the browser does that automatically
only the token tells the two requests apart`,
  algorithmExplanation: "Browsers attach cookies to a request based on where it is going, not on where it came from, so a form on any site can cause an authenticated request to yours. The defence is to require something the attacker cannot read or guess: a token tied to the session, placed in the form and checked on submission. SameSite cookie settings block the common cases as well, and both are worth having — the token does not depend on browser behaviour you do not control.",
  steps: [
    { line: 1, text: "Authentication travels with the request whoever triggered it." },
    { line: 6, text: "The token is the part an attacker's page cannot supply." },
    { line: 12, text: "A valid session and no token: refused." },
    { line: 13, text: "The cookie proves identity, not intent." },
  ],
  challenge: {
    title: "Why Not Check the Referer?",
    difficulty: "Advanced",
    description: "Checking the Referer header seems simpler than tokens. Give two reasons it is not enough on its own.",
    hint: "Think about when that header is absent, and who controls it."
  }
},

{
  id: 3240,
  title: "Same-Origin Policy",
  category: "security-clarity",
  tag: "Clarity 40 • Same-Origin Policy",
  description: "The browser rule that keeps one site's scripts from reading another site's pages and data.",
  concepts: ["origin", "isolation", "scheme host port"],
  codeExample: `def origin(url):
    scheme, rest = url.split("://", 1)
    host = rest.split("/", 1)[0]
    if ":" not in host:
        host += ":443" if scheme == "https" else ":80"
    return f"{scheme}://{host}"

page = "https://bank.example.com/account"
for other in ["https://bank.example.com/transfers",
              "http://bank.example.com/account",
              "https://evil.example.com/page",
              "https://bank.example.com:8443/account"]:
    same = origin(page) == origin(other)
    print(f"{origin(other):<34} same origin as the page: {same}")`,
  output: `https://bank.example.com:443       same origin as the page: True
http://bank.example.com:80         same origin as the page: False
https://evil.example.com:443       same origin as the page: False
https://bank.example.com:8443      same origin as the page: False`,
  algorithmExplanation: "An origin is the scheme, host and port together, and all three must match. A script on a page may read data from its own origin and not from any other, which is the reason a malicious tab cannot simply read your inbox. Note what it does not stop: a cross-origin request can still be sent, and the response is merely hidden from the script — which is exactly why cross-site request forgery remains a separate problem needing a separate defence.",
  steps: [
    { line: 1, text: "Scheme, host and port together make the origin." },
    { line: 4, text: "A missing port means the scheme's default." },
    { line: 9, text: "A different path is the same origin." },
    { line: 13, text: "A different scheme, host or port is a different origin." },
  ],
  challenge: {
    title: "Sent but Unreadable",
    difficulty: "Intermediate",
    description: "The policy hides the response, not the request. Which attack does that gap leave open, and what fixes it?",
    hint: "Sending the request is enough when the request itself changes something."
  }
},

{
  id: 3241,
  title: "Input Validation",
  category: "security-clarity",
  tag: "Clarity 41 • Input Validation",
  description: "Accepting only what matches a known-good shape, rather than trying to list everything bad.",
  concepts: ["allowlist", "denylist", "shape"],
  codeExample: `import re

bad_patterns = ["<script", "DROP TABLE", "../"]
def denylist(value):
    return not any(p.lower() in value.lower() for p in bad_patterns)

def allowlist(value):
    return bool(re.fullmatch(r"[a-z0-9_]{3,16}", value))

for value in ["omar_99", "<script>x</script>", "<ScRiPt>x", "'; DROP  TABLE t --"]:
    print(f"{value:<22} denylist: {denylist(value)!s:<6} allowlist: {allowlist(value)}")`,
  output: `omar_99                denylist: True   allowlist: True
<script>x</script>     denylist: False  allowlist: False
<ScRiPt>x              denylist: False  allowlist: False
'; DROP  TABLE t --    denylist: True   allowlist: False`,
  algorithmExplanation: "A denylist has to anticipate every dangerous form, and attackers spend their time finding the one that was missed: different casing, extra whitespace, alternative encodings. An allowlist states what a valid value looks like — three to sixteen lowercase letters, digits and underscores — and rejects everything else, including forms nobody thought of. Validation is about shape and is not a substitute for parameterised queries and output encoding; it is the first layer, not the only one.",
  steps: [
    { line: 3, text: "A list of things to forbid, which can never be complete." },
    { line: 7, text: "A description of what a valid value is." },
    { line: 10, text: "Two of these slip past the denylist." },
    { line: 11, text: "The allowlist rejects all three without knowing what they are." },
  ],
  challenge: {
    title: "Write One",
    difficulty: "Intermediate",
    description: "Write an allowlist for a UK-style postcode field. What do you do about values that are legitimate but unusual?",
    hint: "An allowlist that is too narrow rejects real users, which is its own kind of failure."
  }
},

{
  id: 3242,
  title: "Path Traversal",
  category: "security-clarity",
  tag: "Clarity 42 • Path Traversal",
  description: "A filename from a request escaping the directory it was supposed to stay inside.",
  concepts: ["normalisation", "containment", "resolution"],
  codeExample: `from pathlib import PurePosixPath

BASE = PurePosixPath("/srv/uploads")

def naive(name):
    return BASE / name                      # trusts the name

def contained(name):
    parts = []
    for part in (BASE / name).parts:
        if part == "..":
            if len(parts) > 1:
                parts.pop()
        else:
            parts.append(part)
    resolved = PurePosixPath(*parts)
    inside = resolved == BASE or BASE in resolved.parents
    return resolved if inside else f"rejected -- {resolved} is outside {BASE}"

for name in ("photo.png", "../../etc/passwd"):
    print(f"{name:<18} naive: {naive(name)}")
    print(f"{'':<18} contained: {contained(name)}")`,
  output: `photo.png          naive: /srv/uploads/photo.png
                   contained: /srv/uploads/photo.png
../../etc/passwd   naive: /srv/uploads/../../etc/passwd
                   contained: rejected -- /etc/passwd is outside /srv/uploads`,
  algorithmExplanation: "Joining a base directory to a user-supplied name looks safe until the name contains segments that climb out of it. The check must happen after the path is fully resolved, because the string may not look suspicious until the dots are applied. In real code, resolve the candidate and then confirm the base is one of its parents — and prefer not to use the supplied name at all, storing files under generated identifiers with the original name kept only as metadata.",
  steps: [
    { line: 5, text: "Joining is not validating." },
    { line: 8, text: "Resolve first, then check where the result actually points." },
    { line: 17, text: "The containment check is on the resolved path, not on the input string." },
    { line: 20, text: "One ordinary name, one that climbs out of the directory." },
  ],
  challenge: {
    title: "Remove the Problem",
    difficulty: "Advanced",
    description: "Instead of validating the name, store uploads under a generated id. What does that make impossible, and what do you lose?",
    hint: "If the name is never used as a path, it cannot escape one."
  }
},

{
  id: 3243,
  title: "File Permissions",
  category: "security-clarity",
  tag: "Clarity 43 • File Permissions",
  description: "Read, write and execute bits for owner, group and everyone else — and why a key file must be 600.",
  concepts: ["octal", "owner group other", "exposure"],
  codeExample: `def describe(mode):
    bits = ""
    for shift in (6, 3, 0):
        digit = (mode >> shift) & 0b111
        bits += "r" if digit & 0b100 else "-"
        bits += "w" if digit & 0b010 else "-"
        bits += "x" if digit & 0b001 else "-"
    return bits

for mode, filename in [(0o600, "id_rsa"), (0o644, "index.html"),
                       (0o755, "deploy.sh"), (0o777, "uploads/")]:
    readable_by_all = bool(mode & 0o004)
    print(f"{oct(mode)[2:]:>4}  {describe(mode)}  {filename:<12} world-readable: {readable_by_all}")`,
  output: ` 600  rw-------  id_rsa       world-readable: False
 644  rw-r--r--  index.html   world-readable: True
 755  rwxr-xr-x  deploy.sh    world-readable: True
 777  rwxrwxrwx  uploads/     world-readable: True`,
  algorithmExplanation: "Each of the three digits is a set of three bits, for the owner, the group and everyone else. The security question is almost always the last digit: anything world-readable can be read by every account on the machine, including the one an attacker lands in first. A private key at 644 is a finding even though the file is owned by the right user, and SSH refuses to use it at all — which is a good example of a tool enforcing a rule rather than trusting configuration.",
  steps: [
    { line: 3, text: "Three digits: owner, group, everyone else." },
    { line: 4, text: "Each digit is three bits: read, write, execute." },
    { line: 12, text: "The last digit is where most findings live." },
    { line: 10, text: "A private key is the one that must not be readable by others." },
  ],
  challenge: {
    title: "Fix Three",
    difficulty: "Intermediate",
    description: "Give the right mode for: a private key, a public web page, a directory holding user uploads. Say what each digit is for.",
    hint: "Ask in each case who genuinely needs to read, write or traverse it."
  }
},

{
  id: 3244,
  title: "Privilege Escalation",
  category: "security-clarity",
  tag: "Clarity 44 • Privilege Escalation",
  description: "Turning limited access into more access, usually through something left writable or over-permissioned.",
  concepts: ["pivot", "misconfiguration", "chaining"],
  codeExample: `foothold = {"user": "www-data", "can_write": ["/var/www", "/opt/backup.sh"]}
scheduled = {"/opt/backup.sh": "runs as root every night"}

print("attacker starts as:", foothold["user"])
for path in foothold["can_write"]:
    if path in scheduled:
        print(f"  writable: {path} -- and {scheduled[path]}")
        print("  => tomorrow the attacker's content runs as root")
    else:
        print(f"  writable: {path} -- no escalation by itself")

print("\\nneither fact is a vulnerability alone; together they are root access")`,
  output: `attacker starts as: www-data
  writable: /var/www -- no escalation by itself
  writable: /opt/backup.sh -- and runs as root every night
  => tomorrow the attacker's content runs as root

neither fact is a vulnerability alone; together they are root access`,
  algorithmExplanation: "Attacks rarely arrive as a single flaw. A web application bug gives a shell as an unprivileged account, and escalation is whatever turns that into more: a script running as root that the account can edit, a misconfigured sudo rule, a world-writable service file, an unpatched kernel. This is why findings are reviewed as chains rather than individually — a writable file and a scheduled job are each unremarkable, and together they are a full compromise.",
  steps: [
    { line: 1, text: "The starting position: a low-privilege account." },
    { line: 2, text: "A separate fact, unremarkable on its own." },
    { line: 6, text: "The escalation is the overlap between the two." },
    { line: 12, text: "Which is why findings are reviewed as chains." },
  ],
  challenge: {
    title: "Break the Chain",
    difficulty: "Advanced",
    description: "You can change exactly one thing. Which do you change, and what would an attacker try next?",
    hint: "Removing the write access and changing what the job runs as are not equally durable."
  }
},

{
  id: 3245,
  title: "File Integrity Monitoring",
  category: "security-clarity",
  tag: "Clarity 45 • File Integrity Monitoring",
  description: "Recording hashes of files that should not change, then noticing when one does.",
  concepts: ["baseline", "comparison", "alerting"],
  codeExample: `import hashlib

def digest(content):
    return hashlib.sha256(content.encode()).hexdigest()[:16]

baseline = {
    "/etc/passwd":      digest("root:x:0:0\\nomar:x:1000:1000\\n"),
    "/usr/bin/login":   digest("<binary v1>"),
    "/etc/crontab":     digest("0 3 * * * backup\\n"),
}
now = {
    "/etc/passwd":      digest("root:x:0:0\\nomar:x:1000:1000\\nbackdoor:x:0:0\\n"),
    "/usr/bin/login":   digest("<binary v1>"),
    "/etc/crontab":     digest("0 3 * * * backup\\n"),
}

for path, expected in baseline.items():
    state = "UNCHANGED" if now[path] == expected else "CHANGED  <- investigate"
    print(f"{path:<16} {state}")`,
  output: `/etc/passwd      CHANGED  <- investigate
/usr/bin/login   UNCHANGED
/etc/crontab     UNCHANGED`,
  algorithmExplanation: "Some files have no business changing between deployments: system binaries, cron tables, the account file. Hashing them once gives a baseline, and comparing on a schedule turns any modification into an alert. The value is in the files you choose — monitoring everything produces noise nobody reads, and monitoring the handful that should never change produces alerts people act on. The baseline itself must be stored where an attacker on that machine cannot rewrite it.",
  steps: [
    { line: 6, text: "A hash recorded when the system was known good." },
    { line: 12, text: "An account with uid 0 has been appended." },
    { line: 17, text: "Compare every watched file against its baseline." },
    { line: 18, text: "One changed file out of three, and it is the important one." },
  ],
  challenge: {
    title: "Where Does the Baseline Live?",
    difficulty: "Intermediate",
    description: "An attacker with root can edit the files and the baseline. Where would you keep it, and what does that change?",
    hint: "Off the machine, or somewhere append-only."
  }
},

{
  id: 3246,
  title: "Audit Log",
  category: "security-clarity",
  tag: "Clarity 46 • Audit Log",
  description: "An append-only record of who did what and when, written so it is still useful a year later.",
  concepts: ["accountability", "fields", "retention"],
  codeExample: `entries = [
    {"ts": "2026-04-02T09:14:21Z", "actor": "omar", "action": "login", "result": "ok"},
    {"ts": "2026-04-02T09:15:02Z", "actor": "omar", "action": "role.grant",
     "target": "sara", "detail": "editor -> admin", "result": "ok"},
    {"ts": "2026-04-02T09:15:40Z", "actor": "sara", "action": "user.delete",
     "target": "dilan", "result": "ok"},
]
for entry in entries:
    line = " ".join(f"{k}={v}" for k, v in entry.items())
    print(line)

print("\\nthe question a log must answer: who gave sara admin, and when?")
print("answer:", entries[1]["actor"], "at", entries[1]["ts"])`,
  output: `ts=2026-04-02T09:14:21Z actor=omar action=login result=ok
ts=2026-04-02T09:15:02Z actor=omar action=role.grant target=sara detail=editor -> admin result=ok
ts=2026-04-02T09:15:40Z actor=sara action=user.delete target=dilan result=ok

the question a log must answer: who gave sara admin, and when?
answer: omar at 2026-04-02T09:15:02Z`,
  algorithmExplanation: "An audit log exists to answer questions after the fact, so it must record the actor, the action, the target, the time and the outcome — including failures, which are often the interesting ones. Two properties make it trustworthy: it is append-only, so the accounts it records cannot edit it, and it is kept long enough to cover how late intrusions are usually discovered. A log that only records successes, or that the application can rewrite, answers nothing.",
  steps: [
    { line: 1, text: "Every entry carries actor, action, target, time and outcome." },
    { line: 3, text: "A permission change: exactly the kind of event worth recording." },
    { line: 8, text: "Structured fields, so the log can be queried rather than read." },
    { line: 13, text: "The log answers the question in one line." },
  ],
  challenge: {
    title: "What Is Missing?",
    difficulty: "Intermediate",
    description: "Add the fields you would need to investigate a compromised account. Which of them is a privacy question as well?",
    hint: "Source address and user agent help, and both are personal data."
  }
},

{
  id: 3247,
  title: "Secrets Management",
  category: "security-clarity",
  tag: "Clarity 47 • Secrets Management",
  description: "Keeping keys and passwords out of source code, and knowing what to do the day one leaks.",
  concepts: ["configuration", "rotation", "scope"],
  codeExample: `import os

# Wrong: the value lives in the repository forever, in every clone and every commit.
HARD_CODED = "EXAMPLE_KEY_never_put_one_here"

# Right: supplied by the deployment, read at run time, never printed.
os.environ.setdefault("PAYMENT_API_KEY", "supplied-by-the-deployment")
api_key = os.environ.get("PAYMENT_API_KEY")
print("key present in environment:", api_key is not None)
print("length:", len(api_key), "-- and the value itself is never printed")

for practice, ok in [("in source control", False), ("in an environment variable", True),
                     ("in a secret manager, rotated", True), ("in a screenshot", False)]:
    print(f"  {practice:<30} acceptable: {ok}")`,
  output: `key present in environment: True
length: 26 -- and the value itself is never printed
  in source control              acceptable: False
  in an environment variable     acceptable: True
  in a secret manager, rotated   acceptable: True
  in a screenshot                acceptable: False`,
  algorithmExplanation: "A secret committed to a repository is in every clone and every piece of history, so deleting the line later fixes nothing. Secrets belong in the environment or a secret manager, injected at run time, never logged and never printed in an error. The other half is rotation: assume every secret will eventually leak and make replacing one a routine operation rather than an incident, because a secret you cannot rotate quickly is one you will be living with.",
  steps: [
    { line: 4, text: "Committed once, present in history forever." },
    { line: 8, text: "Supplied at run time, absent from the code." },
    { line: 10, text: "Never log a secret, not even once, not even truncated." },
    { line: 12, text: "Where a secret lives is most of the decision." },
  ],
  challenge: {
    title: "It Leaked",
    difficulty: "Intermediate",
    description: "A key appears in a public repository. List the steps in order, and say which one comes before deleting the commit.",
    hint: "Rotating first is what actually ends the exposure."
  }
},

{
  id: 3248,
  title: "Personal Data & Minimisation",
  category: "security-clarity",
  tag: "Clarity 48 • Personal Data & Minimisation",
  description: "Collecting only the fields a purpose genuinely needs, because data you never hold cannot leak.",
  concepts: ["personal data", "purpose", "retention"],
  codeExample: `signup_form = {
    "email":        "needed to sign in",
    "password":     "needed to sign in",
    "date_of_birth": "nice to have",
    "phone":        "nice to have",
    "home_address": "nice to have",
}
purpose = "let someone sign in and receive receipts"

keep = {f: why for f, why in signup_form.items() if why.startswith("needed")}
drop = [f for f in signup_form if f not in keep]

print("purpose:", purpose)
print("collected:", list(signup_form))
print("justified:", list(keep))
print("dropped:  ", drop, "-- cannot leak, cannot be subpoenaed, cannot be wrong")`,
  output: `purpose: let someone sign in and receive receipts
collected: ['email', 'password', 'date_of_birth', 'phone', 'home_address']
justified: ['email', 'password']
dropped:   ['date_of_birth', 'phone', 'home_address'] -- cannot leak, cannot be subpoenaed, cannot be wrong`,
  algorithmExplanation: "Every field collected is a field to secure, to keep accurate, to disclose on request and to lose in a breach. Minimisation means starting from the purpose and keeping only what it requires — and it is the rare security control that reduces cost as well as risk. The same logic applies to time: data kept for three years is exposed for three years, so a retention limit is part of the design rather than a cleanup task.",
  steps: [
    { line: 8, text: "The purpose is what justifies each field." },
    { line: 10, text: "Two fields survive that test." },
    { line: 11, text: "Three were collected because they might be useful one day." },
    { line: 16, text: "The safest record is the one you never created." },
  ],
  challenge: {
    title: "Justify or Drop",
    difficulty: "Intermediate",
    description: "Take a form you have filled in recently. For each field, write the purpose it serves. How many survive?",
    hint: "A field whose purpose is 'analytics' deserves a harder look than most."
  }
},

{
  id: 3249,
  title: "Anonymisation vs Pseudonymisation",
  category: "security-clarity",
  tag: "Clarity 49 • Anonymisation vs Pseudonymisation",
  description: "Replacing a name with an identifier is reversible; truly removing identity usually is not achievable by hashing.",
  concepts: ["re-identification", "linkage", "irreversibility"],
  codeExample: `import hashlib

records = [("omar@example.com", "asthma"), ("sara@example.com", "none")]

def pseudonym(email):
    return hashlib.sha256(email.encode()).hexdigest()[:12]

for email, condition in records:
    print(f"{pseudonym(email)}  {condition}")

# The email space is small enough to search exhaustively.
target = pseudonym("omar@example.com")
guesses = ["ali@example.com", "omar@example.com", "sara@example.com"]
found = next(g for g in guesses if pseudonym(g) == target)
print(f"\\nrecovered {target} -> {found} by hashing a short list of candidates")`,
  output: `0de61b111046  asthma
259b65833bba  none

recovered 0de61b111046 -> omar@example.com by hashing a short list of candidates`,
  algorithmExplanation: "Hashing an identifier produces a pseudonym, not anonymity: the same input always gives the same output, so the value can be recovered by hashing candidates, and records remain linkable across datasets. Pseudonymisation is still worth doing — it limits casual exposure and is required in some regimes — but it must be treated as personal data. Real anonymisation means the individual cannot be singled out even with outside information, which usually requires aggregation or added noise, and costs detail.",
  steps: [
    { line: 5, text: "A stable identifier, derived from the real one." },
    { line: 8, text: "The name is gone and the rows are still linkable." },
    { line: 14, text: "Hashing candidates recovers the original." },
    { line: 15, text: "Which is why a pseudonym is still personal data." },
  ],
  challenge: {
    title: "Make It Harder",
    difficulty: "Advanced",
    description: "Adding a secret salt stops the guessing attack. What does it not stop, and who must now guard the salt forever?",
    hint: "Records with the same pseudonym are still the same person."
  }
}

];
