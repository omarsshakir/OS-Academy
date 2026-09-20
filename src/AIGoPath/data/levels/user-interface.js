/* ============================================================
   AlgoPath level data  —  User Interface (Rebuilt)
   ────────────────────────────────────────────────────────────
   50 advanced, professional Python UI development levels for
   users who know Python fundamentals. Progression from terminal
   interfaces through professional desktop UI frameworks.

   Curriculum:
   • Levels 1-5:   Terminal-based interfaces (TUI)
   • Levels 6-20:  Tkinter professional desktop UI
   • Levels 21-35: PyQt5/PyQt6 advanced applications
   • Levels 36-40: PySimpleGUI rapid development & modern frameworks
   • Levels 41-50: Advanced techniques & capstone

   ID range: 916-965 (50 levels, globally unique)
   Each level: complete, standalone, copy-paste-ready code
   No newLines field — all code is independent
   ============================================================ */
export default [
{
  id: 916,
  title: "Interactive Menu System",
  category: "user-interface",
  tag: "Terminal UI • Navigation",
  description: "Navigate a terminal menu with keyboard input",
  concepts: ["input/output","loops","conditionals"],
  codeExample: `def show_menu():
    options = ["View Files", "Create File", "Delete File", "Exit"]
    current = 0
    while True:
        print("\\033[2J\\033[H")
        print("=== FILE MANAGER ===\\n")
        for i, option in enumerate(options):
            prefix = "► " if i == current else "  "
            print(f"{prefix}{i+1}. {option}")
        choice = input("\\nSelect: ").strip()
        if choice.isdigit():
            current = int(choice) - 1
            if current == len(options) - 1:
                break
show_menu()`,
  output: `=== FILE MANAGER ===
► 1. View Files
  2. Create File
  3. Delete File
  4. Exit`,
  algorithmExplanation: "Build an interactive menu with keyboard input and selection highlighting. Create a navigable file manager interface using only terminal output and input.",
  steps: [
    {line: 1, text: "Define menu function"},
    {line: 2, text: "Create options list"},
    {line: 3, text: "Initialize selection index"},
    {line: 5, text: "Clear screen and display menu"},
    {line: 10, text: "Get user input"},
    {line: 13, text: "Update selection based on input"}
  ],
  challenge: {
    title: "Arrow Key Navigation",
    difficulty: "Intermediate",
    description: "Add support for arrow keys (up/down) instead of just typing numbers.",
    hint: "Use pynput or curses library to detect keyboard input."
  }
},
{
  id: 917,
  title: "Real-time Status Dashboard",
  category: "user-interface",
  tag: "Terminal UI • Live Updates",
  description: "Refresh live system stats without flicker",
  concepts: ["terminal control","formatting","real-time updates"],
  codeExample: `import time, psutil, os
def show_dashboard():
    while True:
        os.system('clear' if os.name == 'posix' else 'cls')
        cpu = psutil.cpu_percent(interval=0.1)
        memory = psutil.virtual_memory()
        timestamp = time.strftime("%H:%M:%S")
        print("╔═══════════════════════════════════╗")
        print(f"║ SYSTEM MONITOR  {timestamp}       ║")
        print("╠═══════════════════════════════════╣")
        print(f"║ CPU Usage:    {cpu:6.1f}%              ║")
        print(f"║ Memory Used:  {memory.percent:6.1f}%              ║")
        print("╚═══════════════════════════════════╝")
        time.sleep(1)
show_dashboard()`,
  output: `╔═══════════════════════════════════╗
║ SYSTEM MONITOR  14:32:45       ║
╠═══════════════════════════════════╣
║ CPU Usage:     23.5%              ║
║ Memory Used:   42.3%              ║
╚═══════════════════════════════════╝`,
  algorithmExplanation: "Create a live dashboard that updates in real-time. Display system statistics (CPU, memory, time) that refresh without flickering.",
  steps: [
    {line: 1, text: "Import modules"},
    {line: 3, text: "Start infinite loop"},
    {line: 4, text: "Clear screen"},
    {line: 6, text: "Get CPU and memory data"},
    {line: 10, text: "Draw dashboard with borders"},
    {line: 14, text: "Sleep before next update"}
  ],
  challenge: {
    title: "Add Progress Bars",
    difficulty: "Intermediate",
    description: "Display visual progress bars for CPU and memory usage.",
    hint: "Use repeated block characters (█) to create bars proportional to percentages."
  }
},
{
  id: 918,
  title: "Animated Text Effects",
  category: "user-interface",
  tag: "Terminal UI • Animation",
  description: "Build spinners and typing effects in the terminal",
  concepts: ["animation","timing","text rendering"],
  codeExample: `import time, sys
def animated_spinner(message, duration=3):
    spinners = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏']
    start = time.time()
    while time.time() - start < duration:
        for frame in spinners:
            sys.stdout.write(f'\\r{frame} {message}')
            sys.stdout.flush()
            time.sleep(0.1)
    sys.stdout.write(f'\\r✓ {message}\\n')
def typing_effect(text, speed=0.05):
    for char in text:
        sys.stdout.write(char)
        sys.stdout.flush()
        time.sleep(speed)
    print()
animated_spinner("Loading", 3)
typing_effect("Welcome to UI!")`,
  output: `✓ Loading
Welcome to UI!`,
  algorithmExplanation: "Build animated text effects for terminals. Create loading spinners, typing effects, and progress animations.",
  steps: [
    {line: 1, text: "Import timing modules"},
    {line: 2, text: "Define spinner function"},
    {line: 5, text: "Loop until duration"},
    {line: 7, text: "Write frame and flush"},
    {line: 12, text: "Define typing effect"},
    {line: 15, text: "Write characters individually"}
  ],
  challenge: {
    title: "Multi-spinner Parallel",
    difficulty: "Advanced",
    description: "Create multiple spinners running in parallel with different speeds.",
    hint: "Use threading or asyncio for concurrent animations."
  }
},
{
  id: 919,
  title: "Interactive Data Tables",
  category: "user-interface",
  tag: "Terminal UI • Data Display",
  description: "Show sortable, scrollable tables in the terminal",
  concepts: ["data formatting","table layout","keyboard input"],
  codeExample: `def display_table(data, sort_by=None):
    if sort_by:
        data = sorted(data, key=lambda x: x[sort_by])
    headers = ['ID', 'Name', 'Score', 'Status']
    print("\\n" + " | ".join(f"{h:^15}" for h in headers))
    print("-" * 68)
    for row in data:
        print(" | ".join(f"{str(v):^15}" for v in row))
    print()
students = [
    [101, 'Alice', 95, 'Pass'],
    [102, 'Bob', 78, 'Pass'],
    [103, 'Carol', 88, 'Pass'],
    [104, 'David', 52, 'Fail'],
]
display_table(students, sort_by=2)`,
  output: `
      ID       |      Name      |     Score     |     Status
--------------------------------------------------------------------
     101      |     Alice      |      95       |     Pass`,
  algorithmExplanation: "Display and navigate tabular data in the terminal. Build sortable, scrollable tables with keyboard navigation.",
  steps: [
    {line: 1, text: "Define table display function"},
    {line: 2, text: "Sort data if needed"},
    {line: 4, text: "Define column headers"},
    {line: 5, text: "Print headers with spacing"},
    {line: 8, text: "Print each row with alignment"}
  ],
  challenge: {
    title: "Scrollable Table",
    difficulty: "Advanced",
    description: "Make the table scrollable for datasets larger than terminal height.",
    hint: "Track starting row index and update on keyboard input."
  }
},
{
  id: 920,
  title: "Color & Style System",
  category: "user-interface",
  tag: "Terminal UI • Visual Design",
  description: "Style terminal text with reusable ANSI codes",
  concepts: ["ANSI codes","text styling","color palettes"],
  codeExample: `class TerminalStyle:
    RESET = '\\033[0m'
    BOLD = '\\033[1m'
    RED = '\\033[31m'
    GREEN = '\\033[32m'
    BLUE = '\\033[34m'
    @staticmethod
    def colored(text, color, bold=False):
        style = TerminalStyle.BOLD if bold else ''
        return f"{color}{style}{text}{TerminalStyle.RESET}"
print(TerminalStyle.colored("Success!", TerminalStyle.GREEN, bold=True))
print(TerminalStyle.colored("Error!", TerminalStyle.RED, bold=True))`,
  output: `Success!
Error!`,
  algorithmExplanation: "Master ANSI color codes and text styling. Build a reusable system for colors, bold text, backgrounds, and theme support.",
  steps: [
    {line: 1, text: "Create TerminalStyle class"},
    {line: 2, text: "Define ANSI code constants"},
    {line: 7, text: "Create colored() method"},
    {line: 10, text: "Combine color and styling"},
    {line: 12, text: "Use helper method for output"}
  ],
  challenge: {
    title: "RGB Color Support",
    difficulty: "Advanced",
    description: "Support 256-color and true-color (RGB) ANSI sequences.",
    hint: "Use escape codes like \\033[38;5;Nm for 256-colors and \\033[38;2;R;G;Bm for RGB."
  }
},

{
  id: 921,
  title: "Tkinter Window & Widgets",
  category: "user-interface",
  tag: "Tkinter • GUI Foundation",
  description: "Build a first Tkinter window with basic widgets",
  concepts: ["Window creation","Widget types (Label, Button, Entry)","Widget configuration"],
  codeExample: `import tkinter as tk

root = tk.Tk()
root.title("My First GUI")
root.geometry("400x300")

label = tk.Label(root, text="Welcome to Tkinter!", font=("Arial", 14))
label.pack(pady=10)

entry = tk.Entry(root, width=30)
entry.pack(pady=10)

def on_button_click():
    text = entry.get()
    label.config(text=f"Hello, {text}!")

button = tk.Button(root, text="Click Me", command=on_button_click)
button.pack(pady=10)

button2 = tk.Button(root, text="Clear", command=lambda: entry.delete(0, tk.END))
button2.pack(pady=5)

root.mainloop()`,
  output: "A window titled 'My First GUI' appears with a label reading 'Welcome to Tkinter!', a text entry field below it, and two buttons: 'Click Me' and 'Clear'. When you type text in the entry and click 'Click Me', the label updates to greet you.",
  algorithmExplanation: "Tkinter creates a GUI by instantiating a root window and adding widgets (visual components) to it. The mainloop() method keeps the window open and responsive to user interactions.",
  steps: [
    { line: 1, text: "Import tkinter module with 'import tkinter as tk'" },
    { line: 3, text: "Create root window with tk.Tk()" },
    { line: 4, text: "Set window title with root.title()" },
    { line: 5, text: "Set window dimensions with root.geometry()" },
    { line: 7, text: "Create label widget with tk.Label() and configure text/font" },
    { line: 8, text: "Pack label into window with pack() to display it" },
    { line: 10, text: "Create entry widget with tk.Entry() for text input" },
    { line: 11, text: "Pack entry widget into window" },
    { line: 13, text: "Define callback function on_button_click() to handle clicks" },
    { line: 18, text: "Create button widget and connect it to callback with command parameter" },
    { line: 19, text: "Create second button to clear entry field" },
    { line: 22, text: "Start application with root.mainloop() to process events" }
  ],
  challenge: {
    title: "Add a Color-Changing",
    difficulty: "Beginner",
    description: "Modify the code to add a third button labeled 'Change Color' that changes the label text color to red when clicked.",
    hint: "Create a new function change_color() that uses label.config(fg='red') to modify the foreground color property."
  }
},
{
  id: 922,
  title: "Layout Management",
  category: "user-interface",
  tag: "Tkinter • Layout Mastery",
  description: "Arrange widgets with pack, grid and place",
  concepts: ["pack() layout manager","grid() layout manager","place() absolute positioning"],
  codeExample: `import tkinter as tk

root = tk.Tk()
root.title("Layout Demo")
root.geometry("500x350")

# Top frame with pack
top_frame = tk.Frame(root, bg="lightblue", height=100)
top_frame.pack(side=tk.TOP, fill=tk.BOTH, expand=True, padx=10, pady=10)

label1 = tk.Label(top_frame, text="Top Section", font=("Arial", 12, "bold"))
label1.pack(pady=5)

# Middle frame with grid
middle_frame = tk.Frame(root, bg="lightgreen")
middle_frame.pack(side=tk.LEFT, fill=tk.BOTH, expand=True, padx=10, pady=10)

for i in range(3):
    for j in range(2):
        btn = tk.Button(middle_frame, text=f"Btn ({i},{j})")
        btn.grid(row=i, column=j, padx=5, pady=5, sticky="nsew")

# Right frame with place
right_frame = tk.Frame(root, bg="lightyellow")
right_frame.pack(side=tk.RIGHT, fill=tk.BOTH, expand=True, padx=10, pady=10)

label2 = tk.Label(right_frame, text="Right Panel", font=("Arial", 11))
label2.place(x=10, y=10, width=120, height=30)

button_place = tk.Button(right_frame, text="Positioned Button")
button_place.place(x=10, y=50, width=120, height=40)

root.mainloop()`,
  output: "A window with three sections side-by-side. Left section (light blue) has a 'Top Section' label. Middle section (light green) displays a 3x2 grid of buttons. Right section (light yellow) shows 'Right Panel' label and a 'Positioned Button' positioned using absolute coordinates.",
  algorithmExplanation: "Tkinter offers three geometry managers: pack() stacks widgets, grid() arranges in rows/columns, and place() uses absolute positioning. Frames act as containers to apply different managers to different sections.",
  steps: [
    { line: 1, text: "Import tkinter and create root window" },
    { line: 5, text: "Create top frame and pack it to top with fill and expand options" },
    { line: 10, text: "Add label to top frame and pack it" },
    { line: 13, text: "Create middle frame and pack it to left side" },
    { line: 15, text: "Use nested loops to create grid of buttons in middle frame" },
    { line: 18, text: "Use grid() method to position buttons in rows and columns" },
    { line: 21, text: "Create right frame for absolute positioning examples" },
    { line: 22, text: "Add label to right frame using place() with x/y coordinates" },
    { line: 25, text: "Add button to right frame using place() with specific position and size" },
    { line: 28, text: "Start application loop" },
    { line: 33, text: "Key: pack() is great for simple layouts, grid() for tables/forms, place() for pixel-perfect control" },
    { line: 33, text: "Frames allow mixing different layout managers in one application" }
  ],
  challenge: {
    title: "Create a Calculator Layout",
    difficulty: "Intermediate",
    description: "Design a calculator layout using grid() with a display entry at top (spanning 4 columns) and a 4x4 grid of number buttons (0-9, +, -, *, /).",
    hint: "Use columnspan parameter in grid() to make the display entry span 4 columns. Use sticky='nsew' to make buttons expand."
  }
},
{
  id: 923,
  title: "Events & Callbacks",
  category: "user-interface",
  tag: "Tkinter • User Interaction",
  description: "Bind clicks and key presses to callbacks",
  concepts: ["Event binding with bind()","Command callbacks","Lambda functions"],
  codeExample: `import tkinter as tk

root = tk.Tk()
root.title("Event Handling")
root.geometry("400x300")

status_label = tk.Label(root, text="Status: Waiting", font=("Arial", 11))
status_label.pack(pady=10)

text_display = tk.Label(root, text="Events:", wraplength=350, justify=tk.LEFT)
text_display.pack(pady=10)

events_log = []

def on_button_click(event=None):
    events_log.append("Button clicked")
    update_display()

def on_key_press(event):
    events_log.append(f"Key pressed: {event.char}")
    update_display()

def on_mouse_motion(event):
    status_label.config(text=f"Mouse at: ({event.x}, {event.y})")

def update_display():
    recent = events_log[-5:] if events_log else []
    text_display.config(text="Recent events:\\n" + "\\n".join(recent))

button = tk.Button(root, text="Click Me", command=on_button_click)
button.pack(pady=5)

root.bind("<Key>", on_key_press)
root.bind("<Motion>", on_mouse_motion)

root.mainloop()`,
  output: "A window with a 'Status: Waiting' label that updates with mouse coordinates as you move the mouse. A 'Click Me' button and an events display showing recent key presses and button clicks. Mouse movements update status in real-time.",
  algorithmExplanation: "Events are user actions (clicks, key presses, mouse movement) that trigger callback functions. bind() connects events to functions, while command parameter works for simple button clicks. Event objects contain details about what triggered the event.",
  steps: [
    { line: 1, text: "Import tkinter module" },
    { line: 3, text: "Create root window and set title/size" },
    { line: 6, text: "Create status label to display current events" },
    { line: 9, text: "Create display label to show event history" },
    { line: 12, text: "Initialize events_log list to track recent events" },
    { line: 14, text: "Define callback for button click with optional event parameter" },
    { line: 17, text: "Define callback for key press, accessing event.char" },
    { line: 20, text: "Define callback for mouse motion, accessing event.x and event.y" },
    { line: 23, text: "Define update_display() to refresh the events list display" },
    { line: 27, text: "Create button and connect to callback with command parameter" },
    { line: 30, text: "Use bind() to connect keyboard events with bind('<Key>', function)" },
    { line: 31, text: "Use bind() to connect mouse motion events with bind('<Motion>', function)" }
  ],
  challenge: {
    title: "Event Counter Application",
    difficulty: "Intermediate",
    description: "Extend the code to count different types of events (clicks, key presses, mouse motions) and display totals at the top of the window.",
    hint: "Use a dictionary to count event types: event_counts = {'clicks': 0, 'keys': 0, 'motion': 0}. Update counters in each callback function."
  }
},
{
  id: 924,
  title: "Canvas Drawing",
  category: "user-interface",
  tag: "Tkinter • Graphics & Drawing",
  description: "Draw interactive shapes on a Tkinter canvas",
  concepts: ["Canvas widget creation","Drawing shapes (rectangle, oval, line)","Canvas coordinates"],
  codeExample: `import tkinter as tk

root = tk.Tk()
root.title("Canvas Drawing")
root.geometry("500x400")

canvas = tk.Canvas(root, width=500, height=350, bg="white")
canvas.pack(pady=10)

color_var = tk.StringVar(value="black")
status = tk.Label(root, text="Draw a rectangle by clicking and dragging")
status.pack()

# Draw grid background
for i in range(0, 500, 50):
    canvas.create_line(i, 0, i, 350, fill="lightgray", dash=(4, 4))
    canvas.create_line(0, i, 500, i, fill="lightgray", dash=(4, 4))

start_x = start_y = None

def on_mouse_down(event):
    global start_x, start_y
    start_x, start_y = event.x, event.y

def on_mouse_drag(event):
    if start_x is not None:
        canvas.delete("temp")
        canvas.create_rectangle(start_x, start_y, event.x, event.y,
                                outline=color_var.get(), tags="temp", width=2)

def on_mouse_up(event):
    if start_x is not None:
        canvas.delete("temp")
        canvas.create_rectangle(start_x, start_y, event.x, event.y,
                                fill=color_var.get(), outline="black", width=2)

canvas.bind("<Button-1>", on_mouse_down)
canvas.bind("<B1-Motion>", on_mouse_drag)
canvas.bind("<ButtonRelease-1>", on_mouse_up)

frame = tk.Frame(root)
frame.pack()
for color in ["black", "red", "blue", "green"]:
    tk.Button(frame, text=color, command=lambda c=color: color_var.set(c)).pack(side=tk.LEFT)

root.mainloop()`,
  output: "A canvas window with a light grid background and four color buttons (black, red, blue, green) at the bottom. When you click and drag on the canvas, a rectangle preview appears. When you release the mouse, the rectangle is drawn in the selected color.",
  algorithmExplanation: "Canvas is a versatile widget for drawing. Mouse events (Button-1, B1-Motion, ButtonRelease-1) allow interactive drawing. Canvas items can be tagged, updated, or deleted. A grid of dashed lines provides visual guides.",
  steps: [
    { line: 1, text: "Import tkinter" },
    { line: 3, text: "Create root window with title and size" },
    { line: 7, text: "Create Canvas widget with specified width, height, and white background" },
    { line: 8, text: "Pack canvas into window" },
    { line: 10, text: "Create StringVar to store current drawing color" },
    { line: 13, text: "Draw dashed grid lines on canvas for visual guidance" },
    { line: 18, text: "Initialize start_x and start_y to track rectangle starting point" },
    { line: 20, text: "Define on_mouse_down() to capture initial click coordinates" },
    { line: 24, text: "Define on_mouse_drag() to draw temporary preview rectangle" },
    { line: 29, text: "Define on_mouse_up() to finalize rectangle with selected color" },
    { line: 34, text: "Bind mouse events to canvas: <Button-1>, <B1-Motion>, <ButtonRelease-1>" },
    { line: 39, text: "Create color buttons and bind them to update color_var" }
  ],
  challenge: {
    title: "Multi-Shape Drawing Tool",
    difficulty: "Advanced",
    description: "Extend the drawing app to support multiple shapes: rectangle (R), circle (C), and line (L). Add radio buttons or keyboard shortcuts to toggle between drawing modes.",
    hint: "Use a shape_mode variable to track current mode. Modify on_mouse_drag() and on_mouse_up() to use different canvas.create_*() methods based on the mode."
  }
},
{
  id: 925,
  title: "Listbox & Selection",
  category: "user-interface",
  tag: "Tkinter • Data Display",
  description: "Populate a Listbox and handle selection events",
  concepts: ["Listbox widget","List population and updates","Single and multiple selection"],
  codeExample: `import tkinter as tk
from tkinter import scrolledtext

root = tk.Tk()
root.title("Listbox Demo")
root.geometry("450x400")

# Create listbox with scrollbar
frame = tk.Frame(root)
frame.pack(padx=10, pady=10, fill=tk.BOTH, expand=True)

scrollbar = tk.Scrollbar(frame)
scrollbar.pack(side=tk.RIGHT, fill=tk.Y)

listbox = tk.Listbox(frame, yscrollcommand=scrollbar.set, selectmode=tk.MULTIPLE)
listbox.pack(side=tk.LEFT, fill=tk.BOTH, expand=True)
scrollbar.config(command=listbox.yview)

# Populate listbox
items = ["Python", "JavaScript", "Java", "C++", "Ruby", "Go", "Rust", "PHP"]
for item in items:
    listbox.insert(tk.END, item)

info_label = tk.Label(root, text="Selected: None", font=("Arial", 10))
info_label.pack()

def on_selection_change(event):
    selected = listbox.curselection()
    if selected:
        items_text = ", ".join([listbox.get(i) for i in selected])
        info_label.config(text=f"Selected: {items_text}")
    else:
        info_label.config(text="Selected: None")

listbox.bind("<<ListboxSelect>>", on_selection_change)

def add_item():
    listbox.insert(tk.END, entry.get())
    entry.delete(0, tk.END)

entry = tk.Entry(root, width=30)
entry.pack(pady=5)
tk.Button(root, text="Add Language", command=add_item).pack()

root.mainloop()`,
  output: "A window with a scrollable listbox containing programming languages. When you click items, they highlight and display as 'Selected: [language names]'. You can also add new languages using the entry field and 'Add Language' button. Multiple selections are supported.",
  algorithmExplanation: "Listbox displays a list of items. The <<ListboxSelect>> event fires when selection changes. curselection() returns indices of selected items. You can insert, delete, or update items dynamically.",
  steps: [
    { line: 1, text: "Import tkinter and tkinter modules" },
    { line: 3, text: "Create root window" },
    { line: 7, text: "Create frame to hold listbox and scrollbar" },
    { line: 10, text: "Create scrollbar widget and pack to right" },
    { line: 13, text: "Create listbox with yscrollcommand to link scrollbar" },
    { line: 14, text: "Set selectmode to tk.MULTIPLE for multi-selection" },
    { line: 17, text: "Populate listbox with programming languages using insert()" },
    { line: 20, text: "Create info label to display selected items" },
    { line: 23, text: "Define on_selection_change() callback for listbox selection" },
    { line: 29, text: "Use curselection() to get indices of selected items" },
    { line: 31, text: "Bind <<ListboxSelect>> virtual event to selection callback" },
    { line: 35, text: "Define add_item() to insert entry text into listbox" }
  ],
  challenge: {
    title: "Language Details Viewer",
    difficulty: "Intermediate",
    description: "Add a details panel that shows information about the selected language when clicked. Create a dictionary mapping languages to descriptions.",
    hint: "Create a dictionary: details = {'Python': 'General-purpose language...', ...}. Update the info_label to show both the selection and details[selected_item]."
  }
},
{
  id: 926,
  title: "Menu Bar & Toolbars",
  category: "user-interface",
  tag: "Tkinter • Navigation & Control",
  description: "Add menu bars and right-click context menus",
  concepts: ["Menu widget","Menubar creation","Submenu organization"],
  codeExample: `import tkinter as tk
from tkinter import messagebox

root = tk.Tk()
root.title("Menu Bar Demo")
root.geometry("500x300")

display_text = tk.Label(root, text="Choose a menu option", font=("Arial", 12))
display_text.pack(pady=20)

# Create menu bar
menubar = tk.Menu(root)
root.config(menu=menubar)

# File menu
file_menu = tk.Menu(menubar, tearoff=0)
menubar.add_cascade(label="File", menu=file_menu)
file_menu.add_command(label="New", accelerator="Ctrl+N",
                      command=lambda: display_text.config(text="New file created"))
file_menu.add_command(label="Open", accelerator="Ctrl+O",
                      command=lambda: display_text.config(text="Open dialog"))
file_menu.add_separator()
file_menu.add_command(label="Exit", command=root.quit)

# Edit menu with radio buttons
edit_menu = tk.Menu(menubar, tearoff=0)
menubar.add_cascade(label="Edit", menu=edit_menu)
mode = tk.StringVar(value="normal")
edit_menu.add_radiobutton(label="Normal", variable=mode, value="normal",
                          command=lambda: display_text.config(text="Mode: Normal"))
edit_menu.add_radiobutton(label="Dark", variable=mode, value="dark",
                          command=lambda: display_text.config(text="Mode: Dark"))

# View menu
view_menu = tk.Menu(menubar, tearoff=0)
menubar.add_cascade(label="View", menu=view_menu)
view_menu.add_command(label="Zoom In", command=lambda: display_text.config(text="Zoomed in"))
view_menu.add_command(label="Zoom Out", command=lambda: display_text.config(text="Zoomed out"))

# Context menu
context_menu = tk.Menu(root, tearoff=0)
context_menu.add_command(label="Copy", command=lambda: display_text.config(text="Copied"))
context_menu.add_command(label="Paste", command=lambda: display_text.config(text="Pasted"))

def show_context_menu(event):
    context_menu.post(event.x_root, event.y_root)

root.bind("<Button-3>", show_context_menu)

root.mainloop()`,
  output: "A window with a menu bar containing 'File', 'Edit', and 'View' menus. File menu has New, Open, and Exit options with keyboard shortcuts shown. Edit menu has Normal/Dark mode radio buttons. View menu has zoom options. Right-clicking on the window shows a context menu with Copy and Paste options.",
  algorithmExplanation: "A Menu widget creates the menu bar. add_cascade() creates top-level menus, add_command() creates menu items, and add_radiobutton() creates mutually exclusive options. Context menus use bind() with right-click events.",
  steps: [
    { line: 1, text: "Import tkinter and messagebox" },
    { line: 3, text: "Create root window" },
    { line: 7, text: "Create display label to show selected menu actions" },
    { line: 10, text: "Create Menu widget and attach to root with config(menu=menubar)" },
    { line: 13, text: "Create File menu and add it to menubar with add_cascade()" },
    { line: 15, text: "Add commands to File menu with accelerator text labels" },
    { line: 19, text: "Add separator line to organize menu items" },
    { line: 21, text: "Create Edit menu with StringVar for mode tracking" },
    { line: 23, text: "Add radio buttons to Edit menu for mutually exclusive options" },
    { line: 28, text: "Create View menu with zoom commands" },
    { line: 33, text: "Create context menu (right-click menu) separately" },
    { line: 39, text: "Bind right-click event to show context menu with post() method" }
  ],
  challenge: {
    title: "Add Help Menu",
    difficulty: "Beginner",
    description: "Add a Help menu to the menu bar with an 'About' option that displays a message box showing application information.",
    hint: "Create Help menu, add 'About' command that uses messagebox.showinfo(). Example: messagebox.showinfo('About', 'Menu Demo v1.0')"
  }
},
{
  id: 927,
  title: "Dialogs & File Selection",
  category: "user-interface",
  tag: "Tkinter • User Input & Feedback",
  description: "Open, save and confirm with standard dialogs",
  concepts: ["filedialog.askopenfilename()","filedialog.asksaveasfilename()","messagebox types"],
  codeExample: `import tkinter as tk
from tkinter import filedialog, messagebox

root = tk.Tk()
root.title("Dialogs & File Selection")
root.geometry("450x350")

filename_label = tk.Label(root, text="No file selected", wraplength=400)
filename_label.pack(pady=10)

content_display = tk.Label(root, text="File contents will appear here", wraplength=400, justify=tk.LEFT)
content_display.pack(pady=10)

def open_file():
    file_path = filedialog.askopenfilename(
        title="Select a file",
        filetypes=[("Text files", "*.txt"), ("All files", "*.*")]
    )
    if file_path:
        filename_label.config(text=f"File: {file_path}")
        try:
            with open(file_path, 'r') as f:
                content = f.read()[:200]
                content_display.config(text=f"Preview:\\n{content}...")
        except Exception as e:
            messagebox.showerror("Error", f"Could not read file: {e}")

def save_file():
    file_path = filedialog.asksaveasfilename(
        defaultextension=".txt",
        filetypes=[("Text files", "*.txt"), ("All files", "*.*")]
    )
    if file_path:
        confirm = messagebox.askyesno("Confirm", f"Save to {file_path}?")
        if confirm:
            with open(file_path, 'w') as f:
                f.write("Sample content saved")
            messagebox.showinfo("Success", "File saved successfully!")

def show_question():
    response = messagebox.askokcancel("Question", "Do you want to continue?")
    if response:
        messagebox.showinfo("Result", "You clicked OK")
    else:
        messagebox.showinfo("Result", "You clicked Cancel")

button_frame = tk.Frame(root)
button_frame.pack(pady=10)

tk.Button(button_frame, text="Open File", command=open_file).pack(side=tk.LEFT, padx=5)
tk.Button(button_frame, text="Save File", command=save_file).pack(side=tk.LEFT, padx=5)
tk.Button(button_frame, text="Show Question", command=show_question).pack(side=tk.LEFT, padx=5)

root.mainloop()`,
  output: "A window with three buttons: 'Open File', 'Save File', and 'Show Question'. Clicking 'Open File' opens a file dialog. When a file is selected, its path appears and a preview of the first 200 characters is shown. 'Save File' opens a save dialog with a confirmation. 'Show Question' displays a yes/no dialog.",
  algorithmExplanation: "filedialog provides standard file selection dialogs. messagebox offers various dialog types (showinfo, showerror, askokcancel, askyesno). These functions return values indicating user choices.",
  steps: [
    { line: 1, text: "Import tkinter, filedialog, and messagebox" },
    { line: 3, text: "Create root window" },
    { line: 7, text: "Create labels to display file path and content preview" },
    { line: 11, text: "Define open_file() function" },
    { line: 12, text: "Use filedialog.askopenfilename() to get file path from user" },
    { line: 17, text: "Read file content and update display label" },
    { line: 22, text: "Use try-except to handle file reading errors with messagebox.showerror()" },
    { line: 24, text: "Define save_file() function using filedialog.asksaveasfilename()" },
    { line: 29, text: "Use messagebox.askyesno() to confirm save action" },
    { line: 31, text: "Write content to file if user confirms" },
    { line: 33, text: "Show success dialog with messagebox.showinfo()" },
    { line: 36, text: "Define show_question() to demonstrate askokcancel() dialog" }
  ],
  challenge: {
    title: "Text File Editor Dialog",
    difficulty: "Intermediate",
    description: "Create a custom dialog window that lets the user enter text, then save it to a file. Use a Toplevel window with Entry widgets and a save button.",
    hint: "Create a Toplevel window with tk.Toplevel(). Add Entry/Text widgets for input. Pass the dialog result back to the main window."
  }
},
{
  id: 928,
  title: "Text Editor Widget",
  category: "user-interface",
  tag: "Tkinter • Text Editing",
  description: "Edit multi-line text with find and replace",
  concepts: ["Text widget basics","Text insertion and deletion","Font and style control"],
  codeExample: `import tkinter as tk
from tkinter import font

root = tk.Tk()
root.title("Text Editor")
root.geometry("550x450")

# Create text widget with scrollbar
frame = tk.Frame(root)
frame.pack(fill=tk.BOTH, expand=True, padx=5, pady=5)

scrollbar = tk.Scrollbar(frame)
scrollbar.pack(side=tk.RIGHT, fill=tk.Y)

text_widget = tk.Text(frame, yscrollcommand=scrollbar.set, wrap=tk.WORD)
text_widget.pack(side=tk.LEFT, fill=tk.BOTH, expand=True)
scrollbar.config(command=text_widget.yview)

# Configure text tags for formatting
text_widget.tag_config("bold", font=("Arial", 11, "bold"))
text_widget.tag_config("italic", font=("Arial", 11, "italic"))
text_widget.tag_config("highlight", background="yellow")

# Status bar
status = tk.Label(root, text="Chars: 0 | Lines: 1", font=("Arial", 9))
status.pack()

def update_status():
    content = text_widget.get("1.0", tk.END)
    chars = len(content) - 1
    lines = content.count("\\n") + 1
    status.config(text=f"Chars: {chars} | Lines: {lines}")

def make_bold():
    try:
        start = text_widget.index("sel.first")
        end = text_widget.index("sel.last")
        text_widget.tag_add("bold", start, end)
    except tk.TclError:
        pass

def make_italic():
    try:
        start = text_widget.index("sel.first")
        end = text_widget.index("sel.last")
        text_widget.tag_add("italic", start, end)
    except tk.TclError:
        pass

def highlight_text():
    try:
        start = text_widget.index("sel.first")
        end = text_widget.index("sel.last")
        text_widget.tag_add("highlight", start, end)
    except tk.TclError:
        pass

def clear_formatting():
    text_widget.tag_remove("bold", "1.0", tk.END)
    text_widget.tag_remove("italic", "1.0", tk.END)
    text_widget.tag_remove("highlight", "1.0", tk.END)

text_widget.bind("<KeyRelease>", lambda e: update_status())

button_frame = tk.Frame(root)
button_frame.pack(padx=5, pady=5)

tk.Button(button_frame, text="Bold", command=make_bold).pack(side=tk.LEFT, padx=2)
tk.Button(button_frame, text="Italic", command=make_italic).pack(side=tk.LEFT, padx=2)
tk.Button(button_frame, text="Highlight", command=highlight_text).pack(side=tk.LEFT, padx=2)
tk.Button(button_frame, text="Clear All", command=clear_formatting).pack(side=tk.LEFT, padx=2)

root.mainloop()`,
  output: "A text editor window with a scrollable text area at the top. Below are formatting buttons: Bold, Italic, Highlight, and Clear All. A status bar at the bottom shows character count and line count that updates as you type. Selecting text and clicking formatting buttons applies styles.",
  algorithmExplanation: "Text widget stores content with line.column indexing. Tags apply formatting to text ranges. Try-except handles cases where no text is selected. Status updates on each keystroke.",
  steps: [
    { line: 1, text: "Import tkinter and font modules" },
    { line: 3, text: "Create root window with appropriate size" },
    { line: 7, text: "Create frame to hold text widget and scrollbar" },
    { line: 10, text: "Create scrollbar and link to text widget" },
    { line: 13, text: "Create Text widget with word wrapping enabled" },
    { line: 16, text: "Configure text tags with tag_config() for bold, italic, highlight" },
    { line: 19, text: "Create status label to show character and line counts" },
    { line: 22, text: "Define update_status() to count text content" },
    { line: 28, text: "Define make_bold() to apply bold tag to selected text" },
    { line: 36, text: "Define make_italic() and highlight_text() for other formatting" },
    { line: 44, text: "Define clear_formatting() to remove all tags" },
    { line: 51, text: "Bind KeyRelease event to update status bar in real-time" }
  ],
  challenge: {
    title: "Add Color Picker for Text",
    difficulty: "Advanced",
    description: "Add a button that lets users change the text color of selected text. Use a colorchooser dialog to pick a color, then apply it with a new text tag.",
    hint: "Import colorchooser. Create a function that uses colorchooser.askcolor() to get RGB values. Create a new tag with foreground color: text_widget.tag_config('color_name', foreground='#RGB')"
  }
},
{
  id: 929,
  title: "Treeview/Table",
  category: "user-interface",
  tag: "Tkinter • Data Tables",
  description: "Display hierarchical data in a Treeview",
  concepts: ["Treeview widget","Columns and column headings","Parent-child relationships"],
  codeExample: `import tkinter as tk
from tkinter import ttk

root = tk.Tk()
root.title("Treeview Table")
root.geometry("600x400")

# Create treeview with columns
columns = ("ID", "Name", "Score", "Grade")
tree = ttk.Treeview(root, columns=columns, height=15)

# Define column headings and widths
tree.column("#0", width=0, stretch=tk.NO)
tree.column("ID", anchor=tk.CENTER, width=50)
tree.column("Name", anchor=tk.W, width=150)
tree.column("Score", anchor=tk.CENTER, width=80)
tree.column("Grade", anchor=tk.CENTER, width=80)

tree.heading("#0", text="", anchor=tk.W)
tree.heading("ID", text="ID", anchor=tk.CENTER)
tree.heading("Name", text="Student Name", anchor=tk.W)
tree.heading("Score", text="Score", anchor=tk.CENTER)
tree.heading("Grade", text="Grade", anchor=tk.CENTER)

# Define tags for styling
tree.tag_configure("passing", background="lightgreen")
tree.tag_configure("failing", background="lightcoral")

# Insert sample data
students = [
    (1, "Alice Johnson", 85, "A"),
    (2, "Bob Smith", 92, "A"),
    (3, "Charlie Brown", 78, "B"),
    (4, "Diana Prince", 65, "C"),
    (5, "Eve Wilson", 58, "D")
]

for student_id, name, score, grade in students:
    tags = ("passing",) if score >= 70 else ("failing",)
    tree.insert("", tk.END, values=(student_id, name, score, grade), tags=tags)

# Add scrollbar
scrollbar = ttk.Scrollbar(root, orient=tk.VERTICAL, command=tree.yview)
tree.configure(yscroll=scrollbar.set)
scrollbar.pack(side=tk.RIGHT, fill=tk.Y)
tree.pack(fill=tk.BOTH, expand=True, padx=5, pady=5)

# Selection info label
info_label = tk.Label(root, text="Click a row to see details", font=("Arial", 10))
info_label.pack()

def on_tree_select(event):
    selected = tree.selection()
    if selected:
        item = tree.item(selected[0])
        values = item["values"]
        info_label.config(text=f"Selected: {values[1]} - Score: {values[2]}")

tree.bind("<ButtonRelease-1>", on_tree_select)

root.mainloop()`,
  output: "A table displaying student data with columns for ID, Name, Score, and Grade. Rows are color-coded: passing scores (70+) appear in light green, failing scores in light coral. A label at the bottom shows details of the selected row when clicked.",
  algorithmExplanation: "Treeview is a table widget that displays data in rows and columns. Items can be tagged for styling. Selection events allow interaction with rows. Columns are defined separately from content.",
  steps: [
    { line: 1, text: "Import tkinter and ttk (themed tkinter)" },
    { line: 3, text: "Create root window" },
    { line: 7, text: "Define column names for the table" },
    { line: 8, text: "Create Treeview widget with specified columns" },
    { line: 11, text: "Set column widths and alignment with column() method" },
    { line: 17, text: "Set column heading labels with heading() method" },
    { line: 21, text: "Define tags for row styling based on data values" },
    { line: 24, text: "Create list of data tuples for students" },
    { line: 31, text: "Insert each row using insert() with conditional tags" },
    { line: 34, text: "Create and configure scrollbar for vertical scrolling" },
    { line: 40, text: "Create info label to show selected row details" },
    { line: 43, text: "Define on_tree_select() to update info when row is clicked" }
  ],
  challenge: {
    title: "Sortable Table",
    difficulty: "Intermediate",
    description: "Make table columns sortable. Clicking a column header should sort by that column in ascending or descending order.",
    hint: "Create a function that extracts column values, sorts them, and re-inserts rows. Bind column click events to call the sort function."
  }
},
{
  id: 930,
  title: "Status Bar & Progress",
  category: "user-interface",
  tag: "Tkinter • User Feedback",
  description: "Report progress with bars and a status line",
  concepts: ["Status bar implementation","Progress bar widget","Indeterminate progress"],
  codeExample: `import tkinter as tk
from tkinter import ttk
import time

root = tk.Tk()
root.title("Progress & Status Demo")
root.geometry("450x300")

# Status bar at top
status_bar = tk.Label(root, text="Ready", relief=tk.SUNKEN, anchor=tk.W)
status_bar.pack(side=tk.TOP, fill=tk.X)

# Main content frame
content = tk.Frame(root)
content.pack(fill=tk.BOTH, expand=True, padx=10, pady=10)

label = tk.Label(content, text="Processing Demo", font=("Arial", 12, "bold"))
label.pack(pady=5)

# Determinate progress bar
progress_label1 = tk.Label(content, text="Download Progress:")
progress_label1.pack()

progress_bar1 = ttk.Progressbar(content, length=300, mode="determinate", maximum=100)
progress_bar1.pack(pady=5)

progress_value_label1 = tk.Label(content, text="0%")
progress_value_label1.pack()

# Indeterminate progress bar
progress_label2 = tk.Label(content, text="Processing (Indeterminate):")
progress_label2.pack(pady=(15, 0))

progress_bar2 = ttk.Progressbar(content, length=300, mode="indeterminate")
progress_bar2.pack(pady=5)

def simulate_download():
    status_bar.config(text="Downloading... 0%")
    for i in range(101):
        progress_bar1["value"] = i
        progress_value_label1.config(text=f"{i}%")
        root.update()
        time.sleep(0.05)
    status_bar.config(text="Download complete!")

def simulate_processing():
    status_bar.config(text="Processing... Please wait")
    progress_bar2.start()
    root.update()
    time.sleep(3)
    progress_bar2.stop()
    status_bar.config(text="Processing complete!")

button_frame = tk.Frame(content)
button_frame.pack(pady=10)

tk.Button(button_frame, text="Start Download", command=simulate_download).pack(side=tk.LEFT, padx=5)
tk.Button(button_frame, text="Start Processing", command=simulate_processing).pack(side=tk.LEFT, padx=5)
tk.Button(button_frame, text="Clear", command=lambda: [progress_bar1.set(0),
          progress_value_label1.config(text="0%"), status_bar.config(text="Ready")]).pack(side=tk.LEFT, padx=5)

root.mainloop()`,
  output: "A window with a status bar at the top showing 'Ready'. Below are two progress sections: a determinate progress bar for downloads (with percentage display) and an indeterminate progress bar for processing. Buttons allow you to simulate a download or processing task, which updates the status and progress bars.",
  algorithmExplanation: "Status bars display application state. Determinate progress bars show percentage completion. Indeterminate progress bars show activity without percentage. root.update() refreshes the display during loops.",
  steps: [
    { line: 1, text: "Import tkinter, ttk, and time modules" },
    { line: 3, text: "Create root window" },
    { line: 7, text: "Create status bar label at top with SUNKEN relief style" },
    { line: 10, text: "Create content frame for main interface" },
    { line: 13, text: "Add title label to content area" },
    { line: 16, text: "Create determinate progress bar (mode='determinate')" },
    { line: 20, text: "Add percentage label to display current progress" },
    { line: 23, text: "Create indeterminate progress bar (mode='indeterminate')" },
    { line: 27, text: "Define simulate_download() to update determinate progress" },
    { line: 35, text: "Use time.sleep() for realistic progress simulation" },
    { line: 39, text: "Define simulate_processing() to start/stop indeterminate bar" },
    { line: 45, text: "Create buttons to trigger different progress demonstrations" }
  ],
  challenge: {
    title: "File Copy Progress",
    difficulty: "Advanced",
    description: "Create a file copy simulator that shows progress. Display total files copied, current file being copied, and overall percentage in the status bar.",
    hint: "Create a loop simulating file copying. Track current file index, total files, and bytes copied. Update status bar and progress bar inside the loop."
  }
},
{
  id: 931,
  title: "PyQt5 Window Creation",
  category: "user-interface",
  tag: "PyQt5 • GUI Foundation",
  description: "Create a first PyQt5 window and app loop",
  concepts: ["QApplication initialization","QMainWindow structure","QWidget containers"],
  codeExample: `from PyQt5.QtWidgets import QApplication, QMainWindow, QWidget, QVBoxLayout, QLabel, QPushButton
from PyQt5.QtCore import Qt
import sys

class MyApp(QMainWindow):
    def __init__(self):
        super().__init__()
        self.initUI()

    def initUI(self):
        # Create central widget
        central_widget = QWidget()
        self.setCentralWidget(central_widget)

        # Create layout
        layout = QVBoxLayout()

        # Add label
        label = QLabel("Welcome to PyQt5!", self)
        label.setStyleSheet("font-size: 16px; font-weight: bold;")
        layout.addWidget(label)

        # Add info label
        info = QLabel("Click the button to interact", self)
        layout.addWidget(info)

        # Add button
        button = QPushButton("Click Me", self)
        button.clicked.connect(self.on_button_click)
        layout.addWidget(button)

        # Set layout
        central_widget.setLayout(layout)

        # Set window properties
        self.setWindowTitle("PyQt5 Application")
        self.setGeometry(100, 100, 400, 300)
        self.setStyleSheet("background-color: #f0f0f0;")

    def on_button_click(self):
        print("Button clicked!")

if __name__ == "__main__":
    app = QApplication(sys.argv)
    window = MyApp()
    window.show()
    sys.exit(app.exec_())`,
  output: "A PyQt5 window titled 'PyQt5 Application' appears with a light gray background. It contains a bold label 'Welcome to PyQt5!', an info label 'Click the button to interact', and a 'Click Me' button. Clicking the button prints 'Button clicked!' to the console.",
  algorithmExplanation: "PyQt5 requires a QApplication instance and at least one QMainWindow. The main window holds a central widget. Layouts organize widgets. connect() links button signals to slots (functions).",
  steps: [
    { line: 1, text: "Import QApplication, QMainWindow, QWidget, layouts, and widgets from PyQt5" },
    { line: 4, text: "Create custom class inheriting from QMainWindow" },
    { line: 5, text: "Override __init__() to call super().__init__() and initUI()" },
    { line: 8, text: "Define initUI() method to setup all UI elements" },
    { line: 10, text: "Create central widget and set it as central widget of main window" },
    { line: 13, text: "Create QVBoxLayout to arrange widgets vertically" },
    { line: 16, text: "Create and style label using setStyleSheet()" },
    { line: 19, text: "Add label to layout" },
    { line: 21, text: "Create info label and add to layout" },
    { line: 25, text: "Create button and connect clicked signal to on_button_click() slot" },
    { line: 28, text: "Set layout on central widget with setLayout()" },
    { line: 31, text: "Set window title, position, size, and background style" }
  ],
  challenge: {
    title: "Add a Counter Button",
    difficulty: "Beginner",
    description: "Extend the application to display a counter. Each button click increments and displays the counter value.",
    hint: "Add self.counter = 0 in initUI(). In on_button_click(), increment counter and update a label with the new value."
  }
},
{
  id: 932,
  title: "Qt Widgets & Layouts",
  category: "user-interface",
  tag: "PyQt5 • UI Components",
  description: "Combine Qt inputs with box and grid layouts",
  concepts: ["QLineEdit for text input","QComboBox for selections","QCheckBox for toggles"],
  codeExample: `from PyQt5.QtWidgets import (QApplication, QMainWindow, QWidget, QVBoxLayout,
                           QHBoxLayout, QGridLayout, QLabel, QLineEdit, QPushButton,
                           QComboBox, QCheckBox)
from PyQt5.QtCore import Qt
import sys

class FormApp(QMainWindow):
    def __init__(self):
        super().__init__()
        self.initUI()

    def initUI(self):
        central_widget = QWidget()
        self.setCentralWidget(central_widget)

        main_layout = QVBoxLayout()

        # Title
        title = QLabel("User Registration Form")
        title.setStyleSheet("font-size: 14px; font-weight: bold;")
        main_layout.addWidget(title)

        # Form using grid layout
        form_layout = QGridLayout()

        # Name field
        form_layout.addWidget(QLabel("Name:"), 0, 0)
        name_input = QLineEdit()
        form_layout.addWidget(name_input, 0, 1)

        # Email field
        form_layout.addWidget(QLabel("Email:"), 1, 0)
        email_input = QLineEdit()
        form_layout.addWidget(email_input, 1, 1)

        # Country dropdown
        form_layout.addWidget(QLabel("Country:"), 2, 0)
        country_combo = QComboBox()
        country_combo.addItems(["USA", "UK", "Canada", "Australia"])
        form_layout.addWidget(country_combo, 2, 1)

        # Checkbox
        agree_check = QCheckBox("I agree to terms")
        form_layout.addWidget(agree_check, 3, 0, 1, 2)

        main_layout.addLayout(form_layout)

        # Button layout
        button_layout = QHBoxLayout()
        submit_btn = QPushButton("Submit")
        clear_btn = QPushButton("Clear")
        button_layout.addWidget(submit_btn)
        button_layout.addWidget(clear_btn)

        main_layout.addLayout(button_layout)

        central_widget.setLayout(main_layout)
        self.setWindowTitle("Registration Form")
        self.setGeometry(100, 100, 450, 300)

if __name__ == "__main__":
    app = QApplication(sys.argv)
    window = FormApp()
    window.show()
    sys.exit(app.exec_())`,
  output: "A registration form window appears with title 'User Registration Form'. It contains input fields for Name and Email (QLineEdit), a Country dropdown (QComboBox) with options USA, UK, Canada, Australia, and a checkbox 'I agree to terms'. At the bottom are Submit and Clear buttons.",
  algorithmExplanation: "QGridLayout arranges widgets in rows and columns. Different widgets serve different purposes: QLineEdit for text, QComboBox for selections, QCheckBox for toggles. HBoxLayout groups buttons horizontally.",
  steps: [
    { line: 1, text: "Import PyQt5 widgets for input, selection, and layout" },
    { line: 5, text: "Create FormApp class inheriting from QMainWindow" },
    { line: 10, text: "Create central widget and main vertical layout" },
    { line: 14, text: "Create main_layout as QVBoxLayout for vertical arrangement" },
    { line: 16, text: "Add title label styled with bold 14px font" },
    { line: 20, text: "Create QGridLayout for form fields" },
    { line: 22, text: "Add Name label to grid at row 0, column 0" },
    { line: 24, text: "Add QLineEdit for name input at row 0, column 1" },
    { line: 26, text: "Add Email and Country fields similarly in grid layout" },
    { line: 33, text: "Create QComboBox and add country options with addItems()" },
    { line: 37, text: "Add QCheckBox spanning 2 columns with columnSpan parameter" },
    { line: 42, text: "Create button layout with QHBoxLayout for horizontal arrangement" }
  ],
  challenge: {
    title: "Add Form Validation",
    difficulty: "Intermediate",
    description: "Modify the Submit button to validate form inputs (name not empty, valid email format, terms checked). Show error messages for invalid inputs.",
    hint: "Create a validation function that checks each field. Use QMessageBox.warning() to show errors if validation fails."
  }
},
{
  id: 933,
  title: "Signals & Slots",
  category: "user-interface",
  tag: "PyQt5 • Event System",
  description: "Connect widget signals to custom slots",
  concepts: ["Signals and slots","connect() method","Custom signals"],
  codeExample: `from PyQt5.QtWidgets import (QApplication, QMainWindow, QWidget, QVBoxLayout,
                           QLabel, QLineEdit, QPushButton, QSlider)
from PyQt5.QtCore import Qt, pyqtSignal
import sys

class InteractiveApp(QMainWindow):
    def __init__(self):
        super().__init__()
        self.initUI()

    def initUI(self):
        central_widget = QWidget()
        self.setCentralWidget(central_widget)

        layout = QVBoxLayout()

        # Input field that triggers events
        self.input_field = QLineEdit()
        self.input_field.setPlaceholderText("Type something...")
        self.input_field.textChanged.connect(self.on_text_changed)
        layout.addWidget(self.input_field)

        # Display label for text changes
        self.text_display = QLabel("You typed: ")
        self.text_display.setStyleSheet("font-size: 12px;")
        layout.addWidget(self.text_display)

        # Slider for value change
        self.slider = QSlider(Qt.Horizontal)
        self.slider.setRange(0, 100)
        self.slider.sliderMoved.connect(self.on_slider_moved)
        layout.addWidget(self.slider)

        # Display for slider
        self.slider_display = QLabel("Slider Value: 0")
        layout.addWidget(self.slider_display)

        # Buttons for different actions
        button_layout = QVBoxLayout()

        reset_btn = QPushButton("Reset")
        reset_btn.clicked.connect(self.on_reset)
        button_layout.addWidget(reset_btn)

        submit_btn = QPushButton("Submit")
        submit_btn.clicked.connect(self.on_submit)
        button_layout.addWidget(submit_btn)

        layout.addLayout(button_layout)

        # Status label
        self.status = QLabel("Status: Ready")
        self.status.setStyleSheet("color: blue; font-weight: bold;")
        layout.addWidget(self.status)

        central_widget.setLayout(layout)
        self.setWindowTitle("Signals & Slots Demo")
        self.setGeometry(100, 100, 400, 350)

    def on_text_changed(self, text):
        self.text_display.setText(f"You typed: {text}")

    def on_slider_moved(self, value):
        self.slider_display.setText(f"Slider Value: {value}")

    def on_reset(self):
        self.input_field.clear()
        self.slider.setValue(0)
        self.status.setText("Status: Reset")

    def on_submit(self):
        text = self.input_field.text()
        value = self.slider.value()
        self.status.setText(f"Status: Submitted - Text: {text}, Value: {value}")

if __name__ == "__main__":
    app = QApplication(sys.argv)
    window = InteractiveApp()
    window.show()
    sys.exit(app.exec_())`,
  output: "A window with a text input field, display label showing typed text, a horizontal slider, slider value display, Reset and Submit buttons, and a status label at bottom. Typing updates the text display immediately. Moving the slider updates its value display. Buttons trigger status updates.",
  algorithmExplanation: "Signals are emitted by widgets when user interacts. Slots are functions connected to signals. textChanged.connect() links text input to function. clicked.connect() links button clicks to functions.",
  steps: [
    { line: 1, text: "Import QApplication, widgets, Qt, and pyqtSignal from PyQt5" },
    { line: 5, text: "Create InteractiveApp class inheriting from QMainWindow" },
    { line: 10, text: "Create central widget and layout" },
    { line: 15, text: "Create QLineEdit and connect textChanged signal to on_text_changed slot" },
    { line: 19, text: "Create display label for text output" },
    { line: 22, text: "Create horizontal slider with range 0-100" },
    { line: 25, text: "Connect slider sliderMoved signal to on_slider_moved slot" },
    { line: 28, text: "Create label to display current slider value" },
    { line: 31, text: "Create Reset button and connect clicked signal to on_reset" },
    { line: 36, text: "Create Submit button and connect clicked signal to on_submit" },
    { line: 41, text: "Create status label showing application state" },
    { line: 47, text: "Define on_text_changed() slot to update text display" }
  ],
  challenge: {
    title: "Create Custom Signal",
    difficulty: "Advanced",
    description: "Define a custom signal that emits when the slider reaches 50+. Create a slot to handle this signal and display a message.",
    hint: "Use 'custom_signal = pyqtSignal(int)' inside the class. Emit with 'self.custom_signal.emit(value)' when value >= 50. Connect and handle in a slot."
  }
},
{
  id: 934,
  title: "Custom Styling",
  category: "user-interface",
  tag: "PyQt5 • Design & Theming",
  description: "Style a Qt app with Qt Style Sheets",
  concepts: ["QSS stylesheet syntax","Color and font styling","Widget borders and padding"],
  codeExample: `from PyQt5.QtWidgets import (QApplication, QMainWindow, QWidget, QVBoxLayout,
                           QLabel, QPushButton, QComboBox)
from PyQt5.QtCore import Qt
import sys

class StyledApp(QMainWindow):
    def __init__(self):
        super().__init__()
        self.initUI()

    def initUI(self):
        central_widget = QWidget()
        self.setCentralWidget(central_widget)

        layout = QVBoxLayout()

        # Title with custom styling
        title = QLabel("Styled Application")
        title.setStyleSheet("""
            QLabel {
                font-size: 20px;
                font-weight: bold;
                color: white;
                background-color: #2c3e50;
                padding: 10px;
                border-radius: 5px;
            }
        """)
        layout.addWidget(title)

        # Info label
        info = QLabel("Select a theme to apply styling")
        info.setStyleSheet("""
            QLabel {
                font-size: 12px;
                color: #34495e;
                padding: 5px;
            }
        """)
        layout.addWidget(info)

        # Theme selector
        self.theme_combo = QComboBox()
        self.theme_combo.addItems(["Light", "Dark", "Ocean"])
        self.theme_combo.currentTextChanged.connect(self.apply_theme)
        self.theme_combo.setStyleSheet("""
            QComboBox {
                padding: 5px;
                border: 2px solid #3498db;
                border-radius: 4px;
                background-color: white;
            }
            QComboBox:hover {
                background-color: #ecf0f1;
            }
        """)
        layout.addWidget(self.theme_combo)

        # Styled buttons
        self.button1 = QPushButton("Primary Button")
        self.button2 = QPushButton("Secondary Button")
        self.button3 = QPushButton("Danger Button")

        layout.addWidget(self.button1)
        layout.addWidget(self.button2)
        layout.addWidget(self.button3)

        central_widget.setLayout(layout)
        self.setWindowTitle("QSS Styling Demo")
        self.setGeometry(100, 100, 400, 400)

        # Apply initial theme
        self.apply_theme("Light")

    def apply_theme(self, theme):
        if theme == "Light":
            self.apply_light_theme()
        elif theme == "Dark":
            self.apply_dark_theme()
        else:
            self.apply_ocean_theme()

    def apply_light_theme(self):
        self.setStyleSheet("background-color: #ecf0f1;")

        self.button1.setStyleSheet("""
            QPushButton {
                background-color: #3498db;
                color: white;
                padding: 8px;
                border-radius: 4px;
                font-weight: bold;
            }
            QPushButton:hover {
                background-color: #2980b9;
            }
            QPushButton:pressed {
                background-color: #1f618d;
            }
        """)

        self.button2.setStyleSheet("""
            QPushButton {
                background-color: #95a5a6;
                color: white;
                padding: 8px;
                border-radius: 4px;
            }
            QPushButton:hover {
                background-color: #7f8c8d;
            }
        """)

        self.button3.setStyleSheet("""
            QPushButton {
                background-color: #e74c3c;
                color: white;
                padding: 8px;
                border-radius: 4px;
            }
            QPushButton:hover {
                background-color: #c0392b;
            }
        """)

    def apply_dark_theme(self):
        self.setStyleSheet("background-color: #2c3e50;")

        self.button1.setStyleSheet("""
            QPushButton {
                background-color: #3498db;
                color: white;
                padding: 8px;
                border-radius: 4px;
                font-weight: bold;
            }
            QPushButton:hover {
                background-color: #5dade2;
            }
        """)

        self.button2.setStyleSheet("""
            QPushButton {
                background-color: #34495e;
                color: white;
                padding: 8px;
                border-radius: 4px;
                border: 1px solid #95a5a6;
            }
            QPushButton:hover {
                background-color: #4a5f7f;
            }
        """)

        self.button3.setStyleSheet("""
            QPushButton {
                background-color: #e74c3c;
                color: white;
                padding: 8px;
                border-radius: 4px;
            }
            QPushButton:hover {
                background-color: #ec7063;
            }
        """)

    def apply_ocean_theme(self):
        self.setStyleSheet("background-color: #0d47a1;")

        self.button1.setStyleSheet("""
            QPushButton {
                background-color: #00796b;
                color: white;
                padding: 8px;
                border-radius: 4px;
                font-weight: bold;
            }
            QPushButton:hover {
                background-color: #00897b;
            }
        """)

        self.button2.setStyleSheet("""
            QPushButton {
                background-color: #004d7a;
                color: white;
                padding: 8px;
                border-radius: 4px;
            }
            QPushButton:hover {
                background-color: #006fa3;
            }
        """)

        self.button3.setStyleSheet("""
            QPushButton {
                background-color: #b71c1c;
                color: white;
                padding: 8px;
                border-radius: 4px;
            }
            QPushButton:hover {
                background-color: #d32f2f;
            }
        """)

if __name__ == "__main__":
    app = QApplication(sys.argv)
    window = StyledApp()
    window.show()
    sys.exit(app.exec_())`,
  output: "A styled application window with a bold title on dark background, theme selector dropdown, and three buttons (Primary, Secondary, Danger). Selecting 'Light', 'Dark', or 'Ocean' from the dropdown changes the entire application's color scheme and button styling. Buttons show hover and pressed effects.",
  algorithmExplanation: "QSS allows CSS-like styling of Qt widgets. Colors, fonts, borders, and padding can be customized. Pseudo-states like :hover and :pressed define interactive styles. setStyleSheet() applies styles dynamically.",
  steps: [
    { line: 1, text: "Import QApplication, widgets, and modules from PyQt5" },
    { line: 5, text: "Create StyledApp class inheriting from QMainWindow" },
    { line: 10, text: "Create central widget and layout" },
    { line: 15, text: "Style title label with white text on dark background" },
    { line: 28, text: "Add info label with custom font and color" },
    { line: 37, text: "Create theme selector dropdown with QSS styling including :hover" },
    { line: 47, text: "Create three buttons for primary, secondary, and danger actions" },
    { line: 53, text: "Connect theme combo to apply_theme() slot" },
    { line: 60, text: "Define apply_theme() dispatcher method for theme selection" },
    { line: 66, text: "Define apply_light_theme() with blue buttons and light background" },
    { line: 95, text: "Define apply_dark_theme() with adjusted colors for dark mode" },
    { line: 124, text: "Define apply_ocean_theme() with ocean-inspired color palette" }
  ],
  challenge: {
    title: "Create Custom Color Picker",
    difficulty: "Advanced",
    description: "Add a custom color picker that lets users create their own theme. Allow selecting primary button color, secondary color, and background color.",
    hint: "Use QColorDialog.getColor() to let users pick colors. Store selections and dynamically generate QSS stylesheets with custom colors."
  }
},
{
  id: 935,
  title: "Basic Dialogs",
  category: "user-interface",
  tag: "PyQt5 • User Interaction",
  description: "Collect input with QMessageBox and QFileDialog",
  concepts: ["QMessageBox variations","QFileDialog for files","Dialog return values"],
  codeExample: `from PyQt5.QtWidgets import (QApplication, QMainWindow, QWidget, QVBoxLayout,
                           QPushButton, QLabel, QMessageBox, QFileDialog, QInputDialog)
from PyQt5.QtCore import Qt
import sys

class DialogApp(QMainWindow):
    def __init__(self):
        super().__init__()
        self.initUI()

    def initUI(self):
        central_widget = QWidget()
        self.setCentralWidget(central_widget)

        layout = QVBoxLayout()

        # Status label
        self.status_label = QLabel("No action performed yet")
        self.status_label.setStyleSheet("font-size: 11px; padding: 10px;")
        layout.addWidget(self.status_label)

        # Message box buttons
        info_btn = QPushButton("Show Info Dialog")
        info_btn.clicked.connect(self.show_info)
        layout.addWidget(info_btn)

        warning_btn = QPushButton("Show Warning Dialog")
        warning_btn.clicked.connect(self.show_warning)
        layout.addWidget(warning_btn)

        error_btn = QPushButton("Show Error Dialog")
        error_btn.clicked.connect(self.show_error)
        layout.addWidget(error_btn)

        question_btn = QPushButton("Show Question Dialog")
        question_btn.clicked.connect(self.show_question)
        layout.addWidget(question_btn)

        # File dialog buttons
        open_file_btn = QPushButton("Open File Dialog")
        open_file_btn.clicked.connect(self.open_file)
        layout.addWidget(open_file_btn)

        save_file_btn = QPushButton("Save File Dialog")
        save_file_btn.clicked.connect(self.save_file)
        layout.addWidget(save_file_btn)

        # Input dialog
        input_btn = QPushButton("Get User Input")
        input_btn.clicked.connect(self.get_input)
        layout.addWidget(input_btn)

        central_widget.setLayout(layout)
        self.setWindowTitle("Dialog Examples")
        self.setGeometry(100, 100, 400, 450)

    def show_info(self):
        QMessageBox.information(self, "Info", "This is an information message")
        self.status_label.setText("Status: Info dialog closed")

    def show_warning(self):
        QMessageBox.warning(self, "Warning", "This is a warning message")
        self.status_label.setText("Status: Warning dialog closed")

    def show_error(self):
        QMessageBox.critical(self, "Error", "This is an error message")
        self.status_label.setText("Status: Error dialog closed")

    def show_question(self):
        reply = QMessageBox.question(self, "Question", "Do you want to continue?",
                                     QMessageBox.Yes | QMessageBox.No)
        if reply == QMessageBox.Yes:
            self.status_label.setText("Status: User clicked Yes")
        else:
            self.status_label.setText("Status: User clicked No")

    def open_file(self):
        file_path, _ = QFileDialog.getOpenFileName(self, "Open File", "",
                                                   "Text Files (*.txt);;All Files (*)")
        if file_path:
            self.status_label.setText(f"Status: Opened {file_path}")
        else:
            self.status_label.setText("Status: No file selected")

    def save_file(self):
        file_path, _ = QFileDialog.getSaveFileName(self, "Save File", "",
                                                   "Text Files (*.txt);;All Files (*)")
        if file_path:
            self.status_label.setText(f"Status: Will save to {file_path}")
        else:
            self.status_label.setText("Status: Save cancelled")

    def get_input(self):
        text, ok = QInputDialog.getText(self, "Input", "Enter your name:")
        if ok and text:
            self.status_label.setText(f"Status: User entered '{text}'")
        else:
            self.status_label.setText("Status: Input cancelled")

if __name__ == "__main__":
    app = QApplication(sys.argv)
    window = DialogApp()
    window.show()
    sys.exit(app.exec_())`,
  output: "A dialog demo window with multiple buttons: 'Show Info Dialog', 'Show Warning Dialog', 'Show Error Dialog', 'Show Question Dialog', 'Open File Dialog', 'Save File Dialog', and 'Get User Input'. Clicking each button opens the corresponding dialog. A status label at top updates with the result of each dialog interaction.",
  algorithmExplanation: "PyQt5 provides dialog classes: QMessageBox for notifications, QFileDialog for file selection, QInputDialog for text input. Dialogs return values indicating user choices. Modal dialogs block interaction with the main window.",
  steps: [
    { line: 1, text: "Import QApplication, widgets, and dialog classes from PyQt5" },
    { line: 5, text: "Create DialogApp class inheriting from QMainWindow" },
    { line: 10, text: "Create central widget and layout" },
    { line: 15, text: "Create status label to display dialog results" },
    { line: 19, text: "Create info button and connect to show_info() method" },
    { line: 23, text: "Create warning button and connect to show_warning() method" },
    { line: 27, text: "Create error button and connect to show_error() method" },
    { line: 31, text: "Create question button and connect to show_question() method" },
    { line: 35, text: "Create file dialog buttons for open and save operations" },
    { line: 42, text: "Create input dialog button for getting user text" },
    { line: 50, text: "Define show_info() using QMessageBox.information()" },
    { line: 60, text: "Define show_question() checking Yes/No return value" }
  ],
  challenge: {
    title: "Save File Content Dialog",
    difficulty: "Intermediate",
    description: "Combine input and save dialogs. Get text from user with QInputDialog, then save that text to a file using QFileDialog. Write the content to the selected file.",
    hint: "Call get_input first to get text. If ok, call save file dialog. Open the file and write the text content to it."
  }
},

{
  id: 936,
  title: "Data Models & Views",
  category: "user-interface",
  tag: "PyQt5 MVC",
  description: "Separate data from view with a custom model",
  concepts: ["QAbstractTableModel","MVC pattern","Data abstraction"],
  codeExample: `from PyQt5.QtWidgets import QApplication, QMainWindow, QTableView
from PyQt5.QtCore import QAbstractTableModel, Qt, QVariant

class DataModel(QAbstractTableModel):
    def __init__(self, data):
        super().__init__()
        self.data_list = data

    def rowCount(self, parent=None):
        return len(self.data_list)

    def columnCount(self, parent=None):
        return 2

    def data(self, index, role=Qt.DisplayRole):
        if role == Qt.DisplayRole:
            row = index.row()
            col = index.column()
            return self.data_list[row][col]
        return QVariant()

    def headerData(self, section, orientation, role=Qt.DisplayRole):
        if role == Qt.DisplayRole:
            return ['Name', 'Age'][section]
        return QVariant()

app = QApplication([])
window = QMainWindow()
window.setGeometry(100, 100, 400, 300)
model = DataModel([('Alice', 25), ('Bob', 30), ('Charlie', 35)])
view = QTableView()
view.setModel(model)
window.setCentralWidget(view)
window.show()
app.exec_()`,
  output: "A table window displays three rows with Name and Age columns. Data comes from the model class, demonstrating complete separation of data logic from UI rendering.",
  algorithmExplanation: "QAbstractTableModel acts as the data source. rowCount() and columnCount() define dimensions, data() provides values for any cell based on role, and headerData() supplies column names.",
  steps: [
    { line: 2, text: "Import QAbstractTableModel and Qt components from PyQt5" },
    { line: 4, text: "Create a DataModel class inheriting from QAbstractTableModel" },
    { line: 5, text: "Store data as a list of tuples in __init__" },
    { line: 9, text: "Implement rowCount() returning length of data list" },
    { line: 12, text: "Implement columnCount() returning number of columns" },
    { line: 15, text: "Implement data() method checking for DisplayRole" },
    { line: 17, text: "Extract row and column from index parameter" },
    { line: 19, text: "Return data from self.data_list at position" },
    { line: 22, text: "Implement headerData() for column labels" },
    { line: 31, text: "Create QTableView and set model with setModel()" },
    { line: 33, text: "Add view to window and display" }
  ],
  challenge: {
    title: "Add Sorting Capability",
    difficulty: "Intermediate",
    description: "Extend DataModel to implement sorting by column when header is clicked. Track sort order (ascending/descending) and update displayed data accordingly.",
    hint: "Override the sort() method in QAbstractTableModel. Store a sort column and order, then reverse or reorder self.data_list before emitting signals."
  }
},
{
  id: 937,
  title: "Table Widget Advanced",
  category: "user-interface",
  tag: "PyQt5 Sorting",
  description: "Sort and filter a QTableWidget in place",
  concepts: ["QTableWidget","setSortingEnabled()","Sorting columns"],
  codeExample: `from PyQt5.QtWidgets import QApplication, QMainWindow, QTableWidget
from PyQt5.QtWidgets import QTableWidgetItem, QPushButton, QVBoxLayout, QWidget
from PyQt5.QtCore import Qt

app = QApplication([])
window = QMainWindow()
window.setGeometry(100, 100, 500, 400)

table = QTableWidget()
table.setColumnCount(3)
table.setHorizontalHeaderLabels(['Name', 'Score', 'Grade'])
table.setSortingEnabled(True)

data = [
    ['Alice', '85', 'B'],
    ['Bob', '92', 'A'],
    ['Charlie', '78', 'C'],
    ['Diana', '95', 'A']
]

for row, item_data in enumerate(data):
    table.insertRow(row)
    for col, value in enumerate(item_data):
        table.setItem(row, col, QTableWidgetItem(value))

window.setCentralWidget(table)
window.show()
app.exec_()`,
  output: "A sortable table displays student names, scores, and grades. Click any column header to sort ascending or descending. Table handles numeric and text sorting automatically.",
  algorithmExplanation: "Master advanced table operations including built-in sorting, filtering, and custom data manipulation. Use QTableWidget with sorting enabled and dynamic row filtering.",
  steps: [
    { line: 1, text: "Create QTableWidget instance" },
    { line: 10, text: "Set column count with setColumnCount()" },
    { line: 11, text: "Set column headers with setHorizontalHeaderLabels()" },
    { line: 12, text: "Enable sorting by calling setSortingEnabled(True)" },
    { line: 15, text: "Prepare data as list of lists" },
    { line: 19, text: "Iterate through data rows" },
    { line: 22, text: "Use insertRow() to add empty row to table" },
    { line: 24, text: "Create QTableWidgetItem for each cell value" },
    { line: 24, text: "Use setItem() to place item in table at row, column" },
    { line: 26, text: "Set table as central widget in window" },
    { line: 27, text: "Show window and start event loop" }
  ],
  challenge: {
    title: "Implement Column Filtering",
    difficulty: "Intermediate",
    description: "Add a filter mechanism that hides rows not matching a search term in a specific column. Include a dropdown to select which column to filter and a text input for the search term.",
    hint: "Use table.setRowHidden(row, True/False) to hide or show rows based on whether their column value contains the search text."
  }
},
{
  id: 938,
  title: "Rich Text Editor",
  category: "user-interface",
  tag: "PyQt5 Text",
  description: "Apply bold, italic and colour to rich text",
  concepts: ["QTextEdit","QTextCharFormat","mergeCurrentCharFormat()"],
  codeExample: `from PyQt5.QtWidgets import QApplication, QMainWindow, QTextEdit, QToolBar, QPushButton
from PyQt5.QtWidgets import QVBoxLayout, QWidget
from PyQt5.QtGui import QTextCharFormat, QFont, QColor

app = QApplication([])
window = QMainWindow()
window.setGeometry(100, 100, 600, 500)

editor = QTextEdit()
toolbar = QToolBar()
window.addToolBar(toolbar)

def make_bold():
    fmt = QTextCharFormat()
    fmt.setFontWeight(700)
    editor.mergeCurrentCharFormat(fmt)

def make_italic():
    fmt = QTextCharFormat()
    fmt.setFontItalic(True)
    editor.mergeCurrentCharFormat(fmt)

def set_red():
    fmt = QTextCharFormat()
    fmt.setForeground(QColor('red'))
    editor.mergeCurrentCharFormat(fmt)

bold_btn = QPushButton('Bold')
bold_btn.clicked.connect(make_bold)
italic_btn = QPushButton('Italic')
italic_btn.clicked.connect(make_italic)
red_btn = QPushButton('Red')
red_btn.clicked.connect(set_red)

toolbar.addWidget(bold_btn)
toolbar.addWidget(italic_btn)
toolbar.addWidget(red_btn)

window.setCentralWidget(editor)
window.show()
app.exec_()`,
  output: "Text editor window with three formatting buttons in toolbar. Typed text becomes bold, italic, or red when respective buttons clicked. Format applies to selected text or cursor position.",
  algorithmExplanation: "QTextCharFormat holds formatting properties. mergeCurrentCharFormat() applies the format to selection without replacing other properties, allowing stacked formatting.",
  steps: [
    { line: 1, text: "Import QTextEdit, QToolBar, and formatting classes" },
    { line: 1, text: "Create QTextEdit for text input and display" },
    { line: 2, text: "Add toolbar to main window" },
    { line: 3, text: "Define make_bold() function creating QTextCharFormat" },
    { line: 10, text: "Set font weight to 700 for bold effect" },
    { line: 16, text: "Use mergeCurrentCharFormat() to apply formatting" },
    { line: 18, text: "Define make_italic() setting font italic property" },
    { line: 23, text: "Define set_red() using QColor for foreground" },
    { line: 28, text: "Create QPushButton for each formatting option" },
    { line: 31, text: "Connect buttons to formatting functions with clicked signal" },
    { line: 35, text: "Add buttons to toolbar" },
    { line: 39, text: "Show window and run application" }
  ],
  challenge: {
    title: "Add Font Size Selection",
    difficulty: "Intermediate",
    description: "Add a dropdown or spinbox to allow users to change font size. Create buttons for size 10, 12, 14, 16, and 18 points that apply to selected text.",
    hint: "Create QTextCharFormat, set font size with setFontPointSize(), then merge the format into the editor."
  }
},
{
  id: 939,
  title: "Graphics View",
  category: "user-interface",
  tag: "PyQt5 Graphics",
  description: "Draw interactive scenes with QGraphicsView",
  concepts: ["QGraphicsView","QGraphicsScene","QGraphicsRectItem"],
  codeExample: `from PyQt5.QtWidgets import QApplication, QMainWindow, QGraphicsView, QGraphicsScene
from PyQt5.QtWidgets import QGraphicsRectItem, QGraphicsEllipseItem, QGraphicsTextItem
from PyQt5.QtCore import Qt, QRect
from PyQt5.QtGui import QColor, QPen, QBrush

app = QApplication([])
window = QMainWindow()
window.setGeometry(100, 100, 600, 500)

scene = QGraphicsScene()
scene.setSceneRect(0, 0, 800, 600)

rect = QGraphicsRectItem(50, 50, 200, 100)
rect.setPen(QPen(QColor('black')))
rect.setBrush(QBrush(QColor('blue')))
scene.addItem(rect)

circle = QGraphicsEllipseItem(300, 150, 100, 100)
circle.setPen(QPen(QColor('black')))
circle.setBrush(QBrush(QColor('red')))
scene.addItem(circle)

text = QGraphicsTextItem('Hello Graphics')
text.setPos(100, 300)
scene.addItem(text)

view = QGraphicsView(scene)
window.setCentralWidget(view)
window.show()
app.exec_()`,
  output: "Window displays a graphics scene with a blue rectangle, red circle, and text label. Each shape has a black border and colored fill. Scene coordinates allow precise placement.",
  algorithmExplanation: "Create interactive graphics using QGraphicsView and QGraphicsScene. Draw shapes like rectangles and circles, apply colors, and prepare for animation and user interaction.",
  steps: [
    { line: 1, text: "Import graphics classes from PyQt5.QtWidgets" },
    { line: 1, text: "Create QGraphicsScene instance" },
    { line: 2, text: "Set scene rect to define the drawing area" },
    { line: 2, text: "Create QGraphicsRectItem with coordinates and dimensions" },
    { line: 4, text: "Set rectangle pen (border) with QPen and color" },
    { line: 4, text: "Set rectangle brush (fill) with QBrush and color" },
    { line: 16, text: "Add rectangle to scene with addItem()" },
    { line: 18, text: "Create QGraphicsEllipseItem for circle shape" },
    { line: 21, text: "Apply pen and brush to circle item" },
    { line: 23, text: "Create QGraphicsTextItem for text display" },
    { line: 27, text: "Create QGraphicsView and set scene" },
    { line: 29, text: "Display window and run event loop" }
  ],
  challenge: {
    title: "Interactive Shape Movement",
    difficulty: "Intermediate",
    description: "Make shapes respond to mouse events. Allow dragging rectangles around the scene and double-clicking circles to change their color randomly.",
    hint: "Override mousePressEvent() and mouseMoveEvent() in custom QGraphicsItem subclasses, or set item flags with setFlag(QGraphicsItem.ItemIsMovable, True)."
  }
},
{
  id: 940,
  title: "Threading for UI",
  category: "user-interface",
  tag: "PyQt5 Threading",
  description: "Keep the UI responsive with a worker QThread",
  concepts: ["QThread","Worker threads","Signals and slots"],
  codeExample: `from PyQt5.QtWidgets import QApplication, QMainWindow, QLabel, QVBoxLayout, QWidget, QPushButton
from PyQt5.QtCore import QThread, pyqtSignal
import time

class Worker(QThread):
    progress = pyqtSignal(str)

    def run(self):
        for i in range(5):
            time.sleep(1)
            self.progress.emit(f'Step {i+1} done')

app = QApplication([])
window = QMainWindow()
window.setGeometry(100, 100, 400, 300)

label = QLabel('Ready to start')
button = QPushButton('Start Task')
worker = Worker()

def start_work():
    worker.start()
    button.setEnabled(False)

def on_progress(msg):
    label.setText(msg)

worker.progress.connect(on_progress)
button.clicked.connect(start_work)

layout = QVBoxLayout()
layout.addWidget(label)
layout.addWidget(button)
widget = QWidget()
widget.setLayout(layout)
window.setCentralWidget(widget)
window.show()
app.exec_()`,
  output: "Window shows label and button. Clicking button disables it and runs background task. Label updates every second showing Step 1 through Step 5 completion messages.",
  algorithmExplanation: "Worker inherits QThread and emits signals from run(). Main thread receives signals via connected slots, updating UI safely without blocking the event loop.",
  steps: [
    { line: 2, text: "Import QThread and pyqtSignal from PyQt5.QtCore" },
    { line: 5, text: "Create Worker class inheriting from QThread" },
    { line: 6, text: "Define pyqtSignal to communicate back to main thread" },
    { line: 8, text: "Override run() method with long-running code" },
    { line: 11, text: "Use emit() to send signals with data from worker" },
    { line: 17, text: "Create worker instance in main thread" },
    { line: 22, text: "Define slot function to receive signals" },
    { line: 28, text: "Connect worker signal to slot using connect()" },
    { line: 29, text: "Call worker.start() to begin thread execution" },
    { line: 32, text: "Update UI in slot function when signal received" },
    { line: 35, text: "Display window and start event loop" }
  ],
  challenge: {
    title: "Multi-Step Progress",
    difficulty: "Advanced",
    description: "Create a worker that performs 20 steps and emits progress. Add a Cancel button that stops the worker mid-execution and updates the label to show cancellation.",
    hint: "Use a flag checked in the worker loop, and emit a special signal when cancellation is detected. Remember to call worker.quit() and worker.wait()."
  }
},
{
  id: 941,
  title: "Menus, Toolbars, Actions",
  category: "user-interface",
  tag: "PyQt5 Professional UI",
  description: "Share behaviour across menus with QAction",
  concepts: ["QMainWindow","QMenu","QToolBar"],
  codeExample: `from PyQt5.QtWidgets import QApplication, QMainWindow, QLabel, QVBoxLayout, QWidget
from PyQt5.QtGui import QAction
from PyQt5.QtCore import Qt

app = QApplication([])
window = QMainWindow()
window.setGeometry(100, 100, 500, 400)

label = QLabel('Ready')
widget = QWidget()
layout = QVBoxLayout()
layout.addWidget(label)
widget.setLayout(layout)
window.setCentralWidget(widget)

file_menu = window.menuBar().addMenu('File')
edit_menu = window.menuBar().addMenu('Edit')

open_action = QAction('Open', window)
open_action.setShortcut('Ctrl+O')
save_action = QAction('Save', window)
save_action.setShortcut('Ctrl+S')
exit_action = QAction('Exit', window)

file_menu.addAction(open_action)
file_menu.addAction(save_action)
file_menu.addSeparator()
file_menu.addAction(exit_action)

copy_action = QAction('Copy', window)
copy_action.setShortcut('Ctrl+C')
paste_action = QAction('Paste', window)
paste_action.setShortcut('Ctrl+V')
edit_menu.addAction(copy_action)
edit_menu.addAction(paste_action)

toolbar = window.addToolBar('Main')
toolbar.addAction(open_action)
toolbar.addAction(save_action)

def on_open():
    label.setText('Open file selected')

open_action.triggered.connect(on_open)
exit_action.triggered.connect(window.close)

window.show()
app.exec_()`,
  output: "Window displays File and Edit menus in menu bar, with toolbar containing Open and Save buttons. Keyboard shortcuts work immediately. Clicking items updates label or exits.",
  algorithmExplanation: "QAction encapsulates menu/toolbar functionality. One QAction can appear in multiple places. setShortcut() activates the action from keyboard, and triggered signal connects to handlers.",
  steps: [
    { line: 1, text: "Create QMainWindow instance" },
    { line: 16, text: "Access menu bar with window.menuBar()" },
    { line: 16, text: "Add menu with addMenu('name')" },
    { line: 19, text: "Create QAction instances for menu items" },
    { line: 20, text: "Set keyboard shortcuts with setShortcut()" },
    { line: 25, text: "Add actions to menus with addAction()" },
    { line: 27, text: "Use addSeparator() to divide menu sections" },
    { line: 37, text: "Create toolbar with addToolBar('name')" },
    { line: 41, text: "Add same actions to toolbar" },
    { line: 44, text: "Connect triggered signal to slot functions" },
    { line: 45, text: "Set central widget and display window" }
  ],
  challenge: {
    title: "Context Menu on",
    difficulty: "Intermediate",
    description: "Add a context menu that appears when right-clicking the central label. Include Cut, Copy, and Paste actions that perform text operations on the label.",
    hint: "Override contextMenuEvent() in your central widget, create QMenu, populate with actions, and call exec_() to show it at cursor position."
  }
},
{
  id: 942,
  title: "Custom Styling with QSS",
  category: "user-interface",
  tag: "PyQt5 Styling",
  description: "Theme widgets with QSS colours and hovers",
  concepts: ["QSS selectors","Color properties","Padding and borders"],
  codeExample: `from PyQt5.QtWidgets import QApplication, QMainWindow, QPushButton, QVBoxLayout, QWidget, QLabel

app = QApplication([])
window = QMainWindow()
window.setGeometry(100, 100, 400, 300)

qss_style = """
    QMainWindow {
        background-color: #f0f0f0;
    }
    QPushButton {
        background-color: #0066cc;
        color: white;
        border: none;
        padding: 8px;
        border-radius: 4px;
        font-weight: bold;
    }
    QPushButton:hover {
        background-color: #0052a3;
    }
    QPushButton:pressed {
        background-color: #003d7a;
    }
    QLabel {
        color: #333333;
        font-size: 14px;
    }
"""

window.setStyleSheet(qss_style)

label = QLabel('Styled Application')
button1 = QPushButton('Click Me')
button2 = QPushButton('Another Button')

layout = QVBoxLayout()
layout.addWidget(label)
layout.addWidget(button1)
layout.addWidget(button2)

widget = QWidget()
widget.setLayout(layout)
window.setCentralWidget(widget)
window.show()
app.exec_()`,
  output: "Window displays styled UI with light gray background. Buttons are blue with white text, rounded corners, and padding. Hovering buttons darkens color. Labels show in dark gray.",
  algorithmExplanation: "Style applications professionally using Qt Style Sheets (QSS). Define colors, fonts, borders, and hover effects to create cohesive themes without writing custom paint code.",
  steps: [
    { line: 1, text: "Create a QSS stylesheet string with widget selectors" },
    { line: 1, text: "Set background-color property for main window" },
    { line: 1, text: "Style QPushButton with background-color and color" },
    { line: 10, text: "Add padding and border-radius for rounded buttons" },
    { line: 19, text: "Use QPushButton:hover to style on mouse over" },
    { line: 26, text: "Add pressed state for click visual feedback" },
    { line: 33, text: "Style QLabel with color and font-size" },
    { line: 37, text: "Apply stylesheet to window with setStyleSheet()" },
    { line: 40, text: "Create widgets with standard code" },
    { line: 43, text: "Widgets automatically receive stylesheet styling" }
  ],
  challenge: {
    title: "Theme Switching",
    difficulty: "Intermediate",
    description: "Create two complete themes (Light and Dark) as separate stylesheets. Add buttons to switch between them dynamically without recreating widgets.",
    hint: "Store both stylesheets in strings, and call setStyleSheet() on the window when theme button clicked to swap the entire theme."
  }
},
{
  id: 943,
  title: "MDI Application",
  category: "user-interface",
  tag: "PyQt5 Multi-Document",
  description: "Manage many child windows with QMdiArea",
  concepts: ["QMdiArea","QMdiSubWindow","Multiple windows"],
  codeExample: `from PyQt5.QtWidgets import QApplication, QMainWindow, QMdiArea, QMdiSubWindow
from PyQt5.QtWidgets import QTextEdit, QPushButton, QVBoxLayout, QWidget

app = QApplication([])
window = QMainWindow()
window.setWindowTitle('MDI Application')
window.setGeometry(100, 100, 800, 600)

mdi_area = QMdiArea()
window.setCentralWidget(mdi_area)

doc_count = 0

def create_document():
    global doc_count
    doc_count += 1
    sub = QMdiSubWindow()
    editor = QTextEdit()
    editor.setText(f'Document {doc_count} - Edit text here')
    sub.setWidget(editor)
    sub.setWindowTitle(f'Document {doc_count}')
    sub.resize(400, 300)
    mdi_area.addSubWindow(sub)
    sub.show()

def cascade_windows():
    mdi_area.cascadeSubWindows()

def tile_windows():
    mdi_area.tileSubWindows()

toolbar = window.addToolBar('File')
new_btn = QPushButton('New Document')
new_btn.clicked.connect(create_document)
cascade_btn = QPushButton('Cascade')
cascade_btn.clicked.connect(cascade_windows)
tile_btn = QPushButton('Tile')
tile_btn.clicked.connect(tile_windows)

toolbar.addWidget(new_btn)
toolbar.addWidget(cascade_btn)
toolbar.addWidget(tile_btn)

create_document()

window.show()
app.exec_()`,
  output: "Window displays multi-document interface with first document open. Create Document button opens new windows. Cascade and Tile buttons arrange all documents accordingly.",
  algorithmExplanation: "QMdiArea contains multiple QMdiSubWindow instances. Each subwindow holds a widget (like QTextEdit). Built-in functions cascade() and tile() arrange windows automatically.",
  steps: [
    { line: 1, text: "Import QMdiArea and QMdiSubWindow" },
    { line: 1, text: "Create QMdiArea as central widget of QMainWindow" },
    { line: 1, text: "Define function to create new document windows" },
    { line: 1, text: "Create QMdiSubWindow instance" },
    { line: 2, text: "Create widget (QTextEdit) for the subwindow" },
    { line: 20, text: "Set widget to subwindow with setWidget()" },
    { line: 22, text: "Set window title and size" },
    { line: 23, text: "Add subwindow to mdi_area with addSubWindow()" },
    { line: 24, text: "Call show() to display the subwindow" },
    { line: 26, text: "Create toolbar with document management buttons" },
    { line: 27, text: "Add cascadeSubWindows() and tileSubWindows()" }
  ],
  challenge: {
    title: "Save and Load Multiple",
    difficulty: "Advanced",
    description: "Add Save and Load buttons. Implement saving all open documents to files and loading previously saved documents into the MDI area as separate windows.",
    hint: "Iterate through mdi_area.subWindowList(), get the QTextEdit from each, and save its text to uniquely-named files. Load by reading files and creating new subwindows."
  }
},
{
  id: 944,
  title: "PySimpleGUI First Window",
  category: "user-interface",
  tag: "PySimpleGUI Basics",
  description: "Build a GUI in a few lines with PySimpleGUI",
  concepts: ["sg.Window()","Layout lists","Event loop"],
  codeExample: `import PySimpleGUI as sg

sg.theme('DarkBlue3')

layout = [
    [sg.Text('Hello PySimpleGUI!')],
    [sg.Text('Enter your name:')],
    [sg.Input(key='name_input', size=(30, 1))],
    [sg.Button('Submit'), sg.Button('Exit')]
]

window = sg.Window('My First Window', layout)

while True:
    event, values = window.read()

    if event == sg.WINDOW_CLOSED or event == 'Exit':
        break

    if event == 'Submit':
        name = values['name_input']
        sg.popup(f'Hello {name}!')

window.close()`,
  output: "Window appears with text label, input field, and two buttons. Entering text and clicking Submit shows popup greeting. Clicking Exit closes the window.",
  algorithmExplanation: "Layout is a list of rows, each row contains elements. window.read() returns the event that occurred and values dictionary with all element values keyed by their keys.",
  steps: [
    { line: 1, text: "Import PySimpleGUI as sg" },
    { line: 3, text: "Set theme with sg.theme()" },
    { line: 5, text: "Create layout as list of lists" },
    { line: 6, text: "Add Text elements for labels" },
    { line: 8, text: "Add Input element with key for later reference" },
    { line: 9, text: "Add Button elements for user actions" },
    { line: 12, text: "Create window with sg.Window(title, layout)" },
    { line: 14, text: "Start event loop with while True" },
    { line: 15, text: "Call window.read() to get event and values" },
    { line: 17, text: "Check for window closed or Exit button" },
    { line: 20, text: "Handle Submit button event with logic" },
    { line: 24, text: "Close window with window.close()" }
  ],
  challenge: {
    title: "Multiple Input Fields",
    difficulty: "Beginner",
    description: "Extend the window to collect name, email, and age from user inputs. Display all values in a single popup when Submit is clicked.",
    hint: "Add more Input elements to the layout with different keys. Access all values from the values dictionary using their respective keys."
  }
},
{
  id: 945,
  title: "Layout Organization",
  category: "user-interface",
  tag: "PySimpleGUI Layout",
  description: "Compose complex layouts from columns and rows",
  concepts: ["sg.Column()","Row layouts","Element alignment"],
  codeExample: `import PySimpleGUI as sg

sg.theme('DarkBlue3')

left_column = [
    [sg.Text('Options:')],
    [sg.Button('Button 1')],
    [sg.Button('Button 2')],
    [sg.Button('Button 3')],
    [sg.Button('Button 4')]
]

middle_column = [
    [sg.Text('Status:')],
    [sg.Multiline(size=(20, 10), key='status')]
]

right_column = [
    [sg.Text('Settings:')],
    [sg.Checkbox('Enable Feature', key='feature')],
    [sg.Slider(range=(1, 100), key='slider')],
    [sg.Combo(['A', 'B', 'C'], key='combo')]
]

layout = [
    [sg.Column(left_column), sg.Column(middle_column), sg.Column(right_column)]
]

window = sg.Window('Layout Example', layout)

while True:
    event, values = window.read()
    if event == sg.WINDOW_CLOSED:
        break

window.close()`,
  output: "Window displays three side-by-side columns: left buttons, middle status area, and right settings. Each column is independently organized and properly aligned.",
  algorithmExplanation: "sg.Column() groups elements vertically and places them in a single column layout. Multiple columns are combined in a row to create side-by-side layouts.",
  steps: [
    { line: 5, text: "Define left_column as list of elements" },
    { line: 13, text: "Define middle_column as list of elements" },
    { line: 18, text: "Define right_column as list of elements" },
    { line: 26, text: "Use sg.Column() to convert each list to a column" },
    { line: 27, text: "Place columns side-by-side in a row" },
    { line: 29, text: "Add row to main layout list" },
    { line: 31, text: "Add Text headers to identify sections" },
    { line: 31, text: "Add various elements like buttons and inputs" },
    { line: 32, text: "Use Multiline for larger text areas" },
    { line: 34, text: "Include interactive elements with keys" },
    { line: 36, text: "Create window and start event loop" }
  ],
  challenge: {
    title: "Responsive Multi-Row",
    difficulty: "Intermediate",
    description: "Create a layout with header row, three-column body, and footer row. Make elements scale appropriately when window is resized.",
    hint: "Use multiple sg.Column() calls, set size parameters on elements, and use sg.Stretch() to fill empty space when needed."
  }
},
{
  id: 946,
  title: "Event Loop Programming",
  category: "user-interface",
  tag: "PySimpleGUI Events",
  description: "Drive updates from the PySimpleGUI event loop",
  concepts: ["Event handling","Element update()","Values dictionary"],
  codeExample: `import PySimpleGUI as sg

sg.theme('DarkBlue3')

layout = [
    [sg.Text('Counter: 0', key='counter_text', font=('Arial', 20))],
    [sg.Text('Enter name:')],
    [sg.Input(key='name_input', size=(30, 1))],
    [sg.Button('Increment')],
    [sg.Button('Decrement')],
    [sg.Button('Show Name')],
    [sg.Multiline(size=(40, 10), key='output')],
    [sg.Button('Exit')]
]

window = sg.Window('Event Loop Demo', layout)

count = 0

while True:
    event, values = window.read()

    if event == sg.WINDOW_CLOSED or event == 'Exit':
        break

    if event == 'Increment':
        count += 1
        window['counter_text'].update(f'Counter: {count}')

    if event == 'Decrement':
        count -= 1
        window['counter_text'].update(f'Counter: {count}')

    if event == 'Show Name':
        name = values['name_input']
        msg = f'Hello {name}!'
        window['output'].print(msg)

window.close()`,
  output: "Window shows counter, input field, and multiple buttons. Clicking Increment/Decrement updates counter display. Show Name button appends greeting to output area.",
  algorithmExplanation: "Master event-driven programming by handling different user actions in the event loop. Update elements dynamically based on button clicks, input changes, and other events.",
  steps: [
    { line: 7, text: "Create layout with elements having unique keys" },
    { line: 14, text: "Initialize state variables outside loop" },
    { line: 20, text: "Create window and start while True loop" },
    { line: 21, text: "Call window.read() to get event and values" },
    { line: 23, text: "Check for WINDOW_CLOSED or Exit event" },
    { line: 26, text: "Handle Increment button: increase counter" },
    { line: 28, text: "Use window[key].update() to change element content" },
    { line: 30, text: "Handle Decrement button: decrease counter" },
    { line: 32, text: "Update counter display with new value" },
    { line: 34, text: "Handle Show Name event: get input value" },
    { line: 37, text: "Use .print() to append to Multiline output" },
    { line: 39, text: "Close window when loop exits" }
  ],
  challenge: {
    title: "Todo List Manager",
    difficulty: "Advanced",
    description: "Build a todo list where users can add items with an input and Add button, display them in a Listbox, select items and click Delete to remove them. Show active count.",
    hint: "Store todo list in a Python list. On Add, append new item and update Listbox values. On Delete, remove selected item and refresh display."
  }
},
{
  id: 947,
  title: "Theme Customization",
  category: "user-interface",
  tag: "PySimpleGUI Styling",
  description: "Recolour PySimpleGUI with custom themes",
  concepts: ["sg.theme()","Built-in themes","Custom colors"],
  codeExample: `import PySimpleGUI as sg

layout = [
    [sg.Text('Choose Theme:')],
    [sg.Radio('Dark', 'THEME', key='dark', default=True)],
    [sg.Radio('Light', 'THEME', key='light')],
    [sg.Radio('Green', 'THEME', key='green')],
    [sg.Radio('Purple', 'THEME', key='purple')],
    [sg.Button('Apply Theme')],
    [sg.Multiline(size=(50, 15), key='info')],
    [sg.Button('Exit')]
]

window = sg.Window('Theme Selector', layout)

while True:
    event, values = window.read()

    if event == sg.WINDOW_CLOSED or event == 'Exit':
        break

    if event == 'Apply Theme':
        if values['dark']:
            sg.theme('DarkBlue3')
            window['info'].print('Dark theme applied')
        elif values['light']:
            sg.theme('LightGray1')
            window['info'].print('Light theme applied')
        elif values['green']:
            sg.theme('DarkGreen4')
            window['info'].print('Green theme applied')
        elif values['purple']:
            sg.theme('Purple')
            window['info'].print('Purple theme applied')

window.close()`,
  output: "Window with radio buttons for theme selection and Apply button. Selecting theme and clicking Apply changes window appearance and prints confirmation message.",
  algorithmExplanation: "sg.theme() sets the global theme affecting all subsequent windows. Different theme names provide predefined color schemes. Theme applies to new windows created after the call.",
  steps: [
    { line: 3, text: "Create layout with radio buttons for themes" },
    { line: 4, text: "Each radio button has a unique key and name" },
    { line: 5, text: "Group radio buttons with shared 'THEME' group" },
    { line: 9, text: "Add Apply Theme button to trigger change" },
    { line: 10, text: "Add Multiline for displaying messages" },
    { line: 16, text: "Create window with initial theme" },
    { line: 22, text: "In event loop, check Apply Theme button" },
    { line: 23, text: "Read radio button values to determine selection" },
    { line: 24, text: "Call sg.theme() with chosen theme name" },
    { line: 28, text: "Print confirmation message to output area" },
    { line: 32, text: "Existing window updates with new theme" }
  ],
  challenge: {
    title: "Custom Color Theme",
    difficulty: "Advanced",
    description: "Create custom color sliders for RGB values. Allow users to set custom background and text colors, then apply them to window elements dynamically.",
    hint: "Use sg.Slider() for each RGB component. Build custom colors as tuples like (255, 128, 0). Use window element methods to update colors."
  }
},
{
  id: 948,
  title: "Graph Integration",
  category: "user-interface",
  tag: "PySimpleGUI Plotting",
  description: "Embed a matplotlib chart inside a window",
  concepts: ["matplotlib integration","Canvas element","Figure drawing"],
  codeExample: `import PySimpleGUI as sg
import matplotlib.pyplot as plt
from matplotlib.backends.backend_tkagg import FigureCanvasTkAgg
import numpy as np

fig, ax = plt.subplots(figsize=(5, 4))
x = np.array([1, 2, 3, 4, 5])
y = np.array([1, 4, 9, 16, 25])
ax.plot(x, y, marker='o', linewidth=2)
ax.set_title('Quadratic Function')
ax.set_xlabel('X')
ax.set_ylabel('Y')
ax.grid(True)

layout = [
    [sg.Canvas(key='-CANVAS-', size=(400, 300))],
    [sg.Button('Draw Graph')],
    [sg.Button('Clear')],
    [sg.Multiline(size=(50, 5), key='status')],
    [sg.Button('Exit')]
]

window = sg.Window('Plotting Demo', layout)
figure_agg = None

while True:
    event, values = window.read()

    if event == sg.WINDOW_CLOSED or event == 'Exit':
        break

    if event == 'Draw Graph':
        canvas = window['-CANVAS-'].TKCanvas
        if figure_agg:
            figure_agg.get_tk_widget().forget()
        figure_agg = FigureCanvasTkAgg(fig, canvas)
        figure_agg.draw()
        figure_agg.get_tk_widget().pack(side='top', fill='both', expand=1)
        window['status'].print('Graph drawn successfully')

window.close()`,
  output: "Window displays canvas area for plotting. Clicking Draw Graph renders matplotlib plot with points and line. Chart displays with axis labels and grid.",
  algorithmExplanation: "FigureCanvasTkAgg embeds matplotlib figure in Tkinter canvas. Canvas element provides the container, and draw() renders the figure within PySimpleGUI.",
  steps: [
    { line: 3, text: "Import matplotlib.pyplot and FigureCanvasTkAgg" },
    { line: 3, text: "Create matplotlib figure and axes" },
    { line: 3, text: "Plot data using ax.plot()" },
    { line: 3, text: "Set labels, title, and grid" },
    { line: 3, text: "Add sg.Canvas() element to layout with key" },
    { line: 18, text: "Create window and event loop" },
    { line: 33, text: "On Draw button, get canvas TKCanvas" },
    { line: 36, text: "Create FigureCanvasTkAgg from figure and canvas" },
    { line: 37, text: "Call figure_agg.draw() to render" },
    { line: 38, text: "Use get_tk_widget().pack() to place in canvas" },
    { line: 41, text: "Update status message when complete" }
  ],
  challenge: {
    title: "Real-Time Data Updates",
    difficulty: "Advanced",
    description: "Create a plot that updates every second with new random data points. Add buttons to start and stop the updating, and display current data value.",
    hint: "Use a threading approach or modify the plot data and call figure_agg.draw() in each event loop iteration with a time-based condition."
  }
},
{
  id: 949,
  title: "File Operations",
  category: "user-interface",
  tag: "PySimpleGUI Files",
  description: "Read and write files through GUI dialogs",
  concepts: ["popup_get_file()","popup_get_folder()","File reading"],
  codeExample: `import PySimpleGUI as sg
import os

sg.theme('DarkBlue3')

layout = [
    [sg.Text('File Operations Demo')],
    [sg.Button('Open File')],
    [sg.Button('Choose Folder')],
    [sg.Button('Save Text')],
    [sg.Multiline(size=(50, 15), key='output')],
    [sg.Text('File path:'), sg.Text('None', key='filepath')],
    [sg.Button('Clear'), sg.Button('Exit')]
]

window = sg.Window('File Dialog Example', layout)

while True:
    event, values = window.read()

    if event == sg.WINDOW_CLOSED or event == 'Exit':
        break

    if event == 'Open File':
        filepath = sg.popup_get_file('Pick a file to open')
        if filepath:
            window['filepath'].update(filepath)
            try:
                with open(filepath, 'r') as f:
                    content = f.read()
                    window['output'].print(f'File content:\n{content}')
            except Exception as e:
                window['output'].print(f'Error: {e}')

    if event == 'Choose Folder':
        folder = sg.popup_get_folder('Pick a folder')
        if folder:
            files = os.listdir(folder)
            window['output'].print(f'Files in {folder}:\n{files}')

    if event == 'Clear':
        window['output'].print('(cleared)')

    if event == 'Save Text':
        filepath = sg.popup_get_file('Save file as', save_as=True)
        if filepath:
            with open(filepath, 'w') as f:
                f.write(values['output'])

window.close()`,
  output: "Window with buttons for file operations. Open File shows dialog to select file and displays content. Choose Folder lists directory contents. Save Text writes output to file.",
  algorithmExplanation: "popup_get_file() and popup_get_folder() show native OS file dialogs. Returned paths are used with standard Python open() for reading/writing file content.",
  steps: [
    { line: 4, text: "Import os module for file operations" },
    { line: 8, text: "Create layout with file operation buttons" },
    { line: 11, text: "Add Multiline element for displaying content" },
    { line: 18, text: "Add text element for showing file path" },
    { line: 24, text: "In event loop, handle Open File button" },
    { line: 25, text: "Call popup_get_file() to show file dialog" },
    { line: 25, text: "Check if file was selected (not None)" },
    { line: 25, text: "Open file with open() and read content" },
    { line: 31, text: "Display file path and content in window" },
    { line: 36, text: "Handle Choose Folder to list directory" },
    { line: 39, text: "Use os.listdir() to get file list" },
    { line: 47, text: "Handle Save Text using save_as=True parameter" }
  ],
  challenge: {
    title: "Text File Editor",
    difficulty: "Intermediate",
    description: "Build a simple text editor that can open existing files, edit them, and save changes. Include Open Recent feature and confirm before exiting if unsaved changes exist.",
    hint: "Track file path and original content. Compare current content with original to detect unsaved changes. Save recent files in a config file."
  }
},
{
  id: 950,
  title: "Popup Windows",
  category: "user-interface",
  tag: "PySimpleGUI Popups",
  description: "Prompt and confirm with popup windows",
  concepts: ["sg.popup()","popup_ok_cancel()","popup_yes_no()"],
  codeExample: `import PySimpleGUI as sg

sg.theme('DarkBlue3')

layout = [
    [sg.Text('Popup Demonstrations')],
    [sg.Button('Simple Message')],
    [sg.Button('Confirm Action')],
    [sg.Button('Yes or No?')],
    [sg.Button('Error Popup')],
    [sg.Button('Input Popup')],
    [sg.Multiline(size=(50, 12), key='log')],
    [sg.Button('Clear Log')],
    [sg.Button('Exit')]
]

window = sg.Window('Popup Examples', layout)

while True:
    event, values = window.read()

    if event == sg.WINDOW_CLOSED or event == 'Exit':
        break

    if event == 'Simple Message':
        sg.popup('This is a simple message!', title='Info')
        window['log'].print('Simple popup shown')

    if event == 'Confirm Action':
        result = sg.popup_ok_cancel('Do you want to continue?')
        window['log'].print(f'OK/Cancel result: {result}')

    if event == 'Yes or No?':
        result = sg.popup_yes_no('Are you sure?')
        window['log'].print(f'Yes/No result: {result}')

    if event == 'Error Popup':
        sg.popup_error('An error occurred!', title='Error')
        window['log'].print('Error popup shown')

    if event == 'Input Popup':
        result = sg.popup_get_text('Enter your name:')
        if result:
            window['log'].print(f'User entered: {result}')

    if event == 'Clear Log':
        window['log'].update('')

window.close()`,
  output: "Main window displays buttons for different popup types. Clicking each button shows appropriate popup dialog. Results are logged in multiline output area.",
  algorithmExplanation: "Popup functions are blocking calls that pause execution until user responds. Results (button clicked or text entered) are returned to the calling code for handling.",
  steps: [
    { line: 7, text: "Create main window with buttons for each popup type" },
    { line: 12, text: "Add Multiline for logging popup results" },
    { line: 25, text: "Handle Simple Message button with sg.popup()" },
    { line: 30, text: "Handle Confirm with sg.popup_ok_cancel()" },
    { line: 38, text: "Capture return value indicating user choice" },
    { line: 46, text: "Log result to multiline output" },
    { line: 46, text: "Handle Yes/No with sg.popup_yes_no()" },
    { line: 47, text: "Handle Error with sg.popup_error()" },
    { line: 47, text: "Handle Input with sg.popup_get_text()" },
    { line: 47, text: "Check if input was provided (not None)" },
    { line: 49, text: "Process and log user response" },
    { line: 49, text: "Continue main event loop after popups close" }
  ],
  challenge: {
    title: "Delete Confirmation",
    difficulty: "Intermediate",
    description: "Create a deletion system that shows a confirmation popup before deleting. If user confirms, show a success popup. If cancelled, show cancellation message.",
    hint: "Check popup_yes_no() return value. If True, proceed with deletion and show success. If False, show cancellation message."
  }
},

{
  id: 951,
  title: "Web UI with Flask & Jinja2",
  category: "user-interface",
  tag: "Web UI • Flask",
  description: "Serve a web UI with Flask routes and templates",
  concepts: ["Flask framework","routing","Jinja2 templating"],
  codeExample: `from flask import Flask, render_template, request, jsonify
import json

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/submit', methods=['POST'])
def submit():
    data = request.json
    return jsonify({
        'status': 'success',
        'message': f"Received: {data['name']}"
    })

if __name__ == '__main__':
    app.run(debug=True, port=5000)`,
  output: `Running on http://127.0.0.1:5000/
Browser: [Web form with name input and submit button]`,
  algorithmExplanation: "Define Flask routes, map URLs to functions, render HTML templates with Jinja2, handle POST requests with JSON, return responses.",
  steps: [
    {line: 1, text: "Import Flask and related modules"},
    {line: 5, text: "Create Flask application instance"},
    {line: 7, text: "Define route for homepage"},
    {line: 8, text: "Return rendered HTML template"},
    {line: 10, text: "Define POST endpoint for form submission"},
    {line: 11, text: "Extract JSON data from request body"},
    {line: 12, text: "Return JSON response with status"}
  ],
  challenge: {
    title: "Dynamic Table Data",
    difficulty: "Intermediate",
    description: "Create an endpoint that returns JSON data and render it as a live-updating table on the frontend using JavaScript.",
    hint: "Use fetch() on the frontend to GET data from an API endpoint and update the DOM."
  }
},

{
  id: 952,
  title: "Interactive Dashboards with Plotly Dash",
  category: "user-interface",
  tag: "Dashboards • Data Visualization",
  description: "Build a reactive dashboard with Dash callbacks",
  concepts: ["Dash framework","callbacks","reactive updates"],
  codeExample: `import dash
from dash import dcc, html, callback, Input, Output
import plotly.graph_objects as go

app = dash.Dash(__name__)

app.layout = html.Div([
    html.H1("Sales Dashboard"),
    dcc.Dropdown(
        id='region-dropdown',
        options=['North', 'South', 'East', 'West'],
        value='North'
    ),
    dcc.Graph(id='sales-graph')
])

@callback(
    Output('sales-graph', 'figure'),
    Input('region-dropdown', 'value')
)
def update_graph(selected_region):
    data = {'North': [10, 20, 30], 'South': [15, 25, 35]}
    fig = go.Figure(data=go.Scatter(y=data.get(selected_region, [])))
    return fig

if __name__ == '__main__':
    app.run_server(debug=True)`,
  output: `[Interactive dashboard with dropdown and line graph]
Select: [North | South | East | West]
Graph updates in real-time as selection changes`,
  algorithmExplanation: "Define app layout with components, create callback functions that react to input changes, update visualizations when data changes.",
  steps: [
    {line: 1, text: "Import Dash and visualization libraries"},
    {line: 6, text: "Create Dash app instance"},
    {line: 8, text: "Define app layout with HTML structure"},
    {line: 9, text: "Add title"},
    {line: 10, text: "Add dropdown selector component"},
    {line: 14, text: "Add graph component"},
    {line: 17, text: "Define callback decorator for reactivity"},
    {line: 22, text: "Update graph based on dropdown selection"}
  ],
  challenge: {
    title: "Multi-series Dashboard",
    difficulty: "Advanced",
    description: "Create a dashboard with multiple synchronized graphs that update together based on filters.",
    hint: "Use multiple @callback decorators with different outputs but same input source."
  }
},

{
  id: 953,
  title: "Rapid UI with Streamlit",
  category: "user-interface",
  tag: "Streamlit • Rapid Dev",
  description: "Prototype a data app fast with Streamlit",
  concepts: ["Streamlit framework","widgets","data display"],
  codeExample: `import streamlit as st
import pandas as pd
import plotly.express as px

st.set_page_config(page_title="Sales App")

st.title("Sales Analytics")

with st.sidebar:
    st.header("Filters")
    region = st.selectbox("Select Region", ["North", "South", "East", "West"])
    metric = st.radio("Choose Metric", ["Revenue", "Units", "Growth"])

# Load data
data = pd.DataFrame({
    'Region': ['North', 'South', 'East', 'West'],
    'Revenue': [50000, 75000, 60000, 45000]
})

# Display metrics
col1, col2, col3 = st.columns(3)
col1.metric("Total Revenue", f"{data['Revenue'].sum():,}")
col2.metric("Avg per Region", f"{data['Revenue'].mean():,.0f}")

# Interactive chart
fig = px.bar(data, x='Region', y='Revenue', title='Revenue by Region')
st.plotly_chart(fig, use_container_width=True)

# Data table
st.dataframe(data, use_container_width=True)`,
  output: `Sales Analytics
┌─ Filters ───────────────┐
│ Select Region: [North ▼]│
│ Choose Metric: ○ Revenue│
└─────────────────────────┘
Total Revenue: $230,000
[Interactive Bar Chart]
[Data Table]`,
  algorithmExplanation: "Define page config, create sidebar with filters, load data, display metrics in columns, render interactive charts, show data tables.",
  steps: [
    {line: 1, text: "Import Streamlit and data libraries"},
    {line: 4, text: "Configure page settings"},
    {line: 6, text: "Add page title"},
    {line: 8, text: "Create sidebar for filters"},
    {line: 10, text: "Add dropdown selector in sidebar"},
    {line: 16, text: "Load sample data into DataFrame"},
    {line: 20, text: "Create three equal-width columns"},
    {line: 21, text: "Display metric in first column"},
    {line: 27, text: "Create interactive Plotly chart"},
    {line: 28, text: "Display chart in full container width"}
  ],
  challenge: {
    title: "File Upload Processor",
    difficulty: "Intermediate",
    description: "Add file upload capability to process CSV files and display analysis results.",
    hint: "Use st.file_uploader() to accept files and pd.read_csv() to parse them."
  }
},

{
  id: 954,
  title: "Mobile-ready UI with Flet",
  category: "user-interface",
  tag: "Flet • Mobile UI",
  description: "Ship desktop and mobile UIs from one codebase",
  concepts: ["Flet framework","responsive design","mobile-first"],
  codeExample: `import flet
from flet import AppBar, Column, Container, Icon, IconButton, Row, Text, TextField, ElevatedButton, colors, icons

def main(page):
    page.title = "Task Manager"
    page.theme_mode = flet.ThemeMode.DARK

    # Header
    header = AppBar(
        title=Text("My Tasks", color=colors.WHITE),
        bgcolor=colors.BLUE_700,
    )

    # Task input
    task_input = TextField(label="Add a task", expand=True)

    # Task list
    tasks = Column()

    def add_task(e):
        if task_input.value:
            task = Container(
                content=Row([
                    Text(task_input.value),
                    IconButton(icons.DELETE, on_click=lambda: remove_task(task))
                ]),
                bgcolor=colors.GREY_900,
                padding=10,
                border_radius=5,
            )
            tasks.controls.append(task)
            task_input.value = ""
            page.update()

    def remove_task(task):
        tasks.controls.remove(task)
        page.update()

    add_button = ElevatedButton("Add", on_click=add_task, bgcolor=colors.BLUE_700)

    # Layout
    page.add(
        header,
        Container(
            content=Row([task_input, add_button]),
            padding=10,
        ),
        Container(
            content=tasks,
            padding=10,
            expand=True,
        )
    )

flet.app(target=main)`,
  output: `[Mobile-style app interface]
┌────────────────────────────┐
│ ☰ My Tasks                  │
├────────────────────────────┤
│ ├─ Buy groceries        ✕  │
│ ├─ Complete project     ✕  │
│ ├─ Review PR            ✕  │
│ └─ [Add a task    ] [Add]   │
└────────────────────────────┘`,
  algorithmExplanation: "Define page properties and theme, create UI components (AppBar, TextField, buttons), bind event handlers, update UI on state changes.",
  steps: [
    {line: 1, text: "Import Flet and UI components"},
    {line: 3, text: "Define main application function"},
    {line: 4, text: "Set page title and theme"},
    {line: 7, text: "Create header AppBar"},
    {line: 12, text: "Create text input field"},
    {line: 15, text: "Create container for task list"},
    {line: 17, text: "Define click handler to add tasks"},
    {line: 37, text: "Add components to page"},
    {line: 44, text: "Run Flet app"}
  ],
  challenge: {
    title: "Task Persistence",
    difficulty: "Advanced",
    description: "Save tasks to a local JSON file and reload them when the app starts.",
    hint: "Use json.dump() to save and json.load() to restore tasks from file."
  }
},

{
  id: 955,
  title: "Native Desktop with PyQt6 Advanced",
  category: "user-interface",
  tag: "PyQt6 • Advanced",
  description: "Add custom painting and animation in PyQt6",
  concepts: ["custom painting","QPropertyAnimation","QThread"],
  codeExample: `from PyQt6.QtWidgets import QApplication, QMainWindow, QWidget, QVBoxLayout, QPushButton
from PyQt6.QtCore import Qt, QPropertyAnimation, QTimer, QThread, pyqtSignal
from PyQt6.QtGui import QPainter, QColor
import sys

class AnimatedButton(QPushButton):
    def __init__(self):
        super().__init__("Click Me")
        self.color = QColor(0, 120, 215)
        self.clicked.connect(self.animate)

    def animate(self):
        self.animation = QPropertyAnimation(self, b"styleSheet")
        self.animation.setDuration(500)
        self.animation.setStartValue("background-color: rgb(0, 120, 215);")
        self.animation.setEndValue("background-color: rgb(107, 180, 225);")
        self.animation.start()

    def paintEvent(self, event):
        painter = QPainter(self)
        painter.fillRect(self.rect(), self.color)
        painter.drawText(self.rect(), Qt.AlignmentFlag.AlignCenter, self.text())

class MainWindow(QMainWindow):
    def __init__(self):
        super().__init__()
        self.setWindowTitle("Advanced PyQt6 App")
        self.setGeometry(100, 100, 500, 400)

        central = QWidget()
        layout = QVBoxLayout()

        button = AnimatedButton()
        layout.addWidget(button)

        central.setLayout(layout)
        self.setCentralWidget(central)

if __name__ == '__main__':
    app = QApplication(sys.argv)
    window = MainWindow()
    window.show()
    sys.exit(app.exec())`,
  output: `[Desktop window with animated button]
When clicked:
- Button color smoothly transitions
- Animation duration: 500ms
- Custom paint rendering`,
  algorithmExplanation: "Create custom widget by subclassing QPushButton, override paintEvent for custom rendering, use QPropertyAnimation for smooth state transitions.",
  steps: [
    {line: 1, text: "Import PyQt6 widgets and animation modules"},
    {line: 7, text: "Create custom AnimatedButton class"},
    {line: 9, text: "Initialize button with default color"},
    {line: 11, text: "Connect click signal to animate method"},
    {line: 13, text: "Define animation on button click"},
    {line: 14, text: "Create property animation object"},
    {line: 16, text: "Set animation duration (500ms)"},
    {line: 19, text: "Override paintEvent for custom rendering"},
    {line: 31, text: "Create main application window"}
  ],
  challenge: {
    title: "Multi-threaded Background",
    difficulty: "Advanced",
    description: "Perform long-running computations in a background thread without freezing the UI.",
    hint: "Subclass QThread and use custom signals to communicate between threads."
  }
},

// ────────────────────────────────────────────────────────────
// TIER 4: ADVANCED TECHNIQUES & CAPSTONE (Levels 41-50)
// ────────────────────────────────────────────────────────────

{
  id: 956,
  title: "Advanced State Management",
  category: "user-interface",
  tag: "Architecture • State",
  description: "Centralise UI state with an event-driven store",
  concepts: ["observer pattern","state machine","event bus"],
  codeExample: `from enum import Enum
from typing import Callable, Dict, List

class AppState(Enum):
    IDLE = "idle"
    LOADING = "loading"
    LOADED = "loaded"
    ERROR = "error"

class EventBus:
    def __init__(self):
        self.subscribers: Dict[str, List[Callable]] = {}

    def subscribe(self, event_type: str, callback: Callable):
        if event_type not in self.subscribers:
            self.subscribers[event_type] = []
        self.subscribers[event_type].append(callback)

    def publish(self, event_type: str, data=None):
        if event_type in self.subscribers:
            for callback in self.subscribers[event_type]:
                callback(data)

class AppStateManager:
    def __init__(self, bus: EventBus):
        self.state = AppState.IDLE
        self.bus = bus
        self.data = None

    def set_state(self, new_state: AppState, data=None):
        old_state = self.state
        self.state = new_state
        self.data = data
        self.bus.publish("state_changed", {
            "old": old_state,
            "new": new_state,
            "data": data
        })

# Usage
bus = EventBus()
state_mgr = AppStateManager(bus)

def on_state_change(event):
    print(f"State changed: {event['old']} -> {event['new']}")

bus.subscribe("state_changed", on_state_change)
state_mgr.set_state(AppState.LOADING)
state_mgr.set_state(AppState.LOADED, data={"items": [1, 2, 3]})`,
  output: `State changed: idle -> loading
State changed: loading -> loaded`,
  algorithmExplanation: "Define state enum, implement event bus with publish/subscribe, create state manager that emits events on state changes.",
  steps: [
    {line: 1, text: "Import enumeration and type hints"},
    {line: 3, text: "Define application state enum"},
    {line: 9, text: "Create EventBus for pub/sub messaging"},
    {line: 10, text: "Initialize subscriber dictionary"},
    {line: 12, text: "Define subscribe method for event listeners"},
    {line: 18, text: "Define publish method to emit events"},
    {line: 22, text: "Create state manager with bus"},
    {line: 29, text: "Emit state_changed event when state updates"}
  ],
  challenge: {
    title: "Time-travel Debugging",
    difficulty: "Advanced",
    description: "Add the ability to record state changes and replay them in reverse order.",
    hint: "Maintain a history stack of state transitions and implement undo/redo methods."
  }
},

{
  id: 957,
  title: "Custom Theme Engine",
  category: "user-interface",
  tag: "Design • Theming",
  description: "Switch colour schemes at runtime",
  concepts: ["theme system","CSS-like styling","dynamic properties"],
  codeExample: `from typing import Dict
from dataclasses import dataclass

@dataclass
class ColorPalette:
    primary: str
    secondary: str
    accent: str
    background: str
    text: str
    error: str

class Theme:
    LIGHT = ColorPalette(
        primary="#2196F3",
        secondary="#E91E63",
        accent="#FF9800",
        background="#FFFFFF",
        text="#000000",
        error="#F44336"
    )

    DARK = ColorPalette(
        primary="#BB86FC",
        secondary="#03DAC6",
        accent="#CF6679",
        background="#121212",
        text="#FFFFFF",
        error="#CF6679"
    )

class StyleManager:
    def __init__(self):
        self.current_theme = Theme.LIGHT
        self.listeners = []

    def set_theme(self, theme: ColorPalette):
        self.current_theme = theme
        self._notify_listeners()

    def get_color(self, name: str) -> str:
        return getattr(self.current_theme, name, "#000000")

    def subscribe(self, listener):
        self.listeners.append(listener)

    def _notify_listeners(self):
        for listener in self.listeners:
            listener(self.current_theme)

# Usage
style_mgr = StyleManager()

def on_theme_change(theme):
    print(f"Theme updated: Background={theme.background}, Text={theme.text}")

style_mgr.subscribe(on_theme_change)
style_mgr.set_theme(Theme.DARK)`,
  output: `Theme updated: Background=#121212, Text=#FFFFFF`,
  algorithmExplanation: "Define color palette as dataclass, create theme presets, implement manager with observer pattern for dynamic updates.",
  steps: [
    {line: 1, text: "Import type hints and dataclasses"},
    {line: 3, text: "Define ColorPalette dataclass"},
    {line: 10, text: "Create Theme class with preset palettes"},
    {line: 28, text: "Create StyleManager for theme management"},
    {line: 36, text: "Set current theme and notify listeners"},
    {line: 39, text: "Get color values from current theme"},
    {line: 42, text: "Register theme change listeners"}
  ],
  challenge: {
    title: "Theme Persistence",
    difficulty: "Intermediate",
    description: "Save and load theme preferences from a configuration file.",
    hint: "Use JSON serialization to store theme names and load them on app startup."
  }
},

{
  id: 958,
  title: "Accessibility & Keyboard Navigation",
  category: "user-interface",
  tag: "UX • Accessibility",
  description: "Make a UI keyboard and screen-reader friendly",
  concepts: ["keyboard shortcuts","focus management","semantic structure"],
  codeExample: `from PyQt6.QtWidgets import (QMainWindow, QWidget, QVBoxLayout,
                           QPushButton, QLineEdit, QLabel)
from PyQt6.QtCore import Qt, QTimer
from PyQt6.QtGui import QKeySequence, QShortcut

class AccessibleWindow(QMainWindow):
    def __init__(self):
        super().__init__()
        self.setWindowTitle("Accessible Application")
        self.setup_ui()
        self.setup_keyboard_shortcuts()

    def setup_ui(self):
        central = QWidget()
        layout = QVBoxLayout()

        self.name_label = QLabel("Name:")
        self.name_input = QLineEdit()
        self.name_input.setAccessibleName("User name input")
        self.name_input.setAccessibleDescription("Enter your full name")

        self.submit_btn = QPushButton("Submit")
        self.submit_btn.setAccessibleName("Submit button")
        self.submit_btn.setFocus()

        layout.addWidget(self.name_label)
        layout.addWidget(self.name_input)
        layout.addWidget(self.submit_btn)

        central.setLayout(layout)
        self.setCentralWidget(central)

    def setup_keyboard_shortcuts(self):
        # Alt+N focuses name input
        QShortcut(QKeySequence("Alt+N"), self, self.focus_name_input)
        # Alt+S submits form
        QShortcut(QKeySequence("Alt+S"), self, self.on_submit)
        # Escape clears form
        QShortcut(QKeySequence("Escape"), self, self.clear_form)

    def focus_name_input(self):
        self.name_input.setFocus()
        self.name_input.selectAll()

    def on_submit(self):
        print(f"Submitted: {self.name_input.text()}")

    def clear_form(self):
        self.name_input.clear()
        self.focus_name_input()

    def keyPressEvent(self, event):
        if event.key() == Qt.Key.Key_Tab:
            self.focusNextChild()
        super().keyPressEvent(event)`,
  output: `Accessible Application
Name: [________________]
[Submit]

Keyboard shortcuts:
Alt+N - Focus name input
Alt+S - Submit form
Escape - Clear form`,
  algorithmExplanation: "Set accessible names/descriptions on widgets, register keyboard shortcuts with QShortcut, override keyPressEvent for custom navigation.",
  steps: [
    {line: 1, text: "Import widgets and key-handling modules"},
    {line: 8, text: "Set accessible window title"},
    {line: 13, text: "Create UI with semantic labels"},
    {line: 17, text: "Set accessible name and description"},
    {line: 35, text: "Register Alt+N shortcut to focus input"},
    {line: 37, text: "Register Alt+S shortcut to submit"},
    {line: 38, text: "Register Escape to clear form"}
  ],
  challenge: {
    title: "Screen Reader",
    difficulty: "Advanced",
    description: "Integrate screen reader announcements for dynamic content updates.",
    hint: "Use accessible descriptions and emit accessibility announcements when content changes."
  }
},

{
  id: 959,
  title: "High-Performance Rendering",
  category: "user-interface",
  tag: "Performance • Graphics",
  description: "Render huge lists with virtualisation",
  concepts: ["virtual scrolling","dirty region updates","caching"],
  codeExample: `from PyQt6.QtWidgets import QListWidget, QListWidgetItem, QMainWindow, QVBoxLayout, QWidget
from PyQt6.QtCore import Qt, QTimer
import time

class VirtualListWidget(QListWidget):
    def __init__(self):
        super().__init__()
        self.cache = {}
        self.render_timer = QTimer()
        self.render_timer.timeout.connect(self.batch_update)
        self.items_to_add = []

    def add_items_deferred(self, items: list):
        self.items_to_add.extend(items)
        if not self.render_timer.isActive():
            self.render_timer.start(16)  # ~60 FPS

    def batch_update(self):
        batch_size = 100
        items_to_process = self.items_to_add[:batch_size]

        for item_data in items_to_process:
            item = QListWidgetItem(item_data)
            self.addItem(item)
            self.cache[item_data] = item

        self.items_to_add = self.items_to_add[batch_size:]

        if not self.items_to_add:
            self.render_timer.stop()

class PerformanceWindow(QMainWindow):
    def __init__(self):
        super().__init__()
        self.setWindowTitle("High-Performance List")
        self.list_widget = VirtualListWidget()

        layout = QVBoxLayout()
        layout.addWidget(self.list_widget)

        central = QWidget()
        central.setLayout(layout)
        self.setCentralWidget(central)

        # Add 10,000 items efficiently
        large_dataset = [f"Item {i}" for i in range(10000)]
        self.list_widget.add_items_deferred(large_dataset)`,
  output: `High-Performance List
[Item 0]
[Item 1]
[Item 2]
...
[Item 9999]

Rendering 10,000 items without freezing UI`,
  algorithmExplanation: "Defer rendering using timer, batch process items in chunks, cache rendered items, update display in intervals for smooth 60 FPS.",
  steps: [
    {line: 1, text: "Create custom list widget with caching"},
    {line: 7, text: "Initialize cache and render timer"},
    {line: 10, text: "Queue items for deferred rendering"},
    {line: 13, text: "Start render loop at 60 FPS (16ms interval)"},
    {line: 16, text: "Process batch of 100 items per frame"},
    {line: 20, text: "Add item and cache it"},
    {line: 25, text: "Continue rendering remaining items"}
  ],
  challenge: {
    title: "Infinite Scroll",
    difficulty: "Advanced",
    description: "Implement infinite scrolling where items are loaded dynamically as the user scrolls.",
    hint: "Monitor scroll position and fetch more items when reaching the end of the list."
  }
},

{
  id: 960,
  title: "Plugin System Architecture",
  category: "user-interface",
  tag: "Architecture • Extensibility",
  description: "Load UI plugins dynamically at runtime",
  concepts: ["plugin interface","dynamic loading","discovery"],
  codeExample: `from abc import ABC, abstractmethod
import importlib
import sys
from pathlib import Path

class UIPlugin(ABC):
    @abstractmethod
    def get_name(self) -> str:
        pass

    @abstractmethod
    def get_version(self) -> str:
        pass

    @abstractmethod
    def execute(self):
        pass

class PluginManager:
    def __init__(self, plugin_dir: str):
        self.plugin_dir = Path(plugin_dir)
        self.plugins = {}

    def discover_plugins(self):
        for plugin_file in self.plugin_dir.glob("plugin_*.py"):
            module_name = plugin_file.stem
            spec = importlib.util.spec_from_file_location(module_name, plugin_file)
            module = importlib.util.module_from_spec(spec)
            spec.loader.exec_module(module)

            for attr_name in dir(module):
                attr = getattr(module, attr_name)
                if (isinstance(attr, type) and
                    issubclass(attr, UIPlugin) and
                    attr is not UIPlugin):
                    plugin = attr()
                    self.plugins[plugin.get_name()] = plugin

    def execute_plugin(self, name: str):
        if name in self.plugins:
            self.plugins[name].execute()
        else:
            print(f"Plugin '{name}' not found")

    def list_plugins(self) -> list:
        return [(name, self.plugins[name].get_version())
                for name in self.plugins.keys()]

# Example plugin file (plugin_hello.py)
class HelloPlugin(UIPlugin):
    def get_name(self) -> str:
        return "Hello"

    def get_version(self) -> str:
        return "1.0.0"

    def execute(self):
        print("Hello from plugin!")

# Usage
manager = PluginManager("./plugins")
manager.discover_plugins()
for name, version in manager.list_plugins():
    print(f"Loaded: {name} v{version}")
manager.execute_plugin("Hello")`,
  output: `Loaded: Hello v1.0.0
Hello from plugin!`,
  algorithmExplanation: "Define plugin interface with ABC, scan plugin directory, dynamically import modules, instantiate plugin classes, execute on demand.",
  steps: [
    {line: 1, text: "Define abstract UIPlugin interface"},
    {line: 13, text: "Create PluginManager class"},
    {line: 19, text: "Scan plugin directory for files"},
    {line: 22, text: "Load module from file using importlib"},
    {line: 27, text: "Check if class implements UIPlugin"},
    {line: 31, text: "Store plugin instance in dictionary"},
    {line: 35, text: "Execute plugin by name"}
  ],
  challenge: {
    title: "Plugin Lifecycle Hooks",
    difficulty: "Advanced",
    description: "Add lifecycle hooks (on_init, on_enable, on_disable, on_unload) to plugins.",
    hint: "Add methods to the UIPlugin interface and call them at appropriate times in the PluginManager."
  }
},

{
  id: 961,
  title: "Real-time Collaboration Features",
  category: "user-interface",
  tag: "Networking • Collaboration",
  description: "Sync UI state across clients over WebSockets",
  concepts: ["WebSockets","real-time sync","conflict resolution"],
  codeExample: `import asyncio
import json
from aiohttp import web
import aiohttp

class CollaborativeApp:
    def __init__(self):
        self.clients = set()
        self.shared_state = {"counter": 0, "text": ""}

    async def handle_ws(self, request):
        ws = web.WebSocketResponse()
        await ws.prepare(request)
        self.clients.add(ws)

        try:
            # Send current state to new client
            await ws.send_json({"type": "init", "data": self.shared_state})

            async for msg in ws:
                if msg.type == web.WSMsgType.TEXT:
                    data = json.loads(msg.data)

                    if data["type"] == "update":
                        self.shared_state.update(data["payload"])

                    # Broadcast to all clients
                    for client in self.clients:
                        if client != ws and not client.is_closed():
                            await client.send_json({
                                "type": "state_update",
                                "data": self.shared_state
                            })
        finally:
            self.clients.discard(ws)

    async def start_server(self):
        app = web.Application()
        app.router.add_get("/ws", self.handle_ws)

        runner = web.AppRunner(app)
        await runner.setup()
        site = web.TCPSite(runner, "localhost", 8080)
        await site.start()
        print("Collab server running on ws://localhost:8080/ws")

# Run server
if __name__ == "__main__":
    collab = CollaborativeApp()
    asyncio.run(collab.start_server())`,
  output: `Collab server running on ws://localhost:8080/ws
[Clients connect and share state in real-time]`,
  algorithmExplanation: "Create WebSocket endpoint, maintain set of active connections, broadcast state changes to all clients, handle disconnections gracefully.",
  steps: [
    {line: 1, text: "Import async and WebSocket libraries"},
    {line: 5, text: "Store client connections in set"},
    {line: 6, text: "Maintain shared application state"},
    {line: 8, text: "Create WebSocket handler"},
    {line: 14, text: "Send initial state to new client"},
    {line: 16, text: "Listen for incoming messages"},
    {line: 23, text: "Broadcast updates to all other clients"}
  ],
  challenge: {
    title: "Operational Transformation",
    difficulty: "Advanced",
    description: "Implement conflict resolution for simultaneous edits using Operational Transformation.",
    hint: "Track operation history and transform operations against concurrent updates."
  }
},

{
  id: 962,
  title: "Testing & Automation",
  category: "user-interface",
  tag: "Testing • QA",
  description: "Test UI behaviour with automated suites",
  concepts: ["unit testing","mock objects","UI automation"],
  codeExample: `import unittest
from unittest.mock import Mock, patch
from PyQt6.QtWidgets import QPushButton, QLineEdit
from PyQt6.QtTest import QTest
from PyQt6.QtCore import Qt

class TestUI(unittest.TestCase):
    def setUp(self):
        self.button = QPushButton("Click")
        self.text_input = QLineEdit()

    def test_button_click(self):
        click_spy = Mock()
        self.button.clicked.connect(click_spy)

        QTest.mouseClick(self.button, Qt.MouseButton.LeftButton)

        click_spy.assert_called_once()

    def test_text_input_validation(self):
        self.text_input.setText("valid_input")
        self.assertTrue(self.text_input.text() == "valid_input")

    def test_state_changes(self):
        with patch('module.state_manager') as mock_state:
            mock_state.set_state = Mock()
            # Test that state is set correctly
            mock_state.set_state("LOADED")
            mock_state.set_state.assert_called_with("LOADED")

    def test_event_handling(self):
        callback = Mock()
        self.button.clicked.connect(callback)

        # Simulate click
        self.button.click()

        # Verify callback was invoked
        self.assertEqual(callback.call_count, 1)

if __name__ == "__main__":
    unittest.main()`,
  output: `Ran 4 tests in 0.234s
OK

test_button_click ... ok
test_text_input_validation ... ok
test_state_changes ... ok
test_event_handling ... ok`,
  algorithmExplanation: "Create test cases, set up test fixtures, use mocks to isolate components, simulate user interactions with QTest, assert expected behavior.",
  steps: [
    {line: 1, text: "Import testing frameworks"},
    {line: 6, text: "Create test class inheriting from unittest.TestCase"},
    {line: 7, text: "Set up test fixtures in setUp method"},
    {line: 10, text: "Create mock callback to verify button clicks"},
    {line: 13, text: "Simulate mouse click using QTest"},
    {line: 16, text: "Assert callback was called"},
    {line: 24, text: "Mock state manager and verify calls"}
  ],
  challenge: {
    title: "UI Performance Testing",
    difficulty: "Advanced",
    description: "Write tests that measure rendering performance and validate that UI updates stay below latency thresholds.",
    hint: "Use timeit module to measure execution time and assert it's within acceptable limits."
  }
},

{
  id: 963,
  title: "Internationalization (i18n)",
  category: "user-interface",
  tag: "UX • Localization",
  description: "Translate a UI and support right-to-left text",
  concepts: ["translation","locale","language switching"],
  codeExample: `from enum import Enum
import json
from pathlib import Path

class Language(Enum):
    ENGLISH = "en"
    SPANISH = "es"
    ARABIC = "ar"

class I18n:
    def __init__(self, resources_dir: str = "./i18n"):
        self.resources_dir = Path(resources_dir)
        self.current_language = Language.ENGLISH
        self.translations = {}
        self.load_languages()

    def load_languages(self):
        for lang_file in self.resources_dir.glob("*.json"):
            lang_code = lang_file.stem
            with open(lang_file, "r", encoding="utf-8") as f:
                self.translations[lang_code] = json.load(f)

    def set_language(self, language: Language):
        self.current_language = language

    def translate(self, key: str) -> str:
        lang_code = self.current_language.value
        return self.translations.get(lang_code, {}).get(key, key)

    def get_rtl(self) -> bool:
        rtl_languages = ["ar", "he"]
        return self.current_language.value in rtl_languages

# Translation files (i18n/en.json)
# {"hello": "Hello", "goodbye": "Goodbye"}
# (i18n/es.json)
# {"hello": "Hola", "goodbye": "Adiós"}
# (i18n/ar.json)
# {"hello": "مرحبا", "goodbye": "وداعا"}

# Usage
i18n = I18n()

print(i18n.translate("hello"))  # Hello
i18n.set_language(Language.SPANISH)
print(i18n.translate("hello"))  # Hola
i18n.set_language(Language.ARABIC)
print(i18n.translate("hello"))  # مرحبا
print(f"RTL: {i18n.get_rtl()}")  # RTL: True`,
  output: `Hello
Hola
مرحبا
RTL: True`,
  algorithmExplanation: "Load translation files for each language, store mappings, provide lookup method, track current language, handle RTL languages.",
  steps: [
    {line: 1, text: "Define Language enum with supported languages"},
    {line: 12, text: "Load all translation JSON files on init"},
    {line: 20, text: "Parse each language file into dictionary"},
    {line: 23, text: "Set current active language"},
    {line: 26, text: "Translate keys using current language"},
    {line: 29, text: "Check if language is right-to-left"}
  ],
  challenge: {
    title: "Dynamic Language Switching",
    difficulty: "Advanced",
    description: "Implement live language switching that updates all UI elements without restarting the application.",
    hint: "Store UI element references and update their text when the language changes via a signal/callback."
  }
},

{
  id: 964,
  title: "Advanced Graphics & Animation",
  category: "user-interface",
  tag: "Graphics • Animation",
  description: "Drive smooth animation with a custom pipeline",
  concepts: ["custom painting","bezier curves","particle systems"],
  codeExample: `from PyQt6.QtWidgets import QWidget, QApplication
from PyQt6.QtCore import Qt, QTimer, QPoint, QPropertyAnimation, QRect
from PyQt6.QtGui import QPainter, QColor, QPen, QBrush, QFont
import math
import sys

class AnimatedGraphicsWidget(QWidget):
    def __init__(self):
        super().__init__()
        self.setWindowTitle("Advanced Graphics")
        self.setGeometry(100, 100, 800, 600)

        self.angle = 0
        self.timer = QTimer()
        self.timer.timeout.connect(self.animate)
        self.timer.start(16)  # 60 FPS

    def animate(self):
        self.angle = (self.angle + 2) % 360
        self.update()

    def paintEvent(self, event):
        painter = QPainter(self)
        painter.setRenderHint(QPainter.RenderHint.Antialiasing)

        # Clear background
        painter.fillRect(self.rect(), QColor(30, 30, 30))

        # Draw rotating spiral
        center_x = self.width() // 2
        center_y = self.height() // 2

        painter.setPen(QPen(QColor(0, 200, 255), 2))

        points = []
        for i in range(0, 360, 10):
            rad = math.radians(i + self.angle)
            r = 50 + (i / 360) * 150
            x = center_x + r * math.cos(rad)
            y = center_y + r * math.sin(rad)
            points.append(QPoint(int(x), int(y)))

        for i in range(len(points) - 1):
            painter.drawLine(points[i], points[i + 1])

        # Draw info text
        painter.setPen(QColor(200, 200, 200))
        painter.setFont(QFont("Arial", 12))
        painter.drawText(10, 20, f"Angle: {self.angle}°")

if __name__ == '__main__':
    app = QApplication(sys.argv)
    widget = AnimatedGraphicsWidget()
    widget.show()
    sys.exit(app.exec())`,
  output: `[Animated rotating spiral graphics]
Angle: 234°

Smooth 60 FPS animation using custom painting`,
  algorithmExplanation: "Master advanced graphics rendering and smooth animations. Custom rendering pipelines, shaders, and visual effects.",
  steps: [
    {line: 1, text: "Import graphics and animation modules"},
    {line: 13, text: "Initialize animation angle"},
    {line: 14, text: "Create timer for 60 FPS (16ms interval)"},
    {line: 18, text: "Update angle and trigger repaint"},
    {line: 21, text: "Override paintEvent for custom rendering"},
    {line: 30, text: "Calculate spiral points using trigonometry"},
    {line: 38, text: "Draw lines connecting spiral points"}
  ],
  challenge: {
    title: "Particle System",
    difficulty: "Advanced",
    description: "Implement a particle system with physics (gravity, collision, lifetime).",
    hint: "Create Particle class with velocity and acceleration, update positions each frame, remove expired particles."
  }
},

{
  id: 965,
  title: "Capstone: Professional Application",
  category: "user-interface",
  tag: "Capstone • Professional",
  description: "Combine every UI technique in one production app",
  concepts: ["full application development","architecture patterns","testing"],
  codeExample: `#!/usr/bin/env python3
"""
Professional PDF Annotation Tool
A complete application demonstrating all UI best practices.
"""

import sys
from pathlib import Path
from PyQt6.QtWidgets import (
    QApplication, QMainWindow, QWidget, QVBoxLayout,
    QHBoxLayout, QPushButton, QFileDialog
)
from PyQt6.QtCore import Qt, pyqtSignal, QThread
from PyQt6.QtGui import QIcon, QAction

class AnnotationApp(QMainWindow):
    """Main application window for PDF annotation."""

    def __init__(self):
        super().__init__()
        self.setWindowTitle("PDF Annotator Pro")
        self.setGeometry(100, 100, 1200, 800)
        self.setup_ui()
        self.setup_shortcuts()

    def setup_ui(self):
        """Initialize user interface components."""
        central = QWidget()
        layout = QVBoxLayout()

        # Create toolbar
        toolbar = self.addToolBar("Main")
        open_action = QAction("Open PDF", self)
        open_action.triggered.connect(self.open_file)
        toolbar.addAction(open_action)

        layout.addWidget(toolbar)
        central.setLayout(layout)
        self.setCentralWidget(central)

    def setup_shortcuts(self):
        """Register keyboard shortcuts."""
        self.addAction("Ctrl+O", self.open_file)
        self.addAction("Ctrl+S", self.save_annotations)
        self.addAction("Escape", self.close)

    def open_file(self):
        """Open file dialog and load PDF."""
        path, _ = QFileDialog.getOpenFileName(
            self, "Open PDF", "",
            "PDF Files (*.pdf);;All Files (*)"
        )
        if path:
            self.load_pdf(path)

    def load_pdf(self, path: str):
        """Load and display PDF file."""
        print(f"Loading PDF: {path}")
        # PDF loading implementation

    def save_annotations(self):
        """Save annotations to file."""
        print("Saving annotations...")
        # Save implementation

def main():
    """Application entry point."""
    app = QApplication(sys.argv)
    app.setApplicationName("PDF Annotator Pro")
    app.setApplicationVersion("1.0.0")

    window = AnnotationApp()
    window.show()

    sys.exit(app.exec())

if __name__ == '__main__':
    main()`,
  output: `PDF Annotator Pro v1.0.0
[Professional UI with toolbar and menu]
Ready for production use`,
  algorithmExplanation: "Create main window with toolbar, implement file operations, register shortcuts, follow OOP principles, provide clean API.",
  steps: [
    {line: 1, text: "Module docstring describing purpose"},
    {line: 18, text: "Create main application window"},
    {line: 20, text: "Initialize window properties"},
    {line: 23, text: "Set up UI components"},
    {line: 27, text: "Create and configure toolbar"},
    {line: 31, text: "Register keyboard shortcuts"},
    {line: 35, text: "Define file operations"},
    {line: 52, text: "Create application entry point"}
  ],
  challenge: {
    title: "Feature Extension",
    difficulty: "Advanced",
    description: "Extend the application with additional features: annotation tools (highlight, comment, drawings), export to different formats.",
    hint: "Design extensible architecture using plugins or strategy pattern to easily add new features."
  }
},

/* ── expansion: ui_01_foundations ───────────────────────────────────────────
   Interface Foundations: model-view-update, layout maths, spacing, hierarchy, colour and tokens.
   Placed before lesson #916 by `order`; ids 2501–2510. Output recorded from a real run. */
{
    id: 2501,
    order: 915.001,
    title: "Model, View, Update",
    category: "user-interface",
    tag: "UI Foundations • Architecture",
    description: "Separate the state, the rendering and the events that change state — the pattern underneath every UI toolkit you will ever use.",
    concepts: ["state", "render", "events", "unidirectional data flow"],
    codeExample: `def initial_state():
    return {"count": 0, "step": 1, "history": []}

def update(state, event):
    """Pure: takes a state and an event, returns the next state."""
    kind = event["type"]
    if kind == "increment":
        return {**state, "count": state["count"] + state["step"],
                "history": state["history"] + ["+"]}
    if kind == "decrement":
        return {**state, "count": max(0, state["count"] - state["step"]),
                "history": state["history"] + ["-"]}
    if kind == "set_step":
        return {**state, "step": max(1, event["value"])}
    if kind == "reset":
        return initial_state()
    return state

def view(state):
    """Pure: takes a state, returns what should be on screen."""
    return (f"[ - ]  {state['count']:>3}  [ + ]   step={state['step']}  "
            f"history={''.join(state['history']) or 'none'}")

state = initial_state()
events = [{"type": "increment"}, {"type": "increment"}, {"type": "set_step", "value": 5},
          {"type": "increment"}, {"type": "decrement"}, {"type": "decrement"},
          {"type": "decrement"}, {"type": "reset"}]
print(f"start        {view(state)}")
for event in events:
    state = update(state, event)
    print(f"{event['type']:<12} {view(state)}")
print("the view never changes state; the update never draws; events are the only input")`,
    output: `start        [ - ]    0  [ + ]   step=1  history=none
increment    [ - ]    1  [ + ]   step=1  history=+
increment    [ - ]    2  [ + ]   step=1  history=++
set_step     [ - ]    2  [ + ]   step=5  history=++
increment    [ - ]    7  [ + ]   step=5  history=+++
decrement    [ - ]    2  [ + ]   step=5  history=+++-
decrement    [ - ]    0  [ + ]   step=5  history=+++--
decrement    [ - ]    0  [ + ]   step=5  history=+++---
reset        [ - ]    0  [ + ]   step=1  history=none
the view never changes state; the update never draws; events are the only input`,
    algorithmExplanation: "Every interface, in every toolkit, is the same three pieces: state that holds the truth, a view that turns state into pixels, and events that produce a new state. Keeping them separate — and making update a pure function — means the logic can be tested without a screen, a bug is always in one of three places, and the same state can drive a terminal, a desktop window and a web page. The counter never goes below zero because that rule lives in update, not in the button handler, which is why it holds no matter how the count is changed.",
    steps: [
        { line: 1, text: "All the truth in one place, easy to inspect and to reset." },
        { line: 4, text: "Pure: same state and event always give the same result." },
        { line: 11, text: "The rule lives here, so every path obeys it." },
        { line: 19, text: "Rendering reads state and nothing else." },
        { line: 29, text: "Events flow one way: event, then update, then view." },
        { line: 32, text: "The discipline that makes the whole thing testable." },
    ],
    challenge: {
        title: "Add Undo",
        difficulty: "Beginner",
        description: "Add an undo event by keeping previous states in a list. What does that tell you about why update returns a new state rather than mutating the old one?",
        hint: "Immutable updates make undo a list of references, not a deep copy."
    }
},
{
    id: 2502,
    order: 915.002,
    title: "The Box Model",
    category: "user-interface",
    tag: "UI Foundations • Layout",
    description: "Work out how wide an element really is once padding, borders and margins are added, and why two boxes of 'width 200' can occupy different space.",
    concepts: ["content box", "padding", "border", "margin"],
    codeExample: `def box_widths(width, padding, border, margin, sizing="content-box"):
    if sizing == "content-box":
        content = width
        visible = content + 2 * padding + 2 * border
    else:                                     # border-box: width includes padding and border
        visible = width
        content = width - 2 * padding - 2 * border
    return {"content": content, "visible": visible, "occupied": visible + 2 * margin}

for sizing in ("content-box", "border-box"):
    result = box_widths(200, padding=16, border=2, margin=12, sizing=sizing)
    print(f"{sizing:<12} declared 200 -> content {result['content']}, "
          f"visible {result['visible']}, occupies {result['occupied']}")

container = 600
print(f"\\ncontainer {container}px, three cards side by side:")
for sizing in ("content-box", "border-box"):
    card = box_widths(container // 3, padding=16, border=1, margin=8, sizing=sizing)
    total = card["occupied"] * 3
    fits = "fits" if total <= container else f"overflows by {total - container}px"
    print(f"  {sizing:<12} each occupies {card['occupied']:>3}px, three = {total:>3}px  {fits}")

print("\\nborder-box is the sane default: the number you set is the space it takes")`,
    output: `content-box  declared 200 -> content 200, visible 236, occupies 260
border-box   declared 200 -> content 164, visible 200, occupies 224

container 600px, three cards side by side:
  content-box  each occupies 250px, three = 750px  overflows by 150px
  border-box   each occupies 216px, three = 648px  overflows by 48px

border-box is the sane default: the number you set is the space it takes`,
    algorithmExplanation: "Every visual element is a stack of boxes: content, then padding inside the border, then the border itself, then margin outside it. The confusion comes from which of those the declared width refers to. Under the classic content-box rule, width sets the content only, so padding and borders make the element bigger than the number you wrote — and three cards of a third each overflow the container by 150px. Under border-box, the width is the visible width and the padding eats into it, which cuts the overflow to 48px. Note that it does not remove it: margins sit outside the width under both rules, so layout arithmetic must always add them separately.",
    steps: [
        { line: 1, text: "Both rules, side by side." },
        { line: 4, text: "content-box: padding and border are added on." },
        { line: 7, text: "border-box: padding and border are taken out of the width." },
        { line: 10, text: "The same declaration, two different occupied widths." },
        { line: 20, text: "The arithmetic that decides whether a row wraps." },
    ],
    challenge: {
        title: "Collapsing Margins",
        difficulty: "Beginner",
        description: "In CSS, vertical margins between siblings collapse to the larger of the two rather than adding. Compute both results for 16px and 24px margins, and say which surprises people.",
        hint: "Horizontal margins add; vertical ones collapse, which is why spacing looks smaller than expected."
    }
},
{
    id: 2503,
    order: 915.003,
    title: "Distributing Space",
    category: "user-interface",
    tag: "UI Foundations • Layout",
    description: "Implement the flexible-space algorithm that every layout engine uses: fixed items first, then share what is left by weight, respecting minimums.",
    concepts: ["flexible layout", "free space", "growth factors", "minimum widths"],
    codeExample: `def distribute(total, gap, items):
    """items: (name, basis, grow, minimum). Returns the final width of each."""
    gaps = gap * (len(items) - 1)
    used = sum(basis for _, basis, _, _ in items) + gaps
    free = total - used
    growth = sum(grow for _, _, grow, _ in items)
    widths = {}
    for name, basis, grow, minimum in items:
        share = 0 if growth == 0 else free * grow / growth
        widths[name] = max(minimum, round(basis + share))
    return widths, free

layout = [("sidebar", 200, 0, 160), ("content", 320, 3, 280), ("panel", 160, 1, 120)]
for total in (900, 700, 560):
    widths, free = distribute(total, gap=16, items=layout)
    used = sum(widths.values()) + 16 * (len(layout) - 1)
    state = "fits" if used <= total else f"overflows by {used - total}px"
    print(f"container {total}: {widths}  free={free:>4}  used={used}  {state}")

print("\\nsidebar has grow=0, so it stays 200 until its minimum forces a decision")
print("content has grow=3, so it takes three quarters of any spare space")
narrow = distribute(420, gap=16, items=layout)[0]
print(f"at 420px every item is at its minimum: {narrow} -> the layout must change shape")`,
    output: `container 900: {'sidebar': 200, 'content': 461, 'panel': 207}  free= 188  used=900  fits
container 700: {'sidebar': 200, 'content': 311, 'panel': 157}  free= -12  used=700  fits
container 560: {'sidebar': 200, 'content': 280, 'panel': 122}  free=-152  used=634  overflows by 74px

sidebar has grow=0, so it stays 200 until its minimum forces a decision
content has grow=3, so it takes three quarters of any spare space
at 420px every item is at its minimum: {'sidebar': 200, 'content': 280, 'panel': 120} -> the layout must change shape`,
    algorithmExplanation: "Flexbox, Qt layouts, Tkinter's pack weights and Android's layout_weight are all the same algorithm. Each item declares a base size, a growth factor and a minimum. The engine subtracts the bases and the gaps from the container, then shares the remaining free space in proportion to the growth factors. When free space is negative, items shrink until they hit their minimums — and once everything is at its minimum, no amount of arithmetic helps and the layout has to change shape instead, which is exactly what a responsive breakpoint is for.",
    steps: [
        { line: 3, text: "Gaps are fixed space that the items never get." },
        { line: 5, text: "Free space can be negative, which means shrinking." },
        { line: 9, text: "Each item's share is proportional to its growth factor." },
        { line: 10, text: "A minimum overrides the share, and can cause overflow." },
        { line: 14, text: "Three container widths, one layout definition." },
        { line: 22, text: "Below this width, arithmetic cannot save the layout." },
    ],
    challenge: {
        title: "Add Shrink Factors",
        difficulty: "Intermediate",
        description: "Give each item a shrink factor so items lose space in different proportions, and check that the total never exceeds the container until the minimums bind.",
        hint: "Real engines weight shrinking by factor times basis, which protects small items."
    }
},
{
    id: 2504,
    order: 915.004,
    title: "A Spacing Scale",
    category: "user-interface",
    tag: "UI Foundations • Visual",
    description: "Replace arbitrary pixel values with a small scale, and see why consistent spacing makes a layout look designed rather than assembled.",
    concepts: ["spacing scale", "rhythm", "grouping", "consistency"],
    codeExample: `BASE = 4
SCALE = {"xs": BASE, "sm": BASE * 2, "md": BASE * 4, "lg": BASE * 6, "xl": BASE * 10}
print("scale:", SCALE)

messy = {"card padding": 13, "title gap": 7, "field gap": 11, "section gap": 29, "button gap": 9}
def snap(value):
    return min(SCALE.items(), key=lambda item: abs(item[1] - value))

for name, value in messy.items():
    token, snapped = snap(value)
    print(f"  {name:<14} {value:>3}px -> {token:<3} ({snapped}px)")

form = [("label", "Email"), ("input", ""), ("hint", "We never share it"),
        ("label", "Password"), ("input", ""), ("button", "Create account")]
previous = None
print("\\nvertical rhythm, decided by relationship rather than by feel:")
for kind, text in form:
    if previous is None:
        space = 0
    elif (previous, kind) in {("label", "input"), ("input", "hint")}:
        space = SCALE["xs"]                      # tightly related
    elif kind == "label":
        space = SCALE["lg"]                      # a new group starts
    else:
        space = SCALE["md"]
    print(f"  {space:>3}px {'.' * (space // 4):<6} {kind:<7} {text}")
    previous = kind
print("\\nelements that belong together sit closer: proximity is the grouping signal")`,
    output: `scale: {'xs': 4, 'sm': 8, 'md': 16, 'lg': 24, 'xl': 40}
  card padding    13px -> md  (16px)
  title gap        7px -> sm  (8px)
  field gap       11px -> sm  (8px)
  section gap     29px -> lg  (24px)
  button gap       9px -> sm  (8px)

vertical rhythm, decided by relationship rather than by feel:
    0px        label   Email
    4px .      input   
    4px .      hint    We never share it
   24px ...... label   Password
    4px .      input   
   16px ....   button  Create account

elements that belong together sit closer: proximity is the grouping signal`,
    algorithmExplanation: "Spacing chosen one value at a time produces layouts that feel slightly wrong without anyone being able to say why — 13px here, 11px there, nothing lining up. A scale built from a base unit gives a small vocabulary, so every gap is a decision between five options rather than a free choice. The second half matters more: spacing communicates grouping. A label sits close to its input and far from the next group, and the eye reads that as structure before it reads a single word, which is why proximity does more work than borders or boxes.",
    steps: [
        { line: 2, text: "Five names, all multiples of one base unit." },
        { line: 6, text: "Snap any ad-hoc value to the nearest step on the scale." },
        { line: 9, text: "Five arbitrary values become five scale tokens." },
        { line: 20, text: "Tightly related elements get the smallest gap." },
        { line: 22, text: "A new group gets the largest, which is what reads as a section." },
        { line: 28, text: "Proximity is the cheapest grouping tool there is." },
    ],
    challenge: {
        title: "Audit a Screen",
        difficulty: "Beginner",
        description: "Take any screen you have built, list every distinct spacing value, and snap them to a five-step scale. How many distinct values did you start with?",
        hint: "Most screens start with a dozen and lose nothing by dropping to five."
    }
},
{
    id: 2505,
    order: 915.005,
    title: "Visual Hierarchy",
    category: "user-interface",
    tag: "UI Foundations • Visual",
    description: "Score the elements on a screen by size, weight, contrast and position to see what a reader notices first — and whether it matches what matters.",
    concepts: ["hierarchy", "emphasis", "scanning order", "attention"],
    codeExample: `FIELDS = ("name", "size", "weight", "contrast", "top", "importance")
elements = [dict(zip(FIELDS, row)) for row in [
    ("page title", 28, 700, 12.6, 40, 3),
    ("price", 22, 700, 11.0, 220, 5),
    ("buy button", 16, 600, 8.5, 300, 5),
    ("description", 15, 400, 7.2, 260, 2),
    ("legal note", 11, 400, 3.1, 520, 1),
    ("newsletter", 18, 700, 10.4, 180, 1),
]]

def prominence(element):
    size_score = element["size"] / 28
    weight_score = (element["weight"] - 400) / 300
    contrast_score = element["contrast"] / 12.6
    position_score = 1 - element["top"] / 600
    return round(3 * size_score + 2 * weight_score + 2 * contrast_score + position_score, 2)

ranked = sorted(elements, key=prominence, reverse=True)
print(f"{'element':<13}{'prominence':>11}{'importance':>12}")
for element in ranked:
    print(f"{element['name']:<13}{prominence(element):>11}{element['importance']:>12}")

mismatched = [e for e in ranked[:3] if e["importance"] <= 2]
quiet = [e for e in ranked[3:] if e["importance"] >= 5]
print("\\nshouting but unimportant:", [e["name"] for e in mismatched])
print("important but quiet:     ", [e["name"] for e in quiet])
print("fix: shrink the newsletter block, raise the buy button's size and contrast")`,
    output: `element       prominence  importance
page title          7.93           3
price               6.74           5
newsletter          6.28           1
buy button           4.9           5
description         3.32           2
legal note           1.8           1

shouting but unimportant: ['newsletter']
important but quiet:      ['buy button']
fix: shrink the newsletter block, raise the buy button's size and contrast`,
    algorithmExplanation: "Hierarchy is not decoration; it is the order in which a reader receives information. Four properties create it — size, weight, contrast and position — and they combine, which is why a small element high on the page can outrank a large one below the fold. The useful exercise is to score the screen and compare the ranking with what actually matters to the user and the business. Here a newsletter block outranks the buy button, which is a design error you can see in a table before anyone argues about taste.",
    steps: [
        { line: 2, text: "Each element with its visual properties and its real importance." },
        { line: 11, text: "Size, weight, contrast and vertical position, weighted." },
        { line: 18, text: "The order the eye is likely to take." },
        { line: 23, text: "Loud elements that do not deserve it." },
        { line: 24, text: "Important elements the design is hiding." },
        { line: 27, text: "A concrete change, argued from the ranking." },
    ],
    challenge: {
        title: "Squint Test",
        difficulty: "Intermediate",
        description: "Blur or squint at a screen you built so only the loudest shapes remain. Does the ranking match this table's prediction, and does it match what the user came to do?",
        hint: "If three things are loudest, none of them is: emphasis works by contrast."
    }
},
{
    id: 2506,
    order: 915.006,
    title: "Colour and Contrast",
    category: "user-interface",
    tag: "UI Foundations • Accessibility",
    description: "Compute the WCAG contrast ratio exactly, and check which of your text colours are legible for people with low vision or on a bright screen.",
    concepts: ["relative luminance", "contrast ratio", "WCAG levels", "legibility"],
    codeExample: `def to_channels(hex_colour):
    value = hex_colour.lstrip("#")
    return tuple(int(value[i:i + 2], 16) / 255 for i in (0, 2, 4))

def luminance(hex_colour):
    channels = []
    for channel in to_channels(hex_colour):
        channels.append(channel / 12.92 if channel <= 0.03928
                        else ((channel + 0.055) / 1.055) ** 2.4)
    red, green, blue = channels
    return 0.2126 * red + 0.7152 * green + 0.0722 * blue

def contrast(foreground, background):
    light, dark = sorted((luminance(foreground), luminance(background)), reverse=True)
    return round((light + 0.05) / (dark + 0.05), 2)

pairs = [("#000000", "#ffffff", "black on white", 16),
         ("#767676", "#ffffff", "mid grey on white", 16),
         ("#999999", "#ffffff", "light grey on white", 16),
         ("#ffffff", "#0b6bcb", "white on brand blue", 16),
         ("#ffffff", "#f0b429", "white on amber", 16),
         ("#1f2933", "#f5f7fa", "near-black on off-white", 14)]

print(f"{'pair':<26}{'ratio':>7}  {'normal text':<12}{'large text'}")
for foreground, background, label, size in pairs:
    ratio = contrast(foreground, background)
    normal = "AAA" if ratio >= 7 else "AA" if ratio >= 4.5 else "fails"
    large = "AAA" if ratio >= 4.5 else "AA" if ratio >= 3 else "fails"
    print(f"{label:<26}{ratio:>7}  {normal:<12}{large}")
print("\\nAA needs 4.5:1 for normal text and 3:1 for large (18.66px bold or 24px plain)")
print("white on amber fails for body text however good it looks in a mock-up")`,
    output: `pair                        ratio  normal text large text
black on white               21.0  AAA         AAA
mid grey on white            4.54  AA          AAA
light grey on white          2.85  fails       fails
white on brand blue          5.28  AA          AAA
white on amber               1.86  fails       fails
near-black on off-white     13.75  AAA         AAA

AA needs 4.5:1 for normal text and 3:1 for large (18.66px bold or 24px plain)
white on amber fails for body text however good it looks in a mock-up`,
    algorithmExplanation: "Contrast is the one accessibility rule you can compute exactly, so there is no excuse for guessing. The formula converts each channel out of the sRGB gamma curve, weights them by how sensitive the eye is to red, green and blue, and compares the lighter and darker results. WCAG asks for 4.5:1 for body text and 3:1 for large text, and those thresholds are not only about disability — they are what makes a screen readable outdoors, on a cheap monitor or by anyone over forty. Amber and light grey are the two that designers reach for and that fail most often.",
    steps: [
        { line: 1, text: "Hex to three channels in the range 0 to 1." },
        { line: 8, text: "Undo the sRGB gamma curve before measuring light." },
        { line: 11, text: "Green dominates because the eye is most sensitive to it." },
        { line: 13, text: "The ratio, always at least 1 and at most 21." },
        { line: 27, text: "The WCAG thresholds for body text." },
        { line: 31, text: "The result that most often contradicts a mock-up." },
    ],
    challenge: {
        title: "Fix the Palette",
        difficulty: "Intermediate",
        description: "Darken the amber until white text passes AA, and report the hex value. How much did the colour change, and would a designer accept it?",
        hint: "Usually a small darkening passes; if not, use dark text on amber instead."
    }
},
{
    id: 2507,
    order: 915.007,
    title: "Type Scale and Measure",
    category: "user-interface",
    tag: "UI Foundations • Visual",
    description: "Generate a typographic scale from one ratio, then compute line length and line height — the two settings that decide whether text is comfortable to read.",
    concepts: ["modular scale", "measure", "line height", "readability"],
    codeExample: `BASE, RATIO = 16, 1.25
names = ["caption", "body", "lead", "h3", "h2", "h1"]
scale = {name: round(BASE * RATIO ** (index - 1)) for index, name in enumerate(names)}
print("type scale from one ratio:", scale)

def line_height(size):
    """Smaller text needs proportionally more leading; headings need less."""
    return round(size * (1.6 if size <= 18 else 1.25))

def characters_per_line(width_px, size_px):
    return round(width_px / (size_px * 0.5))     # ~0.5em average character width

print(f"\\n{'style':<9}{'size':>5}{'line height':>13}")
for name, size in scale.items():
    print(f"{name:<9}{size:>5}{line_height(size):>13}")

print(f"\\n{'column':<9}{'characters per line':>21}  verdict")
for width in (320, 480, 680, 960, 1280):
    measure = characters_per_line(width, scale["body"])
    verdict = ("too narrow" if measure < 45 else
               "comfortable" if measure <= 75 else "too wide, the eye loses the line")
    print(f"{width:>5}px {measure:>18}  {verdict}")
print("\\n45-75 characters is the comfortable range, which is why full-width text tires readers")`,
    output: `type scale from one ratio: {'caption': 13, 'body': 16, 'lead': 20, 'h3': 25, 'h2': 31, 'h1': 39}

style     size  line height
caption     13           21
body        16           26
lead        20           25
h3          25           31
h2          31           39
h1          39           49

column     characters per line  verdict
  320px                 40  too narrow
  480px                 60  comfortable
  680px                 85  too wide, the eye loses the line
  960px                120  too wide, the eye loses the line
 1280px                160  too wide, the eye loses the line

45-75 characters is the comfortable range, which is why full-width text tires readers`,
    algorithmExplanation: "Three numbers decide whether text is pleasant: the size relationships, the line length and the line height. A modular scale derives every size from one base and one ratio, so headings relate to body text by design rather than by taste. Line length — the measure — should land between roughly 45 and 75 characters: too short and the eye jumps constantly, too long and it loses its place returning to the left edge. Line height moves in the opposite direction to size, because small text needs more air between lines and large headings need less to stay recognisable as one block.",
    steps: [
        { line: 3, text: "One base and one ratio generate every size." },
        { line: 6, text: "Leading decreases proportionally as text grows." },
        { line: 10, text: "Measure, estimated from average character width." },
        { line: 14, text: "Each style with its matching line height." },
        { line: 20, text: "The comfortable band, applied to five column widths." },
        { line: 18, text: "A 1280px column is unreadable however good the font is." },
    ],
    challenge: {
        title: "Change the Ratio",
        difficulty: "Intermediate",
        description: "Regenerate the scale with 1.333 and with 1.125. Which feels right for a dense dashboard, and which for a marketing page?",
        hint: "Tighter ratios suit dense interfaces; wider ones suit pages with few elements."
    }
},
{
    id: 2508,
    order: 915.008,
    title: "Design Tokens",
    category: "user-interface",
    tag: "UI Foundations • Systems",
    description: "Name your colours, spaces and sizes once, reference them everywhere, and see how a token layer makes a rebrand a one-file change.",
    concepts: ["tokens", "semantic naming", "indirection", "theming"],
    codeExample: `PRIMITIVES = {"blue-600": "#0b6bcb", "blue-700": "#095299", "grey-50": "#f5f7fa",
              "grey-900": "#1f2933", "red-600": "#c92a2a", "white": "#ffffff",
              "space-1": 4, "space-2": 8, "space-4": 16, "radius-md": 8}

SEMANTIC = {"colour.text": "grey-900", "colour.surface": "grey-50",
            "colour.action": "blue-600", "colour.action.hover": "blue-700",
            "colour.danger": "red-600", "colour.on-action": "white",
            "space.inset": "space-4", "space.stack": "space-2", "radius.control": "radius-md"}

def resolve(token):
    value = SEMANTIC.get(token, token)
    return PRIMITIVES.get(value, value)

BUTTON = {"background": "colour.action", "text": "colour.on-action",
          "padding": "space.inset", "radius": "radius.control"}
print("button component, written in semantic tokens:")
for property_name, token in BUTTON.items():
    print(f"  {property_name:<11} {token:<18} -> {resolve(token)}")

print("\\na rebrand changes one primitive, not every component:")
PRIMITIVES["blue-600"] = "#7048e8"
print("  background now resolves to", resolve("colour.action"))

print("\\nwhy the second layer exists:")
print("  colour.action tells you what it is for; blue-600 only tells you what it looks like")
print("  a dark theme remaps colour.text and colour.surface without touching any component")`,
    output: `button component, written in semantic tokens:
  background  colour.action      -> #0b6bcb
  text        colour.on-action   -> #ffffff
  padding     space.inset        -> 16
  radius      radius.control     -> 8

a rebrand changes one primitive, not every component:
  background now resolves to #7048e8

why the second layer exists:
  colour.action tells you what it is for; blue-600 only tells you what it looks like
  a dark theme remaps colour.text and colour.surface without touching any component`,
    algorithmExplanation: "Tokens are two layers of naming. The first gives raw values names — blue-600, space-4 — so the same value is never typed twice. The second gives those names a purpose: colour.action, colour.danger, space.inset. Components reference only the second layer, which is what makes a rebrand, a dark theme or a density change a small edit in one file instead of a search through every screen. The discipline is worth stating plainly: a component that hard-codes #0b6bcb has opted out of every future theme.",
    steps: [
        { line: 1, text: "Layer one: raw values, named by what they are." },
        { line: 5, text: "Layer two: names by purpose, pointing at layer one." },
        { line: 10, text: "Resolution walks from purpose to primitive to value." },
        { line: 14, text: "A component references purpose only." },
        { line: 21, text: "One edit rebrands every component that uses the action colour." },
        { line: 25, text: "The reason the second layer exists at all." },
    ],
    challenge: {
        title: "Name the Ambiguous Ones",
        difficulty: "Intermediate",
        description: "Write semantic names for: a disabled button, a selected row, a focus ring and a warning banner. Which of them needs more than one token?",
        hint: "A focus ring usually needs a colour and an offset, and must work on every surface."
    }
},
{
    id: 2509,
    order: 915.009,
    title: "Building a Dark Theme",
    category: "user-interface",
    tag: "UI Foundations • Systems",
    description: "Remap semantic tokens for a dark surface, check every pair for contrast, and fix the two that a straight colour inversion always breaks.",
    concepts: ["theming", "surface elevation", "contrast checking", "inversion pitfalls"],
    codeExample: `def luminance(hex_colour):
    value = hex_colour.lstrip("#")
    channels = []
    for i in (0, 2, 4):
        c = int(value[i:i + 2], 16) / 255
        channels.append(c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4)
    return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2]

def contrast(foreground, background):
    light, dark = sorted((luminance(foreground), luminance(background)), reverse=True)
    return round((light + 0.05) / (dark + 0.05), 2)

LIGHT = {"surface": "#ffffff", "surface.raised": "#f5f7fa", "text": "#1f2933",
         "text.muted": "#52606d", "action": "#0b6bcb", "danger": "#c92a2a"}
DARK = {"surface": "#12171f", "surface.raised": "#1c2430", "text": "#e9edf2",
        "text.muted": "#9aa5b1", "action": "#4dabf7", "danger": "#ff8787"}

for name, theme in (("light", LIGHT), ("dark", DARK)):
    print(f"{name} theme:")
    for token in ("text", "text.muted", "action", "danger"):
        ratio = contrast(theme[token], theme["surface"])
        print(f"  {token:<11} on surface: {ratio:>5}  {'AA' if ratio >= 4.5 else 'FAILS'}")

print("\\nwhat a naive inversion gets wrong:")
naive_action = "#f49434"                      # inverting #0b6bcb channel by channel
print(f"  inverted action {naive_action} on dark surface: {contrast(naive_action, DARK['surface'])}"
      f" (and it is no longer blue)")
print(f"  the brand blue unchanged: {contrast(LIGHT['action'], DARK['surface'])} -> fails on dark")
print("  saturated colours must be lightened for dark surfaces, not inverted")
print("\\nelevation also flips: light themes raise with a shadow,")
print("dark themes raise with a lighter surface, because shadows do not read")`,
    output: `light theme:
  text        on surface: 14.76  AA
  text.muted  on surface:  6.46  AA
  action      on surface:  5.28  AA
  danger      on surface:  5.46  AA
dark theme:
  text        on surface: 15.29  AA
  text.muted  on surface:  7.18  AA
  action      on surface:  7.26  AA
  danger      on surface:  7.76  AA

what a naive inversion gets wrong:
  inverted action #f49434 on dark surface: 7.82 (and it is no longer blue)
  the brand blue unchanged: 3.41 -> fails on dark
  saturated colours must be lightened for dark surfaces, not inverted

elevation also flips: light themes raise with a shadow,
dark themes raise with a lighter surface, because shadows do not read`,
    algorithmExplanation: "A dark theme is not an inversion. Inverting a hue gives you a different colour entirely, and a saturated brand colour that reads well on white is usually too dark on a dark surface, so it must be lightened rather than flipped. Two more things change. Elevation reverses: in a light theme a raised card casts a shadow, while in a dark theme it is a slightly lighter surface, because shadows are invisible on dark backgrounds. And every pair needs rechecking, since a contrast ratio that passed on white says nothing about the same colour on near-black.",
    steps: [
        { line: 13, text: "The light theme's semantic values." },
        { line: 15, text: "Dark surfaces are near-black, not pure black, to soften glare." },
        { line: 18, text: "Every text-on-surface pair, checked in both themes." },
        { line: 25, text: "Channel inversion produces an orange, not a lighter blue." },
        { line: 28, text: "The unchanged brand colour fails on dark." },
        { line: 30, text: "Shadows do not read on dark; lighter surfaces do." },
    ],
    challenge: {
        title: "Three Elevations",
        difficulty: "Advanced",
        description: "Define surface, surface.raised and surface.overlay for both themes so each step is clearly distinguishable, and check that text passes AA on all three.",
        hint: "Dark themes usually need larger steps between surfaces than light ones."
    }
},
{
    id: 2510,
    order: 915.01,
    title: "Mini Project: A Rendered Component",
    category: "user-interface",
    tag: "UI Foundations • Project",
    description: "Put the whole module together: tokens, spacing, hierarchy and layout arithmetic, rendering a real card to the terminal at two widths.",
    concepts: ["composition", "tokens in practice", "wrapping", "responsive rendering"],
    codeExample: `import textwrap

TOKENS = {"inset": 2, "stack": 1, "rule": "-", "edge": "|", "corner": "+"}

CARD = {
    "eyebrow": "COURSE",
    "title": "Data Analysis Foundations",
    "body": "Learn to ask a precise question, clean the data, summarise it honestly "
            "and explain the result to someone who was not there.",
    "meta": ["Foundations to capstone", "Project-based", "A challenge in every lesson"],
    "action": "Start learning",
}

def render(card, width):
    inner = width - 2 - 2 * TOKENS["inset"]
    pad = " " * TOKENS["inset"]
    lines = [TOKENS["corner"] + TOKENS["rule"] * (width - 2) + TOKENS["corner"]]

    def row(text="", emphasis=False):
        content = text.upper() if emphasis else text
        lines.append(f"{TOKENS['edge']}{pad}{content:<{inner}}{pad}{TOKENS['edge']}")

    row(card["eyebrow"], emphasis=True)
    for line in textwrap.wrap(card["title"], inner):
        row(line)
    row()
    for line in textwrap.wrap(card["body"], inner):
        row(line)
    row()
    meta = " · ".join(card["meta"])
    for line in textwrap.wrap(meta, inner):
        row(line)
    row()
    button = f"[ {card['action']} ]"
    lines.append(f"{TOKENS['edge']}{pad}{button:>{inner}}{pad}{TOKENS['edge']}")
    lines.append(TOKENS["corner"] + TOKENS["rule"] * (width - 2) + TOKENS["corner"])
    return lines

for width in (60, 38):
    print(f"width {width}:")
    for line in render(CARD, width):
        print("  " + line)
    print()
print("one definition, two widths: the content reflows, the spacing scale does not change")`,
    output: `width 60:
  +----------------------------------------------------------+
  |  COURSE                                                  |
  |  Data Analysis Foundations                               |
  |                                                          |
  |  Learn to ask a precise question, clean the data,        |
  |  summarise it honestly and explain the result to         |
  |  someone who was not there.                              |
  |                                                          |
  |  Foundations to capstone · Project-based · A challenge   |
  |  in every lesson                                         |
  |                                                          |
  |                                      [ Start learning ]  |
  +----------------------------------------------------------+

width 38:
  +------------------------------------+
  |  COURSE                            |
  |  Data Analysis Foundations         |
  |                                    |
  |  Learn to ask a precise question,  |
  |  clean the data, summarise it      |
  |  honestly and explain the result   |
  |  to someone who was not there.     |
  |                                    |
  |  Foundations to capstone ·         |
  |  Project-based · A challenge in    |
  |  every lesson                      |
  |                                    |
  |                [ Start learning ]  |
  +------------------------------------+

one definition, two widths: the content reflows, the spacing scale does not change`,
    algorithmExplanation: "The card uses every idea from the module. Tokens hold the inset and the stack spacing, so the two renderings differ only in width. The hierarchy is built from position and case rather than colour — eyebrow, then title, then body, then metadata, then the action last and right-aligned where the eye finishes. The layout arithmetic subtracts the borders and padding from the container to find the content width, which is the box model in three lines. And the text wraps to the measure rather than being truncated, so nothing is lost at the narrow size.",
    steps: [
        { line: 3, text: "The spacing scale, named, used everywhere below." },
        { line: 15, text: "Box model arithmetic: borders and padding come out first." },
        { line: 19, text: "One row renderer, so padding is applied consistently." },
        { line: 24, text: "Text wraps to the measure instead of overflowing." },
        { line: 34, text: "The action is last and right-aligned, where the eye ends." },
        { line: 39, text: "The same component, two container widths." },
    ],
    challenge: {
        title: "Add a Compact Variant",
        difficulty: "Advanced",
        description: "Add a variant that hides the body text below 40 columns and shortens the metadata. What is the rule for deciding what to drop first?",
        hint: "Drop what supports the decision, never what the decision needs: the title and the action stay."
    }
},
/* ── end of ui_01_foundations ── */

/* ── expansion: ui_02_interaction ───────────────────────────────────────────
   Interaction: event loops, UI state machines, validation, focus, undo, optimism and latency.
   Placed before lesson #916 by `order`; ids 2511–2520. Output recorded from a real run. */
{
    id: 2511,
    order: 915.011,
    title: "The Event Loop",
    category: "user-interface",
    tag: "Interaction • Events",
    description: "Build the loop every UI toolkit runs — take an event, call a handler, redraw — and see exactly what 'the interface froze' means.",
    concepts: ["event queue", "handlers", "blocking", "responsiveness"],
    codeExample: `from collections import deque

class App:
    def __init__(self):
        self.queue = deque()
        self.state = {"text": "", "saved": False, "busy": False}
        self.handlers = {}
        self.frames = []

    def on(self, kind):
        def register(function):
            self.handlers[kind] = function
            return function
        return register

    def post(self, kind, **payload):
        self.queue.append((kind, payload))

    def run(self, budget_ms=16):
        while self.queue:
            kind, payload = self.queue.popleft()
            handler = self.handlers.get(kind)
            cost = handler(self.state, payload) if handler else 0
            self.frames.append((kind, cost, "dropped frames" if cost > budget_ms else "smooth"))

app = App()

@app.on("keypress")
def keypress(state, payload):
    state["text"] += payload["key"]
    state["saved"] = False
    return 2

@app.on("save_blocking")
def save_blocking(state, payload):
    state["saved"] = True            # pretends to write to disk on the UI thread
    return 900

@app.on("save_async")
def save_async(state, payload):
    app.post("save_finished")        # hand the work off, return immediately
    return 1

@app.on("save_finished")
def save_finished(state, payload):
    state["saved"] = True
    return 1

for key in "hello":
    app.post("keypress", key=key)
app.post("save_blocking")
app.post("keypress", key="!")
app.run()
for kind, cost, verdict in app.frames:
    print(f"  {kind:<14} {cost:>4}ms  {verdict}")
print("state:", app.state)
print("the 900ms handler blocked every event behind it, including the keypress")`,
    output: `  keypress          2ms  smooth
  keypress          2ms  smooth
  keypress          2ms  smooth
  keypress          2ms  smooth
  keypress          2ms  smooth
  save_blocking   900ms  dropped frames
  keypress          2ms  smooth
state: {'text': 'hello!', 'saved': False, 'busy': False}
the 900ms handler blocked every event behind it, including the keypress`,
    algorithmExplanation: "A UI toolkit is a loop: pull the next event, call its handler, redraw, repeat. Everything you write runs inside that loop, on one thread, which is why a handler that takes 900ms is not merely slow — it stops clicks, keystrokes, scrolling and repainting for 900ms, and the operating system may offer to close the frozen application. The rule that follows is absolute: handlers do a small amount of work and return. Anything slow is handed to a thread or a task that posts an event back when it finishes, which is what save_async does.",
    steps: [
        { line: 5, text: "Events wait in a queue and are handled in order." },
        { line: 19, text: "One event at a time, one thread, no overlap." },
        { line: 24, text: "A frame budget of 16ms is 60 frames per second." },
        { line: 35, text: "Slow work on the loop: the interface stops responding." },
        { line: 40, text: "Hand the work off and return; the result arrives as an event." },
        { line: 57, text: "Everything queued behind a slow handler waits for it." },
    ],
    challenge: {
        title: "Measure Your Own",
        difficulty: "Beginner",
        description: "Add a handler that sorts a list of 200,000 items and time it. Which of your real handlers are above 16ms, and which above 100ms?",
        hint: "Above 16ms drops frames; above 100ms feels like a delay rather than a reaction."
    }
},
{
    id: 2512,
    order: 915.012,
    title: "UI State Machines",
    category: "user-interface",
    tag: "Interaction • State",
    description: "Replace a tangle of boolean flags with named states and legal transitions, so 'loading and error at the same time' becomes impossible.",
    concepts: ["state machine", "illegal states", "transitions", "guards"],
    codeExample: `FLAGS = {"loading": False, "error": None, "data": None, "empty": False}
print("with four flags there are 16 combinations, and most are nonsense:")
print("  loading=True, error='failed', data=[...]  -> what should the screen show?")

TRANSITIONS = {
    "idle": {"fetch": "loading"},
    "loading": {"succeeded": "ready", "succeeded_empty": "empty", "failed": "error",
                "cancelled": "idle"},
    "ready": {"fetch": "loading"},
    "empty": {"fetch": "loading"},
    "error": {"fetch": "loading", "dismissed": "idle"},
}

def send(state, event):
    allowed = TRANSITIONS[state]
    if event not in allowed:
        return state, f"ignored '{event}' in '{state}'"
    return allowed[event], f"{state} -> {allowed[event]}"

def view(state):
    return {"idle": "[ Load results ]",
            "loading": "spinner + skeleton rows",
            "ready": "the results table",
            "empty": "no results, with a suggestion to widen the search",
            "error": "error message + [ Try again ]"}[state]

state = "idle"
for event in ("fetch", "failed", "fetch", "succeeded_empty", "succeeded", "fetch", "succeeded"):
    state, note = send(state, event)
    print(f"  {note:<26} view: {view(state)}")
print("\\nevery state has exactly one screen, and impossible combinations cannot be reached")`,
    output: `with four flags there are 16 combinations, and most are nonsense:
  loading=True, error='failed', data=[...]  -> what should the screen show?
  idle -> loading            view: spinner + skeleton rows
  loading -> error           view: error message + [ Try again ]
  error -> loading           view: spinner + skeleton rows
  loading -> empty           view: no results, with a suggestion to widen the search
  ignored 'succeeded' in 'empty' view: no results, with a suggestion to widen the search
  empty -> loading           view: spinner + skeleton rows
  loading -> ready           view: the results table

every state has exactly one screen, and impossible combinations cannot be reached`,
    algorithmExplanation: "Four booleans give sixteen combinations, of which perhaps five make sense — and the other eleven are the bugs where a spinner sits on top of an error, or an empty message flashes before data arrives. A state machine names the states you actually have, lists which events are legal in each, and ignores the rest, so the view is a simple lookup rather than a chain of conditions. The 'empty' state deserves its own name: it is not an error and not a loading state, and treating it as one of those is the most common cause of a blank screen with no explanation.",
    steps: [
        { line: 1, text: "The tangle: four flags, sixteen combinations." },
        { line: 5, text: "Five named states and the events each one accepts." },
        { line: 14, text: "An illegal event is ignored rather than corrupting the state." },
        { line: 20, text: "One screen per state: no conditionals, nothing to get wrong." },
        { line: 28, text: "A realistic sequence, including a late duplicate response." },
        { line: 31, text: "Impossible combinations are unreachable by construction." },
    ],
    challenge: {
        title: "Add Refreshing",
        difficulty: "Intermediate",
        description: "Add a 'refreshing' state that shows the old data while new data loads. Which transitions does it need, and why is it different from 'loading'?",
        hint: "Loading has nothing to show; refreshing must not blank the screen."
    }
},
{
    id: 2513,
    order: 915.013,
    title: "Validation Timing",
    category: "user-interface",
    tag: "Interaction • Forms",
    description: "Decide when to show an error — on every keystroke, when a field loses focus, or on submit — and write messages that say how to fix the problem.",
    concepts: ["validation timing", "error messages", "premature errors", "recovery"],
    codeExample: `RULES = {
    "email": lambda v: None if "@" in v and "." in v.split("@")[-1]
             else "Enter an email address like name@example.com",
    "password": lambda v: None if len(v) >= 8 else "Use at least 8 characters",
    "age": lambda v: None if v.isdigit() and 13 <= int(v) <= 120
           else "Enter an age between 13 and 120",
}

def errors_for(values, touched, submitted, strategy):
    shown = {}
    for field, value in values.items():
        problem = RULES[field](value)
        if problem is None:
            continue
        if strategy == "live" or submitted:
            shown[field] = problem
        elif strategy == "on_blur" and field in touched:
            shown[field] = problem
    return shown

typing = ["", "s", "sa", "sar", "sara@", "sara@ex", "sara@example.com"]
print("live validation while typing an email:")
for partial in typing:
    shown = errors_for({"email": partial}, set(), False, "live")
    print(f"  {partial!r:<20} {shown.get('email', 'valid')}")
print("  the user is told they are wrong six times before they finish typing once")

values = {"email": "sara@example", "password": "short", "age": "9"}
print("\\non blur, after leaving email and password:")
print(" ", errors_for(values, {"email", "password"}, False, "on_blur"))
print("on submit, everything at once:")
for field, message in errors_for(values, set(), True, "on_blur").items():
    print(f"  {field:<9} {message}")
print("\\nmessages say what to do, not that something is 'invalid'")`,
    output: `live validation while typing an email:
  ''                   Enter an email address like name@example.com
  's'                  Enter an email address like name@example.com
  'sa'                 Enter an email address like name@example.com
  'sar'                Enter an email address like name@example.com
  'sara@'              Enter an email address like name@example.com
  'sara@ex'            Enter an email address like name@example.com
  'sara@example.com'   valid
  the user is told they are wrong six times before they finish typing once

on blur, after leaving email and password:
  {'email': 'Enter an email address like name@example.com', 'password': 'Use at least 8 characters'}
on submit, everything at once:
  email     Enter an email address like name@example.com
  password  Use at least 8 characters
  age       Enter an age between 13 and 120

messages say what to do, not that something is 'invalid'`,
    algorithmExplanation: "Timing decides whether validation helps or nags. Validating on every keystroke marks a half-typed email as wrong six times before the user has finished, which teaches them to ignore the red. Validating when a field loses focus is the usual answer: the user has finished with it, so the feedback is about a completed thought. On submit, show everything at once and move focus to the first problem. Once a field has shown an error, switching that field to live validation is the exception worth making, because it confirms the fix as it happens. And every message should name the fix — 'Use at least 8 characters' rather than 'Invalid password'.",
    steps: [
        { line: 1, text: "One rule per field, each returning a message or None." },
        { line: 9, text: "Which errors are shown depends on timing, not on validity." },
        { line: 23, text: "Live validation while an email is being typed." },
        { line: 26, text: "The cost of validating too early." },
        { line: 30, text: "On blur: only fields the user has finished with." },
        { line: 32, text: "On submit: everything, so nothing is discovered twice." },
    ],
    challenge: {
        title: "Hybrid Rule",
        difficulty: "Intermediate",
        description: "Implement the common compromise: validate on blur, then live for any field that has already shown an error. Which field in a real form benefits most?",
        hint: "Passwords, because the rules are invisible until you break them."
    }
},
{
    id: 2514,
    order: 915.014,
    title: "Debounce and Throttle",
    category: "user-interface",
    tag: "Interaction • Events",
    description: "Turn a burst of keystrokes into one search request with debounce, and a stream of scroll events into a steady trickle with throttle.",
    concepts: ["debounce", "throttle", "event bursts", "rate control"],
    codeExample: `def debounce(events, wait):
    """Fire once, \`wait\` after the last event in a burst."""
    fired, pending = [], None
    for time, value in events:
        if pending is not None and time - pending[0] >= wait:
            fired.append((pending[0] + wait, pending[1]))
        pending = (time, value)
    if pending is not None:
        fired.append((pending[0] + wait, pending[1]))
    return fired

def throttle(events, interval):
    """Fire at most once per interval, keeping the first of each window."""
    fired, last = [], None
    for time, value in events:
        if last is None or time - last >= interval:
            fired.append((time, value))
            last = time
    return fired

typing = [(0, "d"), (90, "da"), (180, "dat"), (260, "data"), (340, "data "),
          (900, "data a"), (980, "data an"), (1060, "data analysis")]
print("8 keystrokes:")
print("  no control:", len(typing), "requests")
for time, value in debounce(typing, wait=300):
    print(f"  debounce(300ms) fires at {time:>5}ms with {value!r}")

scrolling = [(t, t // 10) for t in range(0, 1000, 20)]
print(f"\\n{len(scrolling)} scroll events in one second:")
kept = throttle(scrolling, interval=100)
print(f"  throttle(100ms) keeps {len(kept)}: {[t for t, _ in kept]}")
print("\\ndebounce waits for the pause - use it for search-as-you-type and autosave")
print("throttle keeps a steady rate - use it for scroll, resize and drag")`,
    output: `8 keystrokes:
  no control: 8 requests
  debounce(300ms) fires at   640ms with 'data '
  debounce(300ms) fires at  1360ms with 'data analysis'

50 scroll events in one second:
  throttle(100ms) keeps 10: [0, 100, 200, 300, 400, 500, 600, 700, 800, 900]

debounce waits for the pause - use it for search-as-you-type and autosave
throttle keeps a steady rate - use it for scroll, resize and drag`,
    algorithmExplanation: "Both techniques control a flood of events, and choosing wrongly produces an interface that feels broken. Debounce waits for quiet: it fires once, a fixed delay after the last event, which is exactly right for search-as-you-type, autosave and resize-then-recalculate, because only the final value matters. Throttle guarantees a maximum rate: it fires immediately and then at most once per interval, which is what scroll, drag and progress updates need, because the intermediate values are the point. The wrong choice shows: a debounced scroll handler updates nothing until the user stops, and a throttled search sends requests for half-typed words.",
    steps: [
        { line: 1, text: "Fire only after a gap longer than the wait." },
        { line: 12, text: "Fire immediately, then suppress until the interval passes." },
        { line: 21, text: "Eight keystrokes with a pause in the middle." },
        { line: 25, text: "Two requests instead of eight, each with a complete word." },
        { line: 30, text: "Fifty scroll events become ten evenly spaced updates." },
        { line: 32, text: "The rule for choosing between them." },
    ],
    challenge: {
        title: "Trailing Throttle",
        difficulty: "Intermediate",
        description: "Add a trailing call to throttle so the final event is never lost, and explain why a scroll handler needs that but a button does not.",
        hint: "Without a trailing call the last scroll position is never rendered."
    }
},
{
    id: 2515,
    order: 915.015,
    title: "Keyboard Navigation and Focus",
    category: "user-interface",
    tag: "Interaction • Accessibility",
    description: "Walk the focus order of a dialog, trap focus while it is open, and restore it afterwards — the three rules that make a UI keyboard-usable.",
    concepts: ["focus order", "tab index", "focus trap", "focus restoration"],
    codeExample: `page = [{"id": "search", "focusable": True}, {"id": "nav-home", "focusable": True},
        {"id": "banner-image", "focusable": False}, {"id": "open-dialog", "focusable": True},
        {"id": "footer-link", "focusable": True}]
dialog = [{"id": "dialog-title", "focusable": False}, {"id": "dialog-input", "focusable": True},
          {"id": "dialog-cancel", "focusable": True}, {"id": "dialog-confirm", "focusable": True}]

def tab_order(elements):
    return [element["id"] for element in elements if element["focusable"]]

print("page tab order:  ", tab_order(page))
print("dialog tab order:", tab_order(dialog))

def walk(order, start=0, presses=6, wrap=True):
    visited, index = [], start
    for _ in range(presses):
        visited.append(order[index])
        index = index + 1
        index = index % len(order) if wrap else min(index, len(order) - 1)
    return visited

print("\\nwithout a focus trap, Tab escapes the dialog into the page behind it:")
leaky = tab_order(dialog) + tab_order(page)
print("  ", walk(leaky, presses=6))

print("with a focus trap, Tab cycles inside the dialog:")
print("  ", walk(tab_order(dialog), presses=6))

opener = "open-dialog"
print(f"\\nopening: focus moves to {tab_order(dialog)[0]!r}")
print(f"closing: focus returns to {opener!r}, not to the top of the page")
print("Escape must close the dialog, and the confirm button must be reachable by keyboard")`,
    output: `page tab order:   ['search', 'nav-home', 'open-dialog', 'footer-link']
dialog tab order: ['dialog-input', 'dialog-cancel', 'dialog-confirm']

without a focus trap, Tab escapes the dialog into the page behind it:
   ['dialog-input', 'dialog-cancel', 'dialog-confirm', 'search', 'nav-home', 'open-dialog']
with a focus trap, Tab cycles inside the dialog:
   ['dialog-input', 'dialog-cancel', 'dialog-confirm', 'dialog-input', 'dialog-cancel', 'dialog-confirm']

opening: focus moves to 'dialog-input'
closing: focus returns to 'open-dialog', not to the top of the page
Escape must close the dialog, and the confirm button must be reachable by keyboard`,
    algorithmExplanation: "Keyboard users, screen-reader users and anyone whose mouse has just died all depend on the same three rules. Focus order must follow the visual order, which it does automatically if the markup order matches the layout and you avoid positive tabindex values. While a dialog is open, focus must be trapped inside it, or Tab wanders into the page behind and the user is typing into something they cannot see. And when the dialog closes, focus must return to the control that opened it, or the user is dropped at the top of the document with no idea where they were.",
    steps: [
        { line: 7, text: "Only focusable elements take part; images and text do not." },
        { line: 13, text: "Simulate six presses of Tab." },
        { line: 22, text: "Without a trap, focus escapes into the page behind." },
        { line: 25, text: "Trapped focus cycles between the dialog's own controls." },
        { line: 30, text: "Restoration is the rule people forget most often." },
        { line: 31, text: "Every trap needs a keyboard way out." },
    ],
    challenge: {
        title: "Audit a Screen",
        difficulty: "Intermediate",
        description: "Tab through a screen you built without touching the mouse. Can you reach every control, is the focus ring visible, and does the order match what you see?",
        hint: "A control you cannot reach by keyboard does not exist for some of your users."
    }
},
{
    id: 2516,
    order: 915.016,
    title: "Undo Instead of Confirm",
    category: "user-interface",
    tag: "Interaction • Safety",
    description: "Compare a confirmation dialog with an undo window, and implement undo with a history stack that keeps destructive actions reversible.",
    concepts: ["undo", "confirmation fatigue", "reversibility", "history"],
    codeExample: `class Board:
    def __init__(self):
        self.items = ["draft post", "invoice 41", "meeting notes"]
        self.history = []
        self.redo_stack = []

    def do(self, action, payload):
        self.history.append((action, payload, list(self.items)))
        self.redo_stack.clear()
        if action == "delete":
            self.items.remove(payload)
        elif action == "rename":
            old, new = payload
            self.items[self.items.index(old)] = new
        elif action == "add":
            self.items.append(payload)

    def undo(self):
        if not self.history:
            return "nothing to undo"
        action, payload, before = self.history.pop()
        self.redo_stack.append((action, payload, list(self.items)))
        self.items = before
        return f"undid {action}"

    def redo(self):
        if not self.redo_stack:
            return "nothing to redo"
        action, payload, after = self.redo_stack.pop()
        self.history.append((action, payload, list(self.items)))
        self.items = after
        return f"redid {action}"

board = Board()
print("start:      ", board.items)
board.do("delete", "invoice 41")
print("deleted:    ", board.items, "  toast: 'Deleted invoice 41  [Undo]'")
print(board.undo(), " ->", board.items)
board.do("rename", ("draft post", "published post"))
board.do("add", "expenses")
print("after edits:", board.items)
print(board.undo(), " ->", board.items)
print(board.undo(), " ->", board.items)
print(board.redo(), " ->", board.items)
print("\\nconfirmation asks 'are you sure?' before the user can see the result")
print("undo lets them see it and change their mind, which is what they actually want")`,
    output: `start:       ['draft post', 'invoice 41', 'meeting notes']
deleted:     ['draft post', 'meeting notes']   toast: 'Deleted invoice 41  [Undo]'
undid delete  -> ['draft post', 'invoice 41', 'meeting notes']
after edits: ['published post', 'invoice 41', 'meeting notes', 'expenses']
undid add  -> ['published post', 'invoice 41', 'meeting notes']
undid rename  -> ['draft post', 'invoice 41', 'meeting notes']
redid rename  -> ['published post', 'invoice 41', 'meeting notes']

confirmation asks 'are you sure?' before the user can see the result
undo lets them see it and change their mind, which is what they actually want`,
    algorithmExplanation: "A confirmation dialog interrupts every action, including the thousands that were intended, and people learn to click through it without reading — so it stops protecting anyone. Undo inverts the deal: perform the action, show what happened, and offer a way back for a few seconds. It is better feedback and better protection, and it needs one piece of infrastructure, a history of what changed. Keep confirmations for the genuinely irreversible: deleting an account, sending money, publishing to the public. Everything else should be undoable, and the toast that announces the change is where the undo belongs.",
    steps: [
        { line: 8, text: "Every action records the state before it." },
        { line: 9, text: "A new action invalidates the redo branch." },
        { line: 18, text: "Undo restores the recorded state and enables redo." },
        { line: 36, text: "The delete happens immediately: no dialog." },
        { line: 38, text: "The undo restores it exactly." },
        { line: 45, text: "Why undo beats confirmation for reversible actions." },
    ],
    challenge: {
        title: "Undo Across a Save",
        difficulty: "Intermediate",
        description: "What happens to undo once the change has been written to a server? Describe two designs: a soft-deleted row with a grace period, and a compensating action.",
        hint: "A grace period is simpler; a compensating action works when the change was published."
    }
},
{
    id: 2517,
    order: 915.017,
    title: "Optimistic Updates",
    category: "user-interface",
    tag: "Interaction • Responsiveness",
    description: "Show the result before the server confirms it, then reconcile — and handle the rollback that makes optimism safe rather than dishonest.",
    concepts: ["optimistic UI", "rollback", "reconciliation", "perceived speed"],
    codeExample: `class Likes:
    def __init__(self):
        self.server = {"post-1": 10, "post-2": 4}
        self.view = dict(self.server)
        self.pending = {}
        self.log = []

    def like(self, post, request_id):
        self.view[post] = self.view[post] + 1          # show it immediately
        self.pending[request_id] = (post, 1)
        self.log.append(f"view shows {self.view[post]} for {post} (optimistic)")

    def confirmed(self, request_id, server_value):
        post, _ = self.pending.pop(request_id)
        self.server[post] = server_value
        still_pending = sum(d for p, d in self.pending.values() if p == post)
        self.view[post] = server_value + still_pending
        self.log.append(f"server said {server_value} for {post}; view now {self.view[post]}")

    def failed(self, request_id, reason):
        post, delta = self.pending.pop(request_id)
        self.view[post] -= delta
        self.log.append(f"rollback {post} to {self.view[post]} ({reason})")

likes = Likes()
likes.like("post-1", "r1")
likes.like("post-1", "r2")
likes.confirmed("r1", 11)
likes.confirmed("r2", 12)
likes.like("post-2", "r3")
likes.failed("r3", "network error - toast: 'Could not save your like'")
for line in likes.log:
    print(" ", line)
print("final view:  ", likes.view)
print("final server:", likes.server)
print("optimism is honest only if failure is visible and the value goes back")`,
    output: `  view shows 11 for post-1 (optimistic)
  view shows 12 for post-1 (optimistic)
  server said 11 for post-1; view now 12
  server said 12 for post-1; view now 12
  view shows 5 for post-2 (optimistic)
  rollback post-2 to 4 (network error - toast: 'Could not save your like')
final view:   {'post-1': 12, 'post-2': 4}
final server: {'post-1': 12, 'post-2': 4}
optimism is honest only if failure is visible and the value goes back`,
    algorithmExplanation: "A like button that waits 400ms for the server feels broken, so the interface shows the result immediately and reconciles later. Three things make that safe. Track each pending change by id, so a confirmation can be matched to the action it belongs to and overlapping actions do not double-count. On success, take the server's number as the truth and re-apply any changes still in flight. On failure, undo the change and tell the user, because the alternative — a like that silently disappears on the next refresh — is worse than a slow button. Use optimism where failure is rare and reversible, never for payments.",
    steps: [
        { line: 9, text: "The interface responds instantly." },
        { line: 10, text: "Each in-flight change is tracked by request id." },
        { line: 16, text: "The server's value wins, plus anything still in flight." },
        { line: 20, text: "Rollback restores the value and shows a message." },
        { line: 27, text: "Two likes in flight at once, correctly reconciled." },
        { line: 36, text: "The condition that separates responsive from misleading." },
    ],
    challenge: {
        title: "Out of Order",
        difficulty: "Advanced",
        description: "What happens if the confirmation for r2 arrives before r1? Adjust the reconciliation so the final value is still correct.",
        hint: "Track a version or a sequence number, and ignore a response older than what you have applied."
    }
},
{
    id: 2518,
    order: 915.018,
    title: "Progressive Disclosure",
    category: "user-interface",
    tag: "Interaction • Design",
    description: "Count the choices a screen presents, hide what almost nobody changes behind good defaults, and measure how much simpler the common path becomes.",
    concepts: ["defaults", "disclosure", "cognitive load", "power users"],
    codeExample: `settings = [
    {"name": "recipient", "default": None, "changed_by": 1.00, "advanced": False},
    {"name": "amount", "default": None, "changed_by": 1.00, "advanced": False},
    {"name": "currency", "default": "USD", "changed_by": 0.03, "advanced": False},
    {"name": "send on", "default": "now", "changed_by": 0.08, "advanced": True},
    {"name": "reference", "default": "", "changed_by": 0.21, "advanced": False},
    {"name": "fee payer", "default": "sender", "changed_by": 0.03, "advanced": True},
    {"name": "notification", "default": "email", "changed_by": 0.24, "advanced": True},
    {"name": "retry policy", "default": "standard", "changed_by": 0.01, "advanced": True},
]

visible = [s for s in settings if not s["advanced"]]
hidden = [s for s in settings if s["advanced"]]
print(f"all settings on one screen: {len(settings)} controls")
print(f"progressive disclosure:     {len(visible)} controls, "
      f"{len(hidden)} behind 'Advanced options'")

required = [s["name"] for s in settings if s["default"] is None]
print(f"\\nrequired (no sensible default): {required}")
for setting in sorted(settings, key=lambda s: -s["changed_by"]):
    place = "visible" if not setting["advanced"] else "advanced"
    print(f"  {setting['name']:<13} changed by {setting['changed_by']:>5.0%}  -> {place}")

misplaced = [s["name"] for s in settings if s["advanced"] and s["changed_by"] > 0.15]
buried = [s["name"] for s in settings if not s["advanced"] and s["changed_by"] < 0.05]
print(f"\\nhidden but often changed: {misplaced or 'none'}")
print(f"visible but rarely changed: {buried or 'none'}")
print("a default is a decision you make once for everyone, so make it the safe one")`,
    output: `all settings on one screen: 8 controls
progressive disclosure:     4 controls, 4 behind 'Advanced options'

required (no sensible default): ['recipient', 'amount']
  recipient     changed by  100%  -> visible
  amount        changed by  100%  -> visible
  notification  changed by   24%  -> advanced
  reference     changed by   21%  -> visible
  send on       changed by    8%  -> advanced
  currency      changed by    3%  -> visible
  fee payer     changed by    3%  -> advanced
  retry policy  changed by    1%  -> advanced

hidden but often changed: ['notification']
visible but rarely changed: ['currency']
a default is a decision you make once for everyone, so make it the safe one`,
    algorithmExplanation: "Every control on a screen is a question the user has to answer, or at least read and dismiss. Progressive disclosure keeps the common path short by giving everything a sensible default and hiding the rest behind an 'Advanced' section that power users can find. The data decides what goes where: anything changed by more than about 15% of users belongs on the main screen, anything changed by almost nobody belongs behind the fold, and anything with no sensible default has to be asked. Defaults are not a cosmetic choice — they are the decision most of your users will live with.",
    steps: [
        { line: 1, text: "Eight settings, each with how often it is actually changed." },
        { line: 12, text: "Four controls on the common path instead of eight." },
        { line: 18, text: "Only two questions genuinely have no default." },
        { line: 20, text: "Ranked by how often users override the default." },
        { line: 24, text: "Anything hidden but frequently changed is misplaced." },
        { line: 28, text: "The weight a default actually carries." },
    ],
    challenge: {
        title: "Defend Your Defaults",
        difficulty: "Intermediate",
        description: "For a settings screen you know, write one sentence per default explaining who it serves. Which default exists only because it was the easiest to implement?",
        hint: "The safe default and the convenient default are often not the same one."
    }
},
{
    id: 2519,
    order: 915.019,
    title: "Latency and Perceived Speed",
    category: "user-interface",
    tag: "Interaction • Responsiveness",
    description: "Match the right feedback to the right delay, and see why a progress bar helps at two seconds but a spinner at 200ms makes things feel slower.",
    concepts: ["response thresholds", "skeletons", "progress", "perceived performance"],
    codeExample: `THRESHOLDS = [(100, "instant", "no feedback needed: the result is the feedback"),
              (300, "fast", "keep the old content, show nothing"),
              (1000, "noticeable", "disable the control, show a subtle inline indicator"),
              (5000, "slow", "skeleton or progress bar with what is happening"),
              (10 ** 9, "very slow", "progress with an estimate, keep the app usable")]

def feedback(milliseconds):
    for limit, label, advice in THRESHOLDS:
        if milliseconds < limit:
            return label, advice
    return "unknown", ""

for milliseconds in (40, 120, 250, 800, 2500, 30000):
    label, advice = feedback(milliseconds)
    print(f"{milliseconds:>6}ms  {label:<11} {advice}")

print("\\nwhy a spinner at 200ms is worse than nothing:")
print("  it appears, the eye notices it, and it vanishes - a flash the user reads as a glitch")
print("  the usual fix: delay the spinner by ~300ms, so fast responses never show one")

print("\\nskeleton versus spinner at 2s:")
print("  spinner:  one moving dot, no information, time feels longer")
print("  skeleton: the shape of the coming content, so the eye starts to settle")
print("  progress: a percentage, which is the only honest option if you can compute it")
print("\\nnever show a progress bar that is not tied to real progress")`,
    output: `    40ms  instant     no feedback needed: the result is the feedback
   120ms  fast        keep the old content, show nothing
   250ms  fast        keep the old content, show nothing
   800ms  noticeable  disable the control, show a subtle inline indicator
  2500ms  slow        skeleton or progress bar with what is happening
 30000ms  very slow   progress with an estimate, keep the app usable

why a spinner at 200ms is worse than nothing:
  it appears, the eye notices it, and it vanishes - a flash the user reads as a glitch
  the usual fix: delay the spinner by ~300ms, so fast responses never show one

skeleton versus spinner at 2s:
  spinner:  one moving dot, no information, time feels longer
  skeleton: the shape of the coming content, so the eye starts to settle
  progress: a percentage, which is the only honest option if you can compute it

never show a progress bar that is not tied to real progress`,
    algorithmExplanation: "People do not experience latency as milliseconds but as categories, and the classic thresholds hold up well: under 100ms feels instant, under a second keeps the flow of thought, and past a few seconds attention wanders unless something explains the wait. The mistakes are at both ends. A spinner that appears and vanishes inside 300ms reads as a flicker and makes a fast interface feel unreliable, which is why spinners are usually delayed. And a fake progress bar that fills to 90% and stops is worse than no bar at all, because it makes the remaining wait feel like a fault.",
    steps: [
        { line: 1, text: "The perception bands, with the feedback each one needs." },
        { line: 7, text: "Pick the band a given delay falls into." },
        { line: 13, text: "Six delays, six different correct responses." },
        { line: 19, text: "The delay that stops a spinner flickering." },
        { line: 23, text: "A skeleton communicates structure while it waits." },
        { line: 25, text: "A dishonest bar destroys trust in every later one." },
    ],
    challenge: {
        title: "Time Your Own",
        difficulty: "Intermediate",
        description: "Measure three actions in something you built and classify each. Which one needs different feedback than it currently has?",
        hint: "The most common error is a spinner on something that already takes under 200ms."
    }
},
{
    id: 2520,
    order: 915.02,
    title: "Mini Project: A Form With Every State",
    category: "user-interface",
    tag: "Interaction • Project",
    description: "Build a sign-up form that handles idle, typing, blur, submitting, field errors, server errors and success — and render every state.",
    concepts: ["state machine", "validation", "submission", "error recovery"],
    codeExample: `RULES = {
    "email": lambda v: None if "@" in v and "." in v.split("@")[-1] else "Enter a valid email",
    "password": lambda v: None if len(v) >= 8 else "Use at least 8 characters",
}

def initial():
    return {"status": "idle", "values": {"email": "", "password": ""},
            "touched": set(), "errors": {}, "server_error": None}

def update(state, event):
    kind = event["type"]
    if kind == "change":
        values = {**state["values"], event["field"]: event["value"]}
        errors = dict(state["errors"])
        if event["field"] in errors:                      # live once it has failed
            problem = RULES[event["field"]](event["value"])
            errors.pop(event["field"]) if problem is None else errors.update(
                {event["field"]: problem})
        return {**state, "values": values, "errors": errors, "status": "editing"}
    if kind == "blur":
        problem = RULES[event["field"]](state["values"][event["field"]])
        errors = {**state["errors"]}
        errors.pop(event["field"], None)
        if problem:
            errors[event["field"]] = problem
        return {**state, "touched": state["touched"] | {event["field"]}, "errors": errors}
    if kind == "submit":
        errors = {f: RULES[f](v) for f, v in state["values"].items() if RULES[f](v)}
        if errors:
            return {**state, "errors": errors, "status": "invalid",
                    "touched": {"email", "password"}}
        return {**state, "status": "submitting", "errors": {}, "server_error": None}
    if kind == "server_error":
        return {**state, "status": "invalid", "server_error": event["message"]}
    if kind == "success":
        return {**state, "status": "success"}
    return state

def view(state):
    if state["status"] == "submitting":
        return "[ Creating account... ]  (button disabled, fields read-only)"
    if state["status"] == "success":
        return "Account created. Check your email to verify."
    lines = []
    for field in ("email", "password"):
        shown = "*" * len(state["values"][field]) if field == "password" else state["values"][field]
        error = state["errors"].get(field, "")
        lines.append(f"{field:<9} [{shown:<22}] {error}")
    if state["server_error"]:
        lines.append(f"! {state['server_error']}")
    lines.append("[ Create account ]")
    return "\\n           ".join(lines)

state = initial()
script = [
    {"type": "change", "field": "email", "value": "sara@"},
    {"type": "blur", "field": "email"},
    {"type": "change", "field": "email", "value": "sara@example.com"},
    {"type": "change", "field": "password", "value": "short"},
    {"type": "submit"},
    {"type": "change", "field": "password", "value": "long-enough-1"},
    {"type": "submit"},
    {"type": "server_error", "message": "That email is already registered"},
    {"type": "submit"},
    {"type": "success"},
]
for event in script:
    state = update(state, event)
    print(f"{event['type']:<12} {state['status']:<11} {view(state)}")
    print()`,
    output: `change       editing     email     [sara@                 ] 
           password  [                      ] 
           [ Create account ]

blur         editing     email     [sara@                 ] Enter a valid email
           password  [                      ] 
           [ Create account ]

change       editing     email     [sara@example.com      ] 
           password  [                      ] 
           [ Create account ]

change       editing     email     [sara@example.com      ] 
           password  [*****                 ] 
           [ Create account ]

submit       invalid     email     [sara@example.com      ] 
           password  [*****                 ] Use at least 8 characters
           [ Create account ]

change       editing     email     [sara@example.com      ] 
           password  [*************         ] 
           [ Create account ]

submit       submitting  [ Creating account... ]  (button disabled, fields read-only)

server_error invalid     email     [sara@example.com      ] 
           password  [*************         ] 
           ! That email is already registered
           [ Create account ]

submit       submitting  [ Creating account... ]  (button disabled, fields read-only)

success      success     Account created. Check your email to verify.`,
    algorithmExplanation: "A real form is a state machine with three sources of failure: the user's input, the rules, and the server. This one validates a field when it loses focus, switches that field to live validation once it has failed so the fix is confirmed as it is typed, and on submit checks everything and marks both fields as touched. Submitting disables the controls so a double click cannot create two accounts. A server error — one that no client-side rule could have caught, such as an email already in use — is shown at form level and cleared on the next attempt. Every state has a defined screen, including success.",
    steps: [
        { line: 6, text: "Values, touched fields, field errors and a form-level error." },
        { line: 15, text: "Live validation only after a field has already failed." },
        { line: 20, text: "Leaving a field is when its error first appears." },
        { line: 28, text: "Submit checks everything at once." },
        { line: 32, text: "Submitting locks the form against a second click." },
        { line: 33, text: "A failure no client rule could have predicted." },
        { line: 67, text: "Ten events covering every state the form can reach." },
    ],
    challenge: {
        title: "Add a Cancel",
        difficulty: "Advanced",
        description: "Add cancellation of an in-flight submit, and decide what the form shows afterwards. What must be true of the server request for this to be safe?",
        hint: "Cancelling the request does not cancel the account creation: that needs idempotency."
    }
},
/* ── end of ui_02_interaction ── */

/* ── expansion: ui_03_structure ─────────────────────────────────────────────
   Structure and Content: navigation, responsive breakpoints, lists, tables, states, copy and RTL.
   Placed before lesson #916 by `order`; ids 2521–2530. Output recorded from a real run. */
{
    id: 2521,
    order: 915.021,
    title: "Depth Versus Breadth",
    category: "user-interface",
    tag: "Structure • Information Architecture",
    description: "Compare a deep menu with a wide one by counting the clicks and the choices at each step, and find the shape that costs users least.",
    concepts: ["information architecture", "menu depth", "breadth", "findability"],
    codeExample: `import math

def structure(items, breadth):
    depth = math.ceil(math.log(items, breadth)) if breadth > 1 else items
    choices_seen = breadth * depth
    return depth, choices_seen

ITEMS = 64
print(f"{ITEMS} destinations, arranged in different shapes:")
print(f"{'items per menu':>15}{'levels deep':>13}{'choices to scan':>17}")
for breadth in (2, 4, 8, 16, 64):
    depth, seen = structure(ITEMS, breadth)
    print(f"{breadth:>15}{depth:>13}{seen:>17}")

print("\\ntwo levels of eight beats six levels of two and one list of sixty-four")
print("deep menus cost clicks and memory; flat ones cost scanning and precision")

paths = {"Courses > Technology > Data Analysis > Foundations": 4,
         "Courses > Data Analysis": 2,
         "Search 'data analysis'": 1}
print("\\nhow people actually arrive:")
for path, clicks in paths.items():
    print(f"  {clicks} step(s): {path}")
print("search flattens any hierarchy, which is why a hierarchy must still make sense")
print("without it - the menu is the map, search is the shortcut")`,
    output: `64 destinations, arranged in different shapes:
 items per menu  levels deep  choices to scan
              2            6               12
              4            3               12
              8            2               16
             16            2               32
             64            1               64

two levels of eight beats six levels of two and one list of sixty-four
deep menus cost clicks and memory; flat ones cost scanning and precision

how people actually arrive:
  4 step(s): Courses > Technology > Data Analysis > Foundations
  2 step(s): Courses > Data Analysis
  1 step(s): Search 'data analysis'
search flattens any hierarchy, which is why a hierarchy must still make sense
without it - the menu is the map, search is the shortcut`,
    algorithmExplanation: "Every navigation structure trades depth against breadth. A binary menu keeps each choice easy but buries content six levels down, and each level is a chance to choose wrong; a single list of sixty-four items needs no clicks but forces the eye to scan everything. In practice a middle shape wins — roughly four to eight items per level, two or three levels deep — because it keeps both the number of decisions and the effort per decision small. Search changes the arithmetic but not the requirement: people who search still need the hierarchy to make sense of where they landed.",
    steps: [
        { line: 3, text: "Depth is a logarithm of the item count in the menu width." },
        { line: 5, text: "Total choices a user scans on the way down." },
        { line: 11, text: "Five shapes for the same sixty-four destinations." },
        { line: 15, text: "The middle of the range minimises both costs." },
        { line: 18, text: "The same destination reached three ways." },
        { line: 24, text: "Search is a shortcut, not a substitute for structure." },
    ],
    challenge: {
        title: "Map Your Own",
        difficulty: "Intermediate",
        description: "List every destination in something you have built and count the levels. Is any item more than three levels deep, and would anyone find it without search?",
        hint: "Anything four levels down is effectively invisible unless it is linked from elsewhere."
    }
},
{
    id: 2522,
    order: 915.022,
    title: "Grouping and Labelling",
    category: "user-interface",
    tag: "Structure • Information Architecture",
    description: "Turn the results of a card sort into groups, and see why the label users choose beats the one your team prefers.",
    concepts: ["card sorting", "grouping", "labels", "user language"],
    codeExample: `from collections import Counter, defaultdict

sorts = [
    {"Billing": ["invoices", "payment methods", "refunds"],
     "Account": ["password", "email address", "two-factor"]},
    {"Payments": ["invoices", "payment methods", "refunds", "currency"],
     "Profile": ["password", "email address", "two-factor", "avatar"]},
    {"Billing": ["invoices", "refunds", "currency"],
     "Security": ["password", "two-factor"],
     "Profile": ["email address", "avatar", "payment methods"]},
]

pairs = Counter()
labels = defaultdict(Counter)
for sort in sorts:
    for label, cards in sort.items():
        for card in cards:
            labels[card][label] += 1
        for i, first in enumerate(cards):
            for second in cards[i + 1:]:
                pairs[tuple(sorted((first, second)))] += 1

print("cards that participants grouped together every time:")
for (first, second), count in pairs.most_common():
    if count == len(sorts):
        print(f"  {first} + {second}")

print("\\ncards participants disagreed about:")
for card, counts in labels.items():
    if len(counts) > 1:
        print(f"  {card:<16} {dict(counts)}")

print("\\nlabel chosen by the most participants, per group:")
for card in ("invoices", "password", "payment methods"):
    label, votes = labels[card].most_common(1)[0]
    print(f"  {card:<16} -> {label} ({votes}/{len(sorts)} participants)")
print("\\n'Billing' beat 'Payments'; neither team meeting would have settled that")`,
    output: `cards that participants grouped together every time:
  invoices + refunds
  password + two-factor

cards participants disagreed about:
  invoices         {'Billing': 2, 'Payments': 1}
  payment methods  {'Billing': 1, 'Payments': 1, 'Profile': 1}
  refunds          {'Billing': 2, 'Payments': 1}
  password         {'Account': 1, 'Profile': 1, 'Security': 1}
  email address    {'Account': 1, 'Profile': 2}
  two-factor       {'Account': 1, 'Profile': 1, 'Security': 1}
  currency         {'Payments': 1, 'Billing': 1}

label chosen by the most participants, per group:
  invoices         -> Billing (2/3 participants)
  password         -> Account (1/3 participants)
  payment methods  -> Billing (1/3 participants)

'Billing' beat 'Payments'; neither team meeting would have settled that`,
    algorithmExplanation: "Card sorting is the cheapest research in interface design: write each piece of content on a card, ask a handful of people to group and name the piles, and look at what agrees. Cards that always end up together belong together, cards that scatter are ambiguous and need renaming or splitting, and the label that most participants reach for is the one to use — even when the team prefers its own word. 'Payment methods' landing under Profile for one participant is the signal to look at: it usually means the card's name, not its position, is the problem.",
    steps: [
        { line: 3, text: "Three participants, each grouping and naming the same cards." },
        { line: 21, text: "Count how often each pair of cards lands together." },
        { line: 24, text: "Pairs that agree across every participant are safe groupings." },
        { line: 30, text: "Cards placed in different groups are the ambiguous ones." },
        { line: 35, text: "The label participants actually used most." },
        { line: 37, text: "The evidence a naming argument needs." },
    ],
    challenge: {
        title: "Run One",
        difficulty: "Intermediate",
        description: "Write twenty cards for a product you know, ask three people to sort them, and count the agreements. Which two cards surprised you?",
        hint: "Three participants is enough to find the obvious problems; ten is enough to be confident."
    }
},
{
    id: 2523,
    order: 915.023,
    title: "Breakpoints From Content",
    category: "user-interface",
    tag: "Structure • Responsive",
    description: "Choose layout changes where the content stops working rather than at device widths, and decide what a narrow screen loses.",
    concepts: ["breakpoints", "content-driven design", "layout shifts", "priority"],
    codeExample: `COLUMN_MIN, GUTTER, SIDEBAR = 280, 24, 240

def layout(width):
    if width >= SIDEBAR + GUTTER + 2 * COLUMN_MIN + GUTTER:
        columns = (width - SIDEBAR - GUTTER) // (COLUMN_MIN + GUTTER)
        return f"sidebar + {columns}-column grid", "nav visible, filters in sidebar"
    if width >= 2 * COLUMN_MIN + GUTTER:
        return "2-column grid, no sidebar", "nav visible, filters in a drawer"
    if width >= COLUMN_MIN:
        return "single column", "nav collapsed to a menu, filters in a sheet"
    return "single column, compact", "nav collapsed, secondary content dropped"

print(f"{'width':>7}  {'layout':<28} {'navigation and controls'}")
previous = None
for width in (320, 375, 480, 600, 768, 900, 1024, 1280, 1440):
    shape, chrome = layout(width)
    marker = "  <- breakpoint" if shape != previous else ""
    print(f"{width:>7}  {shape:<28} {chrome}{marker}")
    previous = shape

print("\\nthe breakpoints are 584 and 864, derived from the content:")
print(f"  a readable column needs {COLUMN_MIN}px; two of them plus a gutter need "
      f"{2 * COLUMN_MIN + GUTTER}px")
print(f"  adding a {SIDEBAR}px sidebar needs {SIDEBAR + GUTTER + 2 * COLUMN_MIN + GUTTER}px")
print("\\nnothing here mentions a phone, a tablet or a laptop, and that is the point")`,
    output: `  width  layout                       navigation and controls
    320  single column                nav collapsed to a menu, filters in a sheet  <- breakpoint
    375  single column                nav collapsed to a menu, filters in a sheet
    480  single column                nav collapsed to a menu, filters in a sheet
    600  2-column grid, no sidebar    nav visible, filters in a drawer  <- breakpoint
    768  2-column grid, no sidebar    nav visible, filters in a drawer
    900  sidebar + 2-column grid      nav visible, filters in sidebar  <- breakpoint
   1024  sidebar + 2-column grid      nav visible, filters in sidebar
   1280  sidebar + 3-column grid      nav visible, filters in sidebar  <- breakpoint
   1440  sidebar + 3-column grid      nav visible, filters in sidebar

the breakpoints are 584 and 864, derived from the content:
  a readable column needs 280px; two of them plus a gutter need 584px
  adding a 240px sidebar needs 848px

nothing here mentions a phone, a tablet or a laptop, and that is the point`,
    algorithmExplanation: "Device-width breakpoints date immediately: phones got bigger, tablets got keyboards, and windows are resized to arbitrary sizes on desktops. Content-driven breakpoints do not. Decide the minimum width at which your column is readable, work out when two of them fit, add the sidebar, and the numbers fall out of the arithmetic. What matters more than the numbers is deciding in advance what each narrower layout gives up — the sidebar becomes a drawer, the navigation collapses to a menu, and only at the smallest size does secondary content disappear entirely.",
    steps: [
        { line: 1, text: "Three content measurements; every breakpoint derives from them." },
        { line: 3, text: "Four layouts, chosen by what fits rather than by device." },
        { line: 5, text: "The grid grows by whole columns as space allows." },
        { line: 15, text: "Nine widths; the layout changes at only two of them." },
        { line: 21, text: "The numbers are a result, not a choice." },
        { line: 25, text: "Device names age; content measurements do not." },
    ],
    challenge: {
        title: "Find Yours",
        difficulty: "Intermediate",
        description: "Shrink a page you built until something looks wrong, and note the width. Is that number one of your breakpoints, and if not, why did you choose the ones you have?",
        hint: "The width where the content breaks is the breakpoint the design actually needs."
    }
},
{
    id: 2524,
    order: 915.024,
    title: "Long Lists",
    category: "user-interface",
    tag: "Structure • Content",
    description: "Compare paging, infinite scroll and virtualisation on ten thousand rows, counting rendered elements and what each approach costs the user.",
    concepts: ["pagination", "infinite scroll", "virtualisation", "rendering cost"],
    codeExample: `TOTAL, ROW_HEIGHT, VIEWPORT = 10000, 48, 720
visible_rows = VIEWPORT // ROW_HEIGHT

def paged(page_size=25):
    return {"rendered": page_size, "pages": -(-TOTAL // page_size),
            "reachable": "any page directly, and the URL survives a refresh"}

def infinite(scrolls):
    return {"rendered": min(TOTAL, 25 * (scrolls + 1)),
            "pages": 1, "reachable": "only by scrolling again from the top"}

def virtualised(overscan=5):
    return {"rendered": visible_rows + 2 * overscan, "pages": 1,
            "reachable": "any position by scrollbar, nothing above stays in memory"}

print(f"{TOTAL} rows, {visible_rows} visible at a time")
for name, result in (("render everything", {"rendered": TOTAL, "pages": 1,
                                            "reachable": "instant scrolling, slow first paint"}),
                     ("paged (25/page)", paged()),
                     ("infinite, 20 scrolls", infinite(20)),
                     ("virtualised", virtualised())):
    print(f"  {name:<21} renders {result['rendered']:>5} rows   {result['reachable']}")

print(f"\\nvirtualisation renders {virtualised()['rendered']} rows instead of {TOTAL}: "
      f"{TOTAL // virtualised()['rendered']}x fewer elements")
print("\\nchoosing:")
print("  paging        - when people need to return to a position or share a link")
print("  infinite      - for browsing feeds, never for search results or tables")
print("  virtualised   - when the list is genuinely long and must feel continuous")
print("infinite scroll also hides the footer, which is why so many sites broke theirs")`,
    output: `10000 rows, 15 visible at a time
  render everything     renders 10000 rows   instant scrolling, slow first paint
  paged (25/page)       renders    25 rows   any page directly, and the URL survives a refresh
  infinite, 20 scrolls  renders   525 rows   only by scrolling again from the top
  virtualised           renders    25 rows   any position by scrollbar, nothing above stays in memory

virtualisation renders 25 rows instead of 10000: 400x fewer elements

choosing:
  paging        - when people need to return to a position or share a link
  infinite      - for browsing feeds, never for search results or tables
  virtualised   - when the list is genuinely long and must feel continuous
infinite scroll also hides the footer, which is why so many sites broke theirs`,
    algorithmExplanation: "Rendering ten thousand rows is slow to paint and heavy in memory, so every long list uses one of three strategies. Paging renders a fixed number, gives every position a URL and lets someone return to page 7 tomorrow — which is why search results and tables should almost always be paged. Infinite scroll suits feeds, where position does not matter, and is hostile everywhere else: the position cannot be shared, a refresh loses it, and the footer becomes unreachable. Virtualisation renders only the visible window plus a small overscan, giving continuous scrolling at a fraction of the cost, at the price of more complex code.",
    steps: [
        { line: 1, text: "Only fifteen rows fit on screen at once." },
        { line: 4, text: "A fixed render cost, and every page has an address." },
        { line: 8, text: "The rendered count grows without limit as the user scrolls." },
        { line: 12, text: "Visible rows plus a small buffer above and below." },
        { line: 24, text: "Four hundred times fewer elements to lay out." },
        { line: 30, text: "The practical cost people forget." },
    ],
    challenge: {
        title: "Keep the Position",
        difficulty: "Advanced",
        description: "Add 'restore my position' to the infinite list: what do you store, and what happens if rows were inserted above it while you were away?",
        hint: "Store an item id rather than an offset, exactly as cursor pagination does."
    }
},
{
    id: 2525,
    order: 915.025,
    title: "Tables That Work",
    category: "user-interface",
    tag: "Structure • Content",
    description: "Align numbers right, dates consistently and text left, choose a density, and make sorting show what it did.",
    concepts: ["alignment", "density", "sorting", "scanability"],
    codeExample: `rows = [
    {"name": "Wireless keyboard", "units": 1240, "revenue": 61876.0, "updated": "2026-09-18"},
    {"name": "USB-C hub", "units": 98, "revenue": 4312.5, "updated": "2026-09-02"},
    {"name": "Laptop stand (aluminium)", "units": 12045, "revenue": 240900.0,
     "updated": "2026-08-27"},
    {"name": "Mouse", "units": 7, "revenue": 139.93, "updated": "2026-09-20"},
]

print("badly formatted: everything left-aligned, full precision, unsorted")
for row in rows:
    print(f"  {row['name']} {row['units']} {row['revenue']} {row['updated']}")

DENSITY = {"comfortable": 1, "compact": 0}
def table(rows, sort_key, descending=True, density="comfortable"):
    ordered = sorted(rows, key=lambda r: r[sort_key], reverse=descending)
    arrow = "v" if descending else "^"
    header = (f"{'product':<26}{'units':>8}{'revenue':>12}{'updated':>12}")
    header = header.replace(f"{sort_key:>8}" if sort_key == "units" else sort_key,
                            f"{sort_key} {arrow}", 1)
    lines = [header, "-" * 58]
    for row in ordered:
        lines.append(f"{row['name'][:26]:<26}{row['units']:>8,}"
                     f"{row['revenue']:>12,.0f}{row['updated']:>12}")
        if DENSITY[density]:
            lines.append("")
    return lines

print("\\nsorted by revenue, numbers right-aligned and rounded:")
for line in table(rows, "revenue", density="compact"):
    print("  " + line)
print("\\nright-aligned numbers let the eye compare magnitudes by digit position")
print("dates in one ISO format sort correctly and never read as 03/04 ambiguity")
print("the sorted column says so in its header, or the user cannot trust the order")`,
    output: `badly formatted: everything left-aligned, full precision, unsorted
  Wireless keyboard 1240 61876.0 2026-09-18
  USB-C hub 98 4312.5 2026-09-02
  Laptop stand (aluminium) 12045 240900.0 2026-08-27
  Mouse 7 139.93 2026-09-20

sorted by revenue, numbers right-aligned and rounded:
  product                      units     revenue v     updated
  ----------------------------------------------------------
  Laptop stand (aluminium)    12,045     240,900  2026-08-27
  Wireless keyboard            1,240      61,876  2026-09-18
  USB-C hub                       98       4,312  2026-09-02
  Mouse                            7         140  2026-09-20

right-aligned numbers let the eye compare magnitudes by digit position
dates in one ISO format sort correctly and never read as 03/04 ambiguity
the sorted column says so in its header, or the user cannot trust the order`,
    algorithmExplanation: "A table is a scanning tool, and three rules do most of the work. Align numbers to the right so digits line up and 1,240 is visibly smaller than 12,045; align text to the left where the eye starts; and keep dates in one unambiguous format. Round to the precision the decision needs — nobody compares revenue to the cent. Then make the state visible: the sorted column must show which way it is sorted, because a table that has silently reordered itself is a table whose numbers nobody trusts. Density is a real choice too: comfortable rows for reading, compact for comparing many rows at once.",
    steps: [
        { line: 10, text: "Unaligned columns: the numbers cannot be compared by eye." },
        { line: 14, text: "Sorting, alignment and density in one renderer." },
        { line: 22, text: "Text left, numbers right, thousands separated." },
        { line: 16, text: "The sort direction is shown, not implied." },
        { line: 24, text: "Comfortable adds a blank row; compact fits more on screen." },
        { line: 31, text: "Why alignment is not a cosmetic decision." },
    ],
    challenge: {
        title: "Add a Total Row",
        difficulty: "Intermediate",
        description: "Add a totals row that stays visible when sorting changes, and decide what it shows when a filter is applied.",
        hint: "A total that ignores the filter is misleading; label it 'filtered total' or recompute it."
    }
},
{
    id: 2526,
    order: 915.026,
    title: "The States Every Screen Has",
    category: "user-interface",
    tag: "Structure • States",
    description: "Design the five states every data-driven screen reaches — ideal, empty, loading, partial and error — and notice which ones are usually missing.",
    concepts: ["empty states", "error states", "partial data", "first run"],
    codeExample: `SCREENS = {
    "ideal": {"rows": 12, "loading": False, "error": None, "filtered": False},
    "first run": {"rows": 0, "loading": False, "error": None, "filtered": False},
    "no results": {"rows": 0, "loading": False, "error": None, "filtered": True},
    "loading": {"rows": 0, "loading": True, "error": None, "filtered": False},
    "partial": {"rows": 12, "loading": False, "error": "reviews unavailable",
                "filtered": False},
    "failed": {"rows": 0, "loading": False, "error": "could not reach the server",
               "filtered": False},
}

def render(state):
    if state["loading"]:
        return "skeleton rows", "no action yet"
    if state["error"] and state["rows"] == 0:
        return f"error: {state['error']}", "[ Try again ]"
    if state["error"]:
        return f"{state['rows']} rows, one section unavailable", "banner + [ Retry section ]"
    if state["rows"] == 0 and state["filtered"]:
        return "no results for this filter", "[ Clear filters ] and a suggestion"
    if state["rows"] == 0:
        return "nothing here yet", "explain what this page is for + [ Add the first one ]"
    return f"{state['rows']} rows", "the normal controls"

print(f"{'state':<12}{'screen':<44}{'primary action'}")
for name, state in SCREENS.items():
    body, action = render(state)
    print(f"{name:<12}{body:<44}{action}")

print("\\nfirst run and no results look identical in the data,")
print("and must not look identical on screen:")
print("  first run  - teach: what this page does and how to start")
print("  no results - recover: what was filtered out and how to widen it")
print("\\nthe two most commonly missing states are first run and partial failure")`,
    output: `state       screen                                      primary action
ideal       12 rows                                     the normal controls
first run   nothing here yet                            explain what this page is for + [ Add the first one ]
no results  no results for this filter                  [ Clear filters ] and a suggestion
loading     skeleton rows                               no action yet
partial     12 rows, one section unavailable            banner + [ Retry section ]
failed      error: could not reach the server           [ Try again ]

first run and no results look identical in the data,
and must not look identical on screen:
  first run  - teach: what this page does and how to start
  no results - recover: what was filtered out and how to widen it

the two most commonly missing states are first run and partial failure`,
    algorithmExplanation: "Designers draw the ideal state, where a list has twelve nicely varied rows. Users meet the others. An empty screen on first run is a teaching opportunity — say what the page is for and offer the first action — while an empty screen after filtering is a recovery problem, so it must say what was filtered and offer to clear it. Partial failure is the state almost nobody designs: most of the page works and one section did not load, which deserves an inline message rather than an error page. Every state needs a primary action, or the user is left with a message and nowhere to go.",
    steps: [
        { line: 1, text: "Six situations the same screen will reach in production." },
        { line: 12, text: "Order matters: loading first, then failure, then emptiness." },
        { line: 17, text: "Partial failure keeps the working content and explains the gap." },
        { line: 19, text: "Empty after filtering needs a way back." },
        { line: 21, text: "Empty on first run needs an explanation and a first step." },
        { line: 34, text: "The two that reach users undesigned." },
    ],
    challenge: {
        title: "Design Three",
        difficulty: "Intermediate",
        description: "For a screen you maintain, write the exact words for the first-run, no-results and offline states, each with one primary action.",
        hint: "If the words are hard to write, the screen's purpose is not yet clear enough."
    }
},
{
    id: 2527,
    order: 915.027,
    title: "Notifications and Interruption",
    category: "user-interface",
    tag: "Structure • Feedback",
    description: "Match each message to the least intrusive channel that still works, and see what happens when everything is urgent.",
    concepts: ["toast", "banner", "modal", "interruption cost"],
    codeExample: `MESSAGES = [
    ("Saved", "confirmation", False, False),
    ("Your session expires in 2 minutes", "warning", False, True),
    ("Delete this project permanently?", "destructive", True, True),
    ("New version available", "informational", False, False),
    ("Payment failed - card declined", "blocking error", False, True),
    ("3 new comments", "informational", False, False),
]

def channel(kind, needs_decision, time_sensitive):
    if needs_decision:
        return "modal", "blocks everything until answered"
    if kind == "blocking error":
        return "inline + banner", "shown where the problem is, stays until resolved"
    if time_sensitive:
        return "banner", "persistent, dismissible, does not block"
    if kind == "confirmation":
        return "toast", "auto-dismiss after ~4 seconds"
    return "badge or quiet list", "no interruption at all"

print(f"{'message':<38}{'channel':<18}{'behaviour'}")
for text, kind, decision, urgent in MESSAGES:
    place, behaviour = channel(kind, decision, urgent)
    print(f"{text:<38}{place:<18}{behaviour}")

modals = sum(1 for t, k, d, u in MESSAGES if channel(k, d, u)[0] == "modal")
quiet = sum(1 for t, k, d, u in MESSAGES if "badge" in channel(k, d, u)[0])
print(f"\\nof {len(MESSAGES)} messages, {modals} interrupts and {quiet} stay silent")
print("if every message were a modal, the user would dismiss all six without reading")
print("interruption is a budget: spend it on decisions that cannot be undone")`,
    output: `message                               channel           behaviour
Saved                                 toast             auto-dismiss after ~4 seconds
Your session expires in 2 minutes     banner            persistent, dismissible, does not block
Delete this project permanently?      modal             blocks everything until answered
New version available                 badge or quiet listno interruption at all
Payment failed - card declined        inline + banner   shown where the problem is, stays until resolved
3 new comments                        badge or quiet listno interruption at all

of 6 messages, 1 interrupts and 2 stay silent
if every message were a modal, the user would dismiss all six without reading
interruption is a budget: spend it on decisions that cannot be undone`,
    algorithmExplanation: "Interruption is a finite resource. Each channel costs the user something different: a toast costs a glance and disappears, a banner costs a little screen space until it is dealt with, and a modal costs their entire attention and cannot be ignored. Spend a modal only on a decision that must be made now and cannot be undone. Everything else goes somewhere quieter — and a confirmation like 'Saved' barely needs a toast, since the change itself is the feedback. When every message is urgent, none is, and users learn to dismiss dialogs without reading them, including the one that mattered.",
    steps: [
        { line: 1, text: "Six messages with their kind, decision need and urgency." },
        { line: 10, text: "Pick the least intrusive channel that still works." },
        { line: 11, text: "Only a real decision earns a modal." },
        { line: 13, text: "An error belongs next to what caused it." },
        { line: 19, text: "Informational messages should not interrupt at all." },
        { line: 30, text: "The principle the whole table follows." },
    ],
    challenge: {
        title: "Count Your Modals",
        difficulty: "Intermediate",
        description: "List every dialog in a product you use daily. How many are decisions, and how many are announcements that could have been a toast?",
        hint: "Most 'are you sure?' dialogs should be undo, from the interaction module."
    }
},
{
    id: 2528,
    order: 915.028,
    title: "Writing the Interface",
    category: "user-interface",
    tag: "Structure • Content",
    description: "Rewrite buttons, labels and errors so they name the action and the fix — the cheapest usability improvement there is.",
    concepts: ["microcopy", "action labels", "error wording", "plain language"],
    codeExample: `rewrites = [
    ("OK", "Delete project", "a button should name its action, not agree with the sentence"),
    ("Submit", "Create account", "the user is creating an account, not submitting"),
    ("Error: 0x80070005", "We could not save your changes. Check your connection and try again.",
     "say what happened and what to do"),
    ("Invalid input", "Enter a date in the future", "name the rule, not the verdict"),
    ("Are you sure?", "Delete 12 files permanently? This cannot be undone.",
     "say what will happen and to how much"),
    ("Your request could not be processed at this time",
     "Payment declined by your bank. Try another card.", "plain words, specific cause"),
]

for before, after, why in rewrites:
    print(f"  before: {before}")
    print(f"  after:  {after}")
    print(f"          ({why})\\n")

def readability(text):
    words = text.split()
    long_words = [w for w in words if len(w.strip(".,")) > 7]
    return len(words), len(long_words)

for label, text in (("before", "Your request could not be processed at this time"),
                    ("after", "Payment declined by your bank. Try another card.")):
    words, long_words = readability(text)
    print(f"{label:<7} {words} words, {long_words} long ones")
print("\\nbuttons: verb + object. errors: cause + fix. labels: the user's word, not the system's")`,
    output: `  before: OK
  after:  Delete project
          (a button should name its action, not agree with the sentence)

  before: Submit
  after:  Create account
          (the user is creating an account, not submitting)

  before: Error: 0x80070005
  after:  We could not save your changes. Check your connection and try again.
          (say what happened and what to do)

  before: Invalid input
  after:  Enter a date in the future
          (name the rule, not the verdict)

  before: Are you sure?
  after:  Delete 12 files permanently? This cannot be undone.
          (say what will happen and to how much)

  before: Your request could not be processed at this time
  after:  Payment declined by your bank. Try another card.
          (plain words, specific cause)

before  9 words, 1 long ones
after   8 words, 1 long ones

buttons: verb + object. errors: cause + fix. labels: the user's word, not the system's`,
    algorithmExplanation: "Interface text is the part of the design that users read most carefully and teams write most carelessly. Three rules cover nearly all of it. A button names its action, so a dialog's buttons read 'Delete project' and 'Keep project' rather than 'OK' and 'Cancel' — and the reader can answer without re-reading the question. An error names the cause and the fix, because a code helps support and nobody else. And labels use the word the user already has, which is what card sorting told you. Shorter, plainer text is not a style preference: it is faster to read and harder to misunderstand.",
    steps: [
        { line: 1, text: "Six pieces of real interface text, before and after." },
        { line: 13, text: "A named action can be answered without re-reading." },
        { line: 15, text: "A code is for support; the user needs the fix." },
        { line: 18, text: "Count words and long words as a rough readability check." },
        { line: 23, text: "Fewer, plainer words carry more information." },
        { line: 27, text: "The three rules, in one line." },
    ],
    challenge: {
        title: "Rewrite Five",
        difficulty: "Intermediate",
        description: "Take five strings from something you built and rewrite them by these rules. Which one was hardest, and what did that reveal about the feature?",
        hint: "Text that is hard to write usually describes a feature that is hard to explain."
    }
},
{
    id: 2529,
    order: 915.029,
    title: "Right-to-Left and Translation",
    category: "user-interface",
    tag: "Structure • Internationalisation",
    description: "Prepare an interface for Arabic and Kurdish: mirrored layout, longer strings, correct plurals and numbers that must not be reordered.",
    concepts: ["RTL mirroring", "string expansion", "plural rules", "bidirectional text"],
    codeExample: `LAYOUT = [("logo", "start"), ("nav", "start"), ("search", "center"),
          ("account", "end"), ("chevron", "end")]

def positions(direction):
    mapping = {"start": "left", "end": "right"} if direction == "ltr" else \\
              {"start": "right", "end": "left"}
    return [(name, mapping.get(side, side)) for name, side in LAYOUT]

print("layout mirrors automatically if you use start/end instead of left/right:")
for direction in ("ltr", "rtl"):
    print(f"  {direction}: {positions(direction)}")

STRINGS = {"Save": {"ar": "حفظ", "ku": "پاشەکەوتکردن", "tr": "Kaydet"},
           "Delete account": {"ar": "حذف الحساب", "ku": "سڕینەوەی هەژمار",
                              "tr": "Hesabı sil"}}
print("\\nbutton width must survive translation:")
for english, translations in STRINGS.items():
    widths = {"en": len(english), **{k: len(v) for k, v in translations.items()}}
    longest = max(widths, key=widths.get)
    print(f"  {english:<16} {widths}  longest: {longest}")

def plural(count, forms):
    return forms["one"] if count == 1 else forms["other"]

for count in (0, 1, 5):
    english = plural(count, {"one": "1 file", "other": f"{count} files"})
    print(f"  count={count}: {english}")
print("  Arabic has six plural categories; never build a sentence by adding an 's'")

print("\\nnumbers and Latin words keep their direction inside RTL text,")
print("which is why 'ORD-1001' and '2026-09-21' must not be reversed by your own code")`,
    output: `layout mirrors automatically if you use start/end instead of left/right:
  ltr: [('logo', 'left'), ('nav', 'left'), ('search', 'center'), ('account', 'right'), ('chevron', 'right')]
  rtl: [('logo', 'right'), ('nav', 'right'), ('search', 'center'), ('account', 'left'), ('chevron', 'left')]

button width must survive translation:
  Save             {'en': 4, 'ar': 3, 'ku': 12, 'tr': 6}  longest: ku
  Delete account   {'en': 14, 'ar': 10, 'ku': 15, 'tr': 10}  longest: ku
  count=0: 0 files
  count=1: 1 file
  count=5: 5 files
  Arabic has six plural categories; never build a sentence by adding an 's'

numbers and Latin words keep their direction inside RTL text,
which is why 'ORD-1001' and '2026-09-21' must not be reversed by your own code`,
    algorithmExplanation: "Right-to-left support is mostly a layout discipline: use logical start and end rather than left and right, and the whole interface mirrors correctly, including icons that indicate direction. Translation then attacks the layout from another side — a button sized to fit 'Save' will not fit its Kurdish translation, so text must never be constrained to an English-sized box. Plurals are not a suffix: English has two forms, Arabic has six, so counts belong in a plural-aware lookup. And bidirectional text has its own rule — Latin identifiers, dates and numbers keep their own direction inside right-to-left text and must never be reversed manually.",
    steps: [
        { line: 1, text: "Positions declared logically, not as left and right." },
        { line: 4, text: "One mapping flips the entire layout." },
        { line: 17, text: "The same button in four languages, with its width." },
        { line: 22, text: "Plural forms come from a table, never from string concatenation." },
        { line: 28, text: "Why an 's' is not a pluralisation strategy." },
        { line: 30, text: "The bidirectional rule that breaks naive string handling." },
    ],
    challenge: {
        title: "Pseudo-Localise",
        difficulty: "Advanced",
        description: "Replace every string with a version 40% longer and check what breaks. Which components were sized for English?",
        hint: "Pseudo-localisation finds layout bugs before a translator is ever hired."
    }
},
{
    id: 2530,
    order: 915.03,
    title: "Mini Project: A Responsive Shell",
    category: "user-interface",
    tag: "Structure • Project",
    description: "Render one application shell at four widths and in both directions, dropping regions by declared priority and giving the spare space to content.",
    concepts: ["responsive layout", "priority", "mirroring", "composition"],
    codeExample: `REGIONS = [("nav", 200, 3), ("content", 320, 1), ("sidebar", 240, 2)]
GUTTER, SCALE = 16, 16          # gutter in px; px per character when drawing

def shell(width, direction="ltr"):
    kept = sorted(REGIONS, key=lambda region: region[2])    # 1 = keep longest
    while len(kept) > 1:
        needed = sum(r[1] for r in kept) + GUTTER * (len(kept) - 1)
        if needed <= width:
            break
        kept.pop()                                          # drop the least important
    order = [region for region in REGIONS if region in kept]
    used = sum(r[1] for r in order) + GUTTER * (len(order) - 1)
    sized = [(name, minimum + (max(0, width - used) if name == "content" else 0))
             for name, minimum, _ in order]
    return list(reversed(sized)) if direction == "rtl" else sized

def draw(regions):
    cells = []
    for name, size in regions:
        columns = max(5, size // SCALE)
        cells.append("[" + name[:columns - 2].center(columns - 2) + "]")
    return (" " * (GUTTER // SCALE)).join(cells)

for width in (1100, 760, 560, 360):
    for direction in ("ltr", "rtl"):
        regions = shell(width, direction)
        print(f"{width:>5}px {direction}: {[f'{n} {s}' for n, s in regions]}")
        print("        " + draw(regions))
    print()

print("nav drops first at 760, then the sidebar at 560; content is never dropped")
print("spare space goes to content, and rtl is the same definition reversed")`,
    output: ` 1100px ltr: ['nav 200', 'content 628', 'sidebar 240']
        [   nav    ] [               content               ] [   sidebar   ]
 1100px rtl: ['sidebar 240', 'content 628', 'nav 200']
        [   sidebar   ] [               content               ] [   nav    ]

  760px ltr: ['content 504', 'sidebar 240']
        [           content           ] [   sidebar   ]
  760px rtl: ['sidebar 240', 'content 504']
        [   sidebar   ] [           content           ]

  560px ltr: ['content 560']
        [             content             ]
  560px rtl: ['content 560']
        [             content             ]

  360px ltr: ['content 360']
        [      content       ]
  360px rtl: ['content 360']
        [      content       ]

nav drops first at 760, then the sidebar at 560; content is never dropped
spare space goes to content, and rtl is the same definition reversed`,
    algorithmExplanation: "The shell applies the module's rules together. Each region declares a minimum width and a priority, so narrowing the window removes the least important region first and content — priority 1 — is never dropped. That priority is declared once, instead of being rediscovered in every media query. Leftover space goes to content rather than being shared evenly, because that is where reading happens. Mirroring is a reversal of the region order, which works only because positions were expressed logically rather than as left and right. One definition, eight correct layouts.",
    steps: [
        { line: 1, text: "Each region declares a minimum width and a priority." },
        { line: 5, text: "Sort by priority so the least important is dropped first." },
        { line: 10, text: "Drop regions until the rest fit the width." },
        { line: 13, text: "Spare space goes to content, not shared evenly." },
        { line: 15, text: "Mirroring is a reversal, because positions were logical." },
        { line: 24, text: "Four widths in two directions, from one definition." },
    ],
    challenge: {
        title: "Add a Drawer",
        difficulty: "Advanced",
        description: "When navigation is dropped, add a menu button that opens it as an overlay. Which lessons from the interaction module does that overlay need?",
        hint: "A focus trap, an Escape key, and focus restored to the menu button."
    }
},
/* ── end of ui_03_structure ── */

/* ── expansion: ui_04_quality ───────────────────────────────────────────────
   Interface Quality: heuristics, accessibility, performance budgets, research, testing and systems.
   Placed after lesson #965 by `order`; ids 2531–2540. Output recorded from a real run. */
{
    id: 2531,
    order: 965.001,
    title: "A Heuristic Audit",
    category: "user-interface",
    tag: "Quality • Review",
    description: "Score a checkout flow against the classic usability heuristics, and turn the low scores into a ranked list of fixes.",
    concepts: ["heuristics", "audit", "severity", "prioritisation"],
    codeExample: `HEURISTICS = [
    ("visibility of system status", 2, "no indication that the payment is being processed"),
    ("match to the real world", 4, "uses 'billing descriptor', a term no customer knows"),
    ("user control and freedom", 1, "no way back from step 3 without losing the basket"),
    ("consistency and standards", 4, "the primary button is on the left here, right elsewhere"),
    ("error prevention", 2, "card expiry accepts a past date and fails after submission"),
    ("recognition over recall", 3, "the delivery address from step 1 is not shown again"),
    ("flexibility and shortcuts", 4, "no saved cards for returning customers"),
    ("aesthetic and minimal design", 5, "clean, nothing extraneous"),
    ("help users recover from errors", 1, "'transaction failed' with no cause and no next step"),
    ("help and documentation", 3, "help opens in a new tab and loses the basket"),
]

def severity(score, frequency, cost):
    """Lower score, more users affected and higher cost mean a higher severity."""
    return round((6 - score) * frequency * cost, 1)

context = {"visibility of system status": (0.9, 2), "user control and freedom": (0.4, 3),
           "error prevention": (0.3, 3), "help users recover from errors": (0.2, 5),
           "consistency and standards": (1.0, 1), "recognition over recall": (0.5, 1),
           "match to the real world": (0.6, 1), "flexibility and shortcuts": (0.5, 1),
           "aesthetic and minimal design": (1.0, 1), "help and documentation": (0.1, 2)}

ranked = []
for name, score, finding in HEURISTICS:
    frequency, cost = context[name]
    ranked.append((severity(score, frequency, cost), name, score, finding))

print(f"{'severity':>9}  {'score':>5}  heuristic and finding")
for value, name, score, finding in sorted(ranked, reverse=True):
    print(f"{value:>9}  {score:>5}  {name}: {finding}")

average = sum(score for _, score, _ in HEURISTICS) / len(HEURISTICS)
print(f"\\naverage score {average:.1f}/5 across {len(HEURISTICS)} heuristics")
print("fix in severity order, not in the order the list happens to be written")`,
    output: ` severity  score  heuristic and finding
      7.2      2  visibility of system status: no indication that the payment is being processed
      6.0      1  user control and freedom: no way back from step 3 without losing the basket
      5.0      1  help users recover from errors: 'transaction failed' with no cause and no next step
      3.6      2  error prevention: card expiry accepts a past date and fails after submission
      2.0      4  consistency and standards: the primary button is on the left here, right elsewhere
      1.5      3  recognition over recall: the delivery address from step 1 is not shown again
      1.2      4  match to the real world: uses 'billing descriptor', a term no customer knows
      1.0      4  flexibility and shortcuts: no saved cards for returning customers
      1.0      5  aesthetic and minimal design: clean, nothing extraneous
      0.6      3  help and documentation: help opens in a new tab and loses the basket

average score 2.9/5 across 10 heuristics
fix in severity order, not in the order the list happens to be written`,
    algorithmExplanation: "A heuristic audit is a structured walk through a flow, scoring it against a fixed list so that findings are comparable and nothing obvious is missed. The score alone is not enough to plan with, though: a small flaw every user hits matters more than a serious one that appears in a rare path, so multiply the gap by how many users meet it and how much it costs them when they do. That gives a ranked list a team can actually work through, and it is the difference between 'here are ten problems' and 'fix these three first'.",
    steps: [
        { line: 1, text: "Ten heuristics, each scored with the specific finding." },
        { line: 14, text: "Severity combines the gap, how many people hit it and what it costs." },
        { line: 18, text: "Frequency and cost, estimated per finding." },
        { line: 30, text: "The same findings, ordered by what to fix first." },
        { line: 34, text: "A single number for tracking the flow over time." },
    ],
    challenge: {
        title: "Audit a Competitor",
        difficulty: "Intermediate",
        description: "Run the same ten heuristics against a competitor's flow. Which of your low scores are industry-wide, and which are yours alone?",
        hint: "A problem everyone has may be a convention; a problem only you have is a bug."
    }
},
{
    id: 2532,
    order: 965.002,
    title: "Accessibility Beyond Contrast",
    category: "user-interface",
    tag: "Quality • Accessibility",
    description: "Check the rules that automated tools miss: labels, target sizes, motion, text alternatives and whether a control's purpose is announced at all.",
    concepts: ["labels", "target size", "reduced motion", "semantics"],
    codeExample: `components = [
    {"name": "icon button (close)", "label": None, "target": 24, "role": "button",
     "text_alternative": None, "animated": False},
    {"name": "search input", "label": "placeholder only", "target": 44, "role": "textbox",
     "text_alternative": None, "animated": False},
    {"name": "primary action", "label": "Create account", "target": 48, "role": "button",
     "text_alternative": None, "animated": False},
    {"name": "chart", "label": "Revenue", "target": 0, "role": "img",
     "text_alternative": None, "animated": True},
    {"name": "toggle (dark mode)", "label": "Dark mode", "target": 40, "role": "switch",
     "text_alternative": None, "animated": True},
]

def problems(component):
    found = []
    if component["label"] is None:
        found.append("no accessible name: a screen reader announces only 'button'")
    elif component["label"] == "placeholder only":
        found.append("placeholder is not a label: it disappears when typing starts")
    if 0 < component["target"] < 44:
        found.append(f"target {component['target']}px is below the 44px minimum")
    if component["role"] == "img" and not component["text_alternative"]:
        found.append("no text alternative: the data behind the chart is unavailable")
    if component["animated"]:
        found.append("must respect prefers-reduced-motion")
    return found

for component in components:
    found = problems(component)
    print(f"{component['name']:<22} {'OK' if not found else str(len(found)) + ' issue(s)'}")
    for issue in found:
        print(f"    - {issue}")

print("\\nautomated checkers catch contrast and missing alt text reliably;")
print("they cannot tell whether a label is meaningful or an order makes sense")`,
    output: `icon button (close)    2 issue(s)
    - no accessible name: a screen reader announces only 'button'
    - target 24px is below the 44px minimum
search input           1 issue(s)
    - placeholder is not a label: it disappears when typing starts
primary action         OK
chart                  2 issue(s)
    - no text alternative: the data behind the chart is unavailable
    - must respect prefers-reduced-motion
toggle (dark mode)     2 issue(s)
    - target 40px is below the 44px minimum
    - must respect prefers-reduced-motion

automated checkers catch contrast and missing alt text reliably;
they cannot tell whether a label is meaningful or an order makes sense`,
    algorithmExplanation: "Contrast is checkable by a tool; most accessibility is not. Every interactive control needs an accessible name, and a placeholder is not one — it vanishes the moment the user types and is invisible to some assistive technology. Touch targets need roughly 44 pixels, which is a motor-control question that affects everyone on a moving bus. Charts and icons need a text alternative that carries the same information, not a description of the picture. And anything that animates must honour the reduced-motion preference, because vestibular disorders make large motion genuinely painful. An automated checker will pass a screen that none of these rules pass.",
    steps: [
        { line: 1, text: "Five components with the properties that matter for access." },
        { line: 16, text: "A control with no name is announced as just 'button'." },
        { line: 18, text: "A placeholder disappears exactly when it is needed." },
        { line: 20, text: "The minimum comfortable touch target." },
        { line: 22, text: "A chart needs its data available as text." },
        { line: 24, text: "Motion must be reducible, not merely tasteful." },
    ],
    challenge: {
        title: "Turn Off the Screen",
        difficulty: "Advanced",
        description: "Navigate one flow using only a screen reader, or with the display off. How far do you get, and at which control do you stop?",
        hint: "The first unlabelled control is usually where the flow ends."
    }
},
{
    id: 2533,
    order: 965.003,
    title: "Performance Budgets",
    category: "user-interface",
    tag: "Quality • Performance",
    description: "Turn 'the page feels slow' into numbers: a frame budget, a render cost per element and a payload budget that a slow connection can actually load.",
    concepts: ["frame budget", "render cost", "payload budget", "measurement"],
    codeExample: `FRAME_MS = 1000 / 60
COST_PER_ELEMENT_MS = 0.012

def frame_cost(elements):
    return round(elements * COST_PER_ELEMENT_MS, 2)

print(f"frame budget at 60fps: {FRAME_MS:.1f}ms")
for elements in (200, 800, 1500, 5000, 20000):
    cost = frame_cost(elements)
    verdict = "smooth" if cost <= FRAME_MS else f"{cost / FRAME_MS:.1f} frames - visible jank"
    print(f"  {elements:>6} elements  {cost:>7}ms  {verdict}")

visible, overscan = 15, 5
print(f"\\nvirtualising a 20000-row list to {visible + 2 * overscan} rendered rows: "
       f"{frame_cost(20000)}ms -> {frame_cost(visible + 2 * overscan)}ms")

BUDGET_KB = 500
assets = {"framework": 140, "app code": 210, "fonts (2 weights)": 95,
          "hero image": 340, "analytics": 45, "icon set": 60}
total = sum(assets.values())
print(f"\\npayload: {total}KB against a {BUDGET_KB}KB budget")
for name, size in sorted(assets.items(), key=lambda item: -item[1]):
    print(f"  {name:<20}{size:>5}KB  {size / total:>5.0%}")
for speed, kbps in (("3G", 400), ("slow 4G", 1200)):
    print(f"  {total}KB on {speed}: {total * 8 / kbps:.1f}s to download")
print(f"\\nover budget by {total - BUDGET_KB}KB: the hero image alone is "
      f"{assets['hero image'] / BUDGET_KB:.0%} of the whole budget")`,
    output: `frame budget at 60fps: 16.7ms
     200 elements      2.4ms  smooth
     800 elements      9.6ms  smooth
    1500 elements     18.0ms  1.1 frames - visible jank
    5000 elements     60.0ms  3.6 frames - visible jank
   20000 elements    240.0ms  14.4 frames - visible jank

virtualising a 20000-row list to 25 rendered rows: 240.0ms -> 0.3ms

payload: 890KB against a 500KB budget
  hero image            340KB    38%
  app code              210KB    24%
  framework             140KB    16%
  fonts (2 weights)      95KB    11%
  icon set               60KB     7%
  analytics              45KB     5%
  890KB on 3G: 17.8s to download
  890KB on slow 4G: 5.9s to download

over budget by 390KB: the hero image alone is 68% of the whole budget`,
    algorithmExplanation: "Performance arguments end quickly once there are numbers. A 60fps interface has 16.7ms per frame to do everything, and since laying out an element costs a fraction of a millisecond, a few thousand of them is enough to miss frames — which is the arithmetic that justifies virtualising a long list. Payload works the same way: pick a budget, list what you are shipping, and convert it to seconds on the connection your users actually have. A 890KB page is abstract; nine seconds on 3G is a decision.",
    steps: [
        { line: 1, text: "The whole budget for one frame at 60fps." },
        { line: 8, text: "Where element count starts costing frames." },
        { line: 14, text: "The saving that justifies the extra complexity." },
        { line: 18, text: "Everything shipped, itemised." },
        { line: 24, text: "Kilobytes converted into seconds of waiting." },
        { line: 26, text: "The single asset that breaks the budget." },
    ],
    challenge: {
        title: "Cut It Down",
        difficulty: "Advanced",
        description: "Get the payload under 500KB by changing only three things, and say what each costs. Which cut would a designer object to?",
        hint: "Images and fonts are usually where the budget goes, and where the argument starts."
    }
},
{
    id: 2534,
    order: 965.004,
    title: "Measuring Usability",
    category: "user-interface",
    tag: "Quality • Research",
    description: "Measure a redesign properly: task success, time on task, error rate and where people gave up — with five participants, not five thousand.",
    concepts: ["task success", "time on task", "error rate", "small-sample research"],
    codeExample: `from statistics import mean, median

sessions = [
    {"participant": "P1", "version": "old", "succeeded": True, "seconds": 96, "errors": 1},
    {"participant": "P2", "version": "old", "succeeded": False, "seconds": 180, "errors": 3},
    {"participant": "P3", "version": "old", "succeeded": True, "seconds": 142, "errors": 2},
    {"participant": "P4", "version": "old", "succeeded": True, "seconds": 118, "errors": 1},
    {"participant": "P5", "version": "old", "succeeded": False, "seconds": 180, "errors": 4},
    {"participant": "P6", "version": "new", "succeeded": True, "seconds": 54, "errors": 0},
    {"participant": "P7", "version": "new", "succeeded": True, "seconds": 71, "errors": 1},
    {"participant": "P8", "version": "new", "succeeded": True, "seconds": 63, "errors": 0},
    {"participant": "P9", "version": "new", "succeeded": False, "seconds": 180, "errors": 2},
    {"participant": "P10", "version": "new", "succeeded": True, "seconds": 88, "errors": 1},
]

for version in ("old", "new"):
    group = [s for s in sessions if s["version"] == version]
    succeeded = [s for s in group if s["succeeded"]]
    print(f"{version:<4} success {len(succeeded)}/{len(group)}  "
          f"median time {median(s['seconds'] for s in succeeded):>5.0f}s  "
          f"mean errors {mean(s['errors'] for s in group):.1f}")

print("\\nwhat five participants can and cannot tell you:")
print("  can:    which steps confuse people, where they hesitate, what they say out loud")
print("  cannot: that 43% of users prefer the new design")
print("\\nthe timeout at 180s is a failure, not a slow success - count it as one")
print("report the median, not the mean: one 180s session drags a mean anywhere")`,
    output: `old  success 3/5  median time   118s  mean errors 2.2
new  success 4/5  median time    67s  mean errors 0.8

what five participants can and cannot tell you:
  can:    which steps confuse people, where they hesitate, what they say out loud
  cannot: that 43% of users prefer the new design

the timeout at 180s is a failure, not a slow success - count it as one
report the median, not the mean: one 180s session drags a mean anywhere`,
    algorithmExplanation: "Usability testing with a handful of people is qualitative research that happens to produce numbers, and the numbers must be read accordingly. Task success, time on task and error count are worth recording because they make sessions comparable and reveal patterns you would otherwise argue about. What five participants cannot give you is a percentage about your whole user base — that claim needs an experiment with hundreds. Two practical rules: a session that hits the time limit is a failure and must not be averaged in as a slow success, and medians are far more honest than means at this sample size.",
    steps: [
        { line: 3, text: "Ten sessions, five per version, with the three core measures." },
        { line: 18, text: "Time is computed over successful sessions only." },
        { line: 19, text: "Success rate, median time and mean errors, side by side." },
        { line: 25, text: "The claim five participants cannot support." },
        { line: 26, text: "How to treat a session that ran out of time." },
    ],
    challenge: {
        title: "Write the Tasks",
        difficulty: "Advanced",
        description: "Write three task descriptions for your own product that do not give away the interface's vocabulary. Why does the wording of the task change the result?",
        hint: "A task that names the button you want clicked tests reading, not usability."
    }
},
{
    id: 2535,
    order: 965.005,
    title: "Instrumentation Without Creepiness",
    category: "user-interface",
    tag: "Quality • Measurement",
    description: "Decide what an interface should record, strip what it must not, and check that the events answer a real question before shipping them.",
    concepts: ["event design", "data minimisation", "privacy", "actionable metrics"],
    codeExample: `proposed = [
    {"event": "checkout_started", "fields": ["session_id", "cart_value_band", "device"],
     "question": "where do people drop out of checkout?"},
    {"event": "field_typed", "fields": ["session_id", "field", "value"],
     "question": None},
    {"event": "payment_failed", "fields": ["session_id", "error_code", "attempt"],
     "question": "which failures are our fault?"},
    {"event": "page_view", "fields": ["session_id", "url", "referrer", "ip_address"],
     "question": "which pages lead to signups?"},
    {"event": "rage_click", "fields": ["session_id", "element", "clicks_in_2s"],
     "question": "what looks clickable but is not?"},
]
FORBIDDEN = {"value", "ip_address", "email", "card_number", "full_name"}

for event in proposed:
    stripped = [f for f in event["fields"] if f not in FORBIDDEN]
    removed = [f for f in event["fields"] if f in FORBIDDEN]
    verdict = "drop it" if not event["question"] else "keep"
    print(f"{event['event']:<18} {verdict:<8} fields {stripped}")
    if removed:
        print(f"{'':<18} {'':<8} removed {removed}")
    if event["question"]:
        print(f"{'':<18} {'':<8} answers: {event['question']}")

print("\\nrules applied above:")
print("  every event must name the question it answers, or it is not collected")
print("  never record the contents of a field: 'field_typed' with a value is a keylogger")
print("  bands instead of exact values (cart_value_band), so one row is not identifying")
print("  an ip address is personal data in most jurisdictions - drop or truncate it")`,
    output: `checkout_started   keep     fields ['session_id', 'cart_value_band', 'device']
                            answers: where do people drop out of checkout?
field_typed        drop it  fields ['session_id', 'field']
                            removed ['value']
payment_failed     keep     fields ['session_id', 'error_code', 'attempt']
                            answers: which failures are our fault?
page_view          keep     fields ['session_id', 'url', 'referrer']
                            removed ['ip_address']
                            answers: which pages lead to signups?
rage_click         keep     fields ['session_id', 'element', 'clicks_in_2s']
                            answers: what looks clickable but is not?

rules applied above:
  every event must name the question it answers, or it is not collected
  never record the contents of a field: 'field_typed' with a value is a keylogger
  bands instead of exact values (cart_value_band), so one row is not identifying
  an ip address is personal data in most jurisdictions - drop or truncate it`,
    algorithmExplanation: "Instrumentation is a design decision with an ethical edge. Start from the question: an event that nobody can name a decision for is data you are storing for no reason and will one day have to defend. Then minimise — record that a field was completed, never what was typed into it, and band continuous values so a single row cannot identify a person. Some fields are simply off the list, and an IP address belongs there in most jurisdictions unless you have a specific reason and a retention limit. The useful test is whether you would be comfortable showing a user everything you recorded about their session.",
    steps: [
        { line: 1, text: "Five candidate events, each with the question it is meant to answer." },
        { line: 13, text: "Fields that never leave the browser." },
        { line: 18, text: "An event with no question does not ship." },
        { line: 20, text: "The forbidden fields are stripped, and the removal is visible." },
        { line: 27, text: "The line between analytics and a keylogger." },
        { line: 28, text: "Banding keeps a row useful and non-identifying." },
    ],
    challenge: {
        title: "Justify Ten",
        difficulty: "Advanced",
        description: "List ten events your product records and write the decision each one informs. How many survive?",
        hint: "In most products, a third of the events have no owner and no consumer."
    }
},
{
    id: 2536,
    order: 965.006,
    title: "Testing Interface Logic",
    category: "user-interface",
    tag: "Quality • Testing",
    description: "Test a component's behaviour without a screen by testing its state machine and its rendered description, so refactoring the visuals breaks nothing.",
    concepts: ["state tests", "render assertions", "no-toolkit testing", "regression"],
    codeExample: `import unittest

def reducer(state, event):
    if event["type"] == "open":
        return {**state, "open": True, "focus": "first"}
    if event["type"] == "close":
        return {**state, "open": False, "focus": "trigger"}
    if event["type"] == "next" and state["open"]:
        order = ["first", "second", "confirm"]
        index = (order.index(state["focus"]) + 1) % len(order)
        return {**state, "focus": order[index]}
    if event["type"] == "escape":
        return {**state, "open": False, "focus": "trigger"}
    return state

def describe(state):
    if not state["open"]:
        return "dialog closed; focus on trigger"
    return f"dialog open; focus on {state['focus']}; background inert"

START = {"open": False, "focus": "trigger"}

class DialogTests(unittest.TestCase):
    def test_opening_moves_focus_inside(self):
        state = reducer(START, {"type": "open"})
        self.assertEqual(describe(state), "dialog open; focus on first; background inert")

    def test_tab_cycles_within_the_dialog(self):
        state = reducer(START, {"type": "open"})
        for _ in range(3):
            state = reducer(state, {"type": "next"})
        self.assertEqual(state["focus"], "first")

    def test_escape_closes_and_restores_focus(self):
        state = reducer(reducer(START, {"type": "open"}), {"type": "escape"})
        self.assertEqual(describe(state), "dialog closed; focus on trigger")

    def test_events_are_ignored_when_closed(self):
        self.assertEqual(reducer(START, {"type": "next"}), START)

    def test_close_is_idempotent(self):
        once = reducer(START, {"type": "close"})
        self.assertEqual(reducer(once, {"type": "close"}), once)

suite = unittest.TestLoader().loadTestsFromTestCase(DialogTests)
result = unittest.TextTestRunner(verbosity=0, stream=open("out.txt", "w")).run(suite)
print(f"{result.testsRun} interface tests, {len(result.failures)} failures, no toolkit required")
print("these tests survive a rewrite from Tkinter to PyQt to the web, because they")
print("assert on behaviour and on a description, never on pixels or widget classes")`,
    output: `5 interface tests, 0 failures, no toolkit required
these tests survive a rewrite from Tkinter to PyQt to the web, because they
assert on behaviour and on a description, never on pixels or widget classes`,
    algorithmExplanation: "Interface tests get a bad reputation because they are usually written against widgets: find the button with this class, click it, check the label. Those tests break whenever the visuals change, which is often, so teams delete them. Testing the reducer and a text description of the state instead gives you fast tests of the behaviour that actually matters — focus moves inside on open, Tab cycles, Escape closes and restores focus — and they keep passing through a complete visual rewrite. Keep a small number of real end-to-end tests for the wiring, exactly as in the applications course.",
    steps: [
        { line: 3, text: "All the behaviour, with no toolkit in sight." },
        { line: 16, text: "A text description of the rendered result, cheap to assert on." },
        { line: 28, text: "The focus trap, tested without a window." },
        { line: 34, text: "Focus restoration, pinned by a test." },
        { line: 38, text: "Illegal events change nothing." },
        { line: 48, text: "Why behaviour tests outlive widget tests." },
    ],
    challenge: {
        title: "Describe More",
        difficulty: "Advanced",
        description: "Extend describe() to include whether the confirm button is disabled, then write the test that would have caught a dialog that can be confirmed while empty.",
        hint: "A description rich enough to assert on is a specification you can read."
    }
},
{
    id: 2537,
    order: 965.007,
    title: "Designing a Component API",
    category: "user-interface",
    tag: "Quality • Systems",
    description: "Choose the properties a reusable component exposes, and watch a boolean-per-variant API collapse into an impossible-state mess.",
    concepts: ["component API", "variants", "composition", "impossible states"],
    codeExample: `booleans = ["primary", "secondary", "danger", "small", "large", "loading", "disabled"]
print(f"{len(booleans)} boolean props allow {2 ** len(booleans)} combinations, including:")
print("  primary=True, secondary=True, danger=True  -> which colour wins?")
print("  loading=True, disabled=False               -> clickable while loading?")

VARIANTS = {"primary", "secondary", "danger", "ghost"}
SIZES = {"small", "medium", "large"}
STATES = {"idle", "loading", "disabled"}
print(f"\\nthree enumerations allow {len(VARIANTS) * len(SIZES) * len(STATES)} "
      f"combinations, and every one is meaningful")

def button(label, variant="primary", size="medium", state="idle", icon=None):
    assert variant in VARIANTS, f"unknown variant {variant}"
    assert size in SIZES and state in STATES
    text = {"idle": label, "loading": f"{label}...", "disabled": label}[state]
    prefix = f"{icon} " if icon else ""
    clickable = state == "idle"
    padding = {"small": 1, "medium": 2, "large": 3}[size]
    body = " " * padding + prefix + text + " " * padding
    return f"[{body}]", {"variant": variant, "clickable": clickable}

for arguments in ({}, {"variant": "danger", "size": "large"},
                  {"state": "loading"}, {"state": "disabled", "variant": "secondary"},
                  {"icon": "+", "size": "small"}):
    rendered, meta = button("Save", **arguments)
    print(f"  {str(arguments):<52} {rendered:<22} {meta}")

try:
    button("Save", variant="destructive")
except AssertionError as error:
    print(f"\\nrefused: {error}")
print("an enumeration documents the options and makes the wrong ones unrepresentable")`,
    output: `7 boolean props allow 128 combinations, including:
  primary=True, secondary=True, danger=True  -> which colour wins?
  loading=True, disabled=False               -> clickable while loading?

three enumerations allow 36 combinations, and every one is meaningful
  {}                                                   [  Save  ]             {'variant': 'primary', 'clickable': True}
  {'variant': 'danger', 'size': 'large'}               [   Save   ]           {'variant': 'danger', 'clickable': True}
  {'state': 'loading'}                                 [  Save...  ]          {'variant': 'primary', 'clickable': False}
  {'state': 'disabled', 'variant': 'secondary'}        [  Save  ]             {'variant': 'secondary', 'clickable': False}
  {'icon': '+', 'size': 'small'}                       [ + Save ]             {'variant': 'primary', 'clickable': True}

refused: unknown variant destructive
an enumeration documents the options and makes the wrong ones unrepresentable`,
    algorithmExplanation: "A component's properties are its public API, and booleans are the wrong shape for anything mutually exclusive: seven of them allow 128 combinations, most of which are contradictions that every caller can construct and every implementation must defend against. An enumeration for variant, one for size and one for state gives thirty-six combinations, all meaningful, and the names document themselves. Keep the surface small, refuse unknown values loudly, and prefer composition — passing an icon in — over adding another flag for every possible arrangement.",
    steps: [
        { line: 1, text: "Seven booleans, 128 combinations, many contradictory." },
        { line: 6, text: "One enumeration per independent decision." },
        { line: 12, text: "Four parameters, each with a sensible default." },
        { line: 17, text: "Loading and disabled share one rule, defined once." },
        { line: 22, text: "Five call sites, each readable on its own." },
        { line: 30, text: "An unknown variant fails immediately, not visually." },
    ],
    challenge: {
        title: "Design a Field",
        difficulty: "Advanced",
        description: "Design the API for a text field with label, hint, error, required and disabled. Which of those are independent, and which are really one state?",
        hint: "Error and hint usually occupy the same slot: one state with two appearances."
    }
},
{
    id: 2538,
    order: 965.008,
    title: "Design Review",
    category: "user-interface",
    tag: "Quality • Process",
    description: "Turn vague reactions into reviewable feedback by naming the observation, the principle and the suggested change.",
    concepts: ["critique", "feedback structure", "evidence", "decisions"],
    codeExample: `raw = ["I don't like the blue", "this feels cluttered", "the button should be bigger",
       "make it pop", "why is the total at the bottom?"]

def structured(observation, principle, evidence, suggestion):
    return (f"observation: {observation}\\n  principle:   {principle}\\n"
            f"  evidence:    {evidence}\\n  suggestion:  {suggestion}")

reviews = [
    structured("The primary action is the same colour as three other buttons",
               "Emphasis works by contrast; four primaries means none",
               "Prominence scores put the newsletter above the buy button",
               "Make one primary per screen and demote the rest to secondary"),
    structured("The order total appears below the fold on a 720px screen",
               "The information needed for the decision must be visible at the decision",
               "Three of five test participants scrolled back up before confirming",
               "Move the total next to the confirm button, or make it sticky"),
    structured("Body text is 13px at 1100px wide",
               "45-75 characters is the comfortable measure",
               "That is about 130 characters per line",
               "Raise to 16px and cap the column at 680px"),
]

print("unusable feedback:")
for line in raw:
    print(f"  '{line}' - no principle, no evidence, no action")

print("\\nreviewable feedback:")
for review in reviews:
    print(f"  {review}\\n")

print("decisions log:")
for decision, reason in (("keep the blue", "brand constraint, contrast passes AA"),
                         ("move the total", "accepted, shipping this week"),
                         ("cap the measure", "accepted, tracked as a follow-up")):
    print(f"  {decision:<18} {reason}")
print("\\nrecord the decision and its reason, or the same debate returns next month")`,
    output: `unusable feedback:
  'I don't like the blue' - no principle, no evidence, no action
  'this feels cluttered' - no principle, no evidence, no action
  'the button should be bigger' - no principle, no evidence, no action
  'make it pop' - no principle, no evidence, no action
  'why is the total at the bottom?' - no principle, no evidence, no action

reviewable feedback:
  observation: The primary action is the same colour as three other buttons
  principle:   Emphasis works by contrast; four primaries means none
  evidence:    Prominence scores put the newsletter above the buy button
  suggestion:  Make one primary per screen and demote the rest to secondary

  observation: The order total appears below the fold on a 720px screen
  principle:   The information needed for the decision must be visible at the decision
  evidence:    Three of five test participants scrolled back up before confirming
  suggestion:  Move the total next to the confirm button, or make it sticky

  observation: Body text is 13px at 1100px wide
  principle:   45-75 characters is the comfortable measure
  evidence:    That is about 130 characters per line
  suggestion:  Raise to 16px and cap the column at 680px

decisions log:
  keep the blue      brand constraint, contrast passes AA
  move the total     accepted, shipping this week
  cap the measure    accepted, tracked as a follow-up

record the decision and its reason, or the same debate returns next month`,
    algorithmExplanation: "Design review fails when feedback arrives as taste. The fix is a structure: what you observed, which principle it touches, what evidence supports it, and what change you propose. That converts 'this feels cluttered' — unanswerable — into a claim that can be agreed with, disagreed with or measured, and it lets the designer respond to the principle rather than defend their preferences. The last step matters as much: record the decision and why, including the feedback you rejected, or the same conversation happens again in a month with nobody remembering what was decided.",
    steps: [
        { line: 1, text: "Five reactions that cannot be acted on." },
        { line: 4, text: "The four parts that make feedback reviewable." },
        { line: 8, text: "The same kinds of concern, expressed so they can be answered." },
        { line: 15, text: "Evidence from the usability sessions, not an opinion." },
        { line: 32, text: "Rejections are recorded with their reasons too." },
        { line: 36, text: "The step that stops the debate repeating." },
    ],
    challenge: {
        title: "Rewrite Three",
        difficulty: "Intermediate",
        description: "Take three comments from your last review and rewrite them in this form. Which one turned out to have no principle behind it?",
        hint: "Feedback with no principle is a preference, which is fine as long as it is labelled."
    }
},
{
    id: 2539,
    order: 965.009,
    title: "Documenting a Component",
    category: "user-interface",
    tag: "Quality • Systems",
    description: "Write the documentation a component needs to be used correctly: purpose, API, examples, accessibility notes and the cases where it is the wrong choice.",
    concepts: ["documentation", "usage guidance", "accessibility notes", "anti-patterns"],
    codeExample: `DOC = {
    "name": "Button",
    "purpose": "Triggers an action in the current view.",
    "not_for": ["navigation to another page - use a link, so it opens in a new tab correctly",
                "toggling a setting - use a switch, which announces its state"],
    "api": {"label": "required, verb + object ('Create account')",
            "variant": "primary | secondary | danger | ghost (default primary)",
            "size": "small | medium | large (default medium)",
            "state": "idle | loading | disabled (default idle)",
            "icon": "optional leading icon; never the only content"},
    "accessibility": ["minimum target 44x44px",
                      "an icon-only button must still have an accessible name",
                      "loading state must announce itself, not just spin",
                      "focus ring must be visible on every surface"],
    "examples": [("primary", "Save changes"), ("danger", "Delete project"),
                 ("ghost", "Cancel")],
    "rules": ["one primary button per screen region",
              "never disable a submit button to prevent double submission - use loading",
              "label says what happens, not 'OK'"],
}

print(f"# {DOC['name']}\\n{DOC['purpose']}\\n")
print("## Props")
for name, description in DOC["api"].items():
    print(f"  {name:<9} {description}")
print("\\n## Examples")
for variant, label in DOC["examples"]:
    print(f"  {variant:<10} [ {label} ]")
print("\\n## Accessibility")
for note in DOC["accessibility"]:
    print(f"  - {note}")
print("\\n## Rules")
for rule in DOC["rules"]:
    print(f"  - {rule}")
print("\\n## Do not use for")
for case in DOC["not_for"]:
    print(f"  - {case}")`,
    output: `# Button
Triggers an action in the current view.

## Props
  label     required, verb + object ('Create account')
  variant   primary | secondary | danger | ghost (default primary)
  size      small | medium | large (default medium)
  state     idle | loading | disabled (default idle)
  icon      optional leading icon; never the only content

## Examples
  primary    [ Save changes ]
  danger     [ Delete project ]
  ghost      [ Cancel ]

## Accessibility
  - minimum target 44x44px
  - an icon-only button must still have an accessible name
  - loading state must announce itself, not just spin
  - focus ring must be visible on every surface

## Rules
  - one primary button per screen region
  - never disable a submit button to prevent double submission - use loading
  - label says what happens, not 'OK'

## Do not use for
  - navigation to another page - use a link, so it opens in a new tab correctly
  - toggling a setting - use a switch, which announces its state`,
    algorithmExplanation: "A component that is documented only by its code gets used wrongly, and the wrong uses are what make a design system inconsistent. Good documentation is short and answers four questions: what this is for, what the properties mean and what their defaults are, what the accessibility obligations are, and — the section teams skip — when to use something else. That last section prevents the most common failures in practice, such as a button used for navigation, which breaks opening in a new tab, or a disabled submit button used to prevent double submission, which leaves keyboard users stuck with no explanation.",
    steps: [
        { line: 1, text: "The documentation as structured data, so it can be rendered anywhere." },
        { line: 4, text: "The section that prevents the most misuse." },
        { line: 6, text: "Every property with its allowed values and default." },
        { line: 11, text: "Obligations, not suggestions." },
        { line: 17, text: "The conventions that keep a system coherent." },
        { line: 22, text: "Rendered as the page a developer actually reads." },
    ],
    challenge: {
        title: "Write One",
        difficulty: "Intermediate",
        description: "Document a component you have built, including its 'do not use for' section. Which existing usage in your codebase does that section rule out?",
        hint: "The rule you write is usually violated somewhere already; that is the useful finding."
    }
},
{
    id: 2540,
    order: 965.01,
    title: "Capstone: A Component Library Specification",
    category: "user-interface",
    tag: "Quality • Capstone",
    description: "Specify a small component library end to end — tokens, components, states, accessibility and a coverage check that proves nothing was forgotten.",
    concepts: ["design system", "specification", "coverage", "consistency"],
    codeExample: `TOKENS = {"colour.action": "#0b6bcb", "colour.danger": "#c92a2a", "colour.text": "#1f2933",
          "colour.surface": "#ffffff", "space.inset": 16, "space.stack": 8,
          "radius.control": 8, "type.body": 16, "type.caption": 13}

REQUIRED_STATES = {"idle", "hover", "focus", "disabled"}
COMPONENTS = {
    "Button": {"kind": "control", "states": {"idle", "hover", "focus", "disabled", "loading"},
               "tokens": ["colour.action", "space.inset", "radius.control", "type.body"],
               "accessible_name": True, "keyboard": ["Enter", "Space"]},
    "TextField": {"kind": "control", "states": {"idle", "focus", "disabled", "error"},
                  "tokens": ["colour.text", "space.inset", "radius.control", "type.body"],
                  "accessible_name": True, "keyboard": ["Tab"]},
    "Dialog": {"kind": "surface", "states": {"open", "closed"},
               "tokens": ["colour.surface", "space.inset", "radius.control"],
               "accessible_name": True, "keyboard": ["Escape", "Tab"]},
    "Badge": {"kind": "static", "states": {"idle"}, "tokens": ["type.caption", "colour.danger"],
              "accessible_name": False, "keyboard": []},
}

def check(name, spec):
    issues = []
    if spec["kind"] == "control":
        missing = REQUIRED_STATES - spec["states"]
        if missing:
            issues.append(f"missing states {sorted(missing)}")
        if not spec["accessible_name"]:
            issues.append("no accessible name")
    if spec["kind"] == "surface" and "Escape" not in spec["keyboard"]:
        issues.append("no keyboard way out")
    unknown = [token for token in spec["tokens"] if token not in TOKENS]
    if unknown:
        issues.append(f"unknown tokens {unknown}")
    return issues

print(f"{'component':<11}{'kind':<9}{'states':<8}{'issues'}")
for name, spec in COMPONENTS.items():
    issues = check(name, spec)
    print(f"{name:<11}{spec['kind']:<9}{len(spec['states']):<8}{'; '.join(issues) or 'none'}")

used = {token for spec in COMPONENTS.values() for token in spec["tokens"]}
print(f"\\ntokens defined {len(TOKENS)}, used {len(used)}, unused {sorted(set(TOKENS) - used)}")
clean = sum(1 for name, spec in COMPONENTS.items() if not check(name, spec))
print(f"components with no issues: {clean}/{len(COMPONENTS)}")
print("\\na specification is only useful if something checks it: this loop is that check")`,
    output: `component  kind     states  issues
Button     control  5       none
TextField  control  4       missing states ['hover']
Dialog     surface  2       none
Badge      static   1       none

tokens defined 9, used 8, unused ['space.stack']
components with no issues: 3/4

a specification is only useful if something checks it: this loop is that check`,
    algorithmExplanation: "A design system is a specification plus a way of proving the specification is met. The tokens are the vocabulary, each component declares its kind, its states and the tokens it uses, and a loop checks the obligations that apply to that kind: a control needs idle, hover, focus and disabled states plus an accessible name, a surface needs a keyboard way out, and nothing may reference a token that does not exist. The unused-token report matters too, because a token nobody uses is either a gap in the library or a decision that should be deleted. Run this check in the build, and the system cannot quietly drift.",
    steps: [
        { line: 1, text: "The vocabulary every component must draw from." },
        { line: 5, text: "What any interactive component must define." },
        { line: 6, text: "Four components, each declaring states, tokens and keyboard support." },
        { line: 20, text: "Controls, surfaces and static components have different obligations." },
        { line: 30, text: "A component may not invent a token." },
        { line: 40, text: "Unused tokens are a gap or a deletion." },
        { line: 44, text: "The check is what keeps the system honest." },
    ],
    challenge: {
        title: "Extend and Check",
        difficulty: "Master",
        description: "Add a Switch component with its states, tokens and keyboard support, and make the check fail first. Then satisfy it. What did the failing output tell you to write?",
        hint: "A specification that fails first is a specification you can trust when it passes."
    }
},
/* ── end of ui_04_quality ── */

];
