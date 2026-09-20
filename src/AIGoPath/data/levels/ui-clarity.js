/* ============================================================
   AlgoPath level data — Concept Clarity (UI)
   ------------------------------------------------------------
   Concept Clarity for UI Development: a concept library, not a course.
   Every level is a short, SELF-CONTAINED example of exactly one
   idea, with nothing carried over from the level before it and
   nothing left dangling for the level after it. A learner who
   does not understand one concept can open that concept alone
   and read it, without working through anything numbered below.

   These levels are never locked (data/lesson-order.js lists this
   track in CLARITY_TRACKS). There is no `newLines` field on
   purpose: the UI's "new vs. old code" highlighting does not
   apply when nothing is ever old.

   44 levels, ids 3801-3844. Every codeExample runs on its
   own, top to bottom, on the standard library alone; `output` is
   the real, verified stdout of running that exact code.
   ============================================================ */

export default [

{
  id: 3801,
  title: "State",
  category: "ui-clarity",
  tag: "Clarity 1 • State",
  description: "The data an interface is currently showing — change it, and the screen follows.",
  concepts: ["single source", "render", "derived"],
  codeExample: `state = {"query": "", "results": [], "loading": False}

def render(state):
    if state["loading"]:
        return "[spinner] searching..."
    if not state["query"]:
        return "[empty] type something to search"
    if not state["results"]:
        return f"[empty] nothing found for {state['query']!r}"
    return f"[list] {len(state['results'])} results for {state['query']!r}"

print(render(state))
state = {**state, "query": "mug", "loading": True}
print(render(state))
state = {**state, "loading": False, "results": ["mug-1", "mug-2"]}
print(render(state))`,
  output: `[empty] type something to search
[spinner] searching...
[list] 2 results for 'mug'`,
  algorithmExplanation: "An interface is a function of its state: give the same state and you get the same screen. Keeping that relationship strict is what makes a UI predictable — there is one place the truth lives, and every view is derived from it rather than edited directly. The moment a screen holds a value the state does not know about, the two can disagree, and that disagreement is most UI bugs.",
  steps: [
    { line: 1, text: "One object holding everything the screen needs." },
    { line: 3, text: "The screen is computed from the state, never the reverse." },
    { line: 13, text: "A new state produces a different screen." },
    { line: 15, text: "Three states, three screens, no other source of truth." },
  ],
  challenge: {
    title: "Add an Error",
    difficulty: "Beginner",
    description: "Add an error field and handle it in render. Where in the order of checks does it belong, and why?",
    hint: "An error usually outranks emptiness and loading."
  }
},

{
  id: 3802,
  title: "Props",
  category: "ui-clarity",
  tag: "Clarity 2 • Props",
  description: "Values passed into a component from outside, which it may read and must not change.",
  concepts: ["inputs", "one-way", "reuse"],
  codeExample: `def badge(label, tone="neutral", count=None):
    suffix = f" ({count})" if count is not None else ""
    return f"[{tone}] {label}{suffix}"

print(badge("Draft"))
print(badge("Overdue", tone="danger"))
print(badge("Messages", count=4))
print(badge("Errors", tone="danger", count=12))

print("\\nsame component, four appearances, no copies of the code")`,
  output: `[neutral] Draft
[danger] Overdue
[neutral] Messages (4)
[danger] Errors (12)

same component, four appearances, no copies of the code`,
  algorithmExplanation: "Props are a component's inputs: the caller decides what it shows, and the component decides how it looks. Keeping them read-only is what makes data flow in one direction, so a value can only be changed by whoever owns it. Sensible defaults keep the common call short, and the set of props a component accepts is its public interface — worth designing as carefully as any other.",
  steps: [
    { line: 1, text: "Three inputs, two with defaults." },
    { line: 5, text: "The simplest call relies entirely on defaults." },
    { line: 8, text: "Every prop supplied, for the fullest variant." },
    { line: 10, text: "One definition covers every case the caller needs." },
  ],
  challenge: {
    title: "Too Many Props",
    difficulty: "Beginner",
    description: "A component grows to fourteen props. What is that usually a sign of?",
    hint: "It is probably doing the work of two or three components."
  }
},

{
  id: 3803,
  title: "Component",
  category: "ui-clarity",
  tag: "Clarity 3 • Component",
  description: "A named, reusable piece of interface that takes inputs and returns markup.",
  concepts: ["reuse", "composition", "naming"],
  codeExample: `def avatar(name):
    return f"({name[0].upper()})"

def row(name, role):
    return f"{avatar(name)} {name:<8} {role}"

def user_list(users):
    return "\\n".join(row(name, role) for name, role in users)

print(user_list([("omar", "editor"), ("sara", "admin"), ("dilan", "viewer")]))
print("\\navatar is used three times and defined once")`,
  output: `(O) omar     editor
(S) sara     admin
(D) dilan    viewer

avatar is used three times and defined once`,
  algorithmExplanation: "A component is the unit of reuse in an interface: it has a name, it takes inputs, and it returns a piece of the screen. Small components compose into larger ones, so a list is built from rows and a row from an avatar and some text. The benefit is not only reuse but naming — a screen described as a header, a filter bar and a results table is far easier to reason about than one described as two hundred lines of markup.",
  steps: [
    { line: 1, text: "The smallest piece, doing one thing." },
    { line: 4, text: "A larger component built from the smaller one." },
    { line: 7, text: "And a larger one still, built from that." },
    { line: 10, text: "Three levels of composition, one call." },
  ],
  challenge: {
    title: "When to Extract",
    difficulty: "Beginner",
    description: "You have the same six lines of markup in three places. What has to be true before extracting them is an improvement?",
    hint: "They have to be the same thing, not merely look alike today."
  }
},

{
  id: 3804,
  title: "Event",
  category: "ui-clarity",
  tag: "Clarity 4 • Event",
  description: "Something the user did, delivered to your code as a message with details attached.",
  concepts: ["handler", "payload", "user intent"],
  codeExample: `handlers = {}

def on(event_name, handler):
    handlers[event_name] = handler

def dispatch(event_name, **payload):
    handler = handlers.get(event_name)
    if handler is None:
        return f"no handler for {event_name}"
    return handler(payload)

on("click", lambda payload: f"clicked {payload['target']}")
on("keydown", lambda payload: f"key {payload['key']!r} pressed")

print(dispatch("click", target="save-button"))
print(dispatch("keydown", key="Escape"))
print(dispatch("scroll", position=340))`,
  output: `clicked save-button
key 'Escape' pressed
no handler for scroll`,
  algorithmExplanation: "An interface does nothing until something happens, and events are how that something arrives: a click, a keypress, a change, a submission. Each carries a payload describing what occurred, and your handler decides what it means. The useful habit is to name handlers after intent rather than mechanism — a function called cancel_editing survives the day the Escape key is joined by a button, and one called on_escape does not.",
  steps: [
    { line: 3, text: "Registering interest in one kind of event." },
    { line: 6, text: "An event arrives with details attached." },
    { line: 16, text: "The payload is what makes the event actionable." },
    { line: 17, text: "An event with no handler is simply ignored." },
  ],
  challenge: {
    title: "Name by Intent",
    difficulty: "Beginner",
    description: "Rename on_escape, on_button_click and on_blur to describe intent instead. Which was hardest?",
    hint: "The one whose intent depends on where it is used."
  }
},

{
  id: 3805,
  title: "Rendering",
  category: "ui-clarity",
  tag: "Clarity 5 • Rendering",
  description: "Turning state into a description of the screen, and applying only what actually changed.",
  concepts: ["diff", "minimal update", "idempotent"],
  codeExample: `def view(state):
    return [f"title: {state['title']}", f"count: {state['count']}", "footer: fixed"]

old_state = {"title": "Orders", "count": 3}
new_state = {"title": "Orders", "count": 4}

before, after = view(old_state), view(new_state)
for index, (was, now) in enumerate(zip(before, after)):
    verdict = "unchanged, skip" if was == now else f"update to {now!r}"
    print(f"line {index}: {verdict}")

print("\\nredrawing everything would also be correct, and much more work")`,
  output: `line 0: unchanged, skip
line 1: update to 'count: 4'
line 2: unchanged, skip

redrawing everything would also be correct, and much more work`,
  algorithmExplanation: "Rendering is the step between state and pixels. Describing the whole screen from the state is simple to reason about, but replacing every element on every change is expensive and loses things like cursor position and scroll. So the description is compared with what is already on screen and only the differences are applied. The property that makes this safe is that rendering the same state twice produces the same description.",
  steps: [
    { line: 1, text: "A pure description of the screen, from the state alone." },
    { line: 7, text: "Two descriptions, one before and one after." },
    { line: 9, text: "Only genuinely different lines are touched." },
    { line: 12, text: "The diff is an optimisation, not a change in meaning." },
  ],
  challenge: {
    title: "Why Keys Matter",
    difficulty: "Intermediate",
    description: "A list reorders. Without identifiers on the items, how would a diff know that a row moved rather than changed?",
    hint: "It cannot, which is why list items carry keys."
  }
},

{
  id: 3806,
  title: "Controlled Input",
  category: "ui-clarity",
  tag: "Clarity 6 • Controlled Input",
  description: "Letting state own the field's value, so what is displayed and what is stored can never diverge.",
  concepts: ["single source", "two-way", "validation"],
  codeExample: `state = {"quantity": "1"}

def on_change(new_text):
    cleaned = "".join(c for c in new_text if c.isdigit())[:3]
    state["quantity"] = cleaned or "1"
    return state["quantity"]

def displayed():
    return state["quantity"]

for typed in ("12", "12a", "12345", ""):
    shown = on_change(typed)
    print(f"user typed {typed!r:<8} -> stored {state['quantity']!r}  shown {shown!r}")

print("\\nthe field never shows anything the state does not hold")`,
  output: `user typed '12'     -> stored '12'  shown '12'
user typed '12a'    -> stored '12'  shown '12'
user typed '12345'  -> stored '123'  shown '123'
user typed ''       -> stored '1'  shown '1'

the field never shows anything the state does not hold`,
  algorithmExplanation: "An uncontrolled field keeps its own value, so the state's idea of the quantity and the box's contents can drift apart — usually discovered when a form submits something the user never saw. A controlled input renders from the state and reports changes back, so there is one value. That single path is also where formatting and constraints belong: rejecting letters, capping the length, and normalising an empty box to a default.",
  steps: [
    { line: 3, text: "Every keystroke goes through one function." },
    { line: 4, text: "Constraints applied on the way into the state." },
    { line: 8, text: "What is shown is read back out of the state." },
    { line: 11, text: "Stored and shown are the same value in every case." },
  ],
  challenge: {
    title: "The Annoying Case",
    difficulty: "Intermediate",
    description: "Stripping non-digits on every keystroke makes some corrections impossible. Find one, and suggest a gentler rule.",
    hint: "Consider someone selecting everything and retyping."
  }
},

{
  id: 3807,
  title: "Form Validation",
  category: "ui-clarity",
  tag: "Clarity 7 • Form Validation",
  description: "Telling someone what is wrong, where, and at a moment that helps rather than nags.",
  concepts: ["timing", "field-level", "messages"],
  codeExample: `def validate(field, value, touched):
    if not touched:
        return None                       # say nothing before they have tried
    if field == "email":
        return None if "@" in value else "Enter an email address, like name@example.com"
    if field == "age":
        if not value.isdigit():
            return "Age must be a number"
        return None if 13 <= int(value) <= 120 else "Age must be between 13 and 120"
    return None

cases = [("email", "om", False), ("email", "om", True),
         ("email", "om@x.c", True), ("age", "9", True)]
for field, value, touched in cases:
    message = validate(field, value, touched)
    print(f"{field:<6} {value!r:<9} touched={touched!s:<5} -> {message or 'ok'}")`,
  output: `email  'om'      touched=False -> ok
email  'om'      touched=True  -> Enter an email address, like name@example.com
email  'om@x.c'  touched=True  -> ok
age    '9'       touched=True  -> Age must be between 13 and 120`,
  algorithmExplanation: "Validation is as much about timing as about rules. Showing an error before someone has finished typing their email is nagging; showing it only on submit makes them hunt. The usual compromise is to validate a field once it has been left, then keep it live while it is invalid. The message matters too: name the field, say what is expected, and give an example — 'invalid input' tells someone only that you disapprove.",
  steps: [
    { line: 2, text: "Nothing is said until the person has engaged with the field." },
    { line: 5, text: "The message says what is expected, with an example." },
    { line: 9, text: "A valid number can still be outside the allowed range." },
    { line: 14, text: "The same value, silent before it is touched and explained after." },
  ],
  challenge: {
    title: "Client and Server",
    difficulty: "Intermediate",
    description: "Client-side validation is for helpfulness. Why must the server validate the same rules anyway?",
    hint: "Nothing stops a request being sent without the interface."
  }
},

{
  id: 3808,
  title: "Loading States",
  category: "ui-clarity",
  tag: "Clarity 8 • Loading States",
  description: "Every screen that fetches has four states, and three of them are usually forgotten.",
  concepts: ["idle", "loading", "error", "empty"],
  codeExample: `def screen(status, items=None, error=None):
    if status == "idle":
        return "[idle] nothing requested yet"
    if status == "loading":
        return "[skeleton] loading orders..."
    if status == "error":
        return f"[error] {error}  [Try again]"
    if not items:
        return "[empty] no orders yet  [Create your first order]"
    return f"[list] {len(items)} orders"

print(screen("idle"))
print(screen("loading"))
print(screen("error", error="Could not reach the server"))
print(screen("success", items=[]))
print(screen("success", items=["a", "b", "c"]))`,
  output: `[idle] nothing requested yet
[skeleton] loading orders...
[error] Could not reach the server  [Try again]
[empty] no orders yet  [Create your first order]
[list] 3 orders`,
  algorithmExplanation: "A screen that loads data has at least four outcomes: nothing asked for yet, waiting, failed, and succeeded — and success splits into empty and populated. Designs usually cover the last one only, so the others appear as a blank rectangle, a spinner that never stops or an empty table that looks broken. Each deserves its own treatment, and the empty state in particular is an opportunity: it is the one screen where a new user is guaranteed to look.",
  steps: [
    { line: 4, text: "A placeholder shaped like the content beats a spinner." },
    { line: 6, text: "An error needs a reason and a way to retry." },
    { line: 8, text: "Success with nothing in it is a different screen from success." },
    { line: 15, text: "The empty state is where a first-time user starts." },
  ],
  challenge: {
    title: "Design the Empty",
    difficulty: "Beginner",
    description: "Write the empty state for a team inbox with no messages. What should it say, and what should it offer?",
    hint: "Explain what will appear here, and give one action."
  }
},

{
  id: 3809,
  title: "Optimistic Update",
  category: "ui-clarity",
  tag: "Clarity 9 • Optimistic Update",
  description: "Showing the result immediately and correcting it if the server disagrees.",
  concepts: ["latency", "rollback", "perceived speed"],
  codeExample: `likes = {"post-1": 10}

def optimistic_like(post_id, server_accepts):
    previous = likes[post_id]
    likes[post_id] = previous + 1                 # show it at once
    print(f"  shown immediately: {likes[post_id]}")
    if not server_accepts:
        likes[post_id] = previous                 # put it back
        return "server refused -> rolled back to " + str(likes[post_id])
    return "server confirmed -> " + str(likes[post_id])

print("success case:")
print(" ", optimistic_like("post-1", True))

likes["post-1"] = 10                              # start both cases level
print("failure case:")
print(" ", optimistic_like("post-1", False))`,
  output: `success case:
  shown immediately: 11
  server confirmed -> 11
failure case:
  shown immediately: 11
  server refused -> rolled back to 10`,
  algorithmExplanation: "A round trip takes a few hundred milliseconds, and an interface that waits for it feels sluggish on actions the user expects to be instant. An optimistic update applies the change locally, sends the request, and reverts if it fails. It is worth doing where failure is rare and reversal is harmless — a like, a checkbox, a reorder — and worth avoiding where it is not, because a payment that appears to succeed and then un-succeeds is worse than a moment of waiting.",
  steps: [
    { line: 4, text: "Keep the old value: rollback needs it." },
    { line: 5, text: "The change is visible before the server has heard of it." },
    { line: 8, text: "A refusal reverts the local change." },
    { line: 17, text: "The user sees 11, then 10 again, and should be told why." },
  ],
  challenge: {
    title: "Where Not To",
    difficulty: "Advanced",
    description: "Name two actions you would never update optimistically, and say what they share.",
    hint: "Both are hard to reverse and expensive to get wrong."
  }
},

{
  id: 3810,
  title: "Debouncing",
  category: "ui-clarity",
  tag: "Clarity 10 • Debouncing",
  description: "Waiting for a pause before acting, so a burst of events becomes one action.",
  concepts: ["burst", "delay", "throttle"],
  codeExample: `keystrokes = [(0, "m"), (90, "mu"), (180, "mug"), (700, "mugs")]
QUIET_MS = 300

requests = []
for index, (time_ms, text) in enumerate(keystrokes):
    next_time = keystrokes[index + 1][0] if index + 1 < len(keystrokes) else 10_000
    if next_time - time_ms >= QUIET_MS:
        requests.append(text)

print("keystrokes:", [text for _, text in keystrokes])
print("without debouncing:", len(keystrokes), "requests")
print("with debouncing   :", len(requests), "requests ->", requests)`,
  output: `keystrokes: ['m', 'mu', 'mug', 'mugs']
without debouncing: 4 requests
with debouncing   : 2 requests -> ['mug', 'mugs']`,
  algorithmExplanation: "Typing four characters fires four events, and sending a request for each wastes work and makes results arrive out of order. Debouncing waits for a quiet period and then acts once, which suits search boxes and autosave. Throttling is the related idea for a different shape of problem — act at most once per interval — and fits scroll and resize, where you want regular updates rather than only a final one.",
  steps: [
    { line: 2, text: "How long a pause has to be before acting." },
    { line: 6, text: "Look ahead: was there a pause after this keystroke?" },
    { line: 7, text: "Only a keystroke followed by silence triggers a request." },
    { line: 12, text: "Four keystrokes, two requests, and both were worth sending." },
  ],
  challenge: {
    title: "Debounce or Throttle?",
    difficulty: "Intermediate",
    description: "Choose for each: a search box, an infinite-scroll trigger, an autosave. What decides?",
    hint: "Whether you want only the final state, or regular updates along the way."
  }
},

{
  id: 3811,
  title: "Layout",
  category: "ui-clarity",
  tag: "Clarity 11 • Layout",
  description: "Deciding where things go by declaring relationships rather than fixed positions.",
  concepts: ["flow", "constraints", "adaptation"],
  codeExample: `def fixed_layout(width):
    sidebar, content = 240, 760            # designed for exactly 1000px
    return f"sidebar {sidebar}px + content {content}px = {sidebar + content}px"

def flexible_layout(width):
    sidebar = 240 if width >= 700 else 0
    content = width - sidebar
    stacked = " (sidebar stacked above)" if sidebar == 0 else ""
    return f"sidebar {sidebar}px + content {content}px = {width}px{stacked}"

for width in (1200, 1000, 600):
    print(f"{width:>5}px  fixed   : {fixed_layout(width)}")
    print(f"         flexible: {flexible_layout(width)}")`,
  output: ` 1200px  fixed   : sidebar 240px + content 760px = 1000px
         flexible: sidebar 240px + content 960px = 1200px
 1000px  fixed   : sidebar 240px + content 760px = 1000px
         flexible: sidebar 240px + content 760px = 1000px
  600px  fixed   : sidebar 240px + content 760px = 1000px
         flexible: sidebar 0px + content 600px = 600px (sidebar stacked above)`,
  algorithmExplanation: "A layout built from fixed pixel positions is correct at exactly one window size and wrong everywhere else. Declaring relationships instead — this column takes the remaining space, these items wrap when they run out of room, this sidebar collapses below a threshold — lets one description serve every screen. The modern tools express this directly, and the mental shift is from placing things to stating how they should behave.",
  steps: [
    { line: 1, text: "Two fixed numbers, correct at one width only." },
    { line: 6, text: "A relationship: the sidebar exists only when there is room." },
    { line: 7, text: "Content takes whatever is left, at any width." },
    { line: 11, text: "One description, three correct layouts." },
  ],
  challenge: {
    title: "The Third Case",
    difficulty: "Beginner",
    description: "Add a two-column content area that becomes one column under 900px. How many rules did that need?",
    hint: "One threshold and one relationship, not three layouts."
  }
},

{
  id: 3812,
  title: "Responsive Design",
  category: "ui-clarity",
  tag: "Clarity 12 • Responsive Design",
  description: "One interface that adapts to the space available, rather than separate designs per device.",
  concepts: ["breakpoints", "mobile first", "content"],
  codeExample: `BREAKPOINTS = [(0, "phone"), (600, "tablet"), (1024, "desktop")]

def size_for(width):
    name = BREAKPOINTS[0][1]
    for minimum, label in BREAKPOINTS:
        if width >= minimum:
            name = label
    return name

def columns(width):
    return {"phone": 1, "tablet": 2, "desktop": 4}[size_for(width)]

for width in (360, 768, 1440):
    print(f"{width:>5}px -> {size_for(width):<8} {columns(width)} column(s)")

print("\\nthe content is the same; only how much fits beside it changes")`,
  output: `  360px -> phone    1 column(s)
  768px -> tablet   2 column(s)
 1440px -> desktop  4 column(s)

the content is the same; only how much fits beside it changes`,
  algorithmExplanation: "Responsive design means one set of content that rearranges to fit, rather than a phone site and a desktop site to keep in step. Breakpoints are where the arrangement changes, and they belong where the content stops working rather than at the dimensions of particular devices. Starting from the narrowest case is the useful discipline, because it forces the content to be prioritised before there is room to avoid the question.",
  steps: [
    { line: 1, text: "Three ranges, defined by width rather than by device." },
    { line: 10, text: "The arrangement changes; the content does not." },
    { line: 13, text: "One, two or four columns from the same material." },
    { line: 16, text: "No second site to keep in step." },
  ],
  challenge: {
    title: "Where to Break",
    difficulty: "Intermediate",
    description: "Why choose a breakpoint by where the layout stops working rather than at 768px because a tablet is that wide?",
    hint: "Device widths change every year; your content does not."
  }
},

{
  id: 3813,
  title: "Visual Hierarchy",
  category: "ui-clarity",
  tag: "Clarity 13 • Visual Hierarchy",
  description: "Using size, weight and space so the eye finds the most important thing first.",
  concepts: ["emphasis", "contrast", "order"],
  codeExample: `elements = [
    ("Order #4821",     "size 24, bold",   1),
    ("Delivered 3 Mar", "size 14, grey",   3),
    ("Total $84.00",    "size 18, medium", 2),
    ("Track package",   "button, primary", 2),
    ("Terms apply",     "size 11, grey",   4),
]
for text, styling, rank in sorted(elements, key=lambda e: e[2]):
    print(f"{rank}  {text:<17} {styling}")

print("\\nif everything is emphasised, nothing is")
print("distinct emphasis levels used:", len({rank for _, _, rank in elements}))`,
  output: `1  Order #4821       size 24, bold
2  Total $84.00      size 18, medium
2  Track package     button, primary
3  Delivered 3 Mar   size 14, grey
4  Terms apply       size 11, grey

if everything is emphasised, nothing is
distinct emphasis levels used: 4`,
  algorithmExplanation: "People scan before they read, and hierarchy decides what they find. Size, weight, colour and — most underrated — empty space establish an order, and the discipline is restraint: three or four levels are legible, and eight are noise. The test is to squint at a screen until the text is unreadable and see which shapes still stand out; if that matches what matters, the hierarchy is working.",
  steps: [
    { line: 1, text: "Five elements, each with a rank in the intended reading order." },
    { line: 8, text: "Visual weight follows the rank, not the order they appear in the source." },
    { line: 9, text: "Two elements share rank 2: an interface may have ties." },
    { line: 12, text: "Four levels is about as many as an eye can use." },
  ],
  challenge: {
    title: "The Squint Test",
    difficulty: "Beginner",
    description: "Squint at a screen you use daily. What stands out, and is it what matters most?",
    hint: "The mismatch is usually a promotion nobody asked for."
  }
},

{
  id: 3814,
  title: "Whitespace",
  category: "ui-clarity",
  tag: "Clarity 14 • Whitespace",
  description: "Empty space that groups related things and separates unrelated ones, before any border does.",
  concepts: ["proximity", "grouping", "breathing room"],
  codeExample: `FIELDS = [("Name", "omar"), ("Email", "omar@example.com")]

def render(gap):
    # Each field is a label sitting directly above its value.
    blocks = [f"{label}\\n{value}" for label, value in FIELDS]
    separator = "\\n" + "\\n".join(["."] * gap) + "\\n" if gap else "\\n"
    return separator.join(blocks)

print("uniform spacing -- nothing says which value belongs to which label:")
print(render(0))
print("\\nspace between the groups -- two obvious pairs:")
print(render(2))`,
  output: `uniform spacing -- nothing says which value belongs to which label:
Name
omar
Email
omar@example.com

space between the groups -- two obvious pairs:
Name
omar
.
.
Email
omar@example.com`,
  algorithmExplanation: "Proximity is read as relationship: things close together are assumed to belong together, whatever the borders say. That makes spacing the first grouping tool, not the last — a label sitting nearer its own field than the next one needs no box around it. The common mistake is uniform spacing everywhere, which leaves the eye no information at all about what belongs with what.",
  steps: [
    { line: 3, text: "One number: how much space sits between the groups." },
    { line: 6, text: "The gap between groups is what does the grouping." },
    { line: 10, text: "Uniform spacing: four lines with no visible structure." },
    { line: 12, text: "The same four lines, now obviously two pairs." },
  ],
  challenge: {
    title: "Remove the Borders",
    difficulty: "Beginner",
    description: "Take a form with boxes around each section. Could spacing alone convey the same grouping?",
    hint: "Usually yes, and the result is quieter."
  }
},

{
  id: 3815,
  title: "Colour and Contrast",
  category: "ui-clarity",
  tag: "Clarity 15 • Colour and Contrast",
  description: "Ensuring text can actually be read, measured rather than judged by eye.",
  concepts: ["contrast ratio", "legibility", "not colour alone"],
  codeExample: `def luminance(rgb):
    channels = []
    for value in rgb:
        v = value / 255
        channels.append(v / 12.92 if v <= 0.03928 else ((v + 0.055) / 1.055) ** 2.4)
    r, g, b = channels
    return 0.2126 * r + 0.7152 * g + 0.0722 * b

def contrast(front, back):
    a, b = sorted((luminance(front), luminance(back)), reverse=True)
    return round((a + 0.05) / (b + 0.05), 2)

pairs = [((0, 0, 0), (255, 255, 255)), ((119, 119, 119), (255, 255, 255)),
         ((153, 153, 153), (255, 255, 255))]
for front, back in pairs:
    ratio = contrast(front, back)
    print(f"{str(front):<18} on white: {ratio:>5}  body text (needs 4.5): "
          f"{'pass' if ratio >= 4.5 else 'FAIL'}")`,
  output: `(0, 0, 0)          on white:  21.0  body text (needs 4.5): pass
(119, 119, 119)    on white:  4.48  body text (needs 4.5): FAIL
(153, 153, 153)    on white:  2.85  body text (needs 4.5): FAIL`,
  algorithmExplanation: "Contrast is measurable, and the accessibility guidelines put normal body text at a ratio of at least 4.5 to 1 against its background. Light grey text on white is a common design choice that fails it, and the people it excludes are not a niche — anyone with reduced vision, and everyone using a phone outdoors. The second rule is not to carry meaning by colour alone, since a red border and a green border are the same border to a colour-blind reader.",
  steps: [
    { line: 1, text: "The standard formula, weighting green most heavily." },
    { line: 9, text: "A ratio between the lighter and darker luminance." },
    { line: 15, text: "Black passes comfortably; two greys are checked against the threshold." },
    { line: 17, text: "The judgement is a number, not an opinion." },
  ],
  challenge: {
    title: "Fix the Grey",
    difficulty: "Intermediate",
    description: "Find the lightest grey that still passes 4.5 against white. How close is it to the one in most designs?",
    hint: "Search downward from 153 and check each ratio."
  }
},

{
  id: 3816,
  title: "Affordance",
  category: "ui-clarity",
  tag: "Clarity 16 • Affordance",
  description: "Making it visible what a thing does, so nobody has to guess or discover it.",
  concepts: ["discoverability", "signifiers", "convention"],
  codeExample: `controls = [
    ("Save",            "button, raised, primary colour", "looks pressable"),
    ("Save",            "plain text, same colour as body", "looks like a label"),
    ("example.com",     "underlined, blue",               "looks clickable"),
    ("swipe to delete", "no visual indication at all",    "must be discovered"),
]
signalled = [c for c in controls if "no visual" not in c[1]]
for label, appearance, reading in controls:
    print(f"{label:<16} {appearance:<33} -> {reading}")
print("controls a first-time user can see:", len(signalled), "of", len(controls))

print("\\nthe two 'Save' controls do the same thing and only one looks like it")`,
  output: `Save             button, raised, primary colour    -> looks pressable
Save             plain text, same colour as body   -> looks like a label
example.com      underlined, blue                  -> looks clickable
swipe to delete  no visual indication at all       -> must be discovered
controls a first-time user can see: 3 of 4

the two 'Save' controls do the same thing and only one looks like it`,
  algorithmExplanation: "An affordance is what an element makes possible; a signifier is what tells the user it is possible. Buttons that look raised, links that are underlined, fields with a visible border — these are conventions, and conventions are worth following because they are already learned. Hidden gestures are the opposite: a swipe with no visual hint works beautifully for whoever discovered it and does not exist for everyone else.",
  steps: [
    { line: 1, text: "Four controls, described by how they look." },
    { line: 7, text: "The same action can be signalled or not, and only one of them is findable." },
    { line: 10, text: "A gesture with no signifier does not exist for most people." },
    { line: 12, text: "Function is not the same as apparent function." },
  ],
  challenge: {
    title: "Add a Signifier",
    difficulty: "Beginner",
    description: "Keep the swipe gesture and make it discoverable. What would you add, and where?",
    hint: "A visible control that does the same thing is usually the answer."
  }
},

{
  id: 3817,
  title: "Semantic Markup",
  category: "ui-clarity",
  tag: "Clarity 17 • Semantic Markup",
  description: "Using the element that means the thing, so the browser and assistive tools understand it too.",
  concepts: ["meaning", "built-in behaviour", "roles"],
  codeExample: `options = [
    ("<div onclick=...>Save</div>", False, False, False),
    ("<button>Save</button>",       True,  True,  True),
]
print(f"{'markup':<32}{'focusable':>11}{'enter key':>11}{'announced':>11}")
for markup, focusable, keyboard, announced in options:
    print(f"{markup:<32}{focusable!s:>11}{keyboard!s:>11}{announced!s:>11}")

missing = ["tab focus", "Enter and Space activation", "announced as a button",
           "disabled state", "form submission"]
print("\\nto make the div equivalent you would reimplement:")
for item in missing:
    print("  -", item)`,
  output: `markup                            focusable  enter key  announced
<div onclick=...>Save</div>           False      False      False
<button>Save</button>                  True       True       True

to make the div equivalent you would reimplement:
  - tab focus
  - Enter and Space activation
  - announced as a button
  - disabled state
  - form submission`,
  algorithmExplanation: "Elements carry meaning, and that meaning is what gives them behaviour for free: a button is focusable, activates on Enter and Space, announces itself as a button to a screen reader, and can be disabled. A div styled to look like one has none of that, so every piece has to be rebuilt by hand and some of it usually is not. Choosing the right element is the cheapest accessibility work available.",
  steps: [
    { line: 1, text: "The same visible control, expressed two ways." },
    { line: 6, text: "Three behaviours the div does not have." },
    { line: 9, text: "What you would have to reimplement to match." },
    { line: 12, text: "Five things, each a chance to get it slightly wrong." },
  ],
  challenge: {
    title: "Find the Right Element",
    difficulty: "Intermediate",
    description: "Which element for: a group of related radio choices, an expandable section, a modal dialog?",
    hint: "All three have a standard element or attribute that does most of the work."
  }
},

{
  id: 3818,
  title: "Keyboard Navigation",
  category: "ui-clarity",
  tag: "Clarity 18 • Keyboard Navigation",
  description: "Making every action reachable without a mouse, in an order that matches the page.",
  concepts: ["tab order", "reachability", "traps"],
  codeExample: `elements = [
    ("Search field",   True),
    ("Filter dropdown", True),
    ("Row 1 checkbox", True),
    ("Row 1 menu (div)", False),     # not focusable: unreachable by keyboard
    ("Next page",      True),
]
order = [name for name, focusable in elements if focusable]
print("tab order:")
for position, name in enumerate(order, start=1):
    print(f"  {position}. {name}")

unreachable = [name for name, focusable in elements if not focusable]
print("\\nunreachable by keyboard:", unreachable)
print("that row's menu cannot be opened at all without a mouse")`,
  output: `tab order:
  1. Search field
  2. Filter dropdown
  3. Row 1 checkbox
  4. Next page

unreachable by keyboard: ['Row 1 menu (div)']
that row's menu cannot be opened at all without a mouse`,
  algorithmExplanation: "Keyboard access is not only for screen-reader users: it is how power users work, how many people with motor impairments work, and how anything gets tested automatically. The requirements are modest — everything interactive is focusable, the focus order follows the visual order, focus is visible, and nothing traps it. The usual failure is a control built from a non-interactive element, which simply never appears in the tab order at all.",
  steps: [
    { line: 1, text: "Five controls, one of them built from a plain div." },
    { line: 8, text: "Only focusable elements enter the tab order." },
    { line: 13, text: "The div-based menu is invisible to the keyboard." },
    { line: 15, text: "Not harder to reach — impossible." },
  ],
  challenge: {
    title: "Test It Now",
    difficulty: "Intermediate",
    description: "Open any page you built and press Tab repeatedly. Can you reach everything, and can you always see where you are?",
    hint: "Losing the focus outline is as disabling as losing the order."
  }
},

{
  id: 3819,
  title: "Focus Management",
  category: "ui-clarity",
  tag: "Clarity 19 • Focus Management",
  description: "Moving focus deliberately when the interface changes, and putting it back afterwards.",
  concepts: ["modal", "restore", "trap"],
  codeExample: `focus = "Edit button"
stack = []

def open_dialog(name):
    global focus
    stack.append(focus)                      # remember where we were
    focus = f"{name}: first field"
    return f"opened {name}, focus -> {focus}"

def close_dialog(name):
    global focus
    focus = stack.pop()                      # put it back
    return f"closed {name}, focus -> {focus}"

print("before:", focus)
print(open_dialog("Edit order"))
print("while open, Tab cycles only inside the dialog")
print(close_dialog("Edit order"))`,
  output: `before: Edit button
opened Edit order, focus -> Edit order: first field
while open, Tab cycles only inside the dialog
closed Edit order, focus -> Edit button`,
  algorithmExplanation: "When a dialog opens, focus has to move into it — otherwise a keyboard user is still on the page behind, tabbing through content they cannot see. While it is open, focus must stay inside, or Tab wanders off into the background. When it closes, focus returns to whatever opened it, so the person is back where they were. Screen-reader users notice all three immediately, and sighted keyboard users notice the third.",
  steps: [
    { line: 6, text: "Record where focus was before the dialog opened." },
    { line: 7, text: "Move focus into the dialog, not merely display it." },
    { line: 17, text: "Focus is trapped deliberately while it is open." },
    { line: 12, text: "On close, focus returns to what opened it." },
  ],
  challenge: {
    title: "Which Element?",
    difficulty: "Advanced",
    description: "Focus moves into a confirmation dialog. Should it land on the first field, the dialog title, or the confirm button?",
    hint: "Consider what happens if someone presses Enter immediately."
  }
},

{
  id: 3820,
  title: "Alternative Text",
  category: "ui-clarity",
  tag: "Clarity 20 • Alternative Text",
  description: "Describing what an image conveys, or marking it as decorative so it is skipped.",
  concepts: ["purpose", "decorative", "context"],
  codeExample: `images = [
    ("logo.png",       "Acme",                      "identifies the company"),
    ("chart.png",      "Sales fell 12% in March",   "conveys the finding, not the shape"),
    ("divider.png",    "",                          "decorative: alt is empty on purpose"),
    ("avatar.png",     "",                          "decorative: the name is beside it"),
    ("warning.png",    "Warning",                   "carries meaning the text does not"),
]
decorative = [name for name, alt, _ in images if alt == ""]
informative = [name for name, alt, _ in images if alt]
for filename, alt, reason in images:
    rendered = f'alt="{alt}"' if alt else 'alt=""'
    print(f"{filename:<13} {rendered:<32} {reason}")
print(f"\\ninformative: {informative}")
print(f"decorative : {decorative}")

print("\\nan empty alt is a decision; a missing alt reads out the filename")`,
  output: `logo.png      alt="Acme"                       identifies the company
chart.png     alt="Sales fell 12% in March"    conveys the finding, not the shape
divider.png   alt=""                           decorative: alt is empty on purpose
avatar.png    alt=""                           decorative: the name is beside it
warning.png   alt="Warning"                    carries meaning the text does not

informative: ['logo.png', 'chart.png', 'warning.png']
decorative : ['divider.png', 'avatar.png']

an empty alt is a decision; a missing alt reads out the filename`,
  algorithmExplanation: "Alternative text answers what the image is for, not what it looks like. A chart's alt should carry the conclusion, because 'bar chart' helps nobody. A decorative image takes an empty alt so it is skipped entirely — which is different from omitting the attribute, where a screen reader may read the filename aloud. Context decides: the same photograph is decorative beside a name and informative on its own.",
  steps: [
    { line: 9, text: "An informative alt carries the conclusion, not a description of the picture." },
    { line: 8, text: "An empty alt tells assistive tools to skip the image entirely." },
    { line: 10, text: "Five images, three different treatments." },
    { line: 16, text: "Omitting the attribute is not the same as emptying it." },
  ],
  challenge: {
    title: "Same Image, Two Alts",
    difficulty: "Beginner",
    description: "A product photo appears on a listing page and on the product page. Should the alt differ?",
    hint: "Ask what the surrounding text already says."
  }
},

{
  id: 3821,
  title: "Error Messages",
  category: "ui-clarity",
  tag: "Clarity 21 • Error Messages",
  description: "Saying what went wrong, why, and what to do next — in that order and in plain words.",
  concepts: ["clarity", "blame", "recovery"],
  codeExample: `messages = [
    ("Error 0x80070057",                       "no idea what happened or why"),
    ("Invalid input",                          "which field? what would be valid?"),
    ("Something went wrong",                   "honest and useless"),
    ("Card declined. Your bank refused the "
     "payment. Try another card or contact "
     "your bank.",                             "what, why, and what to do"),
]
useless = [text for text, _ in messages if len(text) < 40]
actionable = [text for text, _ in messages if len(text) >= 40]
for text, verdict in messages:
    print(f"{text}\\n       -> {verdict}")
print(f"\\nmessages that tell you what to do next: {len(actionable)} of {len(messages)}")

print("\\nthe last one costs nothing extra to write and saves a support ticket")`,
  output: `Error 0x80070057
       -> no idea what happened or why
Invalid input
       -> which field? what would be valid?
Something went wrong
       -> honest and useless
Card declined. Your bank refused the payment. Try another card or contact your bank.
       -> what, why, and what to do

messages that tell you what to do next: 1 of 4

the last one costs nothing extra to write and saves a support ticket`,
  algorithmExplanation: "An error message is read by someone who is already frustrated, so it has one job: get them moving again. Name what failed, give the reason if you know it, and offer the next step. Avoid codes without explanations, avoid blaming the user for a form that accepted their input, and avoid apologising at length instead of helping. If the failure is yours, say so plainly and say what happens next.",
  steps: [
    { line: 1, text: "Four messages for the same class of failure." },
    { line: 9, text: "Three of these are true and leave the person nowhere." },
    { line: 10, text: "One says what happened, why, and what to try." },
    { line: 15, text: "The difference is entirely in the writing." },
  ],
  challenge: {
    title: "Rewrite Three",
    difficulty: "Beginner",
    description: "Take three error messages from software you use and rewrite them. Which was hardest, and why?",
    hint: "The hard ones are where you do not actually know the cause."
  }
},

{
  id: 3822,
  title: "Feedback",
  category: "ui-clarity",
  tag: "Clarity 22 • Feedback",
  description: "Confirming that something happened, because an action with no response reads as a failure.",
  concepts: ["acknowledgement", "timing", "proportion"],
  codeExample: `def respond(action, ms):
    if ms < 100:
        return f"{action}: instant -- the change itself is the feedback"
    if ms < 1000:
        return f"{action}: show a pending state on the control"
    if ms < 10_000:
        return f"{action}: show a progress indicator"
    return f"{action}: work in the background and notify when done"

for action, ms in [("toggle switch", 30), ("save note", 400),
                   ("upload photo", 4_000), ("export report", 90_000)]:
    print(respond(action, ms))

print("\\nwith no feedback at all, people click again -- and now it happens twice")`,
  output: `toggle switch: instant -- the change itself is the feedback
save note: show a pending state on the control
upload photo: show a progress indicator
export report: work in the background and notify when done

with no feedback at all, people click again -- and now it happens twice`,
  algorithmExplanation: "Every action needs a response, and how much response depends on how long it takes. Under about a tenth of a second the change itself is enough. Up to a second, the control should look busy. Beyond that people need progress, and beyond ten seconds they should be free to do something else and be told when it finishes. The failure mode of no feedback is not confusion but repetition: people click again, and a non-idempotent action runs twice.",
  steps: [
    { line: 2, text: "Fast enough that the result is the acknowledgement." },
    { line: 4, text: "Long enough to need the control to look busy." },
    { line: 8, text: "Too long to hold someone's attention at all." },
    { line: 14, text: "Silence is read as failure, and repeated." },
  ],
  challenge: {
    title: "The Double Click",
    difficulty: "Beginner",
    description: "A slow Submit button with no pending state gets clicked twice. Name two defences, one in the UI and one on the server.",
    hint: "Disabling the button is not enough on its own."
  }
},

{
  id: 3823,
  title: "Confirmation",
  category: "ui-clarity",
  tag: "Clarity 23 • Confirmation",
  description: "Asking before something irreversible — and preferring undo where undo is possible.",
  concepts: ["reversibility", "friction", "undo"],
  codeExample: `def interaction(action, reversible, severity):
    if reversible:
        return f"{action}: do it, offer Undo for 10 seconds"
    if severity == "high":
        return f"{action}: confirm by typing the name, then do it"
    return f"{action}: confirm with a dialog"

cases = [("archive message", True, "low"), ("delete draft", True, "low"),
         ("delete account", False, "high"), ("cancel subscription", False, "medium")]
for action, reversible, severity in cases:
    print(interaction(action, reversible, severity))

print("\\nconfirming everything trains people to confirm without reading")`,
  output: `archive message: do it, offer Undo for 10 seconds
delete draft: do it, offer Undo for 10 seconds
delete account: confirm by typing the name, then do it
cancel subscription: confirm with a dialog

confirming everything trains people to confirm without reading`,
  algorithmExplanation: "A confirmation dialog is friction, and friction spent on reversible actions is wasted — worse, it teaches people to dismiss dialogs without reading, so the one that mattered gets dismissed too. Prefer doing the thing and offering undo. Reserve confirmation for what genuinely cannot be undone, and make the confirmation proportional: typing the name of what will be destroyed is a real check, while a Yes button is a reflex.",
  steps: [
    { line: 2, text: "If it can be undone, do it and offer undo." },
    { line: 4, text: "An irreversible, high-stakes action deserves real friction." },
    { line: 10, text: "Four actions, three different treatments." },
    { line: 13, text: "Friction everywhere is friction nowhere." },
  ],
  challenge: {
    title: "Undo Instead",
    difficulty: "Intermediate",
    description: "Pick a confirmation dialog you find annoying. Could it be an undo instead? What would have to be stored?",
    hint: "Undo needs the previous state kept somewhere for a while."
  }
},

{
  id: 3824,
  title: "Progressive Disclosure",
  category: "ui-clarity",
  tag: "Clarity 24 • Progressive Disclosure",
  description: "Showing the common path first and keeping the rest one step away, not gone.",
  concepts: ["defaults", "advanced options", "cognitive load"],
  codeExample: `settings = {
    "Recipient":     ("common",   "required"),
    "Subject":       ("common",   "required"),
    "Send later":    ("advanced", "rarely used"),
    "Encoding":      ("advanced", "almost never changed"),
    "Reply-To":      ("advanced", "occasionally useful"),
}
for level in ("common", "advanced"):
    fields = [name for name, (tier, _) in settings.items() if tier == level]
    print(f"{level:<9} ({len(fields)}): {fields}")

print("\\nfirst screen shows 2 fields, not 5")
print("the other 3 are behind 'Advanced' -- present, not hidden")`,
  output: `common    (2): ['Recipient', 'Subject']
advanced  (3): ['Send later', 'Encoding', 'Reply-To']

first screen shows 2 fields, not 5
the other 3 are behind 'Advanced' -- present, not hidden`,
  algorithmExplanation: "Every option on a screen costs attention from everyone, including the majority who will never use it. Progressive disclosure shows what most people need and keeps the rest one click away, so the common case is fast and the rare one is still possible. The difference from simply removing features is that the advanced group must be discoverable and labelled — options nobody can find are the same as options that do not exist.",
  steps: [
    { line: 1, text: "Five settings, two of which almost everyone needs." },
    { line: 8, text: "The split is by frequency of use, not by difficulty." },
    { line: 12, text: "The common path is short." },
    { line: 13, text: "Still reachable, still labelled." },
  ],
  challenge: {
    title: "Split a Form",
    difficulty: "Intermediate",
    description: "Take a settings page you know and sort its options into common and advanced. What is the ratio?",
    hint: "If everything lands in common, the sorting criterion was wrong."
  }
},

{
  id: 3825,
  title: "Navigation",
  category: "ui-clarity",
  tag: "Clarity 25 • Navigation",
  description: "Letting someone know where they are, where they can go, and how to get back.",
  concepts: ["current location", "hierarchy", "return path"],
  codeExample: `path = ["Home", "Orders", "Order 4821", "Refund"]

print("breadcrumb:", " > ".join(path))
print("current   :", path[-1])
print("parent    :", path[-2])

siblings = {"Orders": ["Orders", "Customers", "Products", "Reports"]}
for item in siblings["Orders"]:
    marker = "[current]" if item == path[1] else "         "
    print(f"  {marker} {item}")

print("\\nthree questions answered: where am I, what else is here, how do I go back")`,
  output: `breadcrumb: Home > Orders > Order 4821 > Refund
current   : Refund
parent    : Order 4821
  [current] Orders
            Customers
            Products
            Reports

three questions answered: where am I, what else is here, how do I go back`,
  algorithmExplanation: "Navigation answers three questions at once, and a design that answers only the second is the common failure: a list of destinations with no indication of which one you are on. Marking the current location, showing the path back through the hierarchy, and keeping the top-level choices visible costs little and removes the feeling of being lost. Deep hierarchies need the breadcrumb most, and are where it is most often missing.",
  steps: [
    { line: 1, text: "The trail from the top to where you are now." },
    { line: 5, text: "The way back is one step up the path." },
    { line: 9, text: "Marking the current section answers 'where am I'." },
    { line: 12, text: "All three, from one structure." },
  ],
  challenge: {
    title: "Four Levels Deep",
    difficulty: "Intermediate",
    description: "A page sits four levels down and has no breadcrumb. How does someone get back to level two?",
    hint: "Usually by guessing at the URL or starting again from the top."
  }
},

{
  id: 3826,
  title: "Design Tokens",
  category: "ui-clarity",
  tag: "Clarity 26 • Design Tokens",
  description: "Naming the values a design uses once, so they can change everywhere at once.",
  concepts: ["named values", "consistency", "theming"],
  codeExample: `TOKENS = {
    "colour.text":       "#1a1a1a",
    "colour.text.muted": "#595959",
    "colour.danger":     "#b3261e",
    "space.sm":          "8px",
    "space.md":          "16px",
    "radius.default":    "6px",
}
def style(**pairs):
    return "; ".join(f"{k}: {TOKENS[v]}" for k, v in pairs.items())

print("button :", style(color="colour.text", padding="space.md", borderRadius="radius.default"))
print("caption:", style(color="colour.text.muted", padding="space.sm"))

DARK = {**TOKENS, "colour.text": "#f2f2f2", "colour.text.muted": "#a6a6a6"}
print("\\nchanging two tokens re-themes everything that used them")
print("dark text token:", DARK["colour.text"])`,
  output: `button : color: #1a1a1a; padding: 16px; borderRadius: 6px
caption: color: #595959; padding: 8px

changing two tokens re-themes everything that used them
dark text token: #f2f2f2`,
  algorithmExplanation: "Hard-coded values spread: the same grey appears in forty places with three slightly different spellings, and changing it becomes an archaeology exercise. Tokens give each value a name that says what it is for — text, muted text, danger — rather than what it looks like, so a theme is a different set of values behind the same names. The naming is the hard part and the valuable part; a token called grey-4 has told you nothing.",
  steps: [
    { line: 1, text: "Each value named for its purpose, not its appearance." },
    { line: 9, text: "Components refer to token names, never to raw values." },
    { line: 15, text: "A theme is the same names with different values." },
    { line: 16, text: "Nothing that used the token has to change." },
  ],
  challenge: {
    title: "Name It Properly",
    difficulty: "Intermediate",
    description: "Rename these tokens by purpose: blue-500, grey-2, big-gap. What did you need to know first?",
    hint: "What each one is actually used for."
  }
},

{
  id: 3827,
  title: "Component Variants",
  category: "ui-clarity",
  tag: "Clarity 27 • Component Variants",
  description: "One component with declared options, instead of five near-identical copies.",
  concepts: ["variants", "combinations", "constraints"],
  codeExample: `VARIANTS = {"primary": "filled", "secondary": "outlined", "ghost": "text only"}
SIZES = {"sm": "28px", "md": "36px", "lg": "44px"}

def button(label, variant="primary", size="md", disabled=False):
    if variant not in VARIANTS:
        return f"unknown variant {variant!r}"
    state = " (disabled)" if disabled else ""
    return f"[{VARIANTS[variant]} {SIZES[size]}] {label}{state}"

print(button("Save"))
print(button("Cancel", variant="secondary", size="sm"))
print(button("Delete", variant="ghost", disabled=True))
print(button("Oops", variant="fancy"))
print("\\ncombinations available:", len(VARIANTS) * len(SIZES) * 2)`,
  output: `[filled 36px] Save
[outlined 28px] Cancel
[text only 36px] Delete (disabled)
unknown variant 'fancy'

combinations available: 18`,
  algorithmExplanation: "Copying a component to change one thing produces a family that drifts apart: five buttons with four different focus styles. Declaring the axes instead — variant, size, disabled — keeps one implementation and makes the valid combinations explicit. It also bounds the problem: three variants, three sizes and a disabled flag is eighteen cases, which is a testable number, whereas free-form styling props are unbounded.",
  steps: [
    { line: 1, text: "The axes are declared, not invented per call site." },
    { line: 4, text: "One implementation covering every combination." },
    { line: 13, text: "An undeclared variant is rejected rather than silently styled." },
    { line: 14, text: "Eighteen cases: a number small enough to check." },
  ],
  challenge: {
    title: "Add an Axis",
    difficulty: "Intermediate",
    description: "Add an icon-only option. How many combinations now, and which of them make no sense?",
    hint: "Some combinations should be made impossible rather than merely unused."
  }
},

{
  id: 3828,
  title: "Empty States",
  category: "ui-clarity",
  tag: "Clarity 28 • Empty States",
  description: "The first screen a new user sees, which is too often a blank rectangle.",
  concepts: ["first run", "explanation", "action"],
  codeExample: `def empty(kind):
    screens = {
        "blank":    "",
        "message":  "No invoices",
        "helpful":  ("No invoices yet\\n"
                     "Invoices appear here once you send one.\\n"
                     "[Create your first invoice]"),
    }
    return screens[kind] or "(nothing at all -- looks broken)"

for kind in ("blank", "message", "helpful"):
    print(f"--- {kind} ---")
    print(empty(kind))

print("\\nthe empty state is the one screen every new user is guaranteed to see")`,
  output: `--- blank ---
(nothing at all -- looks broken)
--- message ---
No invoices
--- helpful ---
No invoices yet
Invoices appear here once you send one.
[Create your first invoice]

the empty state is the one screen every new user is guaranteed to see`,
  algorithmExplanation: "An empty list has three jobs: say that it is empty rather than broken, explain what will appear there, and offer the action that fills it. Most designs do the first at best. It matters disproportionately because it is the very first thing a new user meets, and because a screen with no explanation is indistinguishable from a failed load — which is why 'no results' and 'could not load results' must never look the same.",
  steps: [
    { line: 3, text: "Nothing at all, which reads as a bug." },
    { line: 4, text: "Accurate, and it tells nobody what to do." },
    { line: 5, text: "What it is, what will appear, and one action." },
    { line: 11, text: "Three treatments of the same state." },
  ],
  challenge: {
    title: "Empty or Broken?",
    difficulty: "Beginner",
    description: "Write the two screens for 'no search results' and 'search failed'. What must differ?",
    hint: "One invites another query; the other invites a retry."
  }
},

{
  id: 3829,
  title: "Perceived Performance",
  category: "ui-clarity",
  tag: "Clarity 29 • Perceived Performance",
  description: "How fast something feels, which is not the same as how long it takes.",
  concepts: ["skeleton", "immediate response", "expectation"],
  codeExample: `def experience(total_ms, first_paint_ms, strategy):
    return (f"{strategy:<24} total {total_ms}ms, "
            f"something visible after {first_paint_ms}ms")

print(experience(1200, 1200, "blank then everything"))
print(experience(1200, 120,  "skeleton then content"))
print(experience(1400, 60,   "cached shell, then data"))

print("\\nthe third takes the longest in total and feels the fastest")
print("nothing about the server changed -- only when the first pixel appeared")`,
  output: `blank then everything    total 1200ms, something visible after 1200ms
skeleton then content    total 1200ms, something visible after 120ms
cached shell, then data  total 1400ms, something visible after 60ms

the third takes the longest in total and feels the fastest
nothing about the server changed -- only when the first pixel appeared`,
  algorithmExplanation: "People judge speed by when something happens, not by when everything finishes. A page that shows its structure in a tenth of a second and fills in data over the next second feels quicker than one that shows nothing for eight hundred milliseconds and then appears complete, even when the second is objectively faster. Showing a skeleton, rendering a cached shell first and responding to input immediately all buy perceived speed without touching the backend.",
  steps: [
    { line: 5, text: "Nothing for over a second, then all at once." },
    { line: 6, text: "The same total, with structure visible ten times sooner." },
    { line: 7, text: "Longer in total and the fastest to show something." },
    { line: 9, text: "Perceived speed is about the first frame, not the last." },
  ],
  challenge: {
    title: "Measure the Right Thing",
    difficulty: "Intermediate",
    description: "Which would you put on a dashboard: total load time, or time to first meaningful paint? Why both?",
    hint: "One is what the server does; the other is what the person experiences."
  }
},

{
  id: 3830,
  title: "Consistency",
  category: "ui-clarity",
  tag: "Clarity 30 • Consistency",
  description: "The same thing looking and behaving the same way everywhere, so nothing has to be relearned.",
  concepts: ["prediction", "convention", "exceptions"],
  codeExample: `screens = {
    "Orders":    {"primary_action": "bottom right", "destructive": "red", "cancel": "left"},
    "Customers": {"primary_action": "bottom right", "destructive": "red", "cancel": "left"},
    "Settings":  {"primary_action": "top left",     "destructive": "blue", "cancel": "right"},
}
reference = screens["Orders"]
for name, layout in screens.items():
    differences = [k for k in reference if layout[k] != reference[k]]
    print(f"{name:<10} differs in: {differences or 'nothing'}")

print("\\nthree surprises on one screen, each of which has to be learned separately")`,
  output: `Orders     differs in: nothing
Customers  differs in: nothing
Settings   differs in: ['primary_action', 'destructive', 'cancel']

three surprises on one screen, each of which has to be learned separately`,
  algorithmExplanation: "Consistency is what lets someone predict an interface they have not seen: if the primary action is always bottom right, they stop looking for it. Every exception has to be learned, and the cost is paid by every user on every visit while the saving is paid once by whoever designed the exception. Deviate when the situation genuinely differs — and a destructive action rendered in the same blue as a safe one is not a deviation, it is a hazard.",
  steps: [
    { line: 1, text: "Three screens in the same product." },
    { line: 4, text: "One screen that does everything differently." },
    { line: 8, text: "Each difference is something to relearn." },
    { line: 11, text: "The cost falls on users, not on the designer." },
  ],
  challenge: {
    title: "A Good Exception",
    difficulty: "Beginner",
    description: "Name a case where breaking consistency is right. What makes it different from the Settings screen above?",
    hint: "The situation has to differ, not merely the person designing it."
  }
},

{
  id: 3831,
  title: "Internationalisation",
  category: "ui-clarity",
  tag: "Clarity 31 • Internationalisation",
  description: "Building so that language, direction and formats can change without rewriting the interface.",
  concepts: ["externalised text", "direction", "formats"],
  codeExample: `STRINGS = {
    "en": {"greeting": "Welcome", "items": "{n} items", "dir": "ltr"},
    "ku": {"greeting": "بەخێربێیت", "items": "{n} دانە", "dir": "rtl"},
}
def t(lang, key, **values):
    return STRINGS[lang][key].format(**values)

for lang in ("en", "ku"):
    print(f"{lang}: {t(lang, 'greeting')} | {t(lang, 'items', n=3)} "
          f"| direction {STRINGS[lang]['dir']}")

print("\\nwhat breaks when text is hard-coded:")
for problem in ("layouts assuming left-to-right", "widths fitting one language",
                "dates as MM/DD", "plural rules that differ by language"):
    print("  -", problem)`,
  output: `en: Welcome | 3 items | direction ltr
ku: بەخێربێیت | 3 دانە | direction rtl

what breaks when text is hard-coded:
  - layouts assuming left-to-right
  - widths fitting one language
  - dates as MM/DD
  - plural rules that differ by language`,
  algorithmExplanation: "Internationalisation is the structural work that makes translation possible later: text pulled out of the markup, layouts that do not assume left-to-right, no fixed widths built around one language, and dates, numbers and currencies formatted by locale rather than by hand. Doing it up front costs a little; retrofitting it means touching every screen. Plural rules deserve particular care, since languages differ in how many forms they have.",
  steps: [
    { line: 1, text: "Text lives in data, not inside the components." },
    { line: 5, text: "One lookup, with values substituted rather than concatenated." },
    { line: 8, text: "Two languages, and one of them reads right to left." },
    { line: 13, text: "Each of these is cheap now and expensive later." },
  ],
  challenge: {
    title: "Concatenation Trap",
    difficulty: "Advanced",
    description: "Why is building 'You have ' + n + ' items' worse than a template with a placeholder?",
    hint: "Word order is not the same in every language."
  }
},

{
  id: 3832,
  title: "Accessibility Testing",
  category: "ui-clarity",
  tag: "Clarity 32 • Accessibility Testing",
  description: "A short list of checks that catches most problems before anyone else meets them.",
  concepts: ["checklist", "automation", "manual"],
  codeExample: `CHECKS = [
    ("every image has an alt attribute",        "automated"),
    ("contrast meets 4.5:1 for body text",      "automated"),
    ("form fields have associated labels",      "automated"),
    ("page has one h1 and ordered headings",    "automated"),
    ("everything is reachable by Tab",          "manual"),
    ("focus is always visible",                 "manual"),
    ("it makes sense read aloud, in order",     "manual"),
]
manual_only = [name for name, kind in CHECKS if kind == "manual"]
for how in ("automated", "manual"):
    items = [name for name, kind in CHECKS if kind == how]
    print(f"{how} ({len(items)}):")
    for item in items:
        print("  -", item)
print("\\nautomated tools find roughly the first group and miss the second entirely")`,
  output: `automated (4):
  - every image has an alt attribute
  - contrast meets 4.5:1 for body text
  - form fields have associated labels
  - page has one h1 and ordered headings
manual (3):
  - everything is reachable by Tab
  - focus is always visible
  - it makes sense read aloud, in order

automated tools find roughly the first group and miss the second entirely`,
  algorithmExplanation: "Automated checkers catch the mechanical problems — missing alt attributes, insufficient contrast, unlabelled fields — and that is worth having in the pipeline. They cannot judge whether alt text is meaningful, whether the tab order matches the visual order, or whether a screen makes sense read aloud. The practical routine is to automate the first group so it never regresses, and to walk through the second by keyboard on anything new.",
  steps: [
    { line: 1, text: "Seven checks, split by whether a machine can judge them." },
    { line: 10, text: "No tool can tell you what is unreachable, or whether alt text means anything." },
    { line: 11, text: "Four can be automated; three need a person." },
    { line: 16, text: "A clean automated report is a floor, not a pass." },
  ],
  challenge: {
    title: "Five Minutes",
    difficulty: "Intermediate",
    description: "You have five minutes on a new page. Which three checks do you run first?",
    hint: "Keyboard reachability usually finds the most in the least time."
  }
},

{
  id: 3833,
  title: "Modal Dialogs",
  category: "ui-clarity",
  tag: "Clarity 33 • Modal Dialogs",
  description: "A layer that blocks everything behind it, which is exactly why it should be rare.",
  concepts: ["blocking", "context loss", "alternatives"],
  codeExample: `def choose(task):
    rules = {
        "confirm deleting an account": "modal: blocking is the point",
        "edit one field":              "inline: no reason to block",
        "show a validation error":     "inline, beside the field",
        "pick a date":                 "popover: dismissable, non-blocking",
        "read a long policy":          "own page: a modal cannot be linked to",
    }
    return rules[task]

for task in ("confirm deleting an account", "edit one field",
             "show a validation error", "pick a date", "read a long policy"):
    print(f"{task:<30} -> {choose(task)}")

print("\\nfour of these five do not need a modal at all")`,
  output: `confirm deleting an account    -> modal: blocking is the point
edit one field                 -> inline: no reason to block
show a validation error        -> inline, beside the field
pick a date                    -> popover: dismissable, non-blocking
read a long policy             -> own page: a modal cannot be linked to

four of these five do not need a modal at all`,
  algorithmExplanation: "A modal stops everything else, hides the context the person was working in, and cannot be linked to, bookmarked or opened in a tab. That is occasionally what you want — a decision that must be made before anything else — and usually it is not. Inline editing, popovers and ordinary pages keep the surrounding context visible, and an interface built mostly from modals is one where every task interrupts the last.",
  steps: [
    { line: 3, text: "The one case where blocking is the feature." },
    { line: 5, text: "An error belongs next to what caused it." },
    { line: 7, text: "A modal has no address, so it cannot be shared." },
    { line: 11, text: "Five tasks, one modal." },
  ],
  challenge: {
    title: "Modals in a Modal",
    difficulty: "Intermediate",
    description: "A modal opens another modal. Name two things that break, one for the keyboard and one for the person.",
    hint: "Focus has two places to return to, and the context is now two layers deep."
  }
},

{
  id: 3834,
  title: "Notifications",
  category: "ui-clarity",
  tag: "Clarity 34 • Notifications",
  description: "Telling someone something happened, at a level of interruption that matches how much it matters.",
  concepts: ["severity", "persistence", "placement"],
  codeExample: `def notify(event, severity):
    if severity == "info":
        return f"toast, 4s, dismissable          : {event}"
    if severity == "warning":
        return f"inline banner, stays put        : {event}"
    if severity == "error":
        return f"inline, beside the cause        : {event}"
    return f"modal, blocks until acknowledged : {event}"

for event, severity in [("Draft saved", "info"), ("Your trial ends in 3 days", "warning"),
                        ("Card number is invalid", "error"),
                        ("Your session will end in 60 seconds", "critical")]:
    print(notify(event, severity))

print("\\na toast that carries an error disappears before it can be read or acted on")`,
  output: `toast, 4s, dismissable          : Draft saved
inline banner, stays put        : Your trial ends in 3 days
inline, beside the cause        : Card number is invalid
modal, blocks until acknowledged : Your session will end in 60 seconds

a toast that carries an error disappears before it can be read or acted on`,
  algorithmExplanation: "Notifications differ in how long they persist and how much they interrupt, and the two should match the severity. A transient toast suits a confirmation nobody needs to act on; anything requiring action must stay until it is dealt with, because a message that vanishes after four seconds is unreadable to anyone who looked away, uses a screen reader, or reads slowly. Errors belong beside their cause, not floating in a corner.",
  steps: [
    { line: 2, text: "A confirmation can disappear on its own." },
    { line: 6, text: "Something requiring action must stay put." },
    { line: 10, text: "Four events, four levels of interruption." },
    { line: 15, text: "Transience and importance are opposites." },
  ],
  challenge: {
    title: "Stacking Toasts",
    difficulty: "Intermediate",
    description: "Six toasts arrive at once. What should happen, and what does it say about using them for everything?",
    hint: "If they need queueing, they were probably the wrong mechanism."
  }
},

{
  id: 3835,
  title: "Tables",
  category: "ui-clarity",
  tag: "Clarity 35 • Tables",
  description: "Rows and columns for comparing records, with alignment and headers doing most of the work.",
  concepts: ["alignment", "headers", "scanning"],
  codeExample: `rows = [("Mug", 2, 9.99), ("Notebook", 12, 4.50), ("Desk lamp", 1, 124.00)]

print("badly aligned:")
for name, qty, price in rows:
    print(f"  {name} {qty} {price}")

print("\\nwell aligned:")
print(f"  {'Item':<11}{'Qty':>5}{'Price':>10}")
for name, qty, price in rows:
    print(f"  {name:<11}{qty:>5}{price:>10.2f}")

print("\\nnumbers right-aligned line up by digit, so magnitudes are comparable")`,
  output: `badly aligned:
  Mug 2 9.99
  Notebook 12 4.5
  Desk lamp 1 124.0

well aligned:
  Item         Qty     Price
  Mug            2      9.99
  Notebook      12      4.50
  Desk lamp      1    124.00

numbers right-aligned line up by digit, so magnitudes are comparable`,
  algorithmExplanation: "A table exists so that values can be compared down a column, and alignment is what makes that possible: text left, numbers right, decimal points in line. A header row that says what each column is, and stays visible when the table scrolls, is the other half. Most table problems are really these two — and a table with one column of data is a list, which usually reads better as one.",
  steps: [
    { line: 4, text: "Ragged columns: nothing can be compared at a glance." },
    { line: 8, text: "A header row saying what each column holds." },
    { line: 10, text: "Text left, numbers right, decimals aligned." },
    { line: 12, text: "124.00 is now obviously larger than 9.99." },
  ],
  challenge: {
    title: "Too Many Columns",
    difficulty: "Intermediate",
    description: "A table has eighteen columns and scrolls sideways. Name two ways to make it usable without removing data.",
    hint: "Consider a detail view, or letting the user choose which columns to show."
  }
},

{
  id: 3836,
  title: "Search and Filter",
  category: "ui-clarity",
  tag: "Clarity 36 • Search and Filter",
  description: "Two different tools: one finds a thing you can name, the other narrows a set you cannot.",
  concepts: ["query", "facets", "visibility"],
  codeExample: `items = [
    {"name": "Desk lamp", "category": "lighting", "price": 124.00, "stock": 3},
    {"name": "Mug",       "category": "kitchen",  "price": 9.99,   "stock": 0},
    {"name": "Notebook",  "category": "office",   "price": 4.50,   "stock": 40},
    {"name": "Lamp bulb", "category": "lighting", "price": 3.20,   "stock": 12},
]

def search(text):
    return [i["name"] for i in items if text.lower() in i["name"].lower()]

def filtered(category=None, in_stock=False):
    result = items
    if category:
        result = [i for i in result if i["category"] == category]
    if in_stock:
        result = [i for i in result if i["stock"] > 0]
    return [i["name"] for i in result]

print("search 'lamp'            :", search("lamp"))
print("filter lighting, in stock:", filtered("lighting", in_stock=True))
print("filter in stock only     :", filtered(in_stock=True))`,
  output: `search 'lamp'            : ['Desk lamp', 'Lamp bulb']
filter lighting, in stock: ['Desk lamp', 'Lamp bulb']
filter in stock only     : ['Desk lamp', 'Notebook', 'Lamp bulb']`,
  algorithmExplanation: "Search answers 'where is the thing I can name'; filtering answers 'show me the subset with these properties'. They are not interchangeable, and interfaces that offer only one force people to work around its absence. The other rule is visibility: active filters must be shown and individually removable, because the most common support question about any list is why an item that exists is not appearing.",
  steps: [
    { line: 8, text: "Search matches text the person already knows." },
    { line: 11, text: "Filters narrow by properties, and combine." },
    { line: 19, text: "Two matches, including one the filter would miss." },
    { line: 21, text: "A different question, and a different answer." },
  ],
  challenge: {
    title: "Where Did It Go?",
    difficulty: "Intermediate",
    description: "A filter is applied and the user forgets. What should the empty state say, and what should it offer?",
    hint: "Name the active filters and let them be cleared from there."
  }
},

{
  id: 3837,
  title: "Sorting",
  category: "ui-clarity",
  tag: "Clarity 37 • Sorting",
  description: "Ordering a list by a column the user chooses, with the current order always visible.",
  concepts: ["direction", "stability", "indication"],
  codeExample: `rows = [("Mug", 2), ("Notebook", 12), ("Desk lamp", 1), ("Pen", 12)]

def sort_by(key, descending=False):
    index = {"name": 0, "qty": 1}[key]
    return sorted(rows, key=lambda r: r[index], reverse=descending)

print("by name  ascending :", [f"{n}({q})" for n, q in sort_by("name")])
print("by qty   descending:", [f"{n}({q})" for n, q in sort_by("qty", True)])
print("\\nNotebook and Pen both have 12 -- a stable sort keeps their relative order")
print("header should read: Qty (descending), with an arrow")`,
  output: `by name  ascending : ['Desk lamp(1)', 'Mug(2)', 'Notebook(12)', 'Pen(12)']
by qty   descending: ['Notebook(12)', 'Pen(12)', 'Mug(2)', 'Desk lamp(1)']

Notebook and Pen both have 12 -- a stable sort keeps their relative order
header should read: Qty (descending), with an arrow`,
  algorithmExplanation: "Sorting is simple and its interface details are where it goes wrong: the current sort column and direction must be visible, clicking a header should toggle direction rather than always resetting, and ties should be broken predictably. A stable sort preserves the previous order for equal values, so sorting by quantity after sorting by name leaves the tied rows alphabetical — which looks deliberate, because it is.",
  steps: [
    { line: 3, text: "One function, any column, either direction." },
    { line: 8, text: "Two rows tie on quantity." },
    { line: 9, text: "Stability makes ties look intentional rather than random." },
    { line: 10, text: "The current order has to be visible, or it is guesswork." },
  ],
  challenge: {
    title: "Three Clicks",
    difficulty: "Beginner",
    description: "What should the first, second and third click on a column header do?",
    hint: "There is a reasonable case for the third one clearing the sort."
  }
},

{
  id: 3838,
  title: "Pagination or Infinite Scroll",
  category: "ui-clarity",
  tag: "Clarity 38 • Pagination or Infinite Scroll",
  description: "Two ways to handle long lists, each good at something the other is bad at.",
  concepts: ["position", "findability", "footer"],
  codeExample: `comparison = {
    "know where you are":     ("pages: yes, page 3 of 40", "scroll: no"),
    "link to a position":     ("pages: yes, ?page=3",      "scroll: no"),
    "reach the footer":       ("pages: yes",               "scroll: often never"),
    "browse without effort":  ("pages: a click per page",  "scroll: yes"),
    "return to where you were": ("pages: yes",             "scroll: usually lost"),
}
for question, (with_pages, with_scroll) in comparison.items():
    print(f"{question:<27} {with_pages:<28} {with_scroll}")

print("\\nfeeds suit scrolling; search results and catalogues usually do not")`,
  output: `know where you are          pages: yes, page 3 of 40     scroll: no
link to a position          pages: yes, ?page=3          scroll: no
reach the footer            pages: yes                   scroll: often never
browse without effort       pages: a click per page      scroll: yes
return to where you were    pages: yes                   scroll: usually lost

feeds suit scrolling; search results and catalogues usually do not`,
  algorithmExplanation: "Infinite scroll suits browsing with no destination — a feed you dip into. It is poor whenever position matters: you cannot say where you are, link to it, come back to it, or reach anything below the list. Pagination gives all of those and costs a click. The hybrid, a Load more button, keeps the footer reachable and the position stable, which is why it is the safe default for catalogues and search results.",
  steps: [
    { line: 1, text: "Five questions to ask of a long list." },
    { line: 4, text: "An infinite list has no bottom, so the footer is unreachable." },
    { line: 8, text: "Each approach wins some rows and loses others." },
    { line: 11, text: "The content decides, not the fashion." },
  ],
  challenge: {
    title: "The Hybrid",
    difficulty: "Intermediate",
    description: "A Load more button keeps the footer reachable. What does it still not solve?",
    hint: "Coming back to the same position after leaving the page."
  }
},

{
  id: 3839,
  title: "Motion",
  category: "ui-clarity",
  tag: "Clarity 39 • Motion",
  description: "Animation that explains where something came from, kept short enough not to be noticed.",
  concepts: ["duration", "purpose", "continuity"],
  codeExample: `def verdict(ms):
    if ms < 100:
        return "too fast to read as movement"
    if ms <= 300:
        return "feels instant and still explains the change"
    if ms <= 600:
        return "noticeable; only for large movements"
    return "the interface now waits for the animation"

for ms in (50, 150, 250, 500, 1200):
    print(f"{ms:>5}ms  {verdict(ms)}")

print("\\npurpose test: does it show where something came from or went?")
print("if not, it is decoration the user pays for on every interaction")`,
  output: `   50ms  too fast to read as movement
  150ms  feels instant and still explains the change
  250ms  feels instant and still explains the change
  500ms  noticeable; only for large movements
 1200ms  the interface now waits for the animation

purpose test: does it show where something came from or went?
if not, it is decoration the user pays for on every interaction`,
  algorithmExplanation: "Motion is useful when it preserves continuity: a panel that slides in from the edge tells you where it came from and where it will go back to. The budget is small — most interface transitions belong between 150 and 300 milliseconds, because anything longer is time the user spends waiting on every repetition. The test for any animation is whether removing it would leave the change confusing; if not, it is decoration with a recurring cost.",
  steps: [
    { line: 2, text: "Below this it is not perceived as movement at all." },
    { line: 4, text: "The usual range for interface transitions." },
    { line: 8, text: "Past half a second, people are waiting for you." },
    { line: 13, text: "Continuity is the justification; anything else is cost." },
  ],
  challenge: {
    title: "Remove One",
    difficulty: "Intermediate",
    description: "Find an animation in software you use and imagine it gone. Would anything be harder to understand?",
    hint: "If not, it is being paid for on every single interaction."
  }
},

{
  id: 3840,
  title: "Reduced Motion",
  category: "ui-clarity",
  tag: "Clarity 40 • Reduced Motion",
  description: "Respecting the system setting that asks for less movement, because for some people it causes illness.",
  concepts: ["preference", "vestibular", "fallback"],
  codeExample: `def transition(kind, reduce_motion):
    if not reduce_motion:
        return {"panel": "slide in from the right, 250ms",
                "modal": "scale up from 95%, 200ms",
                "page":  "parallax scroll"}[kind]
    return {"panel": "fade in, 100ms",
            "modal": "fade in, 100ms",
            "page":  "no parallax; plain scroll"}[kind]

for kind in ("panel", "modal", "page"):
    print(f"{kind:<6} default: {transition(kind, False):<32} reduced: {transition(kind, True)}")

print("\\nreduced does not mean removed -- a fade still shows that something changed")`,
  output: `panel  default: slide in from the right, 250ms   reduced: fade in, 100ms
modal  default: scale up from 95%, 200ms         reduced: fade in, 100ms
page   default: parallax scroll                  reduced: no parallax; plain scroll

reduced does not mean removed -- a fade still shows that something changed`,
  algorithmExplanation: "Large motion, parallax and sudden zooms can cause nausea, dizziness and migraine for people with vestibular conditions, which is why operating systems expose a reduce-motion preference and interfaces are expected to honour it. Honouring it does not mean removing all feedback: replacing movement with a short fade keeps the change visible without the sweeping motion, and the setting is a system preference, so it costs one media query to read.",
  steps: [
    { line: 1, text: "The same three transitions, two ways." },
    { line: 6, text: "Movement is replaced by a fade, not by nothing." },
    { line: 10, text: "Parallax is the one that disappears entirely." },
    { line: 13, text: "The change is still communicated." },
  ],
  challenge: {
    title: "Read the Preference",
    difficulty: "Intermediate",
    description: "Which media query exposes this, and what should the default be if it is not supported?",
    hint: "The safe default is the full-motion one, with the query reducing it."
  }
},

{
  id: 3841,
  title: "Icons and Labels",
  category: "ui-clarity",
  tag: "Clarity 41 • Icons and Labels",
  description: "Icons are fast to recognise and slow to learn, so most of them need a word.",
  concepts: ["recognition", "ambiguity", "accessible name"],
  codeExample: `icons = {
    "magnifier":   ("search", True),
    "house":       ("home", True),
    "three dots":  ("more actions", False),
    "floppy disk": ("save", False),
    "bookmark":    ("save for later, or bookmarks list?", False),
}
for glyph, (meaning, universal) in icons.items():
    verdict = "recognised alone" if universal else "needs a visible label"
    print(f"{glyph:<12} means {meaning:<38} {verdict}")

unlabelled = [g for g, (_, universal) in icons.items() if not universal]
print("\\nicons that should carry a label:", unlabelled)`,
  output: `magnifier    means search                                 recognised alone
house        means home                                   recognised alone
three dots   means more actions                           needs a visible label
floppy disk  means save                                   needs a visible label
bookmark     means save for later, or bookmarks list?     needs a visible label

icons that should carry a label: ['three dots', 'floppy disk', 'bookmark']`,
  algorithmExplanation: "A handful of icons are genuinely universal — a magnifier, a house, an arrow — and the rest are learned per product, which means they are unfamiliar to whoever is using yours for the first time. A visible label removes the guessing and costs a little space. Where there is truly no room, an accessible name is not optional: an icon button with no text and no label is an unnamed control to a screen reader.",
  steps: [
    { line: 1, text: "Five icons, only two of which are widely understood." },
    { line: 5, text: "A shape most users have never seen as an object." },
    { line: 6, text: "The same glyph means two different things across products." },
    { line: 12, text: "Three of five need a word beside them." },
  ],
  challenge: {
    title: "No Room for Labels",
    difficulty: "Beginner",
    description: "A toolbar has no space for text. What must you still provide, and what would you add for sighted users?",
    hint: "An accessible name always, and a tooltip on hover and focus."
  }
},

{
  id: 3842,
  title: "Touch Targets",
  category: "ui-clarity",
  tag: "Clarity 42 • Touch Targets",
  description: "Making things big enough to hit with a finger, which is far larger than a cursor.",
  concepts: ["minimum size", "spacing", "accuracy"],
  codeExample: `MINIMUM = 44        # points, the widely used accessibility minimum

targets = [("icon button", 24, 24), ("text link in a paragraph", 60, 16),
           ("primary button", 120, 48), ("checkbox", 16, 16)]

for name, width, height in targets:
    ok = min(width, height) >= MINIMUM
    print(f"{name:<26} {width}x{height}  meets {MINIMUM}pt minimum: {ok}")

print("\\nthe hit area can be larger than the visible shape")
print("a 16pt checkbox with 14pt of padding is a 44pt target")`,
  output: `icon button                24x24  meets 44pt minimum: False
text link in a paragraph   60x16  meets 44pt minimum: False
primary button             120x48  meets 44pt minimum: True
checkbox                   16x16  meets 44pt minimum: False

the hit area can be larger than the visible shape
a 16pt checkbox with 14pt of padding is a 44pt target`,
  algorithmExplanation: "A fingertip covers far more than a cursor, so controls sized for a mouse are hit-or-miss on a phone — and the misses land on whatever is next to them. The widely used minimum is around 44 points in both directions, and spacing matters as much as size, since adjacent small targets produce the wrong action rather than no action. The visible shape can stay small: padding extends the hit area without changing the design.",
  steps: [
    { line: 1, text: "One number, applied in both directions." },
    { line: 7, text: "Both dimensions count, not the larger one." },
    { line: 6, text: "Three of these four are too small to hit reliably." },
    { line: 11, text: "The fix is padding, not a bigger-looking control." },
  ],
  challenge: {
    title: "Measure Three",
    difficulty: "Beginner",
    description: "Find three controls on a phone that you mis-tap. Are they too small, too close together, or both?",
    hint: "Spacing causes as many mis-taps as size does."
  }
},

{
  id: 3843,
  title: "Theming",
  category: "ui-clarity",
  tag: "Clarity 43 • Theming",
  description: "Supporting light and dark by swapping token values, not by inverting colours.",
  concepts: ["tokens", "system preference", "contrast"],
  codeExample: `THEMES = {
    "light": {"bg": "#ffffff", "text": "#1a1a1a", "surface": "#f5f5f5"},
    "dark":  {"bg": "#121212", "text": "#e8e8e8", "surface": "#1e1e1e"},
}
def render(theme_name):
    theme = THEMES[theme_name]
    return f"body {{ background: {theme['bg']}; color: {theme['text']} }}"

for name in THEMES:
    print(f"{name:<6} {render(name)}")

print("\\nnaive inversion of #ffffff gives #000000 -- pure black, which glares")
print("dark themes use a dark grey surface and slightly dimmed text instead")`,
  output: `light  body { background: #ffffff; color: #1a1a1a }
dark   body { background: #121212; color: #e8e8e8 }

naive inversion of #ffffff gives #000000 -- pure black, which glares
dark themes use a dark grey surface and slightly dimmed text instead`,
  algorithmExplanation: "A theme is the same set of token names with different values, which is why tokens come first: components refer to colour.text and never to a hex code, so swapping the theme changes nothing else. Dark mode is not an inversion — pure black backgrounds with pure white text produce harsh glare and halation, so dark themes use a very dark grey and slightly dimmed text. Contrast must be checked separately in each theme.",
  steps: [
    { line: 1, text: "The same three names, two sets of values." },
    { line: 3, text: "Very dark grey, not black; dimmed text, not white." },
    { line: 5, text: "Components ask for names and never for hex codes." },
    { line: 12, text: "Inversion is not theming." },
  ],
  challenge: {
    title: "Check Both",
    difficulty: "Intermediate",
    description: "A grey passes contrast on white. Does that tell you anything about the dark theme?",
    hint: "Nothing at all — each theme is a separate measurement."
  }
},

{
  id: 3844,
  title: "Design System",
  category: "ui-clarity",
  tag: "Clarity 44 • Design System",
  description: "Tokens, components and the rules for using them, shared so decisions are made once.",
  concepts: ["shared vocabulary", "governance", "adoption"],
  codeExample: `SYSTEM = {
    "tokens":     ["colour", "space", "radius", "type scale"],
    "components": ["Button", "Input", "Table", "Dialog", "Toast"],
    "patterns":   ["form layout", "empty state", "destructive confirm"],
    "rules":      ["one primary action per screen", "errors beside the field"],
}
for part, items in SYSTEM.items():
    print(f"{part:<12} ({len(items)}): {', '.join(items)}")

print("\\nwithout it, every team re-decides the same things:")
for decision in ("what grey is body text", "how far apart form fields sit",
                 "what a destructive button looks like"):
    print("  -", decision)`,
  output: `tokens       (4): colour, space, radius, type scale
components   (5): Button, Input, Table, Dialog, Toast
patterns     (3): form layout, empty state, destructive confirm
rules        (2): one primary action per screen, errors beside the field

without it, every team re-decides the same things:
  - what grey is body text
  - how far apart form fields sit
  - what a destructive button looks like`,
  algorithmExplanation: "A design system is the accumulated set of decisions a product has already made: the values, the components that use them, the patterns assembled from those components, and the rules about when each applies. Its value is decisions not repeated and inconsistencies not created. Its risk is becoming a museum — a system nobody can contribute to gets worked around, so the governance matters as much as the components.",
  steps: [
    { line: 1, text: "Four layers, from raw values to written rules." },
    { line: 4, text: "Patterns are assemblies of components with a recommended use." },
    { line: 5, text: "The written rules are what keep separate teams aligned." },
    { line: 11, text: "Three decisions every team would otherwise make separately." },
  ],
  challenge: {
    title: "Contribution Path",
    difficulty: "Advanced",
    description: "A team needs a component the system lacks. What should happen, and what happens if there is no process?",
    hint: "They build their own, and the system quietly stops describing the product."
  }
}

];
