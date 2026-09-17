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
}

];