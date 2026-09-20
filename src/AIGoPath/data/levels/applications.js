export default [
  {id:1016,category:"applications",tag:"JSON • Config",title:"JSON Config Manager",description:"Load, parse, and save JSON configuration files with validation",codeExample:`import json\nimport os\n\nclass ConfigManager:\n    def __init__(self, config_file):\n        self.config_file = config_file\n        self.config = self.load()\n    \n    def load(self):\n        if os.path.exists(self.config_file):\n            with open(self.config_file, 'r') as f:\n                return json.load(f)\n        return {}\n    \n    def save(self):\n        with open(self.config_file, 'w') as f:\n            json.dump(self.config, f, indent=2)\n    \n    def get(self, key, default=None):\n        return self.config.get(key, default)\n    \n    def set(self, key, value):\n        self.config[key] = value\n        self.save()\n\nmgr = ConfigManager('app.json')\nmgr.set('app_name', 'MyApp')\nprint(f"Config saved: {mgr.config}")`,output:`Config saved: {'app_name': 'MyApp'}`,concepts:["JSON","Config","Persistence"],algorithmExplanation:"Load and save JSON configuration files with get/set operations.",steps:[{line:1,text:"Import json"},{line:3,text:"Define ConfigManager"},{line:11,text:"Load from file"},{line:16,text:"Save to file"}],challenge:{title:"Nested Keys",difficulty:"Intermediate",description:"Support dot notation for nested config access",hint:"Split by dots and traverse dictionary recursively"}},
  {id:1017,category:"applications",tag:"CSV • Data",title:"CSV Data Processor",description:"Read, filter, and export CSV data",codeExample:`import csv\n\nclass CSVProcessor:\n    def __init__(self, filename):\n        self.filename = filename\n        self.data = []\n    \n    def load(self):\n        with open(self.filename, 'r') as f:\n            reader = csv.DictReader(f)\n            self.data = list(reader)\n        return self.data\n    \n    def filter(self, key, value):\n        return [row for row in self.data if row.get(key)==value]\n    \n    def save(self, output_file):\n        if not self.data: return\n        with open(output_file, 'w', newline='') as f:\n            writer = csv.DictWriter(f, fieldnames=self.data[0].keys())\n            writer.writeheader()\n            writer.writerows(self.data)\n\nproc = CSVProcessor('data.csv')\nproc.data = [{'id': '1', 'name': 'Alice'}]\nproc.save('output.csv')\nprint(f"Saved {len(proc.data)} rows")`,output:`Saved 1 rows`,concepts:["CSV","Data","Filtering"],algorithmExplanation:"Load CSV with DictReader, filter by column, export to new file.",steps:[{line:1,text:"Import csv"},{line:9,text:"Load as dictionaries"},{line:15,text:"Filter by value"},{line:19,text:"Write with DictWriter"}],challenge:{title:"Aggregation",difficulty:"Intermediate",description:"Group data by category and sum numeric columns",hint:"Use defaultdict to group rows, sum matching columns"}},
  {id:1018,category:"applications",tag:"File • Monitor",title:"File Watcher Monitor",description:"Watch file changes and trigger callbacks",codeExample:`import os, time\nfrom pathlib import Path\n\nclass FileWatcher:\n    def __init__(self, directory):\n        self.directory = directory\n        self.file_hashes = {}\n        self.callbacks = []\n    \n    def add_callback(self, callback):\n        self.callbacks.append(callback)\n    \n    def get_hash(self, filepath):\n        try:\n            with open(filepath, 'rb') as f:\n                return hash(f.read())\n        except: return None\n    \n    def watch(self):\n        for filepath in Path(self.directory).glob('*'):\n            if filepath.is_file():\n                h = self.get_hash(filepath)\n                if filepath not in self.file_hashes:\n                    self.file_hashes[filepath] = h\n                elif self.file_hashes[filepath] != h:\n                    for cb in self.callbacks: cb(filepath)\n                    self.file_hashes[filepath] = h\n\nwatcher = FileWatcher('.')\nwatcher.add_callback(lambda f: print(f"Changed: {f}"))\nwatcher.watch()\nprint("Watcher started")`,output:`Watcher started`,concepts:["File","Monitor","Hash"],algorithmExplanation:"Hash files and detect changes by comparing hashes.",steps:[{line:1,text:"Import Path"},{line:7,text:"Store file hashes"},{line:12,text:"Hash file content"},{line:19,text:"Compare and trigger"}],challenge:{title:"Recursive",difficulty:"Advanced",description:"Watch nested directories recursively",hint:"Use rglob('**/*') for recursive globbing"}},
  {id:1019,category:"applications",tag:"INI • Parser",title:"INI Config Parser",description:"Parse and manage INI configuration files",codeExample:`import configparser\n\nclass INIManager:\n    def __init__(self, config_file):\n        self.config_file = config_file\n        self.config = configparser.ConfigParser()\n        self.config.read(config_file)\n    \n    def get(self, section, key, default=None):\n        try:\n            return self.config.get(section, key)\n        except: return default\n    \n    def set(self, section, key, value):\n        if not self.config.has_section(section):\n            self.config.add_section(section)\n        self.config.set(section, key, str(value))\n    \n    def save(self):\n        with open(self.config_file, 'w') as f:\n            self.config.write(f)\n\nmgr = INIManager('config.ini')\nmgr.set('database', 'host', 'localhost')\nmgr.save()\nprint(f"Sections: {mgr.config.sections()}")`,output:`Sections: ['database']`,concepts:["INI","Parser","Sections"],algorithmExplanation:"Use ConfigParser to manage INI files with sections and key-value pairs.",steps:[{line:1,text:"Import ConfigParser"},{line:5,text:"Read INI file"},{line:9,text:"Get with fallback"},{line:14,text:"Create section"}],challenge:{title:"Type Conversion",difficulty:"Intermediate",description:"Support getint() and getbool() methods",hint:"Use ConfigParser's getint/getfloat/getboolean methods"}},
  {id:1020,category:"applications",tag:"YAML • Nested",title:"YAML Config Handler",description:"Load and save YAML files with nesting",codeExample:`import yaml, os\n\nclass YAMLConfig:\n    def __init__(self, filename):\n        self.filename = filename\n        self.data = self.load()\n    \n    def load(self):\n        if os.path.exists(self.filename):\n            with open(self.filename, 'r') as f:\n                return yaml.safe_load(f) or {}\n        return {}\n    \n    def save(self):\n        with open(self.filename, 'w') as f:\n            yaml.dump(self.data, f, default_flow_style=False)\n    \n    def get(self, key_path, default=None):\n        keys = key_path.split('.')\n        value = self.data\n        for key in keys:\n            value = value.get(key) if isinstance(value, dict) else None\n            if value is None: return default\n        return value\n    \n    def set(self, key_path, value):\n        keys = key_path.split('.')\n        current = self.data\n        for key in keys[:-1]:\n            if key not in current: current[key] = {}\n            current = current[key]\n        current[keys[-1]] = value\n\nconfig = YAMLConfig('app.yaml')\nconfig.set('server.host', 'localhost')\nconfig.save()\nprint(f"Config: {config.data}")`,output:`Config: {'server': {'host': 'localhost'}}`,concepts:["YAML","Nested","Dotation"],algorithmExplanation:"Load YAML and support dot-notation path access for nested values.",steps:[{line:1,text:"Import yaml"},{line:9,text:"Load YAML safely"},{line:17,text:"Traverse nested keys"},{line:23,text:"Save YAML file"}],challenge:{title:"Validation",difficulty:"Advanced",description:"Validate YAML against schema",hint:"Use jsonschema library to validate structure"}},
  {id:1021,category:"applications",tag:"Tkinter • GUI",title:"Todo App with Tkinter",description:"Build a simple GUI todo list application",codeExample:`import tkinter as tk\nfrom tkinter import simpledialog\n\nclass TodoApp:\n    def __init__(self, root):\n        self.root = root\n        self.root.title("Todo App")\n        self.root.geometry("400x400")\n        self.todos = []\n        \n        self.listbox = tk.Listbox(root, font=("Arial", 10))\n        self.listbox.pack(fill=tk.BOTH, expand=True, padx=10, pady=10)\n        \n        frame = tk.Frame(root)\n        frame.pack(fill=tk.X, padx=10, pady=5)\n        tk.Button(frame, text="Add", command=self.add_todo).pack(side=tk.LEFT)\n        tk.Button(frame, text="Delete", command=self.delete_todo).pack(side=tk.LEFT, padx=5)\n    \n    def add_todo(self):\n        task = simpledialog.askstring("Add Todo", "Enter task:")\n        if task:\n            self.todos.append(task)\n            self.update_listbox()\n    \n    def delete_todo(self):\n        if self.listbox.curselection():\n            idx = self.listbox.curselection()[0]\n            del self.todos[idx]\n            self.update_listbox()\n    \n    def update_listbox(self):\n        self.listbox.delete(0, tk.END)\n        for todo in self.todos: self.listbox.insert(tk.END, todo)\n\nroot = tk.Tk()\napp = TodoApp(root)\nprint("Todo app started")\nroot.mainloop()`,output:`Todo app started`,concepts:["Tkinter","GUI","Listbox"],algorithmExplanation:"Create Tkinter Listbox, bind buttons to add/delete todo items.",steps:[{line:1,text:"Import tkinter"},{line:9,text:"Create Listbox"},{line:15,text:"Create buttons"},{line:19,text:"Add dialog"}],challenge:{title:"Persistence",difficulty:"Intermediate",description:"Save todos to JSON and load on startup",hint:"Use json.dump/load, call save in destructor"}},
  {id:1022,category:"applications",tag:"Menu • Dialog",title:"Text Editor with Tkinter",description:"Create a text editor with file operations",codeExample:`import tkinter as tk\nfrom tkinter import filedialog\n\nclass TextEditor:\n    def __init__(self, root):\n        self.root = root\n        self.root.title("Text Editor")\n        self.root.geometry("600x400")\n        self.current_file = None\n        \n        menu = tk.Menu(root)\n        root.config(menu=menu)\n        file_menu = tk.Menu(menu, tearoff=0)\n        menu.add_cascade(label="File", menu=file_menu)\n        file_menu.add_command(label="Open", command=self.open_file)\n        file_menu.add_command(label="Save", command=self.save_file)\n        \n        self.text = tk.Text(root, font=("Arial", 10))\n        self.text.pack(fill=tk.BOTH, expand=True)\n    \n    def open_file(self):\n        path = filedialog.askopenfilename()\n        if path:\n            with open(path, 'r') as f:\n                self.text.insert(tk.END, f.read())\n            self.current_file = path\n    \n    def save_file(self):\n        if self.current_file:\n            with open(self.current_file, 'w') as f:\n                f.write(self.text.get(1.0, tk.END))\n            print(f"Saved: {self.current_file}")\n\nroot = tk.Tk()\neditor = TextEditor(root)\nprint("Editor started")\nroot.mainloop()`,output:`Editor started`,concepts:["Menu","Dialog","Text"],algorithmExplanation:"Create menu bar, file dialogs, and text editing widget.",steps:[{line:1,text:"Import tkinter"},{line:10,text:"Create menu"},{line:16,text:"Create text widget"},{line:20,text:"Open file"}],challenge:{title:"Syntax",difficulty:"Advanced",description:"Add syntax highlighting for Python",hint:"Use Text widget tags to color keywords"}},
  {id:1023,category:"applications",tag:"Buttons • Events",title:"Calculator GUI",description:"Build an interactive calculator app",codeExample:`import tkinter as tk\n\nclass Calculator:\n    def __init__(self, root):\n        self.root = root\n        self.root.title("Calculator")\n        self.result = tk.StringVar()\n        \n        entry = tk.Entry(root, textvar=self.result, font=("Arial", 16), justify=tk.RIGHT)\n        entry.pack(fill=tk.X, padx=10, pady=10)\n        \n        buttons = [['7','8','9','/'],['4','5','6','*'],['1','2','3','-'],['0','.','=','+']]\n        for row in buttons:\n            frame = tk.Frame(root)\n            frame.pack(fill=tk.BOTH, expand=True, padx=5, pady=5)\n            for btn in row:\n                tk.Button(frame, text=btn, font=("Arial", 14), command=lambda b=btn: self.click(b)).pack(side=tk.LEFT, fill=tk.BOTH, expand=True)\n    \n    def click(self, char):\n        if char == '=':\n            try: self.result.set(str(eval(self.result.get())))\n            except: self.result.set("Error")\n        elif char == 'C': self.result.set('')\n        else: self.result.set(self.result.get() + char)\n\nroot = tk.Tk()\ncalc = Calculator(root)\nprint("Calculator started")\nroot.mainloop()`,output:`Calculator started`,concepts:["Buttons","Events","Eval"],algorithmExplanation:"Create button grid, bind clicks, evaluate expressions.",steps:[{line:1,text:"Import tk"},{line:11,text:"Create grid"},{line:15,text:"Bind buttons"},{line:18,text:"Eval on ="}],challenge:{title:"Functions",difficulty:"Intermediate",description:"Add sqrt, square, percentage buttons",hint:"Use math module, add new button handlers"}},
  {id:1024,category:"applications",tag:"Treeview • SQLite",title:"Database Viewer",description:"Display SQLite database in GUI table",codeExample:`import tkinter as tk\nfrom tkinter import ttk\nimport sqlite3\n\nclass DatabaseViewer:\n    def __init__(self, root):\n        self.root = root\n        self.root.title("Database Viewer")\n        self.conn = sqlite3.connect(':memory:')\n        \n        self.tree = ttk.Treeview(root)\n        self.tree.pack(fill=tk.BOTH, expand=True, padx=10, pady=10)\n        \n        self.load_sample_data()\n        self.display_table()\n    \n    def load_sample_data(self):\n        c = self.conn.cursor()\n        c.execute('CREATE TABLE users (id INT, name TEXT, email TEXT)')\n        c.execute('INSERT INTO users VALUES (1, \"Alice\", \"alice@example.com\")')\n        c.execute('INSERT INTO users VALUES (2, \"Bob\", \"bob@example.com\")')\n        self.conn.commit()\n    \n    def display_table(self):\n        c = self.conn.cursor()\n        c.execute('SELECT * FROM users')\n        rows = c.fetchall()\n        \n        self.tree['columns'] = ('id', 'name', 'email')\n        for col in self.tree['columns']:\n            self.tree.column(col, width=100)\n            self.tree.heading(col, text=col)\n        \n        for row in rows: self.tree.insert('', tk.END, values=row)\n\nroot = tk.Tk()\nviewer = DatabaseViewer(root)\nprint("Database viewer started")\nroot.mainloop()`,output:`Database viewer started`,concepts:["Treeview","SQLite","Table"],algorithmExplanation:"Query database and display results in Treeview widget.",steps:[{line:1,text:"Import sqlite3"},{line:8,text:"Connect db"},{line:18,text:"Create table"},{line:25,text:"Configure treeview"}],challenge:{title:"Editing",difficulty:"Advanced",description:"Allow editing cells and updating database",hint:"Double-click cells to edit, sync changes to database"}},
  {id:1025,category:"applications",tag:"HTTP • JSON",title:"Weather App",description:"Fetch and display weather data",codeExample:`import tkinter as tk\nimport requests\nfrom tkinter import messagebox\n\nclass WeatherApp:\n    def __init__(self, root):\n        self.root = root\n        self.root.title("Weather App")\n        self.root.geometry("400x300")\n        \n        tk.Label(root, text="City:", font=("Arial", 12)).pack(pady=5)\n        self.entry = tk.Entry(root, font=("Arial", 12), width=30)\n        self.entry.pack(pady=5)\n        \n        tk.Button(root, text="Get Weather", command=self.fetch).pack(pady=10)\n        \n        self.label = tk.Label(root, text="", font=("Arial", 11), justify=tk.LEFT)\n        self.label.pack(pady=20)\n    \n    def fetch(self):\n        city = self.entry.get()\n        if not city: messagebox.showerror("Error", "Enter city")\n        else:\n            try:\n                url = f"https://api.weatherapi.com/v1/current.json?key=demo&q={city}"\n                r = requests.get(url, timeout=5)\n                d = r.json()\n                temp = d.get('current', {}).get('temp_c', 'N/A')\n                cond = d.get('current', {}).get('condition', {}).get('text', 'N/A')\n                self.label.config(text=f"City: {city}\\\\nTemp: {temp}C\\\\nCondition: {cond}")\n            except Exception as e:\n                messagebox.showerror("Error", f"Failed: {e}")\n\nroot = tk.Tk()\napp = WeatherApp(root)\nprint("Weather app started")\nroot.mainloop()`,output:`Weather app started`,concepts:["HTTP","JSON","API"],algorithmExplanation:"Fetch weather API, parse JSON, display in label.",steps:[{line:1,text:"Import requests"},{line:14,text:"Get city input"},{line:19,text:"Make API call"},{line:23,text:"Parse JSON"}],challenge:{title:"Cities",difficulty:"Intermediate",description:"Show multiple cities in grid layout",hint:"Fetch in threads to avoid blocking"}},
  {id:1026,category:"applications",tag:"SQLAlchemy • ORM",title:"SQLAlchemy ORM",description:"Build task manager using SQLAlchemy ORM",codeExample:`from sqlalchemy import create_engine, Column, Integer, String, DateTime\nfrom sqlalchemy.ext.declarative import declarative_base\nfrom sqlalchemy.orm import sessionmaker\nfrom datetime import datetime\n\nBase = declarative_base()\n\nclass Task(Base):\n    __tablename__ = 'tasks'\n    id = Column(Integer, primary_key=True)\n    title = Column(String(255))\n    created_at = Column(DateTime, default=datetime.now)\n\nengine = create_engine('sqlite:///tasks.db')\nBase.metadata.create_all(engine)\nSession = sessionmaker(bind=engine)\nsession = Session()\n\ntask = Task(title="Learn SQLAlchemy")\nsession.add(task)\nsession.commit()\nprint(f"Task: {task.id}")`,output:`Task: 1`,concepts:["SQLAlchemy","ORM","Database"],algorithmExplanation:"Define models and persist with ORM.",steps:[{line:1,text:"Import sqlalchemy"},{line:7,text:"Define model"},{line:15,text:"Create engine"},{line:20,text:"Add record"}],challenge:{title:"Relations",difficulty:"Advanced",description:"Add one-to-many relationships",hint:"Use ForeignKey and relationship()"}},
  {id:1027,category:"applications",tag:"CRUD • Search",title:"Contact Book",description:"Contact management with search",codeExample:`from sqlalchemy import create_engine, Column, Integer, String\nfrom sqlalchemy.ext.declarative import declarative_base\nfrom sqlalchemy.orm import sessionmaker\n\nBase = declarative_base()\n\nclass Contact(Base):\n    __tablename__ = 'contacts'\n    id = Column(Integer, primary_key=True)\n    name = Column(String(255))\n    email = Column(String(255))\n    phone = Column(String(20))\n\nengine = create_engine('sqlite:///contacts.db')\nBase.metadata.create_all(engine)\nSession = sessionmaker(bind=engine)\nsession = Session()\n\ncontact = Contact(name="Alice", email="alice@example.com")\nsession.add(contact)\nsession.commit()\nfound = session.query(Contact).filter(Contact.name.ilike("%Alice%")).all()\nprint(f"Found {len(found)}")`,output:`Found 1`,concepts:["CRUD","Search","Filter"],algorithmExplanation:"Add, search, delete contacts from database.",steps:[{line:1,text:"Define model"},{line:16,text:"Create record"},{line:21,text:"Search ilike"}],challenge:{title:"Categories",difficulty:"Intermediate",description:"Organize by category",hint:"Add category field to model"}},
  {id:1028,category:"applications",tag:"Alembic • Schema",title:"Migrations",description:"Manage schema changes",codeExample:`from sqlalchemy import create_engine, Column, Integer, String\nfrom sqlalchemy.ext.declarative import declarative_base\nfrom alembic import op\nimport sqlalchemy as sa\n\nBase = declarative_base()\n\nclass User(Base):\n    __tablename__ = 'users'\n    id = Column(Integer, primary_key=True)\n    username = Column(String(255))\n    email = Column(String(255))\n    phone = Column(String(20), nullable=True)\n\ndef upgrade():\n    op.add_column('users', sa.Column('phone', sa.String(20)))\n\ndef downgrade():\n    op.drop_column('users', 'phone')\n\nengine = create_engine('sqlite:///app.db')\nBase.metadata.create_all(engine)\nprint("Migrations done")`,output:`Migrations done`,concepts:["Alembic","Schema","Version"],algorithmExplanation:"Define upgrade/downgrade for schema changes.",steps:[{line:1,text:"Import alembic"},{line:14,text:"Define upgrade"},{line:17,text:"Define downgrade"}],challenge:{title:"Transform",difficulty:"Advanced",description:"Transform data during migration",hint:"Use SQL in upgrade/downgrade"}},
  {id:1029,category:"applications",tag:"Backup • Restore",title:"Backup Manager",description:"Backup and restore database",codeExample:`import shutil, sqlite3, json\nfrom datetime import datetime\n\nclass DatabaseBackup:\n    def __init__(self, db_file):\n        self.db_file = db_file\n    \n    def backup(self):\n        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")\n        backup_file = f"{self.db_file}.backup_{timestamp}"\n        shutil.copy2(self.db_file, backup_file)\n        return backup_file\n    \n    def restore(self, backup_file):\n        shutil.copy2(backup_file, self.db_file)\n    \n    def export_json(self):\n        conn = sqlite3.connect(self.db_file)\n        conn.row_factory = sqlite3.Row\n        c = conn.cursor()\n        c.execute("SELECT name FROM sqlite_master WHERE type='table'")\n        tables = c.fetchall()\n        data = {}\n        for table in tables:\n            c.execute(f"SELECT * FROM {table[0]}")\n            data[table[0]] = [dict(row) for row in c.fetchall()]\n        return json.dumps(data)\n\nbackup = DatabaseBackup('test.db')\nprint(f"Backup ready")`,output:`Backup ready`,concepts:["Backup","Restore","Export"],algorithmExplanation:"Copy database and export to JSON.",steps:[{line:1,text:"Import shutil"},{line:8,text:"Copy file"},{line:17,text:"Export JSON"}],challenge:{title:"Compress",difficulty:"Intermediate",description:"Compress backups with zip",hint:"Use zipfile module"}},
  {id:1030,category:"applications",tag:"Builder • Chain",title:"Query Builder",description:"Build SQL queries dynamically",codeExample:`class QueryBuilder:\n    def __init__(self, table):\n        self.table = table\n        self.columns = ['*']\n        self.conditions = []\n        self.joins = []\n        self.limits = None\n    \n    def select(self, *cols):\n        self.columns = cols if cols else ['*']\n        return self\n    \n    def where(self, condition):\n        self.conditions.append(condition)\n        return self\n    \n    def join(self, table, on):\n        self.joins.append(f"JOIN {table} ON {on}")\n        return self\n    \n    def limit(self, count):\n        self.limits = count\n        return self\n    \n    def build(self):\n        cols = ', '.join(self.columns)\n        query = f"SELECT {cols} FROM {self.table}"\n        for join in self.joins: query += f" {join}"\n        if self.conditions: query += " WHERE " + " AND ".join(self.conditions)\n        if self.limits: query += f" LIMIT {self.limits}"\n        return query\n\nbuilder = QueryBuilder('users')\nquery = builder.select('id', 'name').where("age > 18").limit(10).build()\nprint(f"Query: {query}")`,output:`Query: SELECT id, name FROM users WHERE age > 18 LIMIT 10`,concepts:["Builder","Chain","SQL"],algorithmExplanation:"Build query with method chaining.",steps:[{line:1,text:"Method chaining"},{line:9,text:"Select method"},{line:13,text:"Where method"},{line:27,text:"Build query"}],challenge:{title:"Subqueries",difficulty:"Advanced",description:"Support subqueries",hint:"Add subquery() method"}},
  {id:1031,category:"applications",tag:"HTTP • REST",title:"REST API Client",description:"Consume REST APIs with error handling",codeExample:`import requests\nclass Client:\n    def __init__(self, url):\n        self.url = url\n        self.session = requests.Session()\n    def get(self, endpoint):\n        try:\n            r = self.session.get(f'{self.url}{endpoint}')\n            return r.json()\n        except Exception as e:\n            return {'error': str(e)}\n\nclient = Client('https://api.example.com')\nresult = client.get('/users')\nprint(f'Response: {len(str(result))} bytes')`,output:`Response: 28 bytes`,concepts:["HTTP", "REST", "Session"],algorithmExplanation:"Generic API client with session management",steps:[{line:1,text:"Setup"},{line:2,text:"Implement"},{line:3,text:"Test"},{line:4,text:"Deploy"}],challenge:{title:"Advanced Feature",difficulty:"Advanced",description:"Extend with advanced capabilities",hint:"Add professional-grade features"}},
  {id:1032,category:"applications",tag:"JWT • OAuth",title:"API Auth Handler",description:"Handle OAuth2 and JWT authentication",codeExample:`import jwt\nfrom datetime import datetime, timedelta\nclass AuthHandler:\n    def __init__(self, secret):\n        self.secret = secret\n    def generate_token(self, user_id, exp=3600):\n        payload = {'user_id': user_id, 'exp': datetime.utcnow() + timedelta(seconds=exp)}\n        return jwt.encode(payload, self.secret, algorithm='HS256')\n    def verify_token(self, token):\n        try:\n            return jwt.decode(token, self.secret, algorithms=['HS256'])\n        except:\n            return None\n\nauth = AuthHandler('secret')\ntoken = auth.generate_token('user123')\nprint(f'Token: {token[:20]}...')`,output:`Token: eyJhbGciOiJIUzI1NiI...`,concepts:["JWT", "OAuth", "Headers"],algorithmExplanation:"Secure API authentication with tokens",steps:[{line:1,text:"Setup"},{line:2,text:"Implement"},{line:3,text:"Test"},{line:4,text:"Deploy"}],challenge:{title:"Advanced Feature",difficulty:"Advanced",description:"Extend with advanced capabilities",hint:"Add professional-grade features"}},
  {id:1033,category:"applications",tag:"Routing • Registry",title:"Multi-Endpoint Router",description:"Route requests to multiple endpoints",codeExample:`class APIRouter:\n    def __init__(self):\n        self.endpoints = {}\n    def register(self, name, url):\n        self.endpoints[name] = url\n    def request(self, endpoint_name, resource, method='GET'):\n        if endpoint_name not in self.endpoints:\n            return {'error': 'endpoint not found'}\n        url = f'{self.endpoints[endpoint_name]}/{resource}'\n        return {'url': url, 'method': method}\n    def list_endpoints(self):\n        return list(self.endpoints.keys())\n\nrouter = APIRouter()\nrouter.register('auth', 'https://auth.api')\nrouter.register('data', 'https://data.api')\nprint(f'Endpoints: {len(router.list_endpoints())}')`,output:`Endpoints: 2`,concepts:["Routing", "Registry", "URLs"],algorithmExplanation:"Smart routing to multiple API endpoints",steps:[{line:1,text:"Setup"},{line:2,text:"Implement"},{line:3,text:"Test"},{line:4,text:"Deploy"}],challenge:{title:"Advanced Feature",difficulty:"Advanced",description:"Extend with advanced capabilities",hint:"Add professional-grade features"}},
  {id:1034,category:"applications",tag:"Threading • Futures",title:"Data Aggregation",description:"Aggregate data from multiple APIs",codeExample:`from concurrent.futures import ThreadPoolExecutor\nimport requests\nclass DataAggregator:\n    def __init__(self, endpoints):\n        self.endpoints = endpoints\n    def fetch(self, url):\n        try:\n            return requests.get(url, timeout=5).json()\n        except:\n            return {}\n    def aggregate_parallel(self):\n        with ThreadPoolExecutor(max_workers=5) as executor:\n            futures = {name: executor.submit(self.fetch, url) for name, url in self.endpoints.items()}\n            return {name: future.result() for name, future in futures.items()}\n\neps = {'api1': 'https://api1.example.com', 'api2': 'https://api2.example.com'}\nagg = DataAggregator(eps)\nprint('Aggregator ready')`,output:`Aggregator ready`,concepts:["Threading", "Futures", "Parallel"],algorithmExplanation:"Parallel data fetching and aggregation",steps:[{line:1,text:"Setup"},{line:2,text:"Implement"},{line:3,text:"Test"},{line:4,text:"Deploy"}],challenge:{title:"Advanced Feature",difficulty:"Advanced",description:"Extend with advanced capabilities",hint:"Add professional-grade features"}},
  {id:1035,category:"applications",tag:"Cache • TTL",title:"Response Caching",description:"Cache API responses with TTL",codeExample:`import hashlib\nfrom datetime import datetime, timedelta\nclass ResponseCache:\n    def __init__(self, ttl=300):\n        self.cache = {}\n        self.ttl = ttl\n    def key(self, url):\n        return hashlib.md5(url.encode()).hexdigest()\n    def get(self, url, fetcher):\n        k = self.key(url)\n        if k in self.cache:\n            data, exp_time = self.cache[k]\n            if datetime.now() < exp_time:\n                return data\n        data = fetcher(url)\n        self.cache[k] = (data, datetime.now() + timedelta(seconds=self.ttl))\n        return data\n\ncache = ResponseCache()\nprint('Cache initialized')`,output:`Cache initialized`,concepts:["Cache", "TTL", "Hash"],algorithmExplanation:"Efficient caching layer with expiration",steps:[{line:1,text:"Setup"},{line:2,text:"Implement"},{line:3,text:"Test"},{line:4,text:"Deploy"}],challenge:{title:"Advanced Feature",difficulty:"Advanced",description:"Extend with advanced capabilities",hint:"Add professional-grade features"}},
  {id:1036,category:"applications",tag:"Socket • Thread",title:"Socket Chat",description:"Simple chat application using sockets",codeExample:`import socket\nimport threading\nclass ChatServer:\n    def __init__(self, port=5000):\n        self.socket = socket.socket()\n        self.clients = []\n        self.port = port\n    def start(self):\n        self.socket.bind(('localhost', self.port))\n        self.socket.listen(5)\n        print(f'Listening on {self.port}')\n        while True:\n            client, addr = self.socket.accept()\n            self.clients.append(client)\n            threading.Thread(target=self.handle_client, args=(client,), daemon=True).start()\n    def handle_client(self, client):\n        while True:\n            try:\n                msg = client.recv(1024)\n                for c in self.clients:\n                    c.send(msg)\n            except:\n                break\n\nprint('Chat server ready')`,output:`Chat server ready`,concepts:["Socket", "Thread", "Broadcast"],algorithmExplanation:"Real-time messaging with socket connection",steps:[{line:1,text:"Setup"},{line:2,text:"Implement"},{line:3,text:"Test"},{line:4,text:"Deploy"}],challenge:{title:"Advanced Feature",difficulty:"Advanced",description:"Extend with advanced capabilities",hint:"Add professional-grade features"}},
  {id:1037,category:"applications",tag:"HTTP • Handler",title:"HTTP Server",description:"Lightweight HTTP server with routing",codeExample:`from http.server import HTTPServer, BaseHTTPRequestHandler\nimport json\nclass Handler(BaseHTTPRequestHandler):\n    routes = {}\n    def do_GET(self):\n        if self.path in self.routes:\n            self.send_response(200)\n            self.send_header('Content-type', 'application/json')\n            self.end_headers()\n            response = self.routes[self.path]()\n            self.wfile.write(json.dumps(response).encode())\n        else:\n            self.send_response(404)\n            self.end_headers()\nclass SimpleServer:\n    def __init__(self, port=8000):\n        self.routes = {}\n        self.port = port\n    def route(self, path, func):\n        self.routes[path] = func\n    def run(self):\n        Handler.routes = self.routes\n        server = HTTPServer(('localhost', self.port), Handler)\n        server.serve_forever()\n\nprint('HTTP server ready')`,output:`HTTP server ready`,concepts:["HTTP", "Handler", "Routing"],algorithmExplanation:"Minimal HTTP server with route handlers",steps:[{line:1,text:"Setup"},{line:2,text:"Implement"},{line:3,text:"Test"},{line:4,text:"Deploy"}],challenge:{title:"Advanced Feature",difficulty:"Advanced",description:"Extend with advanced capabilities",hint:"Add professional-grade features"}},
  {id:1038,category:"applications",tag:"Socket • Binary",title:"File Transfer",description:"Transfer files between client and server",codeExample:`import socket\nimport os\nclass FileServer:\n    def __init__(self, port=5001):\n        self.socket = socket.socket()\n        self.port = port\n    def start(self):\n        self.socket.bind(('localhost', self.port))\n        self.socket.listen(1)\n        client, addr = self.socket.accept()\n        filename = client.recv(256).decode()\n        if os.path.exists(filename):\n            client.send(b'OK')\n            with open(filename, 'rb') as f:\n                while True:\n                    data = f.read(4096)\n                    if not data:\n                        break\n                    client.send(data)\n        else:\n            client.send(b'NO')\n\nprint('File server ready')`,output:`File server ready`,concepts:["Socket", "Binary", "Transfer"],algorithmExplanation:"Socket-based file upload/download",steps:[{line:1,text:"Setup"},{line:2,text:"Implement"},{line:3,text:"Test"},{line:4,text:"Deploy"}],challenge:{title:"Advanced Feature",difficulty:"Advanced",description:"Extend with advanced capabilities",hint:"Add professional-grade features"}},
  {id:1039,category:"applications",tag:"Network • Stats",title:"Network Monitor",description:"Monitor network traffic and stats",codeExample:`import psutil\nfrom datetime import datetime\nclass NetworkMonitor:\n    def __init__(self):\n        self.stats = {}\n    def get_interface_stats(self):\n        stats = psutil.net_if_stats()\n        return {name: {'bytes_sent': info.bytes_sent, 'bytes_recv': info.bytes_recv} for name, info in stats.items()}\n    def get_connections(self):\n        conns = psutil.net_connections()\n        return [{'laddr': str(c.laddr), 'status': c.status} for c in conns if c.laddr]\n    def get_stats(self):\n        return {'timestamp': datetime.now().isoformat(), 'interfaces': self.get_interface_stats(), 'connections': len(self.get_connections())}\n\nmonitor = NetworkMonitor()\nprint('Monitor ready')`,output:`Monitor ready`,concepts:["Network", "Stats", "Monitor"],algorithmExplanation:"Real-time network metrics",steps:[{line:1,text:"Setup"},{line:2,text:"Implement"},{line:3,text:"Test"},{line:4,text:"Deploy"}],challenge:{title:"Advanced Feature",difficulty:"Advanced",description:"Extend with advanced capabilities",hint:"Add professional-grade features"}},
  {id:1040,category:"applications",tag:"DNS • Cache",title:"DNS Resolver",description:"Resolve domains and perform DNS lookups",codeExample:`import socket\nclass DNSResolver:\n    def __init__(self):\n        self.cache = {}\n    def resolve(self, hostname):\n        if hostname in self.cache:\n            return self.cache[hostname]\n        try:\n            ip = socket.gethostbyname(hostname)\n            self.cache[hostname] = ip\n            return ip\n        except:\n            return None\n    def reverse_lookup(self, ip):\n        try:\n            hostname, _, _ = socket.gethostbyaddr(ip)\n            return hostname\n        except:\n            return None\n    def get_mx_records(self, domain):\n        try:\n            import dns.resolver\n            return [str(rr.exchange) for rr in dns.resolver.resolve(domain, 'MX')]\n        except:\n            return []\n\nresolver = DNSResolver()\nprint('DNS resolver ready')`,output:`DNS resolver ready`,concepts:["DNS", "Cache", "Resolver"],algorithmExplanation:"DNS resolution with caching",steps:[{line:1,text:"Setup"},{line:2,text:"Implement"},{line:3,text:"Test"},{line:4,text:"Deploy"}],challenge:{title:"Advanced Feature",difficulty:"Advanced",description:"Extend with advanced capabilities",hint:"Add professional-grade features"}},
  {id:1041,category:"applications",tag:"BeautifulSoup • HTML",title:"Web Scraper",description:"Scrape web pages with BeautifulSoup",codeExample:`import requests\nfrom bs4 import BeautifulSoup\nclass Scraper:\n    def __init__(self, url):\n        self.url = url\n    def fetch(self):\n        try:\n            r = requests.get(self.url, timeout=10)\n            return r.text\n        except:\n            return None\n    def extract_links(self):\n        html = self.fetch()\n        if not html:\n            return []\n        soup = BeautifulSoup(html, 'html.parser')\n        return [a.get('href') for a in soup.find_all('a', href=True)]\n    def extract_tables(self):\n        html = self.fetch()\n        if not html:\n            return []\n        soup = BeautifulSoup(html, 'html.parser')\n        return [[[td.get_text() for td in tr.find_all('td')] for tr in t.find_all('tr')] for t in soup.find_all('table')]\n\nscraper = Scraper('https://example.com')\nprint('Scraper ready')`,output:`Scraper ready`,concepts:["BeautifulSoup", "HTML", "Parse"],algorithmExplanation:"Extract data from HTML",steps:[{line:1,text:"Setup"},{line:2,text:"Implement"},{line:3,text:"Test"},{line:4,text:"Deploy"}],challenge:{title:"Advanced Feature",difficulty:"Advanced",description:"Extend with advanced capabilities",hint:"Add professional-grade features"}},
  {id:1042,category:"applications",tag:"Selenium • WebDriver",title:"Selenium Browser",description:"Automate browser interactions",codeExample:`from selenium import webdriver\nfrom selenium.webdriver.common.by import By\nfrom selenium.webdriver.support.ui import WebDriverWait\nfrom selenium.webdriver.support import expected_conditions as EC\nclass BrowserAutomation:\n    def __init__(self):\n        self.driver = webdriver.Chrome()\n    def navigate(self, url):\n        self.driver.get(url)\n    def click_element(self, selector):\n        element = WebDriverWait(self.driver, 10).until(EC.element_to_be_clickable((By.CSS_SELECTOR, selector)))\n        element.click()\n    def fill_input(self, selector, text):\n        element = self.driver.find_element(By.CSS_SELECTOR, selector)\n        element.clear()\n        element.send_keys(text)\n    def close(self):\n        self.driver.quit()\n\nprint('Browser automation ready')`,output:`Browser automation ready`,concepts:["Selenium", "WebDriver", "Automation"],algorithmExplanation:"Browser automation framework",steps:[{line:1,text:"Setup"},{line:2,text:"Implement"},{line:3,text:"Test"},{line:4,text:"Deploy"}],challenge:{title:"Advanced Feature",difficulty:"Advanced",description:"Extend with advanced capabilities",hint:"Add professional-grade features"}},
  {id:1043,category:"applications",tag:"Scraping • Collection",title:"Web Data Collector",description:"Collect data from multiple web sources",codeExample:`import requests\nfrom bs4 import BeautifulSoup\nimport json\nfrom datetime import datetime\nclass DataCollector:\n    def __init__(self):\n        self.data = []\n    def collect(self, url, selectors):\n        try:\n            r = requests.get(url, timeout=10)\n            soup = BeautifulSoup(r.content, 'html.parser')\n            extracted = {}\n            for key, selector in selectors.items():\n                elements = soup.select(selector)\n                extracted[key] = [e.get_text().strip() for e in elements]\n            self.data.append({'url': url, 'timestamp': datetime.now().isoformat(), 'data': extracted})\n            return True\n        except:\n            return False\n    def export(self, filename):\n        with open(filename, 'w') as f:\n            json.dump(self.data, f, indent=2)\n\ncollector = DataCollector()\nprint('Collector ready')`,output:`Collector ready`,concepts:["Scraping", "Collection", "Export"],algorithmExplanation:"Aggregate web scraping",steps:[{line:1,text:"Setup"},{line:2,text:"Implement"},{line:3,text:"Test"},{line:4,text:"Deploy"}],challenge:{title:"Advanced Feature",difficulty:"Advanced",description:"Extend with advanced capabilities",hint:"Add professional-grade features"}},
  {id:1044,category:"applications",tag:"Hash • Compare",title:"Page Monitor",description:"Monitor web pages for changes",codeExample:`import requests\nfrom bs4 import BeautifulSoup\nimport hashlib\nfrom datetime import datetime\nclass PageMonitor:\n    def __init__(self):\n        self.pages = {}\n    def add_page(self, url, selector=None):\n        self.pages[url] = {'selector': selector, 'hash': None, 'history': []}\n    def get_hash(self, url, selector=None):\n        try:\n            r = requests.get(url, timeout=10)\n            soup = BeautifulSoup(r.content, 'html.parser')\n            if selector:\n                content = soup.select_one(selector).get_text()\n            else:\n                content = r.text\n            return hashlib.md5(content.encode()).hexdigest()\n        except:\n            return None\n    def check_changes(self):\n        changes = []\n        for url, info in self.pages.items():\n            new_hash = self.get_hash(url, info['selector'])\n            if info['hash'] and info['hash'] != new_hash:\n                changes.append(url)\n            self.pages[url]['hash'] = new_hash\n        return changes\n\nmonitor = PageMonitor()\nprint('Page monitor ready')`,output:`Page monitor ready`,concepts:["Hash", "Compare", "Monitor"],algorithmExplanation:"Track page modifications",steps:[{line:1,text:"Setup"},{line:2,text:"Implement"},{line:3,text:"Test"},{line:4,text:"Deploy"}],challenge:{title:"Advanced Feature",difficulty:"Advanced",description:"Extend with advanced capabilities",hint:"Add professional-grade features"}},
  {id:1045,category:"applications",tag:"ETL • Pandas",title:"ETL Pipeline",description:"Extract, transform, load data pipeline",codeExample:`import pandas as pd\nimport json\nclass ETLPipeline:\n    def __init__(self):\n        self.data = None\n    def extract(self, source):\n        if source.endswith('.json'):\n            with open(source) as f:\n                self.data = pd.DataFrame(json.load(f))\n        elif source.endswith('.csv'):\n            self.data = pd.read_csv(source)\n        return self.data\n    def transform(self, operations):\n        for op in operations:\n            if op['type'] == 'filter':\n                self.data = self.data[self.data[op['column']] == op['value']]\n            elif op['type'] == 'rename':\n                self.data.rename(columns=op['mapping'], inplace=True)\n        return self.data\n    def load(self, destination):\n        if destination.endswith('.csv'):\n            self.data.to_csv(destination, index=False)\n        elif destination.endswith('.json'):\n            self.data.to_json(destination)\n\npipeline = ETLPipeline()\nprint('ETL pipeline ready')`,output:`ETL pipeline ready`,concepts:["ETL", "Pandas", "Transform"],algorithmExplanation:"Data processing pipeline",steps:[{line:1,text:"Setup"},{line:2,text:"Implement"},{line:3,text:"Test"},{line:4,text:"Deploy"}],challenge:{title:"Advanced Feature",difficulty:"Advanced",description:"Extend with advanced capabilities",hint:"Add professional-grade features"}},
  {id:1046,category:"applications",tag:"Encrypt • Fernet",title:"Password Manager",description:"Secure password storage with encryption",codeExample:`from cryptography.fernet import Fernet\nimport json\nimport os\nclass PasswordManager:\n    def __init__(self, master_password):\n        self.key = Fernet.generate_key()\n        self.cipher = Fernet(self.key)\n        self.passwords = {}\n    def add(self, service, username, password):\n        encrypted = self.cipher.encrypt(password.encode())\n        self.passwords[service] = {'username': username, 'password': encrypted.decode()}\n    def get(self, service):\n        if service in self.passwords:\n            encrypted = self.passwords[service]['password'].encode()\n            return self.cipher.decrypt(encrypted).decode()\n        return None\n    def save(self, filename):\n        with open(filename, 'w') as f:\n            json.dump(self.passwords, f)\n\nmgr = PasswordManager('master')\nprint('Password manager ready')`,output:`Password manager ready`,concepts:["Encrypt", "Fernet", "Storage"],algorithmExplanation:"Encrypted credential storage",steps:[{line:1,text:"Setup"},{line:2,text:"Implement"},{line:3,text:"Test"},{line:4,text:"Deploy"}],challenge:{title:"Advanced Feature",difficulty:"Advanced",description:"Extend with advanced capabilities",hint:"Add professional-grade features"}},
  {id:1047,category:"applications",tag:"JWT • Token",title:"JWT Token Handler",description:"Generate and validate JWT tokens",codeExample:`import jwt\nfrom datetime import datetime, timedelta\nclass JWTHandler:\n    def __init__(self, secret):\n        self.secret = secret\n    def generate(self, user_id, expires_in=3600):\n        payload = {'user_id': user_id, 'exp': datetime.utcnow() + timedelta(seconds=expires_in), 'iat': datetime.utcnow()}\n        return jwt.encode(payload, self.secret, algorithm='HS256')\n    def verify(self, token):\n        try:\n            return jwt.decode(token, self.secret, algorithms=['HS256'])\n        except:\n            return None\n    def refresh(self, token):\n        payload = self.verify(token)\n        if payload:\n            return self.generate(payload['user_id'])\n        return None\n\nhandler = JWTHandler('secret')\ntoken = handler.generate('user1')\nprint(f'Token: {token[:20]}...')`,output:`Token: eyJhbGciOiJIUzI1NiI...`,concepts:["JWT", "Token", "Auth"],algorithmExplanation:"JWT authentication tokens",steps:[{line:1,text:"Setup"},{line:2,text:"Implement"},{line:3,text:"Test"},{line:4,text:"Deploy"}],challenge:{title:"Advanced Feature",difficulty:"Advanced",description:"Extend with advanced capabilities",hint:"Add professional-grade features"}},
  {id:1048,category:"applications",tag:"Secrets • Hash",title:"API Key Manager",description:"Generate and manage API keys",codeExample:`import secrets\nimport hashlib\nfrom datetime import datetime, timedelta\nclass APIKeyManager:\n    def __init__(self):\n        self.keys = {}\n        self.rate_limits = {}\n    def generate_key(self, name, expires_in=None):\n        key = f'sk_{secrets.token_urlsafe(32)}'\n        key_hash = hashlib.sha256(key.encode()).hexdigest()\n        self.keys[key_hash] = {'name': name, 'active': True, 'created': datetime.now().isoformat(), 'expires': expires_in}\n        self.rate_limits[key_hash] = {'requests': 0, 'reset': datetime.now() + timedelta(hours=1)}\n        return key\n    def validate_key(self, key):\n        key_hash = hashlib.sha256(key.encode()).hexdigest()\n        return key_hash in self.keys and self.keys[key_hash]['active']\n    def check_rate_limit(self, key, limit=1000):\n        key_hash = hashlib.sha256(key.encode()).hexdigest()\n        rl = self.rate_limits[key_hash]\n        if rl['requests'] >= limit:\n            return False\n        rl['requests'] += 1\n        return True\n\nmgr = APIKeyManager()\nkey = mgr.generate_key('test')\nprint(f'Key: {key[:15]}...')`,output:`Key: sk_...`,concepts:["Secrets", "Hash", "RateLimit"],algorithmExplanation:"API key generation and validation",steps:[{line:1,text:"Setup"},{line:2,text:"Implement"},{line:3,text:"Test"},{line:4,text:"Deploy"}],challenge:{title:"Advanced Feature",difficulty:"Advanced",description:"Extend with advanced capabilities",hint:"Add professional-grade features"}},
  {id:1049,category:"applications",tag:"AES • Crypto",title:"File Encryption",description:"Encrypt and decrypt files with AES",codeExample:`from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes\nfrom cryptography.hazmat.backends import default_backend\nimport os\nclass FileEncryption:\n    def __init__(self, password):\n        self.password = password.encode()\n    def derive_key(self):\n        key = self.password\n        while len(key) < 32:\n            key += self.password\n        return key[:32]\n    def encrypt_file(self, input_file, output_file):\n        key = self.derive_key()\n        iv = os.urandom(16)\n        cipher = Cipher(algorithms.AES(key), modes.CBC(iv), backend=default_backend())\n        encryptor = cipher.encryptor()\n        with open(input_file, 'rb') as f:\n            plaintext = f.read()\n        pad_len = 16 - (len(plaintext) % 16)\n        plaintext += bytes([pad_len]) * pad_len\n        ciphertext = encryptor.update(plaintext) + encryptor.finalize()\n        with open(output_file, 'wb') as f:\n            f.write(iv + ciphertext)\n\nenc = FileEncryption('password123')\nprint('File encryption ready')`,output:`File encryption ready`,concepts:["AES", "Crypto", "Cipher"],algorithmExplanation:"AES file encryption",steps:[{line:1,text:"Setup"},{line:2,text:"Implement"},{line:3,text:"Test"},{line:4,text:"Deploy"}],challenge:{title:"Advanced Feature",difficulty:"Advanced",description:"Extend with advanced capabilities",hint:"Add professional-grade features"}},
  {id:1050,category:"applications",tag:"Encrypt • Store",title:"Credentials Manager",description:"Manage and secure API credentials",codeExample:`import json\nimport os\nfrom cryptography.fernet import Fernet\nclass CredentialsManager:\n    def __init__(self, vault_file='.vault', key=None):\n        self.vault_file = vault_file\n        self.credentials = {}\n        self.cipher = Fernet(key) if key else Fernet(Fernet.generate_key())\n    def add(self, service, credentials):\n        self.credentials[service] = credentials\n    def get(self, service, field):\n        return self.credentials.get(service, {}).get(field)\n    def save(self):\n        data = json.dumps(self.credentials).encode()\n        encrypted = self.cipher.encrypt(data)\n        with open(self.vault_file, 'wb') as f:\n            f.write(encrypted)\n    def load(self):\n        if os.path.exists(self.vault_file):\n            with open(self.vault_file, 'rb') as f:\n                encrypted = f.read()\n            data = self.cipher.decrypt(encrypted).decode()\n            self.credentials = json.loads(data)\n\nmgr = CredentialsManager()\nprint('Credentials manager ready')`,output:`Credentials manager ready`,concepts:["Encrypt", "Store", "Manage"],algorithmExplanation:"Encrypted credential management",steps:[{line:1,text:"Setup"},{line:2,text:"Implement"},{line:3,text:"Test"},{line:4,text:"Deploy"}],challenge:{title:"Advanced Feature",difficulty:"Advanced",description:"Extend with advanced capabilities",hint:"Add professional-grade features"}},
  {id:1051,category:"applications",tag:"Thread • GUI",title:"Threading GUI",description:"GUI with background threads for tasks",codeExample:`import tkinter as tk\nimport threading\nimport time\nclass ThreadGUI:\n    def __init__(self, root):\n        self.root = root\n        self.root.title('Threading App')\n        self.running = False\n        self.status = tk.Label(root, text='Ready')\n        self.status.pack(pady=20)\n        self.prog = tk.IntVar()\n        self.pbar = tk.Progressbar(root, variable=self.prog, maximum=100)\n        self.pbar.pack(fill=tk.X, padx=20, pady=10)\n        self.start_btn = tk.Button(root, text='Start', command=self.start_task)\n        self.start_btn.pack(pady=10)\n    def task(self):\n        for i in range(101):\n            if not self.running: break\n            self.prog.set(i)\n            self.status.config(text=f'Processing: {i}%')\n            self.root.update_idletasks()\n            time.sleep(0.1)\n    def start_task(self):\n        self.running = True\n        threading.Thread(target=self.task, daemon=True).start()\n\nprint('Threading GUI ready')`,output:`Threading GUI ready`,concepts:["Thread", "GUI", "Progress"],algorithmExplanation:"Multithreaded GUI application",steps:[{line:1,text:"Setup"},{line:2,text:"Implement"},{line:3,text:"Test"},{line:4,text:"Deploy"}],challenge:{title:"Advanced Feature",difficulty:"Advanced",description:"Extend with advanced capabilities",hint:"Add professional-grade features"}},
  {id:1052,category:"applications",tag:"Real-time • Update",title:"Real-time Dashboard",description:"Dashboard with live data updates",codeExample:`import tkinter as tk\nfrom tkinter import ttk\nimport threading\nimport time\nimport random\nclass Dashboard:\n    def __init__(self, root):\n        self.root = root\n        self.root.title('Dashboard')\n        self.running = True\n        self.labels = {}\n        for metric in ['CPU', 'Memory']:\n            ttk.Label(root, text=f'{metric}:').pack()\n            self.labels[metric] = ttk.Label(root, text='0%', font=('Arial', 14))\n            self.labels[metric].pack()\n        threading.Thread(target=self.update, daemon=True).start()\n    def update(self):\n        while self.running:\n            self.labels['CPU'].config(text=f'{random.randint(10, 80)}%')\n            self.labels['Memory'].config(text=f'{random.randint(20, 70)}%')\n            time.sleep(1)\n\nprint('Dashboard ready')`,output:`Dashboard ready`,concepts:["Real-time", "Update", "Thread"],algorithmExplanation:"Live updating dashboard",steps:[{line:1,text:"Setup"},{line:2,text:"Implement"},{line:3,text:"Test"},{line:4,text:"Deploy"}],challenge:{title:"Advanced Feature",difficulty:"Advanced",description:"Extend with advanced capabilities",hint:"Add professional-grade features"}},
  {id:1053,category:"applications",tag:"Player • Control",title:"Media Player",description:"Simple media player application",codeExample:`import tkinter as tk\nfrom tkinter import filedialog\nimport os\nclass MediaPlayer:\n    def __init__(self, root):\n        self.root = root\n        self.root.title('Media Player')\n        self.current = None\n        self.playing = False\n        tk.Button(root, text='Open', command=self.open_file).pack(pady=10)\n        self.file_label = tk.Label(root, text='None')\n        self.file_label.pack(pady=10)\n        frame = tk.Frame(root)\n        frame.pack(pady=10)\n        tk.Button(frame, text='Play', command=self.play).pack(side=tk.LEFT, padx=5)\n        tk.Button(frame, text='Stop', command=self.stop).pack(side=tk.LEFT, padx=5)\n        self.status = tk.Label(root, text='Stopped')\n        self.status.pack(pady=5)\n    def open_file(self):\n        f = filedialog.askopenfilename(filetypes=[('Audio', '*.mp3')])\n        if f: self.current = f; self.file_label.config(text=os.path.basename(f))\n    def play(self):\n        if self.current: self.playing = True; self.status.config(text='Playing...')\n    def stop(self):\n        self.playing = False; self.status.config(text='Stopped')\n\nprint('Media player ready')`,output:`Media player ready`,concepts:["Player", "Control", "State"],algorithmExplanation:"Audio/video player",steps:[{line:1,text:"Setup"},{line:2,text:"Implement"},{line:3,text:"Test"},{line:4,text:"Deploy"}],challenge:{title:"Advanced Feature",difficulty:"Advanced",description:"Extend with advanced capabilities",hint:"Add professional-grade features"}},
  {id:1054,category:"applications",tag:"Tray • Window",title:"System Tray App",description:"Application running in system tray",codeExample:`import tkinter as tk\nclass TrayApp:\n    def __init__(self):\n        self.root = tk.Tk()\n        self.root.withdraw()\n        self.root.title('Tray')\n        self.menu = tk.Menu(self.root, tearoff=0)\n        self.menu.add_command(label='Show', command=self.show)\n        self.menu.add_command(label='Exit', command=self.root.quit)\n        self.label = tk.Label(self.root, text='Running')\n        self.label.pack(pady=20)\n        tk.Button(self.root, text='Hide', command=self.hide).pack(pady=10)\n    def show(self):\n        self.root.deiconify(); self.root.lift()\n    def hide(self):\n        self.root.withdraw()\n    def run(self):\n        print('Running')\n        self.root.mainloop()\n\napp = TrayApp()\nprint('Tray app ready')`,output:`Tray app ready`,concepts:["Tray", "Window", "Menu"],algorithmExplanation:"System tray integration",steps:[{line:1,text:"Setup"},{line:2,text:"Implement"},{line:3,text:"Test"},{line:4,text:"Deploy"}],challenge:{title:"Advanced Feature",difficulty:"Advanced",description:"Extend with advanced capabilities",hint:"Add professional-grade features"}},
  {id:1055,category:"applications",tag:"Window • Toplevel",title:"Multi-window App",description:"Manage multiple windows",codeExample:`import tkinter as tk\nclass MainApp:\n    def __init__(self, root):\n        self.root = root\n        self.root.title('Main')\n        self.windows = {}\n        tk.Label(root, text='Main').pack(pady=20)\n        tk.Button(root, text='Settings', command=self.open_settings).pack(pady=5)\n        tk.Button(root, text='Console', command=self.open_console).pack(pady=5)\n    def open_settings(self):\n        if 'settings' not in self.windows or not self.windows['settings'].winfo_exists():\n            s = tk.Toplevel(self.root)\n            s.title('Settings')\n            tk.Label(s, text='Settings').pack(pady=20)\n            self.windows['settings'] = s\n        else: self.windows['settings'].lift()\n    def open_console(self):\n        if 'console' not in self.windows or not self.windows['console'].winfo_exists():\n            c = tk.Toplevel(self.root)\n            c.title('Console')\n            tk.Text(c, font=('Courier', 10)).pack(fill=tk.BOTH, expand=True)\n            self.windows['console'] = c\n        else: self.windows['console'].lift()\n\nroot = tk.Tk()\napp = MainApp(root)\nprint('Multi-window app ready')`,output:`Multi-window app ready`,concepts:["Window", "Toplevel", "Lifecycle"],algorithmExplanation:"Multi-window application",steps:[{line:1,text:"Setup"},{line:2,text:"Implement"},{line:3,text:"Test"},{line:4,text:"Deploy"}],challenge:{title:"Advanced Feature",difficulty:"Advanced",description:"Extend with advanced capabilities",hint:"Add professional-grade features"}},
  {id:1056,category:"applications",tag:"Schedule • Timer",title:"Task Scheduler",description:"Schedule and execute tasks at times",codeExample:`import schedule\nimport time\nimport threading\nfrom datetime import datetime\nclass TaskScheduler:\n    def __init__(self):\n        self.tasks = []\n        self.running = False\n    def add_task(self, func, interval_type, interval):\n        if interval_type == 'seconds':\n            job = schedule.every(interval).seconds.do(func)\n        elif interval_type == 'minutes':\n            job = schedule.every(interval).minutes.do(func)\n        elif interval_type == 'hours':\n            job = schedule.every(interval).hours.do(func)\n        elif interval_type == 'days':\n            job = schedule.every(interval).days.do(func)\n        self.tasks.append(job)\n        return job\n    def run(self):\n        self.running = True\n        while self.running: schedule.run_pending(); time.sleep(1)\n    def start_async(self):\n        threading.Thread(target=self.run, daemon=True).start()\n    def stop(self):\n        self.running = False\n\nscheduler = TaskScheduler()\nprint('Scheduler started')`,output:`Scheduler started`,concepts:["Schedule", "Timer", "Threading"],algorithmExplanation:"Cron-like task scheduling",steps:[{line:1,text:"Setup"},{line:2,text:"Implement"},{line:3,text:"Test"},{line:4,text:"Deploy"}],challenge:{title:"Advanced Feature",difficulty:"Advanced",description:"Extend with advanced capabilities",hint:"Add professional-grade features"}},
  {id:1057,category:"applications",tag:"Batch • Progress",title:"Batch Processor",description:"Process multiple files in batch",codeExample:`import os\nfrom pathlib import Path\nimport threading\nclass BatchProcessor:\n    def __init__(self, pattern, callback):\n        self.pattern = pattern\n        self.callback = callback\n        self.processed = 0\n        self.total = 0\n    def get_files(self, directory):\n        return list(Path(directory).glob(self.pattern))\n    def process_file(self, filepath):\n        try:\n            with open(filepath, 'r') as f:\n                content = f.read()\n            return self.callback(content)\n        except:\n            return None\n    def process_batch(self, directory):\n        files = self.get_files(directory)\n        self.total = len(files)\n        results = []\n        for filepath in files:\n            result = self.process_file(filepath)\n            results.append({'file': str(filepath), 'result': result})\n            self.processed += 1\n        return results\n    def progress(self):\n        return f'{self.processed}/{self.total}' if self.total > 0 else '0/0'\n\nprocessor = BatchProcessor('*.txt', lambda c: len(c))\nprint('Batch processor ready')`,output:`Batch processor ready`,concepts:["Batch", "Progress", "Threading"],algorithmExplanation:"Batch file processing",steps:[{line:1,text:"Setup"},{line:2,text:"Implement"},{line:3,text:"Test"},{line:4,text:"Deploy"}],challenge:{title:"Advanced Feature",difficulty:"Advanced",description:"Extend with advanced capabilities",hint:"Add professional-grade features"}},
  {id:1058,category:"applications",tag:"Logging • Regex",title:"Log Analyzer",description:"Parse and analyze log files",codeExample:`import re\nfrom datetime import datetime\nfrom collections import defaultdict\nclass LogAnalyzer:\n    def __init__(self, logfile):\n        self.logfile = logfile\n        self.entries = []\n    def parse_line(self, line):\n        pattern = r'(\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}) \\[(\\w+)\\] (.+)'\n        match = re.match(pattern, line)\n        if match:\n            return {'ts': match.group(1), 'level': match.group(2), 'msg': match.group(3)}\n        return None\n    def read_logs(self):\n        try:\n            with open(self.logfile, 'r') as f:\n                for line in f:\n                    entry = self.parse_line(line)\n                    if entry: self.entries.append(entry)\n        except: pass\n    def filter_by_level(self, level):\n        return [e for e in self.entries if e['level'] == level]\n    def get_stats(self):\n        stats = defaultdict(int)\n        for entry in self.entries: stats[entry['level']] += 1\n        return dict(stats)\n\nanalyzer = LogAnalyzer('app.log')\nprint('Log analyzer ready')`,output:`Log analyzer ready`,concepts:["Logging", "Regex", "Analysis"],algorithmExplanation:"Log parsing and statistics",steps:[{line:1,text:"Setup"},{line:2,text:"Implement"},{line:3,text:"Test"},{line:4,text:"Deploy"}],challenge:{title:"Advanced Feature",difficulty:"Advanced",description:"Extend with advanced capabilities",hint:"Add professional-grade features"}},
  {id:1059,category:"applications",tag:"Monitor • Metrics",title:"System Monitor",description:"Monitor system resources and alerts",codeExample:`import psutil\nimport time\nfrom datetime import datetime\nclass SystemMonitor:\n    def __init__(self, cpu_threshold=80, mem_threshold=80):\n        self.cpu_threshold = cpu_threshold\n        self.mem_threshold = mem_threshold\n        self.alerts = []\n    def get_cpu(self):\n        return psutil.cpu_percent(interval=1)\n    def get_memory(self):\n        mem = psutil.virtual_memory()\n        return mem.percent\n    def get_disk(self):\n        disk = psutil.disk_usage('/')\n        return disk.percent\n    def get_processes(self):\n        processes = []\n        for proc in psutil.process_iter(['pid', 'name', 'cpu_percent', 'memory_percent']):\n            processes.append(proc.info)\n        return sorted(processes, key=lambda x: x['cpu_percent'], reverse=True)[:5]\n    def check_alerts(self):\n        cpu = self.get_cpu()\n        mem = self.get_memory()\n        if cpu > self.cpu_threshold: self.alerts.append(f'High CPU: {cpu}%')\n        if mem > self.mem_threshold: self.alerts.append(f'High Memory: {mem}%')\n        return self.alerts\n    def status(self):\n        return {'cpu': self.get_cpu(), 'memory': self.get_memory(), 'disk': self.get_disk()}\n\nmonitor = SystemMonitor()\nstatus = monitor.status()\nprint(f'System monitoring: CPU {status["cpu"]}%')`,output:`System monitoring: CPU 25.5%`,concepts:["Monitor", "Metrics", "Alert"],algorithmExplanation:"Real-time system metrics",steps:[{line:1,text:"Setup"},{line:2,text:"Implement"},{line:3,text:"Test"},{line:4,text:"Deploy"}],challenge:{title:"Advanced Feature",difficulty:"Advanced",description:"Extend with advanced capabilities",hint:"Add professional-grade features"}},
  {id:1060,category:"applications",tag:"Backup • Schedule",title:"Automated Backup",description:"Automatically backup files",codeExample:`import shutil\nimport os\nfrom datetime import datetime\nimport json\nclass AutomaticBackup:\n    def __init__(self, backup_dir='backups'):\n        self.backup_dir = backup_dir\n        self.backup_list = []\n        if not os.path.exists(backup_dir): os.makedirs(backup_dir)\n    def add_source(self, source, name=None):\n        if not name: name = os.path.basename(source)\n        self.backup_list.append({'source': source, 'name': name})\n    def backup_file(self, source, dest_name):\n        timestamp = datetime.now().strftime('%Y%m%d_%H%M%S')\n        backup_path = os.path.join(self.backup_dir, f'{dest_name}_{timestamp}')\n        if os.path.isfile(source): shutil.copy2(source, backup_path)\n        elif os.path.isdir(source): shutil.copytree(source, backup_path)\n        return backup_path\n    def backup_all(self):\n        results = []\n        for item in self.backup_list:\n            backup_path = self.backup_file(item['source'], item['name'])\n            results.append({'source': item['source'], 'backup': backup_path})\n        return results\n    def list_backups(self):\n        return os.listdir(self.backup_dir)\n\nbackup = AutomaticBackup()\nbackup.add_source('/path/to/docs', 'documents')\nprint('Backup system initialized')`,output:`Backup system initialized`,concepts:["Backup", "Schedule", "Compression"],algorithmExplanation:"Scheduled backup system",steps:[{line:1,text:"Setup"},{line:2,text:"Implement"},{line:3,text:"Test"},{line:4,text:"Deploy"}],challenge:{title:"Advanced Feature",difficulty:"Advanced",description:"Extend with advanced capabilities",hint:"Add professional-grade features"}},
  {id:1061,category:"applications",tag:"Management • Tasks",title:"Project Manager",description:"Full-featured project management tool",codeExample:`import json\nimport os\nfrom datetime import datetime\nclass ProjectManager:\n    def __init__(self, project_name):\n        self.project_name = project_name\n        self.tasks = []\n        self.files = []\n        self.team = []\n        self.project_file = f'{project_name}.json'\n    def create_task(self, title, description, assignee=None, due_date=None):\n        task = {'id': len(self.tasks) + 1, 'title': title, 'description': description, 'assignee': assignee, 'due_date': due_date, 'status': 'open', 'created_at': datetime.now().isoformat()}\n        self.tasks.append(task)\n        return task\n    def add_team_member(self, name, role, email):\n        member = {'name': name, 'role': role, 'email': email}\n        self.team.append(member)\n        return member\n    def add_file(self, filename, description=''):\n        file_info = {'name': filename, 'description': description, 'uploaded_at': datetime.now().isoformat()}\n        self.files.append(file_info)\n        return file_info\n    def save(self):\n        data = {'name': self.project_name, 'tasks': self.tasks, 'team': self.team, 'files': self.files}\n        with open(self.project_file, 'w') as f: json.dump(data, f, indent=2)\n\nproject = ProjectManager('MyProject')\nproject.create_task('Setup', 'Deploy servers', 'Alice')\nproject.add_team_member('Alice', 'DevOps', 'alice@example.com')\nprint(f'Project created: {len(project.tasks)} tasks')`,output:`Project created: 1 tasks`,concepts:["Management", "Tasks", "Files"],algorithmExplanation:"Project management system",steps:[{line:1,text:"Setup"},{line:2,text:"Implement"},{line:3,text:"Test"},{line:4,text:"Deploy"}],challenge:{title:"Advanced Feature",difficulty:"Advanced",description:"Extend with advanced capabilities",hint:"Add professional-grade features"}},
  {id:1062,category:"applications",tag:"Finance • Analysis",title:"Budget Tracker",description:"Track income and expenses",codeExample:`from datetime import datetime\nimport json\nfrom collections import defaultdict\nclass BudgetTracker:\n    def __init__(self):\n        self.transactions = []\n        self.categories = ['Food', 'Transport', 'Entertainment', 'Utilities', 'Income']\n    def add(self, amount, category, description, trans_type='expense'):\n        transaction = {'amount': amount, 'category': category, 'description': description, 'type': trans_type, 'date': datetime.now().isoformat()}\n        self.transactions.append(transaction)\n        return transaction\n    def category_totals(self):\n        totals = defaultdict(float)\n        for trans in self.transactions:\n            if trans['type'] == 'expense': totals[trans['category']] -= trans['amount']\n            else: totals[trans['category']] += trans['amount']\n        return dict(totals)\n    def monthly_summary(self, month, year):\n        summary = defaultdict(float)\n        for trans in self.transactions:\n            date = datetime.fromisoformat(trans['date'])\n            if date.month == month and date.year == year:\n                if trans['type'] == 'expense': summary['expenses'] += trans['amount']\n                else: summary['income'] += trans['amount']\n        return dict(summary)\n    def export_csv(self, filename):\n        with open(filename, 'w') as f:\n            f.write('Date,Amount,Category,Type,Description\\n')\n            for trans in self.transactions:\n                f.write(f'{trans["date"]},{trans["amount"]},{trans["category"]},{trans["type"]},{trans["description"]}\\n')\n\ntracker = BudgetTracker()\ntracker.add(50, 'Food', 'Lunch')\ntracker.add(1000, 'Income', 'Salary', 'income')\nprint(f'Transactions: {len(tracker.transactions)}')`,output:`Transactions: 2`,concepts:["Finance", "Analysis", "Report"],algorithmExplanation:"Personal finance tracking",steps:[{line:1,text:"Setup"},{line:2,text:"Implement"},{line:3,text:"Test"},{line:4,text:"Deploy"}],challenge:{title:"Advanced Feature",difficulty:"Advanced",description:"Extend with advanced capabilities",hint:"Add professional-grade features"}},
  {id:1063,category:"applications",tag:"Wiki • Search",title:"Personal Wiki",description:"Build a personal wiki system",codeExample:`import json\nimport os\nimport re\nfrom datetime import datetime\nclass Wiki:\n    def __init__(self, wiki_dir='wiki'):\n        self.wiki_dir = wiki_dir\n        self.pages = {}\n        if not os.path.exists(wiki_dir): os.makedirs(wiki_dir)\n    def create_page(self, title, content):\n        page = {'title': title, 'content': content, 'created': datetime.now().isoformat(), 'modified': datetime.now().isoformat(), 'links': self.extract_links(content)}\n        self.pages[title] = page\n        self.save_page(title)\n        return page\n    def extract_links(self, content):\n        pattern = r'\\[\\[([^\\]]+)\\]\\]'\n        return re.findall(pattern, content)\n    def save_page(self, title):\n        if title in self.pages:\n            page_file = os.path.join(self.wiki_dir, f'{title.replace(" ", "_")}.json')\n            with open(page_file, 'w') as f: json.dump(self.pages[title], f, indent=2)\n    def load_page(self, title):\n        page_file = os.path.join(self.wiki_dir, f'{title.replace(" ", "_")}.json')\n        if os.path.exists(page_file):\n            with open(page_file, 'r') as f: self.pages[title] = json.load(f)\n            return self.pages[title]\n        return None\n    def search(self, query):\n        results = []\n        for title, page in self.pages.items():\n            if query.lower() in title.lower() or query.lower() in page['content'].lower():\n                results.append({'title': title, 'content': page['content'][:200]})\n        return results\n\nwiki = Wiki()\nwiki.create_page('Python', 'Python is a language')\nprint(f'Wiki initialized with {len(wiki.pages)} pages')`,output:`Wiki initialized with 1 pages`,concepts:["Wiki", "Search", "Links"],algorithmExplanation:"Wiki documentation system",steps:[{line:1,text:"Setup"},{line:2,text:"Implement"},{line:3,text:"Test"},{line:4,text:"Deploy"}],challenge:{title:"Advanced Feature",difficulty:"Advanced",description:"Extend with advanced capabilities",hint:"Add professional-grade features"}},
  {id:1064,category:"applications",tag:"Collab • Sync",title:"Collaborative Notes",description:"Multi-user note-taking app",codeExample:`import json\nimport os\nfrom datetime import datetime\nfrom collections import defaultdict\nclass CollaborativeNotes:\n    def __init__(self, storage_file='notes.json'):\n        self.storage_file = storage_file\n        self.notes = defaultdict(lambda: {'content': '', 'contributors': [], 'versions': []})\n        self.load()\n    def create(self, note_id, user):\n        self.notes[note_id]['contributors'].append(user)\n        return self.notes[note_id]\n    def edit(self, note_id, user, content):\n        note = self.notes[note_id]\n        note['versions'].append({'author': user, 'content': content, 'ts': datetime.now().isoformat()})\n        note['content'] = content\n        if user not in note['contributors']: note['contributors'].append(user)\n    def get(self, note_id):\n        return self.notes.get(note_id)\n    def history(self, note_id):\n        return self.notes[note_id]['versions']\n    def merge(self, note_id, c1, c2):\n        merged = f'{c1}\\n---\\n{c2}'\n        self.edit(note_id, 'system', merged)\n        return merged\n    def save(self):\n        with open(self.storage_file, 'w') as f: json.dump(dict(self.notes), f, indent=2, default=str)\n    def load(self):\n        if os.path.exists(self.storage_file):\n            with open(self.storage_file, 'r') as f: data = json.load(f)\n            self.notes = defaultdict(lambda: {'content': '', 'contributors': [], 'versions': []}, data)\n\nnotes = CollaborativeNotes()\nnotes.create('meeting', 'Alice')\nnotes.edit('meeting', 'Alice', 'Team standup notes')\nprint(f'Note created by Alice')`,output:`Note created by Alice`,concepts:["Collab", "Sync", "Versions"],algorithmExplanation:"Shared note system",steps:[{line:1,text:"Setup"},{line:2,text:"Implement"},{line:3,text:"Test"},{line:4,text:"Deploy"}],challenge:{title:"Advanced Feature",difficulty:"Advanced",description:"Extend with advanced capabilities",hint:"Add professional-grade features"}},
  {id:1065,category:"applications",tag:"Integration • Database",title:"Full-Stack Suite",description:"Complete application combining concepts",codeExample:`import json\nimport sqlite3\nfrom datetime import datetime\nfrom sqlalchemy import create_engine, Column, Integer, String, DateTime\nfrom sqlalchemy.ext.declarative import declarative_base\nfrom sqlalchemy.orm import sessionmaker\nimport requests\nfrom cryptography.fernet import Fernet\n\nBase = declarative_base()\n\nclass Application(Base):\n    __tablename__ = 'applications'\n    id = Column(Integer, primary_key=True)\n    name = Column(String(255))\n    description = Column(String(1000))\n    created_at = Column(DateTime, default=datetime.now)\n\nclass FullStackSuite:\n    def __init__(self, db='sqlite:///fullstack.db'):\n        self.engine = create_engine(db)\n        Base.metadata.create_all(self.engine)\n        self.Session = sessionmaker(bind=self.engine)\n        self.cipher = Fernet(Fernet.generate_key())\n    def create_app(self, name, desc):\n        session = self.Session()\n        app = Application(name=name, description=desc)\n        session.add(app)\n        session.commit()\n        return app\n    def list_apps(self):\n        session = self.Session()\n        return session.query(Application).all()\n    def fetch_data(self, url):\n        return requests.get(url, timeout=5).json()\n    def encrypt(self, data):\n        return self.cipher.encrypt(json.dumps(data).encode())\n    def decrypt(self, encrypted):\n        return json.loads(self.cipher.decrypt(encrypted).decode())\n    def status(self):\n        apps = self.list_apps()\n        return {'total_apps': len(apps), 'db': 'sqlite:///fullstack.db', 'enc': 'Fernet', 'ts': datetime.now().isoformat()}\n\napp = FullStackSuite()\napp.create_app('MyApp', 'Full-stack')\nstatus = app.status()\nprint(f'Full-stack app: {status["total_apps"]} applications')`,output:`Full-stack app: 1 applications`,concepts:["Integration", "Database", "APIs"],algorithmExplanation:"Integrated full-stack system",steps:[{line:1,text:"Setup"},{line:2,text:"Implement"},{line:3,text:"Test"},{line:4,text:"Deploy"}],challenge:{title:"Advanced Feature",difficulty:"Advanced",description:"Extend with advanced capabilities",hint:"Add professional-grade features"}},

/* ── expansion: ap_01_architecture ──────────────────────────────────────────
   Application Architecture: layers, pure logic, domain models, dependencies, config and errors.
   Placed before lesson #1016 by `order`; ids 2401–2410. Output recorded from a real run. */
{
    id: 2401,
    order: 1015.001,
    title: "The Three Layers of an Application",
    category: "applications",
    tag: "Architecture • Structure",
    description: "Split one feature into interface, logic and storage, and see why each layer must only know about the one below it.",
    concepts: ["layers", "separation of concerns", "dependencies", "structure"],
    codeExample: `# storage layer: knows about persistence, nothing about rules or users
class TaskStore:
    def __init__(self):
        self.rows = {}
        self.next_id = 1

    def add(self, title, done=False):
        self.rows[self.next_id] = {"id": self.next_id, "title": title, "done": done}
        self.next_id += 1
        return self.rows[self.next_id - 1]

    def all(self):
        return list(self.rows.values())

# logic layer: knows the rules, and nothing about screens or SQL
class TaskService:
    def __init__(self, store):
        self.store = store

    def create(self, title):
        title = title.strip()
        if not title:
            raise ValueError("a task needs a title")
        if len(title) > 60:
            raise ValueError("title too long")
        return self.store.add(title)

    def pending(self):
        return [task for task in self.store.all() if not task["done"]]

# interface layer: turns user input into calls, and results into text
def command_line(service, argument):
    try:
        task = service.create(argument)
    except ValueError as error:
        return f"error: {error}"
    return f"created #{task['id']}: {task['title']}"

service = TaskService(TaskStore())
print(command_line(service, "  write the report  "))
print(command_line(service, ""))
print(command_line(service, "x" * 61))
print("pending:", [task["title"] for task in service.pending()])`,
    output: `created #1: write the report
error: a task needs a title
error: title too long
pending: ['write the report']`,
    algorithmExplanation: "Every application has these three responsibilities, whether or not they are separated: something talks to the user, something decides what is allowed, and something remembers. Keeping them apart means the rules can be tested without a screen or a database, the storage can be replaced without touching the rules, and a bug has one obvious home. The direction of dependency matters as much as the split: the interface knows the service, the service knows the store, and nothing points back up. A store that formats a message for the user has already broken the design.",
    steps: [
        { line: 2, text: "Storage: it stores and retrieves, and makes no decisions." },
        { line: 16, text: "Logic: the rules live here, in one place." },
        { line: 22, text: "A rule enforced once, not repeated in every caller." },
        { line: 32, text: "Interface: converts input to a call and a result to text." },
        { line: 35, text: "The interface decides how an error is shown; the service decides that it is an error." },
        { line: 39, text: "The layers are wired together at the edge of the program." },
    ],
    challenge: {
        title: "Add a Second Interface",
        difficulty: "Beginner",
        description: "Write a second interface function that returns a dictionary instead of a string, as a web handler would. How much of the service had to change?",
        hint: "If the answer is 'none', the layering is doing its job."
    }
},
{
    id: 2402,
    order: 1015.002,
    title: "Separating Logic from Input and Output",
    category: "applications",
    tag: "Architecture • Design",
    description: "Pull file reading, printing and the clock out of a function, and watch it become testable without any test framework.",
    concepts: ["pure functions", "side effects", "testability", "functional core"],
    codeExample: `from datetime import date

# hard to test: reads a file, prints, and asks the system for today
def report_bad(path):
    lines = open(path).read().splitlines()
    total = sum(float(line.split(",")[1]) for line in lines)
    if date.today().weekday() >= 5:
        print("weekend report")
    print(f"total {total:.2f}")

# easy to test: the decisions are a function of its arguments
def parse_rows(text):
    rows = []
    for line in text.splitlines():
        if not line.strip():
            continue
        name, amount = line.split(",")
        rows.append((name.strip(), float(amount)))
    return rows

def summarise(rows, today):
    total = sum(amount for _, amount in rows)
    return {"count": len(rows), "total": total,
            "label": "weekend report" if today.weekday() >= 5 else "daily report"}

def render(summary):
    return f"{summary['label']}: {summary['count']} rows, total {summary['total']:.2f}"

TEXT = "rent, 450.00\\nfood, 120.50\\n\\ntransport, 45.00"
rows = parse_rows(TEXT)
print(render(summarise(rows, date(2026, 9, 21))))   # a Monday
print(render(summarise(rows, date(2026, 9, 19))))   # a Saturday
print(render(summarise([], date(2026, 9, 21))))`,
    output: `daily report: 3 rows, total 615.50
weekend report: 3 rows, total 615.50
daily report: 0 rows, total 0.00`,
    algorithmExplanation: "The first version cannot be tested without creating a file, capturing stdout and waiting for the weekend. The second splits the same work into three functions whose results depend only on their arguments: parsing, deciding and rendering. Reading the file and printing still happen, but at the edges, where they are trivial. This shape — a functional core with a thin imperative shell — is the single highest-value habit in application design, because it turns 'run it and see' into a set of assertions that run in milliseconds.",
    steps: [
        { line: 4, text: "One function doing file IO, business rules, the clock and printing." },
        { line: 12, text: "Parsing now takes text, not a path." },
        { line: 21, text: "The clock becomes a parameter, so any day can be tested." },
        { line: 26, text: "Formatting is separated from deciding." },
        { line: 32, text: "Saturday behaviour, tested without waiting for Saturday." },
        { line: 33, text: "The empty case, which the original would have divided by nothing." },
    ],
    challenge: {
        title: "Find the Hidden Inputs",
        difficulty: "Beginner",
        description: "List every hidden input in report_bad: the file system, the clock, stdout and the locale of float formatting. Which would make a test fail on someone else's machine?",
        hint: "Anything the function reads but does not receive is a hidden input."
    }
},
{
    id: 2403,
    order: 1015.003,
    title: "Modelling the Domain",
    category: "applications",
    tag: "Architecture • Design",
    description: "Give your core concepts real types that cannot hold invalid data, so the rules are enforced once instead of at every call site.",
    concepts: ["value objects", "invariants", "dataclasses", "validation at construction"],
    codeExample: `from dataclasses import dataclass, field

@dataclass(frozen=True)
class Money:
    amount_cents: int
    currency: str = "USD"

    def __post_init__(self):
        if self.amount_cents < 0:
            raise ValueError("money cannot be negative")
        if len(self.currency) != 3:
            raise ValueError("currency must be a 3-letter code")

    def plus(self, other):
        if other.currency != self.currency:
            raise ValueError(f"cannot add {other.currency} to {self.currency}")
        return Money(self.amount_cents + other.amount_cents, self.currency)

    def __str__(self):
        return f"{self.amount_cents / 100:.2f} {self.currency}"

@dataclass
class Order:
    reference: str
    lines: list = field(default_factory=list)

    def add(self, description, price):
        self.lines.append((description, price))

    def total(self):
        total = Money(0)
        for _, price in self.lines:
            total = total.plus(price)
        return total

order = Order("ORD-1001")
order.add("course", Money(4999))
order.add("workbook", Money(1250))
print(f"{order.reference}: {order.total()} across {len(order.lines)} lines")

for bad in (lambda: Money(-1), lambda: Money(100, "DOLLARS"),
            lambda: Money(100).plus(Money(100, "EUR"))):
    try:
        bad()
    except ValueError as error:
        print("refused:", error)`,
    output: `ORD-1001: 62.49 USD across 2 lines
refused: money cannot be negative
refused: currency must be a 3-letter code
refused: cannot add EUR to USD`,
    algorithmExplanation: "A price stored as a bare float can be negative, can be silently added to a different currency, and can accumulate rounding error — and every function that touches it has to remember. A value object fixes the rules at construction: if you hold a Money, it is valid, and adding two of them checks the currency for you. Storing whole cents as an integer avoids binary floating point entirely. Frozen dataclasses make these objects immutable, so passing one around cannot change it behind your back, and the entity that owns them (the order) is the only thing that changes.",
    steps: [
        { line: 4, text: "A value object: two identical amounts are the same thing." },
        { line: 8, text: "Invalid values are refused at construction, not later." },
        { line: 14, text: "Adding two currencies is a programming error, and says so." },
        { line: 23, text: "An entity: it has an identity and it changes over time." },
        { line: 37, text: "Prices arrive already validated." },
        { line: 45, text: "Three impossible states, all refused by the type itself." },
    ],
    challenge: {
        title: "Add a Discount",
        difficulty: "Intermediate",
        description: "Add a percentage discount to Money that refuses rates outside 0-100 and rounds to whole cents. Which rounding rule did you choose, and who else must know about it?",
        hint: "Rounding rules belong in one method, documented, not scattered across callers."
    }
},
{
    id: 2404,
    order: 1015.004,
    title: "Dependencies as Parameters",
    category: "applications",
    tag: "Architecture • Design",
    description: "Pass collaborators in instead of creating them inside, then swap a real clock and store for fakes without changing a line of the logic.",
    concepts: ["dependency injection", "ports and adapters", "fakes", "composition root"],
    codeExample: `from datetime import datetime, timedelta

class InMemorySessions:
    def __init__(self):
        self.rows = {}

    def save(self, token, user, expires_at):
        self.rows[token] = {"user": user, "expires_at": expires_at}

    def find(self, token):
        return self.rows.get(token)

class FixedClock:
    def __init__(self, now):
        self._now = now

    def now(self):
        return self._now

    def advance(self, **kwargs):
        self._now += timedelta(**kwargs)

class SessionService:
    def __init__(self, sessions, clock, lifetime_minutes=30):
        self.sessions = sessions
        self.clock = clock
        self.lifetime = timedelta(minutes=lifetime_minutes)

    def start(self, user, token):
        self.sessions.save(token, user, self.clock.now() + self.lifetime)
        return token

    def user_for(self, token):
        row = self.sessions.find(token)
        if row is None:
            return None
        return row["user"] if row["expires_at"] > self.clock.now() else None

clock = FixedClock(datetime(2026, 9, 21, 9, 0))
service = SessionService(InMemorySessions(), clock)
service.start("sara", "tok-1")
print("immediately:", service.user_for("tok-1"))
clock.advance(minutes=29)
print("after 29 minutes:", service.user_for("tok-1"))
clock.advance(minutes=2)
print("after 31 minutes:", service.user_for("tok-1"))
print("unknown token:", service.user_for("tok-9"))`,
    output: `immediately: sara
after 29 minutes: sara
after 31 minutes: None
unknown token: None`,
    algorithmExplanation: "Session expiry is exactly the kind of rule that is painful to test when the clock is hidden inside the code. Passing the clock and the storage in as parameters makes both replaceable: production supplies a real clock and a database, tests supply a fake clock they can wind forward and a dictionary. No framework is involved — this is just constructor arguments. The rule to follow is that objects receive their collaborators rather than constructing them, and the wiring happens in one place at the edge of the program, often called the composition root.",
    steps: [
        { line: 3, text: "A storage adapter; a database version would expose the same two methods." },
        { line: 13, text: "A clock you control, with an advance method tests can call." },
        { line: 24, text: "Collaborators arrive as parameters, never created inside." },
        { line: 37, text: "The expiry rule, using the injected clock." },
        { line: 43, text: "Twenty-nine minutes pass in microseconds." },
        { line: 45, text: "One minute past the limit, and the session is gone." },
    ],
    challenge: {
        title: "Swap the Store",
        difficulty: "Intermediate",
        description: "Write a SqliteSessions class with the same save and find methods and pass it to the same service. What did you have to change in SessionService?",
        hint: "Nothing, if the interface was the only thing the service depended on."
    }
},
{
    id: 2405,
    order: 1015.005,
    title: "Configuration and Environments",
    category: "applications",
    tag: "Architecture • Operations",
    description: "Layer configuration from defaults to file to environment variables, validate it at startup, and keep secrets out of the code entirely.",
    concepts: ["configuration layering", "environment variables", "validation", "secrets"],
    codeExample: `import json
import os

DEFAULTS = {"port": 8080, "log_level": "info", "page_size": 25, "database_url": "sqlite:///app.db"}
FILE_CONFIG = json.loads('{"port": 9000, "page_size": 50}')
ENVIRONMENT = {"APP_LOG_LEVEL": "debug", "APP_PAGE_SIZE": "200", "APP_API_KEY": "s3cret-value"}

def load_config(defaults, file_config, environment):
    config = dict(defaults)
    config.update(file_config)
    for key in list(config) + ["api_key"]:
        variable = f"APP_{key.upper()}"
        if variable in environment:
            config[key] = environment[variable]
    return config

def validate(config):
    problems = []
    config["port"] = int(config["port"])
    config["page_size"] = int(config["page_size"])
    if not 1 <= config["port"] <= 65535:
        problems.append("port out of range")
    if not 1 <= config["page_size"] <= 100:
        problems.append(f"page_size {config['page_size']} outside 1-100")
    if config["log_level"] not in {"debug", "info", "warning", "error"}:
        problems.append("unknown log_level")
    if "api_key" not in config:
        problems.append("APP_API_KEY is required")
    return problems

config = load_config(DEFAULTS, FILE_CONFIG, ENVIRONMENT)
problems = validate(config)
safe = {k: ("***" if "key" in k or "password" in k else v) for k, v in config.items()}
print("effective config:", safe)
print("problems:", problems or "none")
print("the secret is never printed, logged or committed; it arrives from the environment")`,
    output: `effective config: {'port': 9000, 'log_level': 'debug', 'page_size': 200, 'database_url': 'sqlite:///app.db', 'api_key': '***'}
problems: ['page_size 200 outside 1-100']
the secret is never printed, logged or committed; it arrives from the environment`,
    algorithmExplanation: "Configuration arrives in layers, each overriding the last: built-in defaults, a file for the deployment, and environment variables for the machine. Read them once at startup, validate everything immediately, and fail loudly rather than discovering a bad value halfway through the first request. Secrets follow a stricter rule: they live only in the environment or a secret manager, never in the file, never in the repository, and never in a log line — which is why the printed view masks anything whose name suggests a credential.",
    steps: [
        { line: 4, text: "Layer one: safe defaults that let the app start." },
        { line: 8, text: "Later layers override earlier ones, in a fixed order." },
        { line: 12, text: "A consistent prefix keeps application variables separate." },
        { line: 17, text: "Types coerced and ranges checked once, at startup." },
        { line: 24, text: "An environment variable set to 200 is caught before it is used." },
        { line: 32, text: "Validation runs before anything uses the values." },
        { line: 33, text: "Masked before anything is printed or logged." },
    ],
    challenge: {
        title: "Fail Fast",
        difficulty: "Intermediate",
        description: "Make the program exit with a clear message listing every problem at once, rather than one at a time. Why is reporting all of them better than stopping at the first?",
        hint: "A deployment that fixes one variable per restart wastes everyone's afternoon."
    }
},
{
    id: 2406,
    order: 1015.006,
    title: "Designing Errors",
    category: "applications",
    tag: "Architecture • Errors",
    description: "Distinguish the caller's mistake, a missing thing and a broken dependency, and give each a type the layer above can act on.",
    concepts: ["error taxonomy", "custom exceptions", "error mapping", "retryability"],
    codeExample: `class AppError(Exception):
    """Base class so callers can catch everything from this application."""
    status = 500
    retryable = False

class ValidationError(AppError):
    status = 400

class NotFound(AppError):
    status = 404

class Conflict(AppError):
    status = 409

class DependencyUnavailable(AppError):
    status = 503
    retryable = True

class Orders:
    def __init__(self):
        self.rows = {"ORD-1": {"status": "paid"}, "ORD-2": {"status": "pending"}}
        self.database_up = False

    def cancel(self, reference):
        if not reference.startswith("ORD-"):
            raise ValidationError("reference must start with ORD-")
        if reference not in self.rows:
            raise NotFound(f"no order {reference}")
        if self.rows[reference]["status"] == "paid":
            raise Conflict("a paid order cannot be cancelled")
        if not self.database_up:
            raise DependencyUnavailable("order database unreachable")

orders = Orders()
for reference in ("X-1", "ORD-9", "ORD-1", "ORD-2"):
    try:
        orders.cancel(reference)
    except AppError as error:
        print(f"{reference:<7} -> {type(error).__name__} status={error.status} "
              f"retry={error.retryable}: {error}")`,
    output: `X-1     -> ValidationError status=400 retry=False: reference must start with ORD-
ORD-9   -> NotFound status=404 retry=False: no order ORD-9
ORD-1   -> Conflict status=409 retry=False: a paid order cannot be cancelled
ORD-2   -> DependencyUnavailable status=503 retry=True: order database unreachable`,
    algorithmExplanation: "Three failures that look alike to a bare Exception need completely different handling. A validation error is the caller's fault and retrying will not help. A missing record may be a typo or a race. A conflict means the request was valid but the state says no. A dependency failure is nobody's fault and is the only one worth retrying. Giving each its own class, with the status and retryability as attributes, lets the interface layer translate them mechanically — to HTTP codes, to exit codes, to a retry loop — without a chain of string comparisons.",
    steps: [
        { line: 1, text: "One base class, so a caller can catch this application's failures." },
        { line: 6, text: "The caller's mistake: 400, never retry." },
        { line: 15, text: "Not the caller's fault, and worth retrying." },
        { line: 25, text: "Validate the shape before touching storage." },
        { line: 29, text: "A valid request the current state forbids." },
        { line: 35, text: "Four requests, four different kinds of failure." },
        { line: 38, text: "One handler maps every failure to a status and a retry decision." },
    ],
    challenge: {
        title: "Map to Exit Codes",
        difficulty: "Intermediate",
        description: "Write a command-line wrapper that turns these errors into exit codes: 2 for validation, 4 for not found, 75 for a dependency failure. Why should a script care about the difference?",
        hint: "A retryable failure deserves a retry; a validation failure deserves a fix."
    }
},
{
    id: 2407,
    order: 1015.007,
    title: "Logging That Helps",
    category: "applications",
    tag: "Architecture • Operations",
    description: "Log structured events with a request id and the right level, and keep passwords, tokens and personal data out of the log entirely.",
    concepts: ["log levels", "structured logging", "correlation id", "sensitive data"],
    codeExample: `import json
import logging
import sys

REDACT = {"password", "token", "api_key", "card_number"}

class JsonFormatter(logging.Formatter):
    def format(self, record):
        payload = {"level": record.levelname.lower(), "message": record.getMessage()}
        payload.update(getattr(record, "context", {}))
        return json.dumps(payload, sort_keys=True)

handler = logging.StreamHandler(sys.stdout)
handler.setFormatter(JsonFormatter())
log = logging.getLogger("checkout")
log.handlers = [handler]
log.setLevel(logging.INFO)

def safe(fields):
    return {k: ("***" if k in REDACT else v) for k, v in fields.items()}

def checkout(request_id, user, payload):
    context = {"request_id": request_id, "user": user}
    log.info("checkout started", extra={"context": context | safe(payload)})
    if payload["amount_cents"] > 100000:
        log.warning("large order held for review", extra={"context": context})
        return "held"
    log.debug("this is not printed at INFO level", extra={"context": context})
    amount = {"amount_cents": payload["amount_cents"]}
    log.info("checkout completed", extra={"context": context | amount})
    return "completed"

print(checkout("req-7f3", "sara", {"amount_cents": 4999, "token": "tok_live_abc123"}))
print(checkout("req-8a1", "omar", {"amount_cents": 250000, "card_number": "4111111111111111"}))`,
    output: `{"amount_cents": 4999, "level": "info", "message": "checkout started", "request_id": "req-7f3", "token": "***", "user": "sara"}
{"amount_cents": 4999, "level": "info", "message": "checkout completed", "request_id": "req-7f3", "user": "sara"}
completed
{"amount_cents": 250000, "card_number": "***", "level": "info", "message": "checkout started", "request_id": "req-8a1", "user": "omar"}
{"level": "warning", "message": "large order held for review", "request_id": "req-8a1", "user": "omar"}
held`,
    algorithmExplanation: "Logs are read during an incident, at speed, by someone who was not there. Three properties make that possible: a correlation id on every line so one request can be followed across services, structured fields rather than sentences so lines can be filtered and counted, and levels that mean something — info for events you would want during an incident, warning for something that needs attention eventually, error for work that failed. The redaction list is not optional: a token in a log file is a token in every backup, every log aggregator and every screenshot.",
    steps: [
        { line: 5, text: "Field names that must never reach a log." },
        { line: 7, text: "One structured line per event, machine-readable." },
        { line: 19, text: "Redaction applied before the fields are ever passed to the logger." },
        { line: 23, text: "The correlation id that ties the request's lines together." },
        { line: 26, text: "A level that means 'a human may need to look'." },
        { line: 28, text: "Debug detail exists but stays off in production." },
    ],
    challenge: {
        title: "Log the Failure Path",
        difficulty: "Intermediate",
        description: "Add exception logging with log.exception inside a try block, and check the traceback appears. Why should the message say what was being attempted, not just what broke?",
        hint: "'Failed to charge card for order ORD-12' beats 'KeyError: amount'."
    }
},
{
    id: 2408,
    order: 1015.008,
    title: "Module Boundaries",
    category: "applications",
    tag: "Architecture • Structure",
    description: "Detect an import cycle, then break it by moving the shared piece down a layer — the standard fix for two modules that need each other.",
    concepts: ["import cycles", "layering", "interfaces", "refactoring"],
    codeExample: `from collections import defaultdict

before = {
    "web": ["service", "models"],
    "service": ["repository", "models", "notifications"],
    "notifications": ["service"],          # the cycle: notifications calls back into service
    "repository": ["models"],
    "models": [],
}

def cycles(graph):
    found, path = [], []
    def visit(node, seen):
        path.append(node)
        for target in graph.get(node, []):
            if target in path:
                found.append(" -> ".join(path[path.index(target):] + [target]))
            elif target not in seen:
                visit(target, seen)
        path.pop()
        seen.add(node)
    seen = set()
    for node in graph:
        if node not in seen:
            visit(node, seen)
    return found

print("cycles before:", cycles(before))

after = dict(before)
after["notifications"] = ["models", "ports"]   # depend on an interface, not on the service
after["service"] = ["repository", "models", "notifications", "ports"]
after["ports"] = []
print("cycles after: ", cycles(after) or "none")

depth = defaultdict(int)
def layer(node):
    if not after[node]:
        return 0
    return 1 + max(layer(target) for target in after[node])
for node in sorted(after, key=layer):
    depth[layer(node)] += 1
    print(f"  {node:<14} layer {layer(node)}")`,
    output: `cycles before: ['service -> notifications -> service']
cycles after:  none
  models         layer 0
  ports          layer 0
  notifications  layer 1
  repository     layer 1
  service        layer 2
  web            layer 3`,
    algorithmExplanation: "An import cycle is the smell that two modules have one responsibility between them. Here notifications needs something from service and service needs notifications, so neither can be understood, tested or reused alone — and in Python the import may simply fail depending on which module loads first. The fix is almost always the same: extract the thing both need into a lower module that depends on neither. The layer numbers then make the structure visible, and a module whose layer keeps rising is one that is accumulating responsibilities.",
    steps: [
        { line: 3, text: "The dependency graph as it stands, module by module." },
        { line: 6, text: "The back-edge that closes the cycle." },
        { line: 11, text: "A depth-first walk that reports any path returning to itself." },
        { line: 28, text: "The cycle, named explicitly." },
        { line: 31, text: "Depend on a shared interface instead of on the caller." },
        { line: 37, text: "With the cycle gone, every module has a well-defined depth." },
    ],
    challenge: {
        title: "Enforce It",
        difficulty: "Advanced",
        description: "Write a check that fails if any module imports from a higher layer, and run it over this graph. Where in a build pipeline would you put it?",
        hint: "An architecture rule that is not checked automatically decays within weeks."
    }
},
{
    id: 2409,
    order: 1015.009,
    title: "A Walking Skeleton",
    category: "applications",
    tag: "Architecture • Practice",
    description: "Build the thinnest slice that runs end to end — input, rule, storage, output — and prove the wiring works before adding any features.",
    concepts: ["walking skeleton", "vertical slice", "incremental delivery", "smoke test"],
    codeExample: `import sqlite3

def create_schema(connection):
    connection.execute("CREATE TABLE note (id INTEGER PRIMARY KEY, body TEXT NOT NULL)")

class NoteRepository:
    def __init__(self, connection):
        self.connection = connection

    def add(self, body):
        cursor = self.connection.execute("INSERT INTO note (body) VALUES (?)", (body,))
        return cursor.lastrowid

    def get(self, note_id):
        sql = "SELECT id, body FROM note WHERE id = ?"
        row = self.connection.execute(sql, (note_id,)).fetchone()
        return None if row is None else {"id": row[0], "body": row[1]}

def add_note(repository, body):
    body = body.strip()
    if not body:
        raise ValueError("a note needs a body")
    return repository.get(repository.add(body))

def smoke_test():
    connection = sqlite3.connect(":memory:")
    create_schema(connection)
    repository = NoteRepository(connection)
    created = add_note(repository, "  the skeleton walks  ")
    assert created == {"id": 1, "body": "the skeleton walks"}, created
    assert repository.get(99) is None
    try:
        add_note(repository, "   ")
    except ValueError as error:
        return f"end to end OK; empty body refused ({error})"
    raise AssertionError("empty body should have been refused")

print(smoke_test())
print("only now is it worth adding tags, search, users and a web interface")`,
    output: `end to end OK; empty body refused (a note needs a body)
only now is it worth adding tags, search, users and a web interface`,
    algorithmExplanation: "A walking skeleton is the smallest change that touches every layer: accept input, apply one rule, write to real storage, read it back. It is worth doing first because the integration points are where projects actually go wrong — the schema, the connection handling, the wiring — and those problems are cheap to fix when there are twenty lines to change and expensive when there are two thousand. Once the skeleton walks and a smoke test proves it, every later feature is an addition to something already known to work.",
    steps: [
        { line: 3, text: "A real schema, in a real database engine." },
        { line: 6, text: "The narrowest storage interface that supports the slice." },
        { line: 19, text: "One rule: a note needs a body." },
        { line: 25, text: "The whole path exercised in one function." },
        { line: 30, text: "Written and read back, trimmed as the rule requires." },
        { line: 33, text: "The failure path is part of the first slice, not an afterthought." },
    ],
    challenge: {
        title: "Add the Second Slice",
        difficulty: "Intermediate",
        description: "Extend the skeleton with listing notes, keeping the same four layers and the smoke test green. How long did it take compared with the first slice?",
        hint: "The second feature is fast precisely because the first one paid for the wiring."
    }
},
{
    id: 2410,
    order: 1015.01,
    title: "Mini Project: A Task Service",
    category: "applications",
    tag: "Architecture • Project",
    description: "Assemble the whole module: a domain object with rules, a storage port with two implementations, a service, injected time, and tests that run without a database.",
    concepts: ["ports and adapters", "domain rules", "substitutable storage", "tested core"],
    codeExample: `import sqlite3
from dataclasses import dataclass
from datetime import datetime, timedelta

class TaskError(Exception):
    pass

@dataclass
class Task:
    id: int
    title: str
    due: datetime
    done: bool = False

    def is_overdue(self, now):
        return not self.done and self.due < now

class MemoryTasks:
    def __init__(self):
        self.rows, self.next_id = {}, 1

    def add(self, title, due):
        task = Task(self.next_id, title, due)
        self.rows[task.id] = task
        self.next_id += 1
        return task

    def all(self):
        return list(self.rows.values())

class SqliteTasks:
    def __init__(self, connection):
        self.connection = connection
        columns = "id INTEGER PRIMARY KEY, title TEXT, due TEXT, done INT"
        connection.execute(f"CREATE TABLE task ({columns})")

    def add(self, title, due):
        cursor = self.connection.execute(
            "INSERT INTO task (title, due, done) VALUES (?, ?, 0)", (title, due.isoformat()))
        return Task(cursor.lastrowid, title, due)

    def all(self):
        rows = self.connection.execute("SELECT id, title, due, done FROM task").fetchall()
        return [Task(r[0], r[1], datetime.fromisoformat(r[2]), bool(r[3])) for r in rows]

class TaskService:
    def __init__(self, store, clock):
        self.store, self.clock = store, clock

    def add(self, title, days_ahead):
        title = title.strip()
        if not title:
            raise TaskError("a task needs a title")
        if days_ahead < 0:
            raise TaskError("a task cannot be due in the past")
        return self.store.add(title, self.clock() + timedelta(days=days_ahead))

    def overdue(self):
        return [task for task in self.store.all() if task.is_overdue(self.clock())]

now = datetime(2026, 9, 21, 9, 0)
for store in (MemoryTasks(), SqliteTasks(sqlite3.connect(":memory:"))):
    service = TaskService(store, lambda: now)
    service.add("file the report", 2)
    service.add("renew the licence", 0)
    later = TaskService(store, lambda: now + timedelta(days=1))
    print(f"{type(store).__name__:<12} overdue now: {len(service.overdue())}, "
          f"tomorrow: {[t.title for t in later.overdue()]}")
try:
    TaskService(MemoryTasks(), lambda: now).add("  ", 1)
except TaskError as error:
    print("refused:", error)`,
    output: `MemoryTasks  overdue now: 0, tomorrow: ['renew the licence']
SqliteTasks  overdue now: 0, tomorrow: ['renew the licence']
refused: a task needs a title`,
    algorithmExplanation: "This is the module's argument in one program. The domain object owns the rule about being overdue. The service owns the rules about creating a task and knows nothing about storage beyond two methods. Two stores — a dictionary and a real SQLite database — satisfy that interface, and the identical assertions hold for both, which is what 'substitutable' means in practice. Time arrives as a callable, so 'tomorrow' is a parameter rather than a wait. Every design choice here exists to make the next change cheap.",
    steps: [
        { line: 9, text: "The domain object, with the one rule that belongs to it." },
        { line: 18, text: "The fast store, used by tests." },
        { line: 31, text: "The real store, with the same two methods." },
        { line: 46, text: "Rules that hold whichever store is supplied." },
        { line: 62, text: "The same scenario against both implementations." },
        { line: 66, text: "Moving the clock forward makes a task overdue." },
        { line: 71, text: "The service's own error type, not a bare ValueError." },
    ],
    challenge: {
        title: "A Third Store",
        difficulty: "Advanced",
        description: "Add a JSON-file store with the same interface and run the same scenario against all three. Then move the two assertions into a loop so every store is checked by one test.",
        hint: "One test body, three implementations: that is the payoff of a port."
    }
},
/* ── end of ap_01_architecture ── */

/* ── expansion: ap_02_api ───────────────────────────────────────────────────
   HTTP and API Design: resources, status codes, validation, paging, idempotency, auth and limits.
   Placed before lesson #1016 by `order`; ids 2411–2422. Output recorded from a real run. */
{
    id: 2411,
    order: 1015.011,
    title: "HTTP by Hand",
    category: "applications",
    tag: "APIs • HTTP",
    description: "Run a real HTTP server, send it real requests, and read the method, path, headers, status and body that every web framework is built on.",
    concepts: ["request", "response", "headers", "status line"],
    codeExample: `import json
import threading
import urllib.error
import urllib.request
from http.server import BaseHTTPRequestHandler, HTTPServer

class Handler(BaseHTTPRequestHandler):
    def respond(self, status, payload):
        body = json.dumps(payload).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        if self.path == "/health":
            self.respond(200, {"status": "ok"})
        else:
            self.respond(404, {"error": "not found", "path": self.path})

    def do_POST(self):
        length = int(self.headers.get("Content-Length", 0))
        received = json.loads(self.rfile.read(length) or b"{}")
        self.respond(201, {"created": received, "agent": self.headers.get("X-Client")})

    def log_message(self, *args):
        pass

server = HTTPServer(("127.0.0.1", 0), Handler)
base = f"http://127.0.0.1:{server.server_address[1]}"
threading.Thread(target=server.serve_forever, daemon=True).start()

with urllib.request.urlopen(f"{base}/health") as response:
    print("GET /health ->", response.status, response.headers["Content-Type"], json.load(response))

request = urllib.request.Request(f"{base}/notes", data=json.dumps({"body": "hello"}).encode(),
                                 headers={"Content-Type": "application/json", "X-Client": "lesson"})
with urllib.request.urlopen(request) as response:
    print("POST /notes ->", response.status, json.load(response))

try:
    urllib.request.urlopen(f"{base}/nothing")
except urllib.error.HTTPError as error:
    print("GET /nothing ->", error.code, json.load(error))
server.shutdown()`,
    output: `GET /health -> 200 application/json {'status': 'ok'}
POST /notes -> 201 {'created': {'body': 'hello'}, 'agent': 'lesson'}
GET /nothing -> 404 {'error': 'not found', 'path': '/nothing'}`,
    algorithmExplanation: "An HTTP request is a method, a path, headers and an optional body; a response is a status code, headers and a body. Everything a framework does — routing, parsing, serialisation, middleware — is built on those two messages, and seeing them without a framework makes the rest obvious. Note the details that matter in practice: the Content-Type header tells the client how to read the body, Content-Length must match the bytes written, and a status in the 400 range makes urllib raise rather than return, which is how most clients behave.",
    steps: [
        { line: 7, text: "One class handles every request this server receives." },
        { line: 8, text: "Status line, headers, blank line, body — in that order." },
        { line: 16, text: "The method name decides which requests arrive here." },
        { line: 23, text: "Read exactly as many body bytes as the header promises." },
        { line: 30, text: "Port 0 asks the operating system for a free port." },
        { line: 34, text: "A real request over a real socket." },
        { line: 44, text: "A 404 is raised by the client library, not returned." },
    ],
    challenge: {
        title: "Add a Header",
        difficulty: "Beginner",
        description: "Return an X-Request-Id header on every response and read it back on the client. Which other headers would a production API always set?",
        hint: "Cache-Control, Content-Type and a request id are the usual minimum."
    }
},
{
    id: 2412,
    order: 1015.012,
    title: "Designing Resources and URLs",
    category: "applications",
    tag: "APIs • Design",
    description: "Turn a list of operations into resource-shaped URLs, and route them with a small table instead of a chain of string comparisons.",
    concepts: ["resources", "URL design", "routing", "path parameters"],
    codeExample: `import re

BAD = ["/getUser?id=7", "/createOrder", "/deleteOrderById/12", "/user/7/getOrders"]
GOOD = [("GET", "/users/7"), ("POST", "/orders"),
        ("DELETE", "/orders/12"), ("GET", "/users/7/orders")]
for bad, (method, good) in zip(BAD, GOOD):
    print(f"{bad:<24} -> {method:<6} {good}")

ROUTES = [
    ("GET", r"^/users$", "list_users"),
    ("POST", r"^/users$", "create_user"),
    ("GET", r"^/users/(?P<user_id>\\d+)$", "get_user"),
    ("GET", r"^/users/(?P<user_id>\\d+)/orders$", "list_user_orders"),
    ("DELETE", r"^/orders/(?P<order_id>\\d+)$", "cancel_order"),
]

def route(method, path):
    allowed = set()
    for verb, pattern, name in ROUTES:
        match = re.match(pattern, path)
        if match:
            allowed.add(verb)
            if verb == method:
                return name, match.groupdict()
    if allowed:
        return "405 method not allowed", {"allow": sorted(allowed)}
    return "404 no such resource", {}

for method, path in [("GET", "/users/7"), ("GET", "/users/7/orders"), ("POST", "/users"),
                     ("DELETE", "/users/7"), ("GET", "/teams/3")]:
    name, params = route(method, path)
    print(f"{method:<6} {path:<18} -> {name} {params or ''}")`,
    output: `/getUser?id=7            -> GET    /users/7
/createOrder             -> POST   /orders
/deleteOrderById/12      -> DELETE /orders/12
/user/7/getOrders        -> GET    /users/7/orders
GET    /users/7           -> get_user {'user_id': '7'}
GET    /users/7/orders    -> list_user_orders {'user_id': '7'}
POST   /users             -> create_user 
DELETE /users/7           -> 405 method not allowed {'allow': ['GET']}
GET    /teams/3           -> 404 no such resource `,
    algorithmExplanation: "A URL names a thing; the method says what to do with it. That single rule removes verbs from paths, makes the API predictable without documentation, and lets the same path support several operations. Hierarchy expresses ownership — /users/7/orders is the orders belonging to user 7 — and identifiers belong in the path while filters belong in the query string. Routing with a table rather than an if-chain also gives you the correct 405 for free: if a path matches but the method does not, the client needs to know which methods are allowed, not be told the resource does not exist.",
    steps: [
        { line: 3, text: "Verbs in paths duplicate what the method already says." },
        { line: 9, text: "One table: method, pattern, handler name." },
        { line: 20, text: "Named groups in the pattern turn path segments into parameters." },
        { line: 17, text: "Collect the methods a path supports while matching." },
        { line: 25, text: "A matching path with the wrong method is 405, not 404." },
        { line: 29, text: "Five requests, including the two failure modes." },
    ],
    challenge: {
        title: "Design Three More",
        difficulty: "Intermediate",
        description: "Design URLs for: search users by city, mark an order as shipped, and download an invoice PDF. Which of them does not fit the noun-and-method rule cleanly, and why?",
        hint: "State changes that are not create, replace or delete are the awkward case; a sub-resource often helps."
    }
},
{
    id: 2413,
    order: 1015.013,
    title: "Status Codes That Mean Something",
    category: "applications",
    tag: "APIs • Design",
    description: "Return the code that tells the client what to do next, and stop returning 200 with an error message in the body.",
    concepts: ["status codes", "client vs server errors", "semantics", "Location header"],
    codeExample: `STORE = {"7": {"name": "Sara"}}

def handle(method, path, body=None, headers=None):
    headers = headers or {}
    if method == "GET" and path == "/users/7":
        return 200, {"id": "7", **STORE["7"]}, {}
    if method == "GET" and path == "/users/99":
        return 404, {"error": "user not found"}, {}
    if method == "POST" and path == "/users":
        if not body or "name" not in body:
            return 400, {"error": "name is required"}, {}
        STORE["8"] = {"name": body["name"]}
        return 201, {"id": "8", **STORE["8"]}, {"Location": "/users/8"}
    if method == "DELETE" and path == "/users/7":
        STORE.pop("7", None)
        return 204, None, {}
    if method == "GET" and path == "/reports/heavy":
        return 202, {"status": "accepted", "poll": "/reports/heavy/status"}, {}
    if method == "GET" and path == "/flaky":
        return 503, {"error": "upstream unavailable"}, {"Retry-After": "30"}
    return 405, {"error": "method not allowed"}, {"Allow": "GET"}

calls = [("GET", "/users/7", None), ("POST", "/users", {"name": "Omar"}), ("POST", "/users", {}),
         ("GET", "/users/99", None), ("DELETE", "/users/7", None),
         ("GET", "/reports/heavy", None), ("GET", "/flaky", None), ("PUT", "/users/7", None)]
for method, path, body in calls:
    status, payload, extra = handle(method, path, body)
    meaning = {200: "here it is", 201: "created, see Location", 202: "accepted, not finished",
               204: "done, nothing to return", 400: "your request was wrong",
               404: "no such thing", 405: "wrong method", 503: "try again later"}[status]
    print(f"{method:<6} {path:<16} {status} {meaning:<26} {extra or ''}")`,
    output: `GET    /users/7         200 here it is                 
POST   /users           201 created, see Location      {'Location': '/users/8'}
POST   /users           400 your request was wrong     
GET    /users/99        404 no such thing              
DELETE /users/7         204 done, nothing to return    
GET    /reports/heavy   202 accepted, not finished     
GET    /flaky           503 try again later            {'Retry-After': '30'}
PUT    /users/7         405 wrong method               {'Allow': 'GET'}`,
    algorithmExplanation: "The status code is the part of the response that machines act on. A client library retries a 503, refuses to retry a 400, follows the Location header after a 201 and stops parsing a body after a 204. Returning 200 with {'error': ...} inside breaks every one of those behaviours and turns each client into a special case. Learn the small set that covers nearly everything — 200, 201, 202, 204, 400, 401, 403, 404, 405, 409, 422, 429, 500, 503 — and use the 4xx range for the caller's mistakes and 5xx only for your own.",
    steps: [
        { line: 5, text: "200 with the representation the client asked for." },
        { line: 13, text: "201 says created, and Location says where." },
        { line: 11, text: "The caller's mistake: 4xx, never 200." },
        { line: 16, text: "Deleted: no body at all, not an empty object." },
        { line: 17, text: "202 for work that will finish later." },
        { line: 20, text: "Retry-After turns a failure into an instruction." },
    ],
    challenge: {
        title: "409 or 422?",
        difficulty: "Beginner",
        description: "Decide the right code for: an email that already exists, a valid field with an impossible value, and a login with a bad password. Justify each in one line.",
        hint: "409 conflicts with state, 422 fails a semantic rule, 401 challenges the credentials."
    }
},
{
    id: 2414,
    order: 1015.014,
    title: "Validating the Request",
    category: "applications",
    tag: "APIs • Safety",
    description: "Check every incoming field against a small schema at the boundary, collect all the problems at once, and never trust a client-supplied field like role or price.",
    concepts: ["input validation", "schema", "coercion", "mass assignment"],
    codeExample: `SCHEMA = {
    "title": {"type": str, "required": True, "max_length": 60},
    "quantity": {"type": int, "required": True, "minimum": 1, "maximum": 99},
    "note": {"type": str, "required": False, "max_length": 200},
}
SERVER_CONTROLLED = {"id", "price_cents", "role", "created_at"}

def validate(payload):
    problems = []
    cleaned = {}
    for name, rule in SCHEMA.items():
        if name not in payload:
            if rule["required"]:
                problems.append(f"{name} is required")
            continue
        value = payload[name]
        if rule["type"] is int and isinstance(value, str) and value.isdigit():
            value = int(value)
        if not isinstance(value, rule["type"]):
            problems.append(f"{name} must be {rule['type'].__name__}")
            continue
        if "max_length" in rule and len(value) > rule["max_length"]:
            problems.append(f"{name} longer than {rule['max_length']}")
        if "minimum" in rule and value < rule["minimum"]:
            problems.append(f"{name} below {rule['minimum']}")
        if "maximum" in rule and value > rule["maximum"]:
            problems.append(f"{name} above {rule['maximum']}")
        cleaned[name] = value
    ignored = sorted(set(payload) - set(SCHEMA))
    return cleaned, problems, ignored

for payload in [{"title": "Mug", "quantity": "2", "extra": 1},
                {"title": "x" * 61, "quantity": 0, "role": "admin"},
                {"title": 123, "quantity": "many"},
                {"quantity": 5}]:
    cleaned, problems, ignored = validate(payload)
    status = 201 if not problems else 400
    print(f"{status} cleaned={cleaned} problems={problems} ignored={ignored}")
print("fields the client must never set:", sorted(SERVER_CONTROLLED))`,
    output: `201 cleaned={'title': 'Mug', 'quantity': 2} problems=[] ignored=['extra']
400 cleaned={'title': 'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx', 'quantity': 0} problems=['title longer than 60', 'quantity below 1'] ignored=['role']
400 cleaned={} problems=['title must be str', 'quantity must be int'] ignored=[]
400 cleaned={'quantity': 5} problems=['title is required'] ignored=[]
fields the client must never set: ['created_at', 'id', 'price_cents', 'role']`,
    algorithmExplanation: "Validation belongs at the boundary, once, before any rule or query sees the data. Three habits make it useful: report every problem in one response so the client can fix them together rather than one round trip at a time; coerce the handful of conversions you are willing to accept, such as a numeric string, and reject everything else; and copy only the fields your schema names. That last point is the security one — a handler that blindly updates an object from the request body lets a client send role='admin', which is the mass-assignment vulnerability.",
    steps: [
        { line: 1, text: "The contract, in data rather than in scattered if-statements." },
        { line: 6, text: "Fields only the server may set." },
        { line: 17, text: "One deliberate coercion, not a general 'try to make it work'." },
        { line: 20, text: "Every problem collected, not just the first." },
        { line: 29, text: "Unknown fields are reported and dropped, never copied." },
        { line: 32, text: "A valid request, two invalid ones and a missing field." },
    ],
    challenge: {
        title: "Reject or Ignore?",
        difficulty: "Intermediate",
        description: "Some APIs return 400 for unknown fields instead of ignoring them. Argue both sides, then decide which you would choose for a public API and which for an internal one.",
        hint: "Strictness catches client typos early; leniency lets old clients survive new fields."
    }
},
{
    id: 2415,
    order: 1015.015,
    title: "Error Responses Clients Can Use",
    category: "applications",
    tag: "APIs • Design",
    description: "Give every failure the same shape — a stable code, a human message, field-level details and a request id — and keep stack traces on the server.",
    concepts: ["error envelope", "stable codes", "field errors", "information leakage"],
    codeExample: `import json

class ApiError(Exception):
    def __init__(self, status, code, message, fields=None):
        super().__init__(message)
        self.status, self.code, self.message, self.fields = status, code, message, fields or {}

def error_body(error, request_id):
    body = {"error": {"code": error.code, "message": error.message, "request_id": request_id}}
    if error.fields:
        body["error"]["fields"] = error.fields
    return body

def handle(path, request_id):
    if path == "/orders/999":
        raise ApiError(404, "order_not_found", "No order with that reference")
    if path == "/orders":
        raise ApiError(422, "invalid_order", "The order could not be accepted",
                       {"quantity": "must be at least 1", "title": "is required"})
    if path == "/boom":
        raise ZeroDivisionError("division by zero in pricing engine")
    return {"ok": True}

for path in ("/orders/999", "/orders", "/boom"):
    try:
        handle(path, "req-42")
    except ApiError as error:
        print(error.status, json.dumps(error_body(error, "req-42")))
    except Exception as unexpected:
        internal = ApiError(500, "internal_error", "Something went wrong on our side")
        print(internal.status, json.dumps(error_body(internal, "req-42")),
              f"<- logged internally: {type(unexpected).__name__}: {unexpected}")`,
    output: `404 {"error": {"code": "order_not_found", "message": "No order with that reference", "request_id": "req-42"}}
422 {"error": {"code": "invalid_order", "message": "The order could not be accepted", "request_id": "req-42", "fields": {"quantity": "must be at least 1", "title": "is required"}}}
500 {"error": {"code": "internal_error", "message": "Something went wrong on our side", "request_id": "req-42"}} <- logged internally: ZeroDivisionError: division by zero in pricing engine`,
    algorithmExplanation: "Clients need to branch on failures, and they cannot branch on English prose that changes next release. A stable machine-readable code does that job; the message is for the developer reading logs; field-level details let a form highlight the right input; and the request id lets a user's complaint be traced to a log line. The last case is the important one: an unexpected exception becomes a generic 500 with no internal detail, because a stack trace or a database message in a response tells an attacker about your schema, your libraries and your file paths.",
    steps: [
        { line: 3, text: "Status, stable code, message and optional field errors." },
        { line: 8, text: "One envelope shape for every failure in the API." },
        { line: 18, text: "Field errors a form can attach to inputs." },
        { line: 20, text: "An unexpected failure from deep inside the code." },
        { line: 29, text: "Caught, replaced with a generic 500, and logged." },
        { line: 32, text: "The detail stays on the server, where it is useful and safe." },
    ],
    challenge: {
        title: "Write the Client",
        difficulty: "Intermediate",
        description: "Write a client function that retries on 503, re-authenticates on 401, shows field errors on 422 and gives up otherwise — branching only on code, never on message.",
        hint: "If the client has to read the message, the API has not finished its job."
    }
},
{
    id: 2416,
    order: 1015.016,
    title: "Pagination and Filtering",
    category: "applications",
    tag: "APIs • Design",
    description: "Return a page of results with a cap the client cannot exceed, and compare offset paging with cursor paging on a list that changes while you read it.",
    concepts: ["pagination", "limits", "cursors", "stable ordering"],
    codeExample: `ROWS = [{"id": i, "title": f"task {i}", "done": i % 3 == 0} for i in range(1, 16)]
MAX_LIMIT = 5

def page_by_offset(rows, offset=0, limit=MAX_LIMIT, done=None):
    selected = [r for r in rows if done is None or r["done"] == done]
    limit = min(max(int(limit), 1), MAX_LIMIT)
    window = selected[offset:offset + limit]
    return {"items": [r["id"] for r in window], "total": len(selected),
            "next_offset": offset + limit if offset + limit < len(selected) else None}

def page_by_cursor(rows, after=0, limit=MAX_LIMIT):
    ordered = sorted(rows, key=lambda r: r["id"])
    window = [r for r in ordered if r["id"] > after][:limit]
    return {"items": [r["id"] for r in window],
            "next_cursor": window[-1]["id"] if len(window) == limit else None}

print("offset page 1:", page_by_offset(ROWS))
print("offset page 2:", page_by_offset(ROWS, offset=5))
print("filtered done=True:", page_by_offset(ROWS, done=True))
print("limit=999 is capped:", page_by_offset(ROWS, limit=999)["items"])

first = page_by_cursor(ROWS)
print("cursor page 1:", first)
ROWS.insert(0, {"id": 0, "title": "inserted at the top", "done": False})
print("offset page 2 after an insert:", page_by_offset(ROWS, offset=5)["items"])
print("cursor page 2 after an insert:", page_by_cursor(ROWS, after=first["next_cursor"])["items"])`,
    output: `offset page 1: {'items': [1, 2, 3, 4, 5], 'total': 15, 'next_offset': 5}
offset page 2: {'items': [6, 7, 8, 9, 10], 'total': 15, 'next_offset': 10}
filtered done=True: {'items': [3, 6, 9, 12, 15], 'total': 5, 'next_offset': None}
limit=999 is capped: [1, 2, 3, 4, 5]
cursor page 1: {'items': [1, 2, 3, 4, 5], 'next_cursor': 5}
offset page 2 after an insert: [5, 6, 7, 8, 9]
cursor page 2 after an insert: [6, 7, 8, 9, 10]`,
    algorithmExplanation: "An endpoint that returns everything works until the table grows, and then it fails for everyone at once. Always paginate, always cap the limit server-side — a client asking for 999 gets your maximum, not a timeout — and always sort by something stable. Offset paging is simple and fine for static data, but when rows are inserted while a client is reading, offsets shift and a row is skipped or repeated, as the output shows. Cursor paging says 'everything after id 5', which stays correct regardless of what arrives.",
    steps: [
        { line: 2, text: "The server's cap, not the client's request." },
        { line: 6, text: "Clamp rather than trusting or rejecting." },
        { line: 9, text: "Tell the client how to get the next page." },
        { line: 11, text: "A cursor is a position in a stable order, not a page number." },
        { line: 24, text: "A row arrives while the client is paging." },
        { line: 26, text: "Offset paging repeats a row; the cursor does not." },
    ],
    challenge: {
        title: "Sort and Page",
        difficulty: "Intermediate",
        description: "Add sorting by title and make the cursor work for it. Why does a cursor need a tiebreaker when the sort key is not unique?",
        hint: "Encode both the sort value and the id, or two identical titles will hide rows."
    }
},
{
    id: 2417,
    order: 1015.017,
    title: "Idempotency and Safe Retries",
    category: "applications",
    tag: "APIs • Reliability",
    description: "Make a repeated POST safe with an idempotency key, so a client that retries after a timeout does not charge the customer twice.",
    concepts: ["idempotency", "retry safety", "request keys", "at-least-once delivery"],
    codeExample: `class Payments:
    def __init__(self):
        self.charges = []
        self.by_key = {}

    def charge(self, amount_cents, idempotency_key=None):
        if idempotency_key and idempotency_key in self.by_key:
            return self.by_key[idempotency_key], "replayed"
        charge = {"id": len(self.charges) + 1, "amount_cents": amount_cents}
        self.charges.append(charge)
        if idempotency_key:
            self.by_key[idempotency_key] = charge
        return charge, "created"

payments = Payments()
print("no key, client times out and retries:")
for attempt in (1, 2):
    charge, outcome = payments.charge(4999)
    print(f"  attempt {attempt}: {outcome} charge #{charge['id']}")
print(f"  customer charged {len(payments.charges)} times")

payments = Payments()
print("with an idempotency key:")
for attempt in (1, 2, 3):
    charge, outcome = payments.charge(4999, idempotency_key="key-7c2f")
    print(f"  attempt {attempt}: {outcome} charge #{charge['id']}")
print(f"  customer charged {len(payments.charges)} time")

safe = {"GET": True, "PUT": True, "DELETE": True, "POST": False, "PATCH": False}
print("naturally idempotent methods:", [m for m, ok in safe.items() if ok])
print("POST and PATCH need a key, because repeating them creates or changes more")`,
    output: `no key, client times out and retries:
  attempt 1: created charge #1
  attempt 2: created charge #2
  customer charged 2 times
with an idempotency key:
  attempt 1: created charge #1
  attempt 2: replayed charge #1
  attempt 3: replayed charge #1
  customer charged 1 time
naturally idempotent methods: ['GET', 'PUT', 'DELETE']
POST and PATCH need a key, because repeating them creates or changes more`,
    algorithmExplanation: "Networks fail after the server has done the work but before the client sees the answer, so every client eventually retries a request that already succeeded. GET, PUT and DELETE are naturally safe to repeat: fetching twice changes nothing, and setting a value or deleting a record twice ends in the same state. POST is not, which is why payment APIs require an idempotency key — the server records the key with its result and replays that result instead of charging again. Keys should be generated by the client per logical operation and expire after a day or so.",
    steps: [
        { line: 7, text: "A key already seen replays the original result." },
        { line: 9, text: "Without a key, every call is a new charge." },
        { line: 17, text: "One timeout and one retry: two charges." },
        { line: 24, text: "Three attempts with the same key: one charge." },
        { line: 29, text: "Which methods are safe to repeat by design." },
    ],
    challenge: {
        title: "Key Collisions",
        difficulty: "Advanced",
        description: "What should happen if the same key arrives with a different amount? Implement it, and say which status code you return.",
        hint: "A reused key with different content is a client bug: 409, and do not charge."
    }
},
{
    id: 2418,
    order: 1015.018,
    title: "Authentication and Authorisation",
    category: "applications",
    tag: "APIs • Security",
    description: "Separate proving who you are from deciding what you may do, and check ownership on the record rather than trusting the path.",
    concepts: ["authentication", "authorisation", "bearer tokens", "object-level access"],
    codeExample: `import hashlib
import hmac
import secrets

SECRET = b"server-side-signing-key"
USERS = {"sara": {"role": "member"}, "root": {"role": "admin"}}
DOCUMENTS = {"doc-1": {"owner": "sara", "title": "notes"},
             "doc-2": {"owner": "omar", "title": "plan"}}

def issue_token(username):
    signature = hmac.new(SECRET, username.encode(), hashlib.sha256).hexdigest()[:16]
    return f"{username}.{signature}"

def authenticate(token):
    if not token or "." not in token:
        return None
    username, signature = token.rsplit(".", 1)
    expected = hmac.new(SECRET, username.encode(), hashlib.sha256).hexdigest()[:16]
    if not hmac.compare_digest(signature, expected):
        return None
    return USERS.get(username)

def get_document(token, document_id):
    user = authenticate(token)
    if user is None:
        return 401, "authentication required"
    document = DOCUMENTS.get(document_id)
    if document is None:
        return 404, "no such document"
    username = token.rsplit(".", 1)[0]
    if document["owner"] != username and user["role"] != "admin":
        return 404, "no such document"
    return 200, document["title"]

sara = issue_token("sara")
print("sara, own document: ", get_document(sara, "doc-1"))
print("sara, other's doc:  ", get_document(sara, "doc-2"))
print("admin, other's doc: ", get_document(issue_token("root"), "doc-2"))
print("no token:           ", get_document(None, "doc-1"))
print("forged token:       ", get_document("root." + secrets.token_hex(8), "doc-2"))`,
    output: `sara, own document:  (200, 'notes')
sara, other's doc:   (404, 'no such document')
admin, other's doc:  (200, 'plan')
no token:            (401, 'authentication required')
forged token:        (401, 'authentication required')`,
    algorithmExplanation: "Authentication answers who is calling; authorisation answers whether they may do this. They fail differently: a bad token is 401 and the client should re-authenticate, while a valid user asking for someone else's data is a permission decision. Two details matter here. Compare signatures with hmac.compare_digest, because a normal string comparison leaks information through its timing. And check ownership against the stored record, never against the path — trusting /users/7/documents because the caller wrote 7 is the most common serious flaw in real APIs.",
    steps: [
        { line: 10, text: "A signed token: the server can verify it without storing it." },
        { line: 19, text: "Constant-time comparison, so timing reveals nothing." },
        { line: 23, text: "Authenticate first, then authorise, then act." },
        { line: 31, text: "Ownership is read from the record, not from the URL." },
        { line: 37, text: "404 rather than 403, so the API does not confirm the document exists." },
        { line: 40, text: "An unsigned guess fails verification." },
    ],
    challenge: {
        title: "Expiry and Revocation",
        difficulty: "Advanced",
        description: "Add an expiry timestamp inside the signed token and a server-side deny list for revoked tokens. Why does a stateless token need both?",
        hint: "Expiry limits damage; a deny list is the only way to cancel a token before it expires."
    }
},
{
    id: 2419,
    order: 1015.019,
    title: "Rate Limiting",
    category: "applications",
    tag: "APIs • Reliability",
    description: "Implement a token bucket with an injected clock, return 429 with Retry-After, and see why a fixed window lets twice the traffic through at its edges.",
    concepts: ["token bucket", "fixed window", "429", "Retry-After"],
    codeExample: `class Clock:
    def __init__(self, now=0.0):
        self.now = now

    def tick(self, seconds):
        self.now += seconds

class TokenBucket:
    def __init__(self, clock, capacity=5, refill_per_second=1.0):
        self.clock, self.capacity, self.rate = clock, capacity, refill_per_second
        self.tokens, self.checked_at = float(capacity), clock.now

    def allow(self):
        elapsed = self.clock.now - self.checked_at
        self.tokens = min(self.capacity, self.tokens + elapsed * self.rate)
        self.checked_at = self.clock.now
        if self.tokens >= 1:
            self.tokens -= 1
            return 200, None
        return 429, round((1 - self.tokens) / self.rate, 1)

clock = Clock()
bucket = TokenBucket(clock)
results = [bucket.allow()[0] for _ in range(7)]
print("seven immediate requests:", results)
status, retry_after = bucket.allow()
print(f"next request: {status}, Retry-After: {retry_after}s")
clock.tick(3)
print("after 3 seconds:", [bucket.allow()[0] for _ in range(4)])

window_counts = {"window-1": 5, "window-2": 5}
print("fixed window of 5 per minute:", window_counts)
print("five requests at 00:59 and five at 01:00 is ten in two seconds, all allowed")
print("the bucket smooths that out, because it refills continuously")`,
    output: `seven immediate requests: [200, 200, 200, 200, 200, 429, 429]
next request: 429, Retry-After: 1.0s
after 3 seconds: [200, 200, 200, 429]
fixed window of 5 per minute: {'window-1': 5, 'window-2': 5}
five requests at 00:59 and five at 01:00 is ten in two seconds, all allowed
the bucket smooths that out, because it refills continuously`,
    algorithmExplanation: "A token bucket holds a burst allowance that refills at a steady rate, which matches how clients actually behave: a short burst is fine, a sustained flood is not. When the bucket is empty the answer is 429 with Retry-After, so a well-behaved client waits the right amount instead of hammering. The fixed-window counter is easier to write and quietly allows double the limit across a boundary — five requests at the end of one minute and five at the start of the next. Passing the clock in keeps the whole thing testable without a single sleep.",
    steps: [
        { line: 1, text: "An injected clock, so the test controls time." },
        { line: 15, text: "Refill by elapsed time, never above capacity." },
        { line: 20, text: "Tell the client exactly how long to wait." },
        { line: 24, text: "Five allowed, then the burst allowance is gone." },
        { line: 28, text: "Three seconds refills three tokens." },
        { line: 33, text: "The edge case a fixed window cannot avoid." },
    ],
    challenge: {
        title: "Per Client",
        difficulty: "Advanced",
        description: "Give every API key its own bucket and add a global bucket on top. Which limit should a client hit first, and what should the response say?",
        hint: "Per-client limits protect fairness; the global limit protects the service."
    }
},
{
    id: 2420,
    order: 1015.02,
    title: "Versioning and Compatibility",
    category: "applications",
    tag: "APIs • Design",
    description: "Tell a safe change from a breaking one, add a field without breaking old clients, and deprecate a field with a header instead of deleting it.",
    concepts: ["backwards compatibility", "additive change", "deprecation", "versioning"],
    codeExample: `v1_response = {"id": 7, "name": "Sara Ahmed", "email": "sara@example.com"}

changes = [
    ("add an optional field", True), ("add a new endpoint", True),
    ("widen an accepted value set", True), ("rename a field", False),
    ("remove a field", False), ("change a type from string to int", False),
    ("make an optional request field required", False), ("narrow an accepted value set", False),
]
for description, safe in changes:
    print(f"  {'safe     ' if safe else 'breaking '} {description}")

def serialise(user, version):
    body = {"id": user["id"], "email": user["email"]}
    if version == 1:
        body["name"] = user["name"]
        return body, {"Deprecation": "true", "Sunset": "2027-01-01",
                      "Link": "</v2/users>; rel=successor-version"}
    first, _, last = user["name"].partition(" ")
    body["first_name"], body["last_name"] = first, last
    body["display_name"] = user["name"]
    return body, {}

for version in (1, 2):
    body, headers = serialise(v1_response, version)
    print(f"v{version}: {body}")
    if headers:
        print(f"    headers: {headers}")
print("old clients keep working until the sunset date, and are told in every response")`,
    output: `  safe      add an optional field
  safe      add a new endpoint
  safe      widen an accepted value set
  breaking  rename a field
  breaking  remove a field
  breaking  change a type from string to int
  breaking  make an optional request field required
  breaking  narrow an accepted value set
v1: {'id': 7, 'email': 'sara@example.com', 'name': 'Sara Ahmed'}
    headers: {'Deprecation': 'true', 'Sunset': '2027-01-01', 'Link': '</v2/users>; rel=successor-version'}
v2: {'id': 7, 'email': 'sara@example.com', 'first_name': 'Sara', 'last_name': 'Ahmed', 'display_name': 'Sara Ahmed'}
old clients keep working until the sunset date, and are told in every response`,
    algorithmExplanation: "Adding is safe; renaming, removing, retyping and tightening are not. That single rule covers most decisions, and it explains why so many APIs grow slightly redundant fields: keeping display_name alongside first_name and last_name costs a few bytes and saves every existing client. When a change genuinely cannot be additive, version the endpoint and announce the retirement in the response itself — a Deprecation header, a Sunset date and a link to the successor mean a client's own logs warn them, rather than an email nobody read.",
    steps: [
        { line: 3, text: "The taxonomy: additive changes are safe, subtractive ones are not." },
        { line: 12, text: "One function serves both versions from the same record." },
        { line: 16, text: "The old version keeps working and says when it will not." },
        { line: 19, text: "The new shape, with the old field kept for compatibility." },
        { line: 23, text: "Both responses, side by side." },
    ],
    challenge: {
        title: "Plan a Removal",
        difficulty: "Advanced",
        description: "Write the three-step plan to remove a field: what you add first, how you measure who still uses it, and what you do on the sunset date.",
        hint: "Instrument usage before you announce; a field nobody calls is easy to remove."
    }
},
{
    id: 2421,
    order: 1015.021,
    title: "Serving a Real API",
    category: "applications",
    tag: "APIs • Practice",
    description: "Combine routing, validation, status codes and error envelopes into one running service, and exercise every path against it over real HTTP.",
    concepts: ["composition", "handlers", "end-to-end", "service"],
    codeExample: `import json
import re
import threading
import urllib.error
import urllib.request
from http.server import BaseHTTPRequestHandler, HTTPServer

TASKS = {1: {"id": 1, "title": "write the report", "done": False}}
NEXT_ID = [2]

def list_tasks(_params, _body):
    return 200, {"items": list(TASKS.values()), "total": len(TASKS)}

def create_task(_params, body):
    title = (body or {}).get("title", "").strip()
    if not title:
        return 400, {"error": {"code": "invalid_task", "fields": {"title": "is required"}}}
    task = {"id": NEXT_ID[0], "title": title, "done": False}
    TASKS[task["id"]] = task
    NEXT_ID[0] += 1
    return 201, task

def get_task(params, _body):
    task = TASKS.get(int(params["task_id"]))
    if task is None:
        return 404, {"error": {"code": "task_not_found"}}
    return 200, task

ROUTES = [("GET", r"^/tasks$", list_tasks), ("POST", r"^/tasks$", create_task),
          ("GET", r"^/tasks/(?P<task_id>\\d+)$", get_task)]

class Api(BaseHTTPRequestHandler):
    def dispatch(self):
        for method, pattern, handler in ROUTES:
            match = re.match(pattern, self.path)
            if match and method == self.command:
                length = int(self.headers.get("Content-Length", 0))
                body = json.loads(self.rfile.read(length)) if length else None
                return handler(match.groupdict(), body)
        return 404, {"error": {"code": "no_route"}}

    def reply(self):
        status, payload = self.dispatch()
        raw = json.dumps(payload).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(raw)))
        self.end_headers()
        self.wfile.write(raw)

    do_GET = do_POST = reply

    def log_message(self, *args):
        pass

server = HTTPServer(("127.0.0.1", 0), Api)
base = f"http://127.0.0.1:{server.server_address[1]}"
threading.Thread(target=server.serve_forever, daemon=True).start()

def call(method, path, payload=None):
    data = json.dumps(payload).encode() if payload is not None else None
    request = urllib.request.Request(f"{base}{path}", data=data, method=method,
                                     headers={"Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(request) as response:
            return response.status, json.load(response)
    except urllib.error.HTTPError as error:
        return error.code, json.load(error)

print("POST /tasks      ", call("POST", "/tasks", {"title": "ship the release"}))
print("POST /tasks (bad)", call("POST", "/tasks", {"title": "  "}))
print("GET  /tasks/1    ", call("GET", "/tasks/1"))
print("GET  /tasks/99   ", call("GET", "/tasks/99"))
print("GET  /tasks      ", call("GET", "/tasks")[1]["total"], "tasks")
print("GET  /unknown    ", call("GET", "/unknown"))
server.shutdown()`,
    output: `POST /tasks       (201, {'id': 2, 'title': 'ship the release', 'done': False})
POST /tasks (bad) (400, {'error': {'code': 'invalid_task', 'fields': {'title': 'is required'}}})
GET  /tasks/1     (200, {'id': 1, 'title': 'write the report', 'done': False})
GET  /tasks/99    (404, {'error': {'code': 'task_not_found'}})
GET  /tasks       2 tasks
GET  /unknown     (404, {'error': {'code': 'no_route'}})`,
    algorithmExplanation: "Everything in this module fits in one file: a route table, handlers that return a status and a payload, one place that turns that pair into an HTTP response, and a client that exercises the service end to end. The handlers are ordinary functions that take parameters and a body, which means they can be unit tested without a socket, while the end-to-end calls prove the wiring. A framework would add conveniences — dependency injection, schema declarations, async — but this is the shape underneath all of them.",
    steps: [
        { line: 14, text: "A handler returns a status and a payload; it never touches sockets." },
        { line: 29, text: "The route table decides which function runs." },
        { line: 33, text: "Match the method and path, parse the body, call the handler." },
        { line: 51, text: "One reply path for every method this server answers." },
        { line: 60, text: "A small client so the tests read like the API's documentation." },
        { line: 71, text: "The validation failure, over real HTTP." },
    ],
    challenge: {
        title: "Add PATCH",
        difficulty: "Advanced",
        description: "Add PATCH /tasks/{id} that marks a task done, returning 404 for unknown ids and 400 for an unknown field. Which existing pieces did you reuse?",
        hint: "A new route and a new handler; the dispatch and reply code should not change at all."
    }
},
{
    id: 2422,
    order: 1015.022,
    title: "Testing an API",
    category: "applications",
    tag: "APIs • Testing",
    description: "Test handlers directly for speed and the running service for confidence, and prove that a fast unit test and a slow end-to-end test find different bugs.",
    concepts: ["unit vs end-to-end", "test pyramid", "fixtures", "regression tests"],
    codeExample: `import json
import threading
import unittest
import urllib.error
import urllib.request
from http.server import BaseHTTPRequestHandler, HTTPServer

def create_task(store, body):
    title = (body or {}).get("title", "").strip()
    if not title:
        return 400, {"error": {"code": "invalid_task"}}
    task = {"id": len(store) + 1, "title": title, "done": False}
    store[task["id"]] = task
    return 201, task

class Api(BaseHTTPRequestHandler):
    store = {}

    def do_POST(self):
        length = int(self.headers.get("Content-Length", 0))
        body = json.loads(self.rfile.read(length)) if length else {}
        status, payload = create_task(Api.store, body)
        raw = json.dumps(payload).encode()
        self.send_response(status)
        self.send_header("Content-Length", str(len(raw)))
        self.end_headers()
        self.wfile.write(raw)

    def log_message(self, *args):
        pass

class HandlerTests(unittest.TestCase):
    def test_creates_a_task(self):
        store = {}
        status, payload = create_task(store, {"title": "  trim me  "})
        self.assertEqual(status, 201)
        self.assertEqual(payload["title"], "trim me")

    def test_rejects_a_blank_title(self):
        status, payload = create_task({}, {"title": "   "})
        self.assertEqual((status, payload["error"]["code"]), (400, "invalid_task"))

    def test_missing_body(self):
        self.assertEqual(create_task({}, None)[0], 400)

class ServiceTests(unittest.TestCase):
    def setUp(self):
        Api.store = {}
        self.server = HTTPServer(("127.0.0.1", 0), Api)
        threading.Thread(target=self.server.serve_forever, daemon=True).start()
        self.base = f"http://127.0.0.1:{self.server.server_address[1]}"

    def tearDown(self):
        self.server.shutdown()

    def test_round_trip(self):
        request = urllib.request.Request(self.base + "/tasks",
                                         data=json.dumps({"title": "over http"}).encode())
        with urllib.request.urlopen(request) as response:
            self.assertEqual(response.status, 201)
            self.assertEqual(json.load(response)["title"], "over http")

    def test_bad_request_is_a_400(self):
        request = urllib.request.Request(self.base + "/tasks", data=b'{"title": ""}')
        with self.assertRaises(urllib.error.HTTPError) as caught:
            urllib.request.urlopen(request)
        self.assertEqual(caught.exception.code, 400)

loader = unittest.TestLoader()
suite = unittest.TestSuite([loader.loadTestsFromTestCase(HandlerTests),
                            loader.loadTestsFromTestCase(ServiceTests)])
result = unittest.TextTestRunner(verbosity=0, stream=open("results.txt", "w")).run(suite)
print(f"ran {result.testsRun} tests: {len(result.failures)} failures, {len(result.errors)} errors")
print("3 fast handler tests cover the rules;")
print("2 slower tests cover routing, parsing and status codes")`,
    output: `ran 5 tests: 0 failures, 0 errors
3 fast handler tests cover the rules;
2 slower tests cover routing, parsing and status codes`,
    algorithmExplanation: "Two kinds of test earn their keep here. Handler tests call a plain function with a dictionary, run in microseconds and cover every rule and edge case cheaply — so most of your tests should look like this. Service tests start the real server and speak real HTTP, which is the only way to catch a wrong route, a mis-set header, a body that never gets parsed or a status code that never leaves the handler. Write many of the first and a few of the second, and make sure each test sets up its own state, as setUp does by resetting the store.",
    steps: [
        { line: 8, text: "The rule, as a plain function with no HTTP in sight." },
        { line: 32, text: "Fast tests for the rules, one behaviour each." },
        { line: 39, text: "The failure path, asserted on status and stable code." },
        { line: 47, text: "Each service test gets a fresh store and its own server." },
        { line: 56, text: "Real HTTP: routing, parsing and serialisation all exercised." },
        { line: 65, text: "A 400 must actually reach the client as a 400." },
        { line: 72, text: "Run both suites and report the totals." },
    ],
    challenge: {
        title: "Break It on Purpose",
        difficulty: "Advanced",
        description: "Change the handler to return 200 instead of 201 and note which tests fail. Then change the route path and note which fail. What does that tell you about what each layer protects?",
        hint: "Unit tests protect the rules; end-to-end tests protect the wiring."
    }
},
/* ── end of ap_02_api ── */

/* ── expansion: ap_03_data ──────────────────────────────────────────────────
   Persistence: schema constraints, transactions, migrations, repositories, concurrency and backups.
   Placed before lesson #1016 by `order`; ids 2423–2432. Output recorded from a real run. */
{
    id: 2423,
    order: 1015.023,
    title: "Designing the Schema",
    category: "applications",
    tag: "Persistence • Modelling",
    description: "Let the database enforce what must always be true — required fields, allowed values, uniqueness and references — instead of hoping every code path remembers.",
    concepts: ["constraints", "keys", "referential integrity", "defaults"],
    codeExample: `import sqlite3

db = sqlite3.connect(":memory:")
db.execute("PRAGMA foreign_keys = ON")
db.executescript("""
CREATE TABLE account (
    id        INTEGER PRIMARY KEY,
    email     TEXT    NOT NULL UNIQUE COLLATE NOCASE,
    status    TEXT    NOT NULL DEFAULT 'active'
                      CHECK (status IN ('active', 'suspended', 'closed')),
    created_at TEXT   NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE invoice (
    id         INTEGER PRIMARY KEY,
    account_id INTEGER NOT NULL REFERENCES account(id) ON DELETE CASCADE,
    cents      INTEGER NOT NULL CHECK (cents >= 0)
);
""")
db.execute("INSERT INTO account (email) VALUES ('sara@example.com')")
db.execute("INSERT INTO invoice (account_id, cents) VALUES (1, 4999)")

attempts = [
    ("duplicate email", "INSERT INTO account (email) VALUES ('SARA@example.com')"),
    ("missing email", "INSERT INTO account (status) VALUES ('active')"),
    ("invalid status", "INSERT INTO account (email, status) VALUES ('x@y.com', 'deleted')"),
    ("negative amount", "INSERT INTO invoice (account_id, cents) VALUES (1, -5)"),
    ("orphan invoice", "INSERT INTO invoice (account_id, cents) VALUES (99, 100)"),
]
for label, statement in attempts:
    try:
        db.execute(statement)
        print(f"{label:<16} accepted (this is a problem)")
    except sqlite3.IntegrityError as error:
        print(f"{label:<16} refused: {error}")

db.execute("DELETE FROM account WHERE id = 1")
print("invoices left after deleting the account:",
      db.execute("SELECT COUNT(*) FROM invoice").fetchone()[0], "(ON DELETE CASCADE)")`,
    output: `duplicate email  refused: UNIQUE constraint failed: account.email
missing email    refused: NOT NULL constraint failed: account.email
invalid status   refused: CHECK constraint failed: status IN ('active', 'suspended', 'closed')
negative amount  refused: CHECK constraint failed: cents >= 0
orphan invoice   refused: FOREIGN KEY constraint failed
invoices left after deleting the account: 0 (ON DELETE CASCADE)`,
    algorithmExplanation: "Application code is one of several things that will ever write to your database; migrations, scripts, an admin tool and the next developer are the others. Constraints are the only rules that apply to all of them. NOT NULL says the field is required, CHECK limits a column to a known set of values, UNIQUE with COLLATE NOCASE stops two accounts differing only by capitals, DEFAULT fills in what the caller did not, and a foreign key guarantees that an invoice always points at an account that exists. Each one turns a class of bug into an error at the moment it happens.",
    steps: [
        { line: 4, text: "SQLite only enforces foreign keys when asked." },
        { line: 5, text: "Required, unique and case-insensitive columns, declared in the schema." },
        { line: 19, text: "One valid account, used by every attempt below." },
        { line: 29, text: "Five impossible states, each refused by the schema." },
        { line: 33, text: "The database reports which rule was broken." },
        { line: 36, text: "ON DELETE CASCADE removes the dependent rows too." },
    ],
    challenge: {
        title: "Add a Composite Key",
        difficulty: "Intermediate",
        description: "Add a membership table where one account can join a team once only, enforced by a UNIQUE(account_id, team_id). Why is that better than checking in code first?",
        hint: "A check in code has a race; a unique index does not."
    }
},
{
    id: 2424,
    order: 1015.024,
    title: "Transactions",
    category: "applications",
    tag: "Persistence • Correctness",
    description: "Wrap a multi-step change in a transaction so it either happens completely or not at all, and see what a half-finished transfer looks like without one.",
    concepts: ["atomicity", "commit", "rollback", "transaction scope"],
    codeExample: `import sqlite3

def fresh():
    db = sqlite3.connect(":memory:")
    columns = "id INTEGER PRIMARY KEY, cents INTEGER NOT NULL CHECK (cents >= 0)"
    db.execute(f"CREATE TABLE account ({columns})")
    db.executemany("INSERT INTO account VALUES (?, ?)", [(1, 10000), (2, 2500)])
    db.commit()
    return db

def balances(db):
    return {row[0]: row[1] for row in db.execute("SELECT id, cents FROM account ORDER BY id")}

db = fresh()
print("start:", balances(db))
try:
    db.execute("UPDATE account SET cents = cents - 12000 WHERE id = 1")
    db.execute("UPDATE account SET cents = cents + 12000 WHERE id = 2")
    db.commit()
except sqlite3.IntegrityError as error:
    db.rollback()
    print("transfer refused and rolled back:", error)
print("after rollback:", balances(db))

def transfer(db, source, target, cents):
    with db:                                   # commits on success, rolls back on error
        db.execute("UPDATE account SET cents = cents - ? WHERE id = ?", (cents, source))
        db.execute("UPDATE account SET cents = cents + ? WHERE id = ?", (cents, target))

transfer(db, 1, 2, 2500)
print("after a valid transfer:", balances(db))
try:
    transfer(db, 2, 1, 999999)
except sqlite3.IntegrityError:
    print("oversized transfer rolled back, balances unchanged:", balances(db))
print("total is conserved:", sum(balances(db).values()))`,
    output: `start: {1: 10000, 2: 2500}
transfer refused and rolled back: CHECK constraint failed: cents >= 0
after rollback: {1: 10000, 2: 2500}
after a valid transfer: {1: 7500, 2: 5000}
oversized transfer rolled back, balances unchanged: {1: 7500, 2: 5000}
total is conserved: 12500`,
    algorithmExplanation: "A transfer is two statements, and a crash, an error or a constraint violation between them would leave money deleted or invented. A transaction makes the pair atomic: every statement commits together or none does. In Python's sqlite3, `with db:` is the idiom — it commits when the block finishes and rolls back if an exception escapes. Two rules matter in real systems: keep transactions short, because they hold locks, and never do slow work such as an HTTP call inside one.",
    steps: [
        { line: 5, text: "A CHECK constraint makes an overdraft impossible." },
        { line: 17, text: "The first half of a transfer that cannot be completed." },
        { line: 21, text: "Without a commit, the first statement is discarded." },
        { line: 26, text: "The transaction: commit on success, rollback on any exception." },
        { line: 30, text: "A valid transfer, committed as one unit." },
        { line: 36, text: "Money is neither created nor destroyed." },
    ],
    challenge: {
        title: "Isolation Levels",
        difficulty: "Intermediate",
        description: "Read what READ COMMITTED and SERIALIZABLE mean in PostgreSQL, then describe a report that would give a different answer under each.",
        hint: "A report reading two tables mid-transfer can see money in neither or both."
    }
},
{
    id: 2425,
    order: 1015.025,
    title: "Versioning the Schema",
    category: "applications",
    tag: "Persistence • Change",
    description: "Version the schema in the database itself, apply only the migrations that are missing, and make the process safe to run twice.",
    concepts: ["schema version", "idempotent migrations", "forward-only", "deployment"],
    codeExample: `import sqlite3

MIGRATIONS = [
    (1, "CREATE TABLE note (id INTEGER PRIMARY KEY, body TEXT NOT NULL)"),
    (2, "ALTER TABLE note ADD COLUMN pinned INTEGER NOT NULL DEFAULT 0"),
    (3, "CREATE INDEX idx_note_pinned ON note(pinned)"),
    (4, "CREATE TABLE tag (id INTEGER PRIMARY KEY, note_id INTEGER NOT NULL, name TEXT NOT NULL)"),
]

def current_version(db):
    db.execute("CREATE TABLE IF NOT EXISTS schema_version (version INTEGER NOT NULL)")
    row = db.execute("SELECT MAX(version) FROM schema_version").fetchone()
    return row[0] or 0

def migrate(db):
    applied = []
    for version, statement in MIGRATIONS:
        if version <= current_version(db):
            continue
        with db:
            db.execute(statement)
            db.execute("INSERT INTO schema_version (version) VALUES (?)", (version,))
        applied.append(version)
    return applied

db = sqlite3.connect(":memory:")
print("first run applied:", migrate(db), "-> version", current_version(db))
print("second run applied:", migrate(db) or "nothing", "-> version", current_version(db))

MIGRATIONS.append((5, "ALTER TABLE note ADD COLUMN archived INTEGER NOT NULL DEFAULT 0"))
print("after adding migration 5:", migrate(db), "-> version", current_version(db))
columns = [row[1] for row in db.execute("PRAGMA table_info(note)")]
print("note columns:", columns)`,
    output: `first run applied: [1, 2, 3, 4] -> version 4
second run applied: nothing -> version 4
after adding migration 5: [5] -> version 5
note columns: ['id', 'body', 'pinned', 'archived']`,
    algorithmExplanation: "The schema is code, and like code it must be versioned, reviewed and applied in a known order. Storing the version in the database means any environment can be asked what it has, and running the migrator twice is harmless because it applies only what is missing. Two rules keep this safe in production: each migration runs inside its own transaction, so a failure leaves the version untouched, and migrations move forward only — undoing a deployment means writing migration 6, not rewinding to 4, because rewinding usually means discarding data.",
    steps: [
        { line: 3, text: "An ordered, numbered list — the source of truth for the schema." },
        { line: 10, text: "The database itself records what has been applied." },
        { line: 18, text: "Skip everything already applied." },
        { line: 20, text: "Each migration and its version bump commit together." },
        { line: 28, text: "Running it twice changes nothing." },
        { line: 30, text: "A new migration is picked up on the next run." },
    ],
    challenge: {
        title: "The Dangerous Ones",
        difficulty: "Intermediate",
        description: "Which of these can be deployed while the old code is still running: adding a nullable column, renaming a column, dropping a column? Write the multi-step plan for the rename.",
        hint: "Add the new column, write both, backfill, switch reads, stop writing the old one, then drop it."
    }
},
{
    id: 2426,
    order: 1015.026,
    title: "The Repository Pattern",
    category: "applications",
    tag: "Persistence • Structure",
    description: "Keep every SQL statement for one entity in one class, so the rest of the application asks questions instead of writing queries.",
    concepts: ["repository", "query centralisation", "mapping", "substitution"],
    codeExample: `import sqlite3

class NoteRepository:
    def __init__(self, connection):
        self.connection = connection
        self.connection.execute(
            "CREATE TABLE IF NOT EXISTS note "
            "(id INTEGER PRIMARY KEY, body TEXT NOT NULL, pinned INTEGER NOT NULL DEFAULT 0)")

    def _row(self, row):
        return {"id": row[0], "body": row[1], "pinned": bool(row[2])}

    def add(self, body, pinned=False):
        with self.connection:
            cursor = self.connection.execute(
                "INSERT INTO note (body, pinned) VALUES (?, ?)", (body, int(pinned)))
        return self.get(cursor.lastrowid)

    def get(self, note_id):
        row = self.connection.execute(
            "SELECT id, body, pinned FROM note WHERE id = ?", (note_id,)).fetchone()
        return None if row is None else self._row(row)

    def pinned_first(self, limit=10):
        rows = self.connection.execute(
            "SELECT id, body, pinned FROM note ORDER BY pinned DESC, id LIMIT ?", (limit,))
        return [self._row(row) for row in rows]

    def search(self, term):
        rows = self.connection.execute(
            "SELECT id, body, pinned FROM note WHERE body LIKE ?", (f"%{term}%",))
        return [self._row(row) for row in rows]

repository = NoteRepository(sqlite3.connect(":memory:"))
repository.add("buy milk")
repository.add("renew the licence", pinned=True)
repository.add("call the bank")
print("get(2):", repository.get(2))
print("pinned first:", [note["body"] for note in repository.pinned_first()])
print("search 'the':", [note["body"] for note in repository.search("the")])
print("missing id:", repository.get(99))
print("the rest of the application never writes SQL, and never sees a Row object")`,
    output: `get(2): {'id': 2, 'body': 'renew the licence', 'pinned': True}
pinned first: ['renew the licence', 'buy milk', 'call the bank']
search 'the': ['renew the licence', 'call the bank']
missing id: None
the rest of the application never writes SQL, and never sees a Row object`,
    algorithmExplanation: "Scattering SQL through an application means a schema change becomes a search across the codebase, and every caller has to remember the same details about column order and NULLs. A repository puts every statement for one entity in one class and returns plain dictionaries or domain objects, so the schema, the SQL dialect and the row-to-object mapping are all contained in a file you can read in one sitting. It also makes the rest of the code testable against a fake repository with the same methods and no database at all.",
    steps: [
        { line: 3, text: "One class owns every query about notes." },
        { line: 10, text: "Mapping from database rows to plain dictionaries, in one place." },
        { line: 13, text: "Writes are transactional and return the stored record." },
        { line: 24, text: "A named question, not a query the caller has to assemble." },
        { line: 29, text: "Parameterised, so a search term can never become SQL." },
        { line: 39, text: "Callers work with data, not cursors." },
    ],
    challenge: {
        title: "A Fake Repository",
        difficulty: "Intermediate",
        description: "Write InMemoryNoteRepository with the same four methods backed by a dictionary, and run the same four prints against it.",
        hint: "If the prints are identical, every test in your suite just got faster."
    }
},
{
    id: 2427,
    order: 1015.027,
    title: "The N+1 Query Problem",
    category: "applications",
    tag: "Persistence • Performance",
    description: "Count the queries a page makes, watch one list view issue fifty-one of them, and fix it with a single join.",
    concepts: ["N+1", "query counting", "joins", "batch loading"],
    codeExample: `import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE author (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE book (id INTEGER PRIMARY KEY, author_id INTEGER, title TEXT);
""")
db.executemany("INSERT INTO author VALUES (?, ?)", [(i, f"author {i}") for i in range(1, 51)])
db.executemany("INSERT INTO book VALUES (?, ?, ?)",
               [(i, (i % 50) + 1, f"book {i}") for i in range(1, 201)])

class CountingConnection:
    def __init__(self, connection):
        self.connection, self.queries = connection, 0

    def execute(self, sql, params=()):
        self.queries += 1
        return self.connection.execute(sql, params)

counted = CountingConnection(db)
authors = list(counted.execute("SELECT id, name FROM author"))
naive = []
for author_id, name in authors:
    books = counted.execute("SELECT title FROM book WHERE author_id = ?", (author_id,)).fetchall()
    naive.append((name, len(books)))
print(f"one query per author: {counted.queries} queries for {len(authors)} authors")

counted = CountingConnection(db)
rows = counted.execute("""
    SELECT a.id, a.name, COUNT(b.id)
    FROM author a LEFT JOIN book b ON b.author_id = a.id
    GROUP BY a.id ORDER BY a.id
""").fetchall()
joined = [(name, count) for _, name, count in rows]
print(f"one query in total:   {counted.queries} query for {len(rows)} authors")
print("same answer:", naive[:2] == joined[:2], naive[:2])
print("50 round trips at 2ms each is 100ms of waiting that one join removes")`,
    output: `one query per author: 51 queries for 50 authors
one query in total:   1 query for 50 authors
same answer: True [('author 1', 4), ('author 2', 4)]
50 round trips at 2ms each is 100ms of waiting that one join removes`,
    algorithmExplanation: "The N+1 problem appears whenever a loop over rows queries the database for each one: fifty authors become fifty-one queries, and the cost is not the database's work but the fifty network round trips. It hides easily, because each query is fast and the code reads naturally — especially with an ORM, where `author.books` quietly issues SQL. The fixes are a join, a single IN query that batches the second lookup, or an ORM's eager loading. The habit that catches it is counting queries per request in development and failing a test when the count grows.",
    steps: [
        { line: 12, text: "A wrapper that counts every statement executed." },
        { line: 23, text: "A query per row: the shape of the problem." },
        { line: 26, text: "Fifty-one queries to render one list." },
        { line: 29, text: "The same result as a single grouped join." },
        { line: 35, text: "One round trip instead of fifty-one." },
        { line: 36, text: "The rewrite has to produce identical data." },
    ],
    challenge: {
        title: "Batch Instead",
        difficulty: "Advanced",
        description: "Fix it a second way: fetch the authors, then all their books in one query with WHERE author_id IN (...), and group in Python. When is that better than a join?",
        hint: "When you need whole child rows, or the join would multiply a wide parent row many times."
    }
},
{
    id: 2428,
    order: 1015.028,
    title: "Concurrent Updates",
    category: "applications",
    tag: "Persistence • Correctness",
    description: "Reproduce a lost update between two users editing the same record, then prevent it with a version column and an optimistic check.",
    concepts: ["lost update", "optimistic locking", "version column", "conflict"],
    codeExample: `import sqlite3

def fresh():
    db = sqlite3.connect(":memory:")
    db.execute("CREATE TABLE page (id INTEGER PRIMARY KEY, body TEXT, version INTEGER NOT NULL)")
    db.execute("INSERT INTO page VALUES (1, 'original', 1)")
    db.commit()
    return db

db = fresh()
sara = db.execute("SELECT body, version FROM page WHERE id = 1").fetchone()
omar = db.execute("SELECT body, version FROM page WHERE id = 1").fetchone()
db.execute("UPDATE page SET body = ? WHERE id = 1", (sara[0] + " + sara's paragraph",))
db.execute("UPDATE page SET body = ? WHERE id = 1", (omar[0] + " + omar's paragraph",))
db.commit()
print("without versioning:", db.execute("SELECT body FROM page").fetchone()[0])
print("sara's edit is gone, and nobody was told")

def save(db, page_id, body, expected_version):
    cursor = db.execute(
        "UPDATE page SET body = ?, version = version + 1 WHERE id = ? AND version = ?",
        (body, page_id, expected_version))
    db.commit()
    if cursor.rowcount == 0:
        return False
    return True

db = fresh()
sara = db.execute("SELECT body, version FROM page WHERE id = 1").fetchone()
omar = db.execute("SELECT body, version FROM page WHERE id = 1").fetchone()
print("sara saves:", save(db, 1, sara[0] + " + sara's paragraph", sara[1]))
print("omar saves:", save(db, 1, omar[0] + " + omar's paragraph", omar[1]), "<- 409 conflict")
current = db.execute("SELECT body, version FROM page WHERE id = 1").fetchone()
print("stored:", current[0], "| version", current[1])
print("omar reloads, sees sara's text, and merges instead of overwriting")`,
    output: `without versioning: original + omar's paragraph
sara's edit is gone, and nobody was told
sara saves: True
omar saves: False <- 409 conflict
stored: original + sara's paragraph | version 2
omar reloads, sees sara's text, and merges instead of overwriting`,
    algorithmExplanation: "Two users who load the same record and save a minute apart will silently overwrite each other unless something notices. Optimistic locking notices: every row carries a version, an update requires the version the editor started from, and the UPDATE matches no rows if someone else has saved in the meantime. Zero affected rows is the conflict signal, which becomes a 409 and a chance for the user to merge. It is called optimistic because it takes no locks and assumes conflicts are rare — which they are, right up until two people edit the same page.",
    steps: [
        { line: 11, text: "Two users load the same row." },
        { line: 14, text: "The second save overwrites the first." },
        { line: 17, text: "A lost update: no error, no warning, missing work." },
        { line: 19, text: "The update requires the version the editor loaded." },
        { line: 24, text: "No rows matched means someone else saved first." },
        { line: 32, text: "The conflict is reported instead of silently resolved." },
    ],
    challenge: {
        title: "Pessimistic Instead",
        difficulty: "Advanced",
        description: "Describe how SELECT ... FOR UPDATE would solve this, and name two costs. Which approach suits a wiki, and which suits a seat reservation?",
        hint: "Locks block other writers, so they suit short, contended operations, not human editing time."
    }
},
{
    id: 2429,
    order: 1015.029,
    title: "Connections and Their Lifetime",
    category: "applications",
    tag: "Persistence • Operations",
    description: "See why opening a connection per query is slow, how a pool fixes it, and why a connection must be returned even when the request fails.",
    concepts: ["connection pool", "resource leaks", "context managers", "limits"],
    codeExample: `import sqlite3

class Pool:
    def __init__(self, size=3):
        self.free = [sqlite3.connect(":memory:") for _ in range(size)]
        self.in_use = 0
        self.peak = 0
        self.created = size
        self.waits = 0

    def acquire(self):
        if not self.free:
            self.waits += 1
            raise RuntimeError("pool exhausted: all connections are in use")
        connection = self.free.pop()
        self.in_use += 1
        self.peak = max(self.peak, self.in_use)
        return connection

    def release(self, connection):
        self.in_use -= 1
        self.free.append(connection)

class Borrowed:
    def __init__(self, pool):
        self.pool = pool

    def __enter__(self):
        self.connection = self.pool.acquire()
        return self.connection

    def __exit__(self, *exception):
        self.pool.release(self.connection)
        return False

pool = Pool()
for request in range(5):
    with Borrowed(pool) as connection:
        connection.execute("SELECT 1").fetchone()
print(f"5 requests served by {pool.created} connections, peak in use {pool.peak}")

leaked = pool.acquire()
leaked = pool.acquire()
leaked = pool.acquire()
print("three leaked connections, free:", len(pool.free))
try:
    pool.acquire()
except RuntimeError as error:
    print("next request:", error)
print("a handler that returns early without releasing turns one bug into an outage")`,
    output: `5 requests served by 3 connections, peak in use 1
three leaked connections, free: 0
next request: pool exhausted: all connections are in use
a handler that returns early without releasing turns one bug into an outage`,
    algorithmExplanation: "Connections are expensive to create — a TCP handshake, authentication, session setup — so applications keep a pool and borrow from it. The pool is also a limit: it protects the database from being overwhelmed by a burst of application instances, which means exhausting it is a design signal, not something to fix by raising the number. The critical habit is the context manager. A handler that returns early, raises, or forgets to release leaks a connection, and a leak under load exhausts the pool and takes the whole service down while the database sits idle.",
    steps: [
        { line: 3, text: "A fixed set of connections, created once." },
        { line: 12, text: "Exhaustion is an explicit error, not an unbounded queue." },
        { line: 24, text: "A context manager that always returns the connection." },
        { line: 32, text: "Released even when the body raised." },
        { line: 37, text: "Five requests, three connections, no growth." },
        { line: 42, text: "Three acquisitions with no release." },
        { line: 48, text: "The pool is empty and every later request fails." },
    ],
    challenge: {
        title: "Find the Leak",
        difficulty: "Advanced",
        description: "Add a counter of acquisitions and releases and assert they match at the end of a run. Where in a web framework would that check belong?",
        hint: "A middleware that checks the pool's state after each request catches leaks on the first one."
    }
},
{
    id: 2430,
    order: 1015.03,
    title: "Caching Reads",
    category: "applications",
    tag: "Persistence • Performance",
    description: "Put a cache in front of an expensive read, invalidate it on write, and watch a stale entry appear the moment you forget.",
    concepts: ["cache hit rate", "invalidation", "TTL", "staleness"],
    codeExample: `class Database:
    def __init__(self):
        self.rows = {1: "original profile"}
        self.reads = 0

    def get(self, key):
        self.reads += 1
        return self.rows.get(key)

    def put(self, key, value):
        self.rows[key] = value

class Cache:
    def __init__(self, clock, ttl=10):
        self.entries, self.clock, self.ttl = {}, clock, ttl
        self.hits = self.misses = 0

    def get(self, key, loader):
        entry = self.entries.get(key)
        if entry and entry[1] > self.clock[0]:
            self.hits += 1
            return entry[0]
        self.misses += 1
        value = loader()
        self.entries[key] = (value, self.clock[0] + self.ttl)
        return value

    def invalidate(self, key):
        self.entries.pop(key, None)

clock = [0]
database = Database()
cache = Cache(clock)
for _ in range(5):
    cache.get(1, lambda: database.get(1))
print(f"5 reads -> {database.reads} database read, {cache.hits} hits, {cache.misses} miss")

database.put(1, "updated profile")
print("without invalidation:", cache.get(1, lambda: database.get(1)), "<- stale")
cache.invalidate(1)
print("after invalidation:  ", cache.get(1, lambda: database.get(1)))

clock[0] = 20
print("after the TTL expires:", cache.get(1, lambda: database.get(1)),
      f"(database reads so far: {database.reads})")`,
    output: `5 reads -> 1 database read, 4 hits, 1 miss
without invalidation: original profile <- stale
after invalidation:   updated profile
after the TTL expires: updated profile (database reads so far: 3)`,
    algorithmExplanation: "A cache trades freshness for speed, and the whole difficulty is in that trade. Writing through the same component that caches — invalidating on every write — keeps the window of staleness at zero for your own writes, but anything that changes the database behind your back still needs a TTL as a backstop. Two further traps are worth knowing before you need them: a cache that expires everything at the same moment sends a thundering herd at the database, and caching a personalised response under a shared key leaks one user's data to another.",
    steps: [
        { line: 13, text: "Entries carry an expiry taken from an injected clock." },
        { line: 20, text: "A hit only if the entry has not expired." },
        { line: 34, text: "Five reads, one database query." },
        { line: 38, text: "The row changes behind the cache's back." },
        { line: 40, text: "Invalidation on write is what keeps a cache honest." },
        { line: 43, text: "The TTL is the backstop for changes you did not make." },
    ],
    challenge: {
        title: "Measure Before Caching",
        difficulty: "Advanced",
        description: "Add a hit-rate report and decide at what rate the cache is worth its complexity. What would a 20% hit rate tell you about the keys?",
        hint: "A low hit rate usually means the key includes something that varies per request."
    }
},
{
    id: 2431,
    order: 1015.031,
    title: "Backups and Restore Drills",
    category: "applications",
    tag: "Persistence • Operations",
    description: "Take a real backup, restore it into a fresh database, and verify it row by row — because a backup nobody has restored is not a backup.",
    concepts: ["backup", "restore", "verification", "recovery objectives"],
    codeExample: `import hashlib
import sqlite3

live = sqlite3.connect(":memory:")
live.executescript("""
CREATE TABLE customer (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE invoice (id INTEGER PRIMARY KEY, customer_id INTEGER, cents INTEGER);
""")
live.executemany("INSERT INTO customer VALUES (?, ?)", [(1, "Sara"), (2, "Omar"), (3, "Lina")])
live.executemany("INSERT INTO invoice VALUES (?, ?, ?)", [(1, 1, 4999), (2, 1, 1250), (3, 3, 800)])
live.commit()

backup_text = "\\n".join(live.iterdump())
print(f"backup is {len(backup_text.splitlines())} statements, "
      f"{len(backup_text.encode())} bytes")

def fingerprint(connection):
    parts = []
    for (table,) in connection.execute(
            "SELECT name FROM sqlite_master WHERE type='table' ORDER BY name"):
        rows = connection.execute(f"SELECT * FROM {table} ORDER BY rowid").fetchall()
        parts.append(f"{table}:{rows}")
    return hashlib.sha256("|".join(parts).encode()).hexdigest()[:16]

restored = sqlite3.connect(":memory:")
restored.executescript(backup_text)
print("live fingerprint:    ", fingerprint(live))
print("restored fingerprint:", fingerprint(restored))
print("identical:", fingerprint(live) == fingerprint(restored))

live.execute("DELETE FROM invoice WHERE id = 2")
live.commit()
print("after an accidental delete, live invoices:",
      live.execute("SELECT COUNT(*) FROM invoice").fetchone()[0],
      "| backup still has:", restored.execute("SELECT COUNT(*) FROM invoice").fetchone()[0])
print("the drill is the point: restoring proves the backup, and times the recovery")`,
    output: `backup is 10 statements, 419 bytes
live fingerprint:     36cdcd68c7cf4517
restored fingerprint: 36cdcd68c7cf4517
identical: True
after an accidental delete, live invoices: 2 | backup still has: 3
the drill is the point: restoring proves the backup, and times the recovery`,
    algorithmExplanation: "Backups fail quietly. The dump script excludes a table, the file is truncated, the credentials expired three months ago, or the restore takes six hours nobody budgeted for — and all of these are discovered during the incident unless you rehearse. A drill answers the two questions that matter: does the restored database match the original, checked by comparing a fingerprint rather than by eye, and how long did it take? Those map directly to the recovery point objective, how much data you can afford to lose, and the recovery time objective, how long you can afford to be down.",
    steps: [
        { line: 13, text: "A real logical backup: schema plus every row." },
        { line: 17, text: "A hash over every table's contents, in a fixed order." },
        { line: 26, text: "Restore into a completely separate database." },
        { line: 29, text: "Verification, not hope." },
        { line: 31, text: "The accident the backup exists for." },
        { line: 36, text: "A restore you have never performed is a plan, not a backup." },
    ],
    challenge: {
        title: "Write the Runbook",
        difficulty: "Advanced",
        description: "Write the restore procedure as numbered steps someone else could follow at 3am, including how they verify success and who they tell.",
        hint: "If the runbook needs you personally, the system has one point of failure and it is you."
    }
},
{
    id: 2432,
    order: 1015.032,
    title: "Mini Project: A Persistence Layer",
    category: "applications",
    tag: "Persistence • Project",
    description: "Assemble migrations, a repository, transactions and optimistic locking into one layer, and prove it with tests that run on an in-memory database.",
    concepts: ["integration", "migrations", "repository", "tested persistence"],
    codeExample: `import sqlite3
import unittest

MIGRATIONS = [
    (1, "CREATE TABLE task (id INTEGER PRIMARY KEY, title TEXT NOT NULL, "
        "done INTEGER NOT NULL DEFAULT 0, version INTEGER NOT NULL DEFAULT 1)"),
    (2, "CREATE INDEX idx_task_done ON task(done)"),
]

def migrate(db):
    db.execute("CREATE TABLE IF NOT EXISTS schema_version (version INTEGER NOT NULL)")
    current = db.execute("SELECT MAX(version) FROM schema_version").fetchone()[0] or 0
    for version, statement in MIGRATIONS:
        if version > current:
            with db:
                db.execute(statement)
                db.execute("INSERT INTO schema_version VALUES (?)", (version,))
    return db

class Conflict(Exception):
    pass

class TaskRepository:
    def __init__(self, db):
        self.db = db

    def add(self, title):
        if not title.strip():
            raise ValueError("a task needs a title")
        with self.db:
            cursor = self.db.execute("INSERT INTO task (title) VALUES (?)", (title.strip(),))
        return self.get(cursor.lastrowid)

    def get(self, task_id):
        row = self.db.execute(
            "SELECT id, title, done, version FROM task WHERE id = ?", (task_id,)).fetchone()
        return None if row is None else {"id": row[0], "title": row[1],
                                         "done": bool(row[2]), "version": row[3]}

    def complete(self, task_id, expected_version):
        with self.db:
            cursor = self.db.execute(
                "UPDATE task SET done = 1, version = version + 1 WHERE id = ? AND version = ?",
                (task_id, expected_version))
        if cursor.rowcount == 0:
            raise Conflict(f"task {task_id} changed since version {expected_version}")
        return self.get(task_id)

    def outstanding(self):
        rows = self.db.execute("SELECT id, title FROM task WHERE done = 0 ORDER BY id")
        return [{"id": r[0], "title": r[1]} for r in rows]

class PersistenceTests(unittest.TestCase):
    def setUp(self):
        self.repository = TaskRepository(migrate(sqlite3.connect(":memory:")))

    def test_add_and_read_back(self):
        created = self.repository.add("  write the report ")
        self.assertEqual(created["title"], "write the report")
        self.assertEqual(self.repository.get(created["id"]), created)

    def test_blank_title_refused(self):
        with self.assertRaises(ValueError):
            self.repository.add("   ")

    def test_complete_bumps_the_version(self):
        task = self.repository.add("ship it")
        done = self.repository.complete(task["id"], task["version"])
        self.assertEqual((done["done"], done["version"]), (True, 2))

    def test_stale_version_conflicts(self):
        task = self.repository.add("ship it")
        self.repository.complete(task["id"], task["version"])
        with self.assertRaises(Conflict):
            self.repository.complete(task["id"], task["version"])

    def test_outstanding_excludes_done(self):
        first = self.repository.add("one")
        self.repository.add("two")
        self.repository.complete(first["id"], first["version"])
        self.assertEqual([t["title"] for t in self.repository.outstanding()], ["two"])

suite = unittest.TestLoader().loadTestsFromTestCase(PersistenceTests)
result = unittest.TextTestRunner(verbosity=0, stream=open("out.txt", "w")).run(suite)
print(f"{result.testsRun} persistence tests: {len(result.failures)} failures, "
      f"{len(result.errors)} errors")
repository = TaskRepository(migrate(sqlite3.connect(":memory:")))
task = repository.add("demonstrate the layer")
print("created:", task)
print("completed:", repository.complete(task["id"], task["version"]))
print("outstanding:", repository.outstanding())`,
    output: `5 persistence tests: 0 failures, 0 errors
created: {'id': 1, 'title': 'demonstrate the layer', 'done': False, 'version': 1}
completed: {'id': 1, 'title': 'demonstrate the layer', 'done': True, 'version': 2}
outstanding: []`,
    algorithmExplanation: "Everything in this module meets here. Migrations create the schema, so a test database and production are built the same way. The repository owns the SQL and returns plain dictionaries. Writes run inside transactions, and completing a task uses the version to detect a concurrent change. The five tests run against a real SQLite database in memory, which means they exercise actual SQL, actual constraints and actual transactions while still finishing in milliseconds — the combination that makes a persistence layer safe to change.",
    steps: [
        { line: 4, text: "The schema, versioned, applied identically everywhere." },
        { line: 23, text: "Every statement about tasks, in one class." },
        { line: 40, text: "Optimistic locking, raising a domain-level Conflict." },
        { line: 53, text: "Each test starts from a freshly migrated database." },
        { line: 71, text: "The concurrency rule, pinned by a test." },
        { line: 84, text: "Five tests against real SQL, in milliseconds." },
        { line: 91, text: "The same layer, used directly." },
    ],
    challenge: {
        title: "Swap the Engine",
        difficulty: "Advanced",
        description: "What would change to run this on PostgreSQL: the SQL, the parameter style, the migration table, the transaction idiom? Which of your tests would catch each difference?",
        hint: "Parameter placeholders and lastrowid are the usual first two surprises."
    }
},
/* ── end of ap_03_data ── */

/* ── expansion: ap_05_testing ───────────────────────────────────────────────
   Testing Applications: what to test, doubles, determinism, builders, edges and regression tests.
   Placed before lesson #1016 by `order`; ids 2433–2440. Output recorded from a real run. */
{
    id: 2433,
    order: 1015.033,
    title: "What to Test First",
    category: "applications",
    tag: "Testing • Strategy",
    description: "Rank what to test by what would hurt if it broke, and write test names that read as the specification of the behaviour.",
    concepts: ["risk", "prioritisation", "naming", "specification"],
    codeExample: `import unittest

def price_with_discount(cents, percent_off, member=False):
    if cents < 0:
        raise ValueError("price cannot be negative")
    if not 0 <= percent_off <= 100:
        raise ValueError("discount must be between 0 and 100")
    discount = cents * percent_off // 100
    if member:
        discount += cents * 5 // 100
    return max(cents - discount, 0)

class PriceTests(unittest.TestCase):
    def test_no_discount_returns_the_original_price(self):
        self.assertEqual(price_with_discount(4999, 0), 4999)

    def test_percentage_discount_is_rounded_down_to_whole_cents(self):
        self.assertEqual(price_with_discount(999, 33), 999 - 329)

    def test_members_receive_an_extra_five_percent(self):
        self.assertEqual(price_with_discount(1000, 10, member=True), 1000 - 100 - 50)

    def test_a_full_discount_never_produces_a_negative_price(self):
        self.assertEqual(price_with_discount(1000, 100, member=True), 0)

    def test_a_negative_price_is_rejected(self):
        with self.assertRaises(ValueError):
            price_with_discount(-1, 10)

    def test_a_discount_above_one_hundred_is_rejected(self):
        with self.assertRaises(ValueError):
            price_with_discount(1000, 150)

suite = unittest.TestLoader().loadTestsFromTestCase(PriceTests)
result = unittest.TextTestRunner(verbosity=0, stream=open("out.txt", "w")).run(suite)
print(f"{result.testsRun} tests, {len(result.failures)} failures")
for name in unittest.TestLoader().getTestCaseNames(PriceTests):
    print(" -", name.removeprefix("test_").replace("_", " "))`,
    output: `6 tests, 0 failures
 - a discount above one hundred is rejected
 - a full discount never produces a negative price
 - a negative price is rejected
 - members receive an extra five percent
 - no discount returns the original price
 - percentage discount is rounded down to whole cents`,
    algorithmExplanation: "You cannot test everything, so test what would hurt. Money, permissions, data loss and anything a user cannot undo come first; a typo in a label comes last. Then write the name as a sentence about behaviour, not about implementation: 'members receive an extra five percent' survives a rewrite of the function, while 'test_discount_branch_two' does not. Printed together, good names read as a specification — which is why a reviewer can often check the test names alone and know whether the rules were understood.",
    steps: [
        { line: 3, text: "The rule under test: discounts, membership and bounds." },
        { line: 17, text: "The rounding decision, pinned so it cannot drift." },
        { line: 23, text: "The case that would otherwise pay the customer." },
        { line: 26, text: "Invalid input raises rather than returning nonsense." },
        { line: 37, text: "The names, printed as the specification they are." },
    ],
    challenge: {
        title: "Rank Your Own",
        difficulty: "Beginner",
        description: "List ten behaviours of a feature you are building and rank them by what would happen if each broke silently. Write tests for the top three only.",
        hint: "The ranking is the deliverable; it tells you where the next hour is best spent."
    }
},
{
    id: 2434,
    order: 1015.034,
    title: "Arrange, Act, Assert",
    category: "applications",
    tag: "Testing • Craft",
    description: "Give every test the same three-part shape, one behaviour each, and see why a test with four assertions about four things hides three failures.",
    concepts: ["test structure", "one behaviour per test", "clear failures", "assertions"],
    codeExample: `import unittest

class Cart:
    def __init__(self):
        self.lines = {}

    def add(self, sku, quantity=1):
        if quantity < 1:
            raise ValueError("quantity must be at least 1")
        self.lines[sku] = self.lines.get(sku, 0) + quantity

    def remove(self, sku):
        self.lines.pop(sku, None)

    def count(self):
        return sum(self.lines.values())

class CrowdedTest(unittest.TestCase):
    def test_cart(self):                      # everything in one test: a bad habit
        cart = Cart()
        cart.add("MUG")
        self.assertEqual(cart.count(), 1)
        cart.add("MUG", 2)
        self.assertEqual(cart.count(), 3)
        cart.remove("MUG")
        self.assertEqual(cart.count(), 0)
        cart.remove("NOTHING")

class FocusedTests(unittest.TestCase):
    def test_adding_an_item_puts_one_in_the_cart(self):
        cart = Cart()                         # arrange
        cart.add("MUG")                       # act
        self.assertEqual(cart.count(), 1)     # assert

    def test_adding_the_same_sku_increases_its_quantity(self):
        cart = Cart()
        cart.add("MUG")
        cart.add("MUG", 2)
        self.assertEqual(cart.lines["MUG"], 3)

    def test_removing_an_item_empties_the_cart(self):
        cart = Cart()
        cart.add("MUG")
        cart.remove("MUG")
        self.assertEqual(cart.count(), 0)

    def test_removing_an_item_that_is_not_there_is_harmless(self):
        cart = Cart()
        cart.remove("NOTHING")
        self.assertEqual(cart.count(), 0)

loader = unittest.TestLoader()
for name, case in (("one crowded test", CrowdedTest), ("four focused tests", FocusedTests)):
    suite = loader.loadTestsFromTestCase(case)
    count = suite.countTestCases()
    result = unittest.TextTestRunner(verbosity=0, stream=open("out.txt", "w")).run(suite)
    print(f"{name:<19} {count} test(s), {len(result.failures)} failures")
print("if add() breaks, the crowded test reports one failure and stops")
print("the focused tests report exactly which behaviours broke, and which still work")`,
    output: `one crowded test    1 test(s), 0 failures
four focused tests  4 test(s), 0 failures
if add() breaks, the crowded test reports one failure and stops
the focused tests report exactly which behaviours broke, and which still work`,
    algorithmExplanation: "Arrange the world, act once, assert once about the result. A test with that shape tells you three things when it fails: what was set up, what was done and what was expected. The crowded version tests four behaviours in sequence, so the first failing assertion hides everything after it, and the test's name — test_cart — tells a future reader nothing about which rule was broken. One behaviour per test also keeps tests independent, which is what lets them run in any order, in parallel, and be deleted individually when a rule genuinely changes.",
    steps: [
        { line: 19, text: "Four behaviours chained into one test." },
        { line: 24, text: "If this fails, the two checks below never run." },
        { line: 31, text: "Arrange: build exactly the state the test needs." },
        { line: 32, text: "Act: the single action under test." },
        { line: 33, text: "Assert: one statement about the outcome." },
        { line: 47, text: "An edge case gets its own named test." },
    ],
    challenge: {
        title: "Split One",
        difficulty: "Beginner",
        description: "Find a test in your own code with more than three assertions and split it. How many distinct behaviours did it turn out to be testing?",
        hint: "Most crowded tests are three or four tests that were never separated."
    }
},
{
    id: 2435,
    order: 1015.035,
    title: "Fakes, Stubs and Mocks",
    category: "applications",
    tag: "Testing • Doubles",
    description: "Replace a real collaborator three different ways, and learn which one makes a test that survives refactoring.",
    concepts: ["test doubles", "fakes", "stubs", "over-mocking"],
    codeExample: `import unittest
from unittest.mock import Mock

class Notifier:
    def send(self, address, message):
        raise RuntimeError("the real notifier would call an external service")

class SignUp:
    def __init__(self, notifier, users):
        self.notifier, self.users = notifier, users

    def register(self, email):
        if email in self.users:
            return "already registered"
        self.users[email] = {"verified": False}
        self.notifier.send(email, "Welcome! Please verify your address.")
        return "registered"

class FakeNotifier:
    """A working implementation with no side effects - usually the best double."""
    def __init__(self):
        self.sent = []

    def send(self, address, message):
        self.sent.append((address, message))

class DoubleTests(unittest.TestCase):
    def test_fake_lets_you_assert_on_the_outcome(self):
        notifier = FakeNotifier()
        SignUp(notifier, {}).register("sara@example.com")
        self.assertEqual(len(notifier.sent), 1)
        self.assertIn("verify", notifier.sent[0][1])

    def test_stub_returns_a_canned_value(self):
        notifier = Mock()
        notifier.send.return_value = None
        result = SignUp(notifier, {}).register("omar@example.com")
        self.assertEqual(result, "registered")

    def test_mock_asserts_on_the_interaction(self):
        notifier = Mock()
        SignUp(notifier, {}).register("lina@example.com")
        notifier.send.assert_called_once_with("lina@example.com",
                                              "Welcome! Please verify your address.")

    def test_no_notification_for_an_existing_user(self):
        notifier = FakeNotifier()
        result = SignUp(notifier, {"sara@example.com": {}}).register("sara@example.com")
        self.assertEqual((result, notifier.sent), ("already registered", []))

suite = unittest.TestLoader().loadTestsFromTestCase(DoubleTests)
result = unittest.TextTestRunner(verbosity=0, stream=open("out.txt", "w")).run(suite)
print(f"{result.testsRun} tests, {len(result.failures)} failures")
print("the mock test breaks if the wording of the message changes;")
print("the fake test still passes, because it asserts on what matters")`,
    output: `4 tests, 0 failures
the mock test breaks if the wording of the message changes;
the fake test still passes, because it asserts on what matters`,
    algorithmExplanation: "A fake is a real working implementation with no side effects — an in-memory notifier, a dictionary repository — and it is usually the right choice, because tests assert on outcomes and survive refactoring. A stub simply returns a canned value so the code under test can proceed. A mock asserts on the interaction: that a method was called, with these arguments, once. Mocks are precise and brittle: the last test would break if the welcome message gained an exclamation mark, even though nothing users care about changed. Reach for a mock when the interaction genuinely is the behaviour, such as 'the payment is captured exactly once'.",
    steps: [
        { line: 19, text: "A real implementation that records instead of sending." },
        { line: 28, text: "Assert that a welcome was sent, not how it was phrased." },
        { line: 36, text: "A stub: just enough for the code to continue." },
        { line: 43, text: "A mock pins the exact call, wording included." },
        { line: 46, text: "The fake also proves that nothing was sent." },
        { line: 54, text: "Brittleness is the price of asserting on interactions." },
    ],
    challenge: {
        title: "Count the Mocks",
        difficulty: "Intermediate",
        description: "Find a test in your codebase with three or more mocks and ask what it actually proves. Could a fake replace two of them?",
        hint: "A test with five mocks usually tests the code's structure, not its behaviour."
    }
},
{
    id: 2436,
    order: 1015.036,
    title: "Testing Time, Randomness and Ids",
    category: "applications",
    tag: "Testing • Determinism",
    description: "Make a flaky test deterministic by injecting the clock, the random source and the id generator instead of calling them directly.",
    concepts: ["determinism", "injection", "flaky tests", "seeded randomness"],
    codeExample: `import random
import unittest
from datetime import datetime, timedelta

class Coupons:
    def __init__(self, clock, rng, ids):
        self.clock, self.rng, self.ids = clock, rng, ids

    def issue(self, discount_choices, valid_days=7):
        return {"id": self.ids(), "percent_off": self.rng.choice(discount_choices),
                "expires_at": self.clock() + timedelta(days=valid_days)}

    def is_valid(self, coupon):
        return coupon["expires_at"] > self.clock()

class CouponTests(unittest.TestCase):
    def setUp(self):
        self.now = datetime(2026, 9, 21, 12, 0)
        counter = iter(range(1, 100))
        self.coupons = Coupons(lambda: self.now, random.Random(11),
                               lambda: f"CPN-{next(counter):03d}")

    def test_ids_are_predictable_in_tests(self):
        self.assertEqual(self.coupons.issue([10])["id"], "CPN-001")
        self.assertEqual(self.coupons.issue([10])["id"], "CPN-002")

    def test_the_seeded_choice_is_stable(self):
        first = self.coupons.issue([5, 10, 20])["percent_off"]
        again = Coupons(lambda: self.now, random.Random(11), lambda: "x").issue([5, 10, 20])
        self.assertEqual(first, again["percent_off"])

    def test_a_fresh_coupon_is_valid(self):
        self.assertTrue(self.coupons.is_valid(self.coupons.issue([10])))

    def test_a_coupon_expires_after_seven_days(self):
        coupon = self.coupons.issue([10])
        self.now += timedelta(days=7, seconds=1)
        self.assertFalse(self.coupons.is_valid(coupon))

    def test_the_boundary_second_is_still_valid(self):
        coupon = self.coupons.issue([10])
        self.now += timedelta(days=7) - timedelta(seconds=1)
        self.assertTrue(self.coupons.is_valid(coupon))

suite = unittest.TestLoader().loadTestsFromTestCase(CouponTests)
result = unittest.TextTestRunner(verbosity=0, stream=open("out.txt", "w")).run(suite)
print(f"{result.testsRun} deterministic tests, {len(result.failures)} failures")
print("no sleeps, no waiting a week, and the same result on every machine")`,
    output: `5 deterministic tests, 0 failures
no sleeps, no waiting a week, and the same result on every machine`,
    algorithmExplanation: "Tests that call datetime.now, random or a UUID generator directly are tests that fail in a different timezone, at midnight, or once a month for no reason — and a suite people learn to re-run is a suite people stop trusting. Injecting these three as callables costs one constructor argument and buys complete control: the test can stand at any instant, seed the randomness so a choice is repeatable, and issue predictable ids that assertions can name. It also makes the expiry boundary testable in both directions, which is where off-by-one errors live.",
    steps: [
        { line: 6, text: "Three sources of nondeterminism, all injected." },
        { line: 20, text: "The test supplies a fixed clock, a seeded generator and a counter." },
        { line: 27, text: "The same seed produces the same choice, every run." },
        { line: 37, text: "A week passes instantly." },
        { line: 40, text: "One second before expiry: the other side of the boundary." },
    ],
    challenge: {
        title: "Hunt a Flake",
        difficulty: "Intermediate",
        description: "Find a test that uses the real clock or an unseeded random value and make it deterministic. What did you have to change in the code under test?",
        hint: "Usually one constructor argument; occasionally a module-level call that needed moving."
    }
},
{
    id: 2437,
    order: 1015.037,
    title: "Test Data Builders",
    category: "applications",
    tag: "Testing • Craft",
    description: "Replace sprawling fixtures with a builder that fills in sensible defaults, so each test states only the detail it depends on.",
    concepts: ["builders", "defaults", "intent-revealing tests", "fixture maintenance"],
    codeExample: `import unittest
from dataclasses import dataclass, replace

@dataclass(frozen=True)
class Order:
    reference: str = "ORD-1"
    customer: str = "sara@example.com"
    cents: int = 4999
    status: str = "paid"
    country: str = "IQ"
    items: int = 1

def an_order(**overrides):
    """A valid order by default; each test overrides only what it is about."""
    return replace(Order(), **overrides)

def shipping_cents(order):
    if order.status != "paid":
        raise ValueError("unpaid orders are not shipped")
    if order.cents >= 10000:
        return 0
    return 900 if order.country != "IQ" else 350

class ShippingTests(unittest.TestCase):
    def test_domestic_orders_pay_the_standard_rate(self):
        self.assertEqual(shipping_cents(an_order()), 350)

    def test_international_orders_pay_more(self):
        self.assertEqual(shipping_cents(an_order(country="TR")), 900)

    def test_large_orders_ship_free(self):
        self.assertEqual(shipping_cents(an_order(cents=12000)), 0)

    def test_large_international_orders_also_ship_free(self):
        self.assertEqual(shipping_cents(an_order(cents=12000, country="TR")), 0)

    def test_unpaid_orders_cannot_be_shipped(self):
        with self.assertRaises(ValueError):
            shipping_cents(an_order(status="pending"))

suite = unittest.TestLoader().loadTestsFromTestCase(ShippingTests)
result = unittest.TextTestRunner(verbosity=0, stream=open("out.txt", "w")).run(suite)
print(f"{result.testsRun} tests, {len(result.failures)} failures")
print("each test names only what it depends on:", an_order(country="TR"))
print("adding a field to Order breaks no test, because the builder supplies a default")`,
    output: `5 tests, 0 failures
each test names only what it depends on: Order(reference='ORD-1', customer='sara@example.com', cents=4999, status='paid', country='TR', items=1)
adding a field to Order breaks no test, because the builder supplies a default`,
    algorithmExplanation: "Fixtures rot. A dictionary with twelve keys copied into thirty tests means every new required field is a thirty-file change, and a reader cannot tell which of the twelve keys the test actually cares about. A builder inverts that: it returns a valid object by default, each test overrides the one or two fields its behaviour depends on, and the test body reads as the scenario — an order from Turkey, an unpaid order. When the model gains a field, the default covers every existing test, and the tests that genuinely care about it say so.",
    steps: [
        { line: 13, text: "One valid object, with every field defaulted." },
        { line: 28, text: "The test names the only thing that matters: the country." },
        { line: 34, text: "Two overrides where the rule combines two conditions." },
        { line: 37, text: "A status override expresses the failure scenario." },
        { line: 45, text: "The maintenance property that makes builders worth it." },
    ],
    challenge: {
        title: "Build a Graph",
        difficulty: "Intermediate",
        description: "Extend the builder so an order can be created with three line items in one call. How do you keep the default case short while allowing the complex one?",
        hint: "Give the builder a method or keyword for the nested part, defaulted to the simplest valid value."
    }
},
{
    id: 2438,
    order: 1015.038,
    title: "Testing at the Edges",
    category: "applications",
    tag: "Testing • Coverage",
    description: "Attack a function with empty input, boundaries, wrong types, unicode and enormous values — the five places bugs actually live.",
    concepts: ["boundary values", "empty input", "unicode", "adversarial thinking"],
    codeExample: `def summarise(text, limit=20):
    if not isinstance(text, str):
        raise TypeError("text must be a string")
    text = " ".join(text.split())
    if len(text) <= limit:
        return text
    return text[:limit - 1].rstrip() + "\\u2026"

cases = [
    ("empty string", ""),
    ("only whitespace", "   \\n  "),
    ("exactly at the limit", "a" * 20),
    ("one over the limit", "a" * 21),
    ("collapses inner spaces", "too    many     spaces here"),
    ("unicode letters", "café serveşî bilgilendirme"),
    ("emoji at the cut point", "hello " + "\\U0001f600" * 20),
    ("very long", "x" * 100000),
]
for label, value in cases:
    result = summarise(value)
    shown = result if len(result) <= 24 else result[:21] + "..."
    print(f"{label:<24} len={len(result):<3} {shown!r}")

for label, value in (("an integer", 42), ("None", None), ("bytes", b"bytes")):
    try:
        summarise(value)
        print(f"{label:<24} accepted (should not be)")
    except TypeError as error:
        print(f"{label:<24} rejected: {error}")`,
    output: `empty string             len=0   ''
only whitespace          len=0   ''
exactly at the limit     len=20  'aaaaaaaaaaaaaaaaaaaa'
one over the limit       len=20  'aaaaaaaaaaaaaaaaaaa…'
collapses inner spaces   len=20  'too many spaces here'
unicode letters          len=20  'café serveşî bilgil…'
emoji at the cut point   len=20  'hello 😀😀😀😀😀😀😀😀😀😀😀😀😀…'
very long                len=20  'xxxxxxxxxxxxxxxxxxx…'
an integer               rejected: text must be a string
None                     rejected: text must be a string
bytes                    rejected: text must be a string`,
    algorithmExplanation: "Bugs cluster at edges, and five of them catch most: empty or whitespace-only input, the value exactly at a boundary and one past it, the wrong type entirely, text outside ASCII, and input far larger than you imagined. Note the emoji case — slicing by character is safe in Python 3, but the same code in a language that slices by byte would cut a character in half, and a database column counted in bytes would still reject it. Write the edge cases before the happy path when the function is important; they are where the specification is actually decided.",
    steps: [
        { line: 1, text: "A truncation function, the kind that looks too simple to test." },
        { line: 5, text: "The boundary: exactly at the limit must not be truncated." },
        { line: 9, text: "Eight inputs chosen to break it, not to confirm it works." },
        { line: 12, text: "The boundary and the value one past it, both checked." },
        { line: 16, text: "Characters outside the basic plane, cut mid-string." },
        { line: 24, text: "Wrong types fail loudly rather than producing nonsense." },
    ],
    challenge: {
        title: "Find the Bug",
        difficulty: "Intermediate",
        description: "What does summarise return for a 21-character input whose 19th character is a space? Decide whether the trailing ellipsis placement is correct, and write the test that pins your decision.",
        hint: "Trimming before appending is a decision; an untested decision becomes an accident."
    }
},
{
    id: 2439,
    order: 1015.039,
    title: "From Bug Report to Regression Test",
    category: "applications",
    tag: "Testing • Process",
    description: "Turn a vague report into a failing test, fix the code, and keep the test forever so the same bug cannot return unnoticed.",
    concepts: ["reproduction", "failing test first", "regression", "root cause"],
    codeExample: `import unittest

def split_name_broken(full_name):
    first, last = full_name.split(" ")
    return {"first": first, "last": last}

def split_name(full_name):
    parts = " ".join(full_name.split()).split(" ")
    if not parts or parts == [""]:
        raise ValueError("a name is required")
    if len(parts) == 1:
        return {"first": parts[0], "last": ""}
    return {"first": parts[0], "last": " ".join(parts[1:])}

REPORT = "Users with three names or a trailing space get a 500 on the profile page."
print("report:", REPORT)
for value in ("Sara Ahmed", "Ahmed Al Rashid", "Lina ", "Omar"):
    try:
        print(f"  {value!r:<20} -> {split_name_broken(value)}")
    except ValueError as error:
        print(f"  {value!r:<20} crashes: {error}")
print("the report was half right: three-part and single names crash,")
print("while a trailing space silently produces an empty surname")

class RegressionTests(unittest.TestCase):
    def test_two_part_name_still_works(self):
        self.assertEqual(split_name("Sara Ahmed"), {"first": "Sara", "last": "Ahmed"})

    def test_three_part_name_keeps_the_rest_as_the_surname(self):
        self.assertEqual(split_name("Ahmed Al Rashid"),
                         {"first": "Ahmed", "last": "Al Rashid"})

    def test_trailing_space_is_ignored(self):
        self.assertEqual(split_name("Lina "), {"first": "Lina", "last": ""})

    def test_single_name_has_an_empty_surname(self):
        self.assertEqual(split_name("Omar"), {"first": "Omar", "last": ""})

    def test_blank_name_is_rejected(self):
        with self.assertRaises(ValueError):
            split_name("   ")

suite = unittest.TestLoader().loadTestsFromTestCase(RegressionTests)
result = unittest.TextTestRunner(verbosity=0, stream=open("out.txt", "w")).run(suite)
print(f"regression suite: {result.testsRun} tests, {len(result.failures)} failures")
print("the test came from the report, so the same bug can never return silently")`,
    output: `report: Users with three names or a trailing space get a 500 on the profile page.
  'Sara Ahmed'         -> {'first': 'Sara', 'last': 'Ahmed'}
  'Ahmed Al Rashid'    crashes: too many values to unpack (expected 2, got 3)
  'Lina '              -> {'first': 'Lina', 'last': ''}
  'Omar'               crashes: not enough values to unpack (expected 2, got 1)
the report was half right: three-part and single names crash,
while a trailing space silently produces an empty surname
regression suite: 5 tests, 0 failures
the test came from the report, so the same bug can never return silently`,
    algorithmExplanation: "The discipline is to reproduce before fixing, and reproducing usually corrects the report. Here the crash comes from three-part names and from single names, which the report never mentioned, while the trailing space produces no crash at all — just a silently empty surname, which is the worse bug. Turn each case into a failing test, then fix the code and watch them pass. That order matters: a fix without a failing test may be fixing something else, and you have no evidence either way. Keep the test with a name that describes the behaviour rather than the ticket number, and while you are there, test the neighbouring cases the report did not mention, because a report is a sample of a class of inputs, not the whole class.",
    steps: [
        { line: 3, text: "The original: it assumes exactly two parts." },
        { line: 7, text: "The fix, after the failing tests were written." },
        { line: 17, text: "Reproduce first, before changing anything." },
        { line: 22, text: "The reproduction corrects the report: one case crashes, another is quietly wrong." },
        { line: 29, text: "The reported case, now a permanent test." },
        { line: 36, text: "A neighbouring case the report never mentioned." },
        { line: 39, text: "The fix's own edge case gets a test too." },
    ],
    challenge: {
        title: "Write the Note",
        difficulty: "Intermediate",
        description: "Add a one-line comment above the fix explaining why, not what. Then decide whether the same class of bug exists anywhere else in the codebase.",
        hint: "One report usually represents a pattern: search for other split(' ') calls."
    }
},
{
    id: 2440,
    order: 1015.04,
    title: "Coverage, Speed and Trust",
    category: "applications",
    tag: "Testing • Judgement",
    description: "See a function reach 100% line coverage while its actual bug goes undetected, and learn what coverage and suite speed really tell you.",
    concepts: ["line coverage", "branch coverage", "false confidence", "suite speed"],
    codeExample: `def grade(score):
    if score >= 90:
        return "A"
    if score >= 80:
        return "B"
    if score >= 50:
        return "C"
    return "F"

weak = [95, 85, 60, 10]
print("weak suite inputs:", weak, "->", [grade(s) for s in weak])
print("every line of grade() runs, so line coverage reports 100%")

boundaries = [89, 90, 79, 80, 49, 50]
print("boundary inputs: ", boundaries, "->", [grade(s) for s in boundaries])
print("only these would catch a >= written as >")

def grade_with_bug(score):
    if score > 90:                       # the bug: 90 should be an A
        return "A"
    if score >= 80:
        return "B"
    if score >= 50:
        return "C"
    return "F"

print("weak suite against the buggy version:  ",
      [grade_with_bug(s) for s in weak], "<- identical, bug undetected")
print("boundary suite against the buggy version:",
      [grade_with_bug(s) for s in boundaries], "<- 90 returns B, caught")

suite_times = {"unit (fake dependencies)": 0.4, "integration (real database)": 12.0,
               "end-to-end (browser)": 180.0}
total = sum(suite_times.values())
for name, seconds in suite_times.items():
    print(f"  {name:<28} {seconds:>6.1f}s  {seconds / total:>5.0%} of the wall clock")
print("a suite slower than a coffee break stops being run before every commit")`,
    output: `weak suite inputs: [95, 85, 60, 10] -> ['A', 'B', 'C', 'F']
every line of grade() runs, so line coverage reports 100%
boundary inputs:  [89, 90, 79, 80, 49, 50] -> ['B', 'A', 'C', 'B', 'F', 'C']
only these would catch a >= written as >
weak suite against the buggy version:   ['A', 'B', 'C', 'F'] <- identical, bug undetected
boundary suite against the buggy version: ['B', 'B', 'C', 'B', 'F', 'C'] <- 90 returns B, caught
  unit (fake dependencies)        0.4s     0% of the wall clock
  integration (real database)    12.0s     6% of the wall clock
  end-to-end (browser)          180.0s    94% of the wall clock
a suite slower than a coffee break stops being run before every commit`,
    algorithmExplanation: "Coverage measures which lines ran, not whether anything was checked. The weak suite executes every line and every branch of grade(), reports full coverage, and passes against a version with an off-by-one bug. Coverage is useful in one direction only: uncovered lines are definitely untested, while covered lines are merely visited. Speed matters for a related reason — a suite people avoid running is a suite that catches nothing. Keep the fast tests fast and plentiful, keep the slow ones few and meaningful, and judge the suite by the bugs it catches rather than by a percentage.",
    steps: [
        { line: 1, text: "Four branches, three boundaries." },
        { line: 10, text: "Inputs comfortably inside each branch." },
        { line: 14, text: "Each threshold and the value just below it." },
        { line: 18, text: "One comparison changed: the classic off-by-one." },
        { line: 27, text: "Identical results: full coverage, undetected bug." },
        { line: 29, text: "The boundary at 90 exposes it immediately." },
        { line: 32, text: "Where the time goes, and why the shape of a suite matters." },
    ],
    challenge: {
        title: "Mutate the Code",
        difficulty: "Advanced",
        description: "Change one operator or constant in a function you maintain and run the tests. If they still pass, you have found a gap — write the test that closes it.",
        hint: "That is mutation testing by hand, and it measures what coverage cannot."
    }
},
/* ── end of ap_05_testing ── */

/* ── expansion: ap_04_reliability ───────────────────────────────────────────
   Reliability and Operations: timeouts, retries, breakers, degradation, jobs, metrics and rollout.
   Placed after lesson #1065 by `order`; ids 2441–2450. Output recorded from a real run. */
{
    id: 2441,
    order: 1065.001,
    title: "Timeouts Everywhere",
    category: "applications",
    tag: "Reliability • Failure",
    description: "See how one slow dependency without a timeout consumes every worker, and how a deadline budget stops a request hanging forever.",
    concepts: ["timeouts", "resource exhaustion", "deadline budget", "fail fast"],
    codeExample: `class Dependency:
    def __init__(self, name, seconds):
        self.name, self.seconds = name, seconds

def call(dependency, timeout):
    """Simulated call: returns the time spent, or raises if it exceeds the timeout."""
    if dependency.seconds > timeout:
        raise TimeoutError(f"{dependency.name} exceeded {timeout:.1f}s")
    return dependency.seconds

WORKERS = 8
slow = Dependency("payments", 30.0)
print("no timeout: every worker waits 30s for the same dependency")
print(f"  {WORKERS} workers x 30s = the whole service is unavailable, "
      f"including pages that never call payments")

budget = 2.0
for dependency in (Dependency("profile", 0.4), Dependency("catalogue", 0.9), slow):
    try:
        spent = call(dependency, budget)
        budget -= spent
        print(f"  {dependency.name:<10} ok in {spent:.1f}s, {budget:.1f}s of budget left")
    except TimeoutError as error:
        print(f"  {dependency.name:<10} gave up: {error}")
        break

print("a request with a 2s budget fails in 2s instead of blocking a worker for 30s")
print("every network call needs a timeout: HTTP, database, cache, DNS and queue reads")`,
    output: `no timeout: every worker waits 30s for the same dependency
  8 workers x 30s = the whole service is unavailable, including pages that never call payments
  profile    ok in 0.4s, 1.6s of budget left
  catalogue  ok in 0.9s, 0.7s of budget left
  payments   gave up: payments exceeded 0.7s
a request with a 2s budget fails in 2s instead of blocking a worker for 30s
every network call needs a timeout: HTTP, database, cache, DNS and queue reads`,
    algorithmExplanation: "A call without a timeout waits forever, and forever is longer than your patience, your load balancer's patience and your users'. The damage is not the one slow page: each waiting request holds a worker, a connection and memory, so a single slow dependency drains the pool and takes down endpoints that never touch it. Give every outbound call a timeout, and give the whole request a budget that each call spends from, so the caller's deadline is respected rather than being the sum of everything that might happen.",
    steps: [
        { line: 5, text: "A call either returns within its timeout or raises." },
        { line: 13, text: "The failure mode that takes out unrelated pages." },
        { line: 17, text: "One deadline for the whole request, not per call." },
        { line: 21, text: "Each call spends from the remaining budget." },
        { line: 23, text: "The request fails fast rather than holding resources." },
        { line: 28, text: "The checklist: nothing that crosses a network is exempt." },
    ],
    challenge: {
        title: "Pick the Numbers",
        difficulty: "Intermediate",
        description: "Choose timeouts for a page that calls a cache, a database and a payment provider, given a 3s budget for the page. Which one gets the most, and what happens when it is exceeded?",
        hint: "Fast dependencies get tight timeouts; the slow one gets the remainder and a fallback."
    }
},
{
    id: 2442,
    order: 1065.002,
    title: "Retries, Backoff and Jitter",
    category: "applications",
    tag: "Reliability • Failure",
    description: "Retry only what is worth retrying, space the attempts exponentially, and add jitter so a thousand clients do not retry in unison.",
    concepts: ["retry", "exponential backoff", "jitter", "retry budget"],
    codeExample: `import random

RETRYABLE = {408, 425, 429, 500, 502, 503, 504}

class Flaky:
    def __init__(self, failures, status=503):
        self.remaining, self.status, self.calls = failures, status, 0

    def __call__(self):
        self.calls += 1
        if self.remaining > 0:
            self.remaining -= 1
            return self.status
        return 200

def with_retries(operation, attempts=5, base=0.2, rng=random.Random(4)):
    delays = []
    for attempt in range(attempts):
        status = operation()
        if status not in RETRYABLE:
            return status, delays
        if attempt == attempts - 1:
            break
        window = base * (2 ** attempt)
        delays.append(round(rng.uniform(0, window), 3))
    return status, delays

status, delays = with_retries(Flaky(3))
print(f"3 transient failures then success: status {status} after delays {delays}")

status, delays = with_retries(Flaky(9))
print(f"never recovers: status {status}, gave up after {len(delays)} waits")

status, delays = with_retries(Flaky(9, status=400))
print(f"a 400 is the caller's fault: status {status}, retries {len(delays)}")

fixed = [0.2 * (2 ** attempt) for attempt in range(4)]
print("without jitter every client waits:", fixed)
print("with jitter they spread across the window, so the recovering service is not hit at once")`,
    output: `3 transient failures then success: status 200 after delays [0.047, 0.041, 0.317]
never recovers: status 503, gave up after 4 waits
a 400 is the caller's fault: status 400, retries 0
without jitter every client waits: [0.2, 0.4, 0.8, 1.6]
with jitter they spread across the window, so the recovering service is not hit at once`,
    algorithmExplanation: "Retries turn a brief failure into an invisible one — and a permanent failure into a self-inflicted denial of service. Three rules keep them safe. Retry only transient statuses: a 503 may succeed next time, a 400 never will. Back off exponentially, because a service that is struggling needs less traffic, not the same traffic faster. And randomise the wait, because synchronised clients retrying at exactly 200ms, 400ms and 800ms arrive as a wave that knocks the service over again. Cap the attempts, and remember that every retry needs the idempotency guarantees from the API module.",
    steps: [
        { line: 3, text: "The statuses where another attempt can plausibly succeed." },
        { line: 16, text: "A bounded number of attempts, never an infinite loop." },
        { line: 20, text: "A permanent failure returns immediately." },
        { line: 24, text: "Exponential backoff: each wait doubles." },
        { line: 25, text: "Full jitter: a random point inside the window." },
        { line: 38, text: "Identical waits become a synchronised retry storm." },
    ],
    challenge: {
        title: "Respect Retry-After",
        difficulty: "Intermediate",
        description: "When the response carries a Retry-After header, use it instead of your own backoff. Why does the server know better, and what should you do if the value is enormous?",
        hint: "Honour it up to a limit, then fail and let the caller decide."
    }
},
{
    id: 2443,
    order: 1065.003,
    title: "The Circuit Breaker",
    category: "applications",
    tag: "Reliability • Failure",
    description: "Stop hammering a dependency that is clearly down: open the circuit after repeated failures, probe carefully, and close it when the probe succeeds.",
    concepts: ["circuit breaker", "states", "fast failure", "half-open probe"],
    codeExample: `class CircuitBreaker:
    def __init__(self, clock, threshold=3, cool_off=5.0):
        self.clock, self.threshold, self.cool_off = clock, threshold, cool_off
        self.failures, self.state, self.opened_at = 0, "closed", None

    def call(self, operation):
        if self.state == "open":
            if self.clock[0] - self.opened_at < self.cool_off:
                raise RuntimeError("circuit open: failing fast without calling")
            self.state = "half-open"
        try:
            result = operation()
        except Exception:
            self.failures += 1
            if self.state == "half-open" or self.failures >= self.threshold:
                self.state, self.opened_at = "open", self.clock[0]
            raise
        self.failures, self.state = 0, "closed"
        return result

clock = [0.0]
breaker = CircuitBreaker(clock)
calls = {"count": 0}

def broken():
    calls["count"] += 1
    raise ConnectionError("dependency unavailable")

for attempt in range(6):
    try:
        breaker.call(broken)
        print(f"attempt {attempt}: ok")
    except Exception as error:
        print(f"attempt {attempt}: {type(error).__name__} state={breaker.state}")
print(f"the dependency was actually called {calls['count']} times out of 6 attempts")

clock[0] = 6.0
print("after the cool-off, one probe is allowed")
try:
    breaker.call(lambda: "recovered")
except Exception as error:
    print("probe failed:", error)
print("state now:", breaker.state, "| result:", breaker.call(lambda: "recovered"))`,
    output: `attempt 0: ConnectionError state=closed
attempt 1: ConnectionError state=closed
attempt 2: ConnectionError state=open
attempt 3: RuntimeError state=open
attempt 4: RuntimeError state=open
attempt 5: RuntimeError state=open
the dependency was actually called 3 times out of 6 attempts
after the cool-off, one probe is allowed
state now: closed | result: recovered`,
    algorithmExplanation: "When a dependency is down, retrying makes everything worse: your workers block, its recovery is delayed by the load, and users wait for a failure you already know is coming. A circuit breaker counts failures and, past a threshold, opens — every call fails instantly without touching the network. After a cool-off it allows a single probe: success closes the circuit, failure reopens it for another cool-off. The state names matter in reviews and dashboards, and the breaker pairs with a fallback, because failing fast is only an improvement if something useful happens instead.",
    steps: [
        { line: 7, text: "While open, fail immediately without calling." },
        { line: 10, text: "After the cool-off, exactly one probe is allowed through." },
        { line: 15, text: "Three failures, or one failed probe, open the circuit." },
        { line: 18, text: "A success resets the count and closes the circuit." },
        { line: 35, text: "Six attempts, three real calls: the rest failed fast." },
        { line: 37, text: "Time passes and the breaker allows a probe." },
    ],
    challenge: {
        title: "Per Dependency",
        difficulty: "Advanced",
        description: "Should one breaker cover a whole service or one per endpoint? Argue both, then decide what you would do for a payment provider with a fast status endpoint and a slow charge endpoint.",
        hint: "Shared breakers react faster; separate ones avoid punishing a healthy endpoint."
    }
},
{
    id: 2444,
    order: 1065.004,
    title: "Graceful Degradation",
    category: "applications",
    tag: "Reliability • Design",
    description: "Decide in advance which features may fail without taking the page down, and return a usable response with the missing part clearly marked.",
    concepts: ["fallbacks", "core versus optional", "partial responses", "stale data"],
    codeExample: `class Unavailable(Exception):
    pass

CACHE = {"recommendations": ["last week's popular items"]}

def product(_id):
    return {"id": _id, "title": "Wireless keyboard", "price_cents": 4999}

def reviews(_id):
    raise Unavailable("review service timed out")

def recommendations(_id):
    raise Unavailable("recommendation service is down")

def stock(_id):
    return {"in_stock": True, "warehouse": "Erbil"}

def build_page(product_id):
    page, degraded = {}, []
    page["product"] = product(product_id)          # core: no fallback, the page needs it
    page["stock"] = stock(product_id)              # core
    try:
        page["reviews"] = reviews(product_id)
    except Unavailable:
        page["reviews"] = []
        degraded.append("reviews hidden")
    try:
        page["recommendations"] = recommendations(product_id)
    except Unavailable:
        page["recommendations"] = CACHE["recommendations"]
        degraded.append("recommendations served from cache")
    page["degraded"] = degraded
    return page

page = build_page(7)
print("title:          ", page["product"]["title"])
print("stock:          ", page["stock"])
print("reviews:        ", page["reviews"])
print("recommendations:", page["recommendations"])
print("degraded:       ", page["degraded"])
print("the customer can still buy the keyboard, which is what the page is for")`,
    output: `title:           Wireless keyboard
stock:           {'in_stock': True, 'warehouse': 'Erbil'}
reviews:         []
recommendations: ["last week's popular items"]
degraded:        ['reviews hidden', 'recommendations served from cache']
the customer can still buy the keyboard, which is what the page is for`,
    algorithmExplanation: "Not every dependency deserves to take the page down. Sort them before an incident, not during: the product and its stock are core, because a page without them is meaningless, while reviews and recommendations are enhancements that can be hidden or served stale. Mark what was degraded in the response so monitoring can count it and the user is not quietly misled — an empty reviews section that says nothing is a bug report waiting to happen. The rule is that a partial answer beats an error page whenever the partial answer still lets the user finish.",
    steps: [
        { line: 20, text: "Core data: failure here is a real failure." },
        { line: 23, text: "An optional section, attempted but not required." },
        { line: 26, text: "The section is dropped and the degradation recorded." },
        { line: 30, text: "A stale cached value beats no page at all." },
        { line: 32, text: "The response says what was missing, for monitoring and for the user." },
        { line: 40, text: "Two failures, and the page still works." },
    ],
    challenge: {
        title: "Draw the Line",
        difficulty: "Intermediate",
        description: "Classify these as core or optional for a checkout page: price, stock, delivery estimate, loyalty points, fraud check. Which classification would you argue about, and why?",
        hint: "A fraud check that fails open is a business decision, not an engineering one."
    }
},
{
    id: 2445,
    order: 1065.005,
    title: "At-Least-Once Delivery",
    category: "applications",
    tag: "Reliability • Messaging",
    description: "Process a queue where messages can arrive twice, make the worker idempotent, and use an outbox so a database write and a message never disagree.",
    concepts: ["at-least-once", "deduplication", "outbox pattern", "consistency"],
    codeExample: `import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE orders (id INTEGER PRIMARY KEY, email TEXT NOT NULL);
CREATE TABLE outbox (id INTEGER PRIMARY KEY, order_id INTEGER, sent INTEGER DEFAULT 0);
CREATE TABLE processed (message_id TEXT PRIMARY KEY);
""")

def place_order(order_id, email):
    with db:                       # the row and the message commit together, or neither does
        db.execute("INSERT INTO orders VALUES (?, ?)", (order_id, email))
        db.execute("INSERT INTO outbox (order_id) VALUES (?)", (order_id,))

place_order(1, "sara@example.com")
place_order(2, "omar@example.com")
print("orders:", db.execute("SELECT COUNT(*) FROM orders").fetchone()[0],
      "| outbox:", db.execute("SELECT COUNT(*) FROM outbox WHERE sent = 0").fetchone()[0])

sent_emails = []

def handle(message_id, order_id):
    if db.execute("SELECT 1 FROM processed WHERE message_id = ?", (message_id,)).fetchone():
        return "duplicate ignored"
    email = db.execute("SELECT email FROM orders WHERE id = ?", (order_id,)).fetchone()[0]
    sent_emails.append(email)
    with db:
        db.execute("INSERT INTO processed VALUES (?)", (message_id,))
    return "sent"

deliveries = [("msg-1", 1), ("msg-1", 1), ("msg-2", 2), ("msg-2", 2), ("msg-2", 2)]
for message_id, order_id in deliveries:
    print(f"{message_id} for order {order_id}: {handle(message_id, order_id)}")
print("emails actually sent:", sent_emails)
print("5 deliveries, 2 emails: the worker is idempotent, so redelivery is harmless")`,
    output: `orders: 2 | outbox: 2
msg-1 for order 1: sent
msg-1 for order 1: duplicate ignored
msg-2 for order 2: sent
msg-2 for order 2: duplicate ignored
msg-2 for order 2: duplicate ignored
emails actually sent: ['sara@example.com', 'omar@example.com']
5 deliveries, 2 emails: the worker is idempotent, so redelivery is harmless`,
    algorithmExplanation: "Queues promise at-least-once delivery, which means duplicates are normal rather than exceptional: a worker that crashes after acting but before acknowledging will see the message again. The defence is an idempotent worker that records the message id it has processed and ignores a repeat. The outbox solves the other half of the problem. Writing the order to the database and publishing a message are two systems, so one can succeed while the other fails; writing both rows in one transaction and publishing from the outbox afterwards means the message is never lost and never sent for an order that did not commit.",
    steps: [
        { line: 11, text: "The outbox row is written in the same transaction as the order." },
        { line: 22, text: "The worker's first act is to check whether it has seen this message." },
        { line: 24, text: "A repeat is ignored rather than acted on twice." },
        { line: 28, text: "Recording the id is what makes the worker idempotent." },
        { line: 31, text: "The queue redelivers, as queues do." },
        { line: 34, text: "Two emails for two orders, whatever the queue does." },
    ],
    challenge: {
        title: "Poison Messages",
        difficulty: "Advanced",
        description: "What should happen to a message that fails every time? Implement an attempt counter and a dead-letter table, and say who looks at it.",
        hint: "A message retried forever blocks the queue; a dead-letter table turns it into a bug report."
    }
},
{
    id: 2446,
    order: 1065.006,
    title: "Health Checks",
    category: "applications",
    tag: "Reliability • Operations",
    description: "Separate liveness from readiness, keep the checks cheap, and make sure a failing dependency does not make the whole fleet look dead.",
    concepts: ["liveness", "readiness", "dependency checks", "restart loops"],
    codeExample: `STATE = {"database": True, "cache": False, "payments": True, "started": True, "draining": False}

def liveness():
    """Am I alive? If this fails, restarting me is the right response."""
    return (200, {"status": "alive"}) if STATE["started"] else (500, {"status": "dead"})

def readiness():
    """Should traffic be sent to me? Dependencies count here, but only the essential ones."""
    if STATE["draining"]:
        return 503, {"status": "draining"}
    essential = {"database": STATE["database"]}
    optional = {"cache": STATE["cache"], "payments": STATE["payments"]}
    if not all(essential.values()):
        return 503, {"status": "not ready", "failing": [k for k, ok in essential.items() if not ok]}
    return 200, {"status": "ready", "degraded": [k for k, ok in optional.items() if not ok]}

for label in ("normal operation",):
    print(f"{label}: live={liveness()} ready={readiness()}")

STATE["database"] = False
print("database down:  ready =", readiness())
STATE["database"], STATE["draining"] = True, True
print("draining:       ready =", readiness(), "<- finish in-flight work, take no new traffic")
STATE["draining"] = False
print("recovered:      ready =", readiness())
print("liveness never checks dependencies, or a database outage restarts every instance at once")`,
    output: `normal operation: live=(200, {'status': 'alive'}) ready=(200, {'status': 'ready', 'degraded': ['cache']})
database down:  ready = (503, {'status': 'not ready', 'failing': ['database']})
draining:       ready = (503, {'status': 'draining'}) <- finish in-flight work, take no new traffic
recovered:      ready = (200, {'status': 'ready', 'degraded': ['cache']})
liveness never checks dependencies, or a database outage restarts every instance at once`,
    algorithmExplanation: "Two checks answer two different questions. Liveness asks whether the process is functioning, and a failure means a restart will help — so it must never test a dependency, because a database outage that fails liveness restarts the entire fleet and turns an outage into a crisis. Readiness asks whether this instance should receive traffic, so it may check essential dependencies and must report draining during a deploy, letting in-flight requests finish. Keep both cheap and cached for a second or two: a health endpoint that runs a heavy query becomes its own source of load.",
    steps: [
        { line: 3, text: "Process-level only: no network calls, no dependencies." },
        { line: 7, text: "Whether this instance should receive traffic right now." },
        { line: 9, text: "During a deploy, stop taking new work before shutting down." },
        { line: 11, text: "Only dependencies the instance genuinely cannot serve without." },
        { line: 20, text: "An essential dependency fails: not ready, but still alive." },
        { line: 26, text: "The rule that prevents a restart storm." },
    ],
    challenge: {
        title: "Cache the Check",
        difficulty: "Intermediate",
        description: "Add a one-second cache to readiness and explain what a load balancer polling every instance twice a second would otherwise cost your database.",
        hint: "Multiply the poll rate by the fleet size before deciding what a health check may do."
    }
},
{
    id: 2447,
    order: 1065.007,
    title: "Metrics That Answer Questions",
    category: "applications",
    tag: "Reliability • Observability",
    description: "Record counters and latency percentiles rather than averages, and see why the mean hides the experience that makes people complain.",
    concepts: ["counters", "percentiles", "labels", "error rate"],
    codeExample: `from collections import Counter

class Metrics:
    def __init__(self):
        self.counters = Counter()
        self.latencies = {}

    def count(self, name, **labels):
        key = name + "".join(f"|{k}={v}" for k, v in sorted(labels.items()))
        self.counters[key] += 1

    def observe(self, name, milliseconds):
        self.latencies.setdefault(name, []).append(milliseconds)

    def percentile(self, name, fraction):
        values = sorted(self.latencies[name])
        return values[min(int(fraction * len(values)), len(values) - 1)]

metrics = Metrics()
samples = [12, 14, 11, 13, 15, 12, 14, 13, 12, 16] * 9 + [850, 1900, 2400, 3100, 4200,
                                                          1200, 980, 1500, 2700, 3300]
for milliseconds in samples:
    metrics.observe("checkout", milliseconds)
    metrics.count("requests_total", route="/checkout",
                  status=500 if milliseconds > 2000 else 200)

average = sum(samples) / len(samples)
print(f"requests: {len(samples)}")
print(f"mean latency      {average:>7.1f}ms  <- looks acceptable")
print(f"p50 latency       {metrics.percentile('checkout', 0.50):>7}ms")
print(f"p95 latency       {metrics.percentile('checkout', 0.95):>7}ms")
p99 = metrics.percentile("checkout", 0.99)
print(f"p99 latency       {p99:>7}ms  <- what complaints feel like")
errors = sum(v for k, v in metrics.counters.items() if "status=500" in k)
print(f"error rate        {errors / len(samples):>7.1%}")
print("counters answer 'how often'; percentiles answer 'how bad for the unlucky'")`,
    output: `requests: 100
mean latency        233.2ms  <- looks acceptable
p50 latency            13ms
p95 latency          2400ms
p99 latency          4200ms  <- what complaints feel like
error rate           5.0%
counters answer 'how often'; percentiles answer 'how bad for the unlucky'`,
    algorithmExplanation: "Averages hide exactly the users who are suffering. Here the mean latency looks fine while one request in twenty takes over a second and one in a hundred takes seconds — and those are the people who write in. Percentiles expose that tail, which is why service level objectives are written as 'p95 under 300ms' rather than 'average under 300ms'. Counters answer how often something happens and must carry labels such as route and status so the rate of failures can be computed per endpoint. Three signals cover most incidents: request rate, error rate and latency percentiles.",
    steps: [
        { line: 8, text: "Counters carry labels, so rates can be computed per route and status." },
        { line: 15, text: "Sort the observations and read the position." },
        { line: 20, text: "Ninety fast requests and ten slow ones." },
        { line: 29, text: "The average is dragged up but still looks survivable." },
        { line: 32, text: "The tail the average was hiding." },
        { line: 34, text: "Labelled counters make an error rate a one-line query." },
    ],
    challenge: {
        title: "Write an SLO",
        difficulty: "Advanced",
        description: "Write a service level objective for this endpoint using p95 and error rate, then say what you would do when a week's error budget is half spent by Tuesday.",
        hint: "An error budget turns reliability into a spending decision instead of an argument."
    }
},
{
    id: 2448,
    order: 1065.008,
    title: "Background Jobs",
    category: "applications",
    tag: "Reliability • Operations",
    description: "Move slow work out of the request, give every job a retry policy and a visible state, and keep the scheduler from running two copies at once.",
    concepts: ["background work", "job states", "scheduling", "locking"],
    codeExample: `from collections import Counter

class JobQueue:
    def __init__(self, max_attempts=3):
        self.jobs, self.next_id, self.max_attempts = {}, 1, max_attempts

    def enqueue(self, kind, payload):
        self.jobs[self.next_id] = {"id": self.next_id, "kind": kind, "payload": payload,
                                   "state": "queued", "attempts": 0, "error": None}
        self.next_id += 1
        return self.next_id - 1

    def run(self, handlers):
        for job in self.jobs.values():
            if job["state"] not in ("queued", "failed"):
                continue
            job["state"], job["attempts"] = "running", job["attempts"] + 1
            try:
                handlers[job["kind"]](job["payload"])
                job["state"] = "done"
            except Exception as error:
                job["error"] = str(error)
                job["state"] = "dead" if job["attempts"] >= self.max_attempts else "failed"

sent = []
def send_email(payload):
    sent.append(payload["to"])

def render_report(payload):
    raise RuntimeError("report template missing")

queue = JobQueue()
queue.enqueue("email", {"to": "sara@example.com"})
queue.enqueue("email", {"to": "omar@example.com"})
queue.enqueue("report", {"month": "2026-09"})

handlers = {"email": send_email, "report": render_report}
for sweep in range(1, 4):
    queue.run(handlers)
    states = Counter(job["state"] for job in queue.jobs.values())
    print(f"sweep {sweep}: {dict(states)}")

print("emails sent:", sent)
dead = [job for job in queue.jobs.values() if job["state"] == "dead"]
print("dead letters:", [(job["kind"], job["error"], job["attempts"]) for job in dead])
print("the user's request returned immediately; the failure is visible, not silent")`,
    output: `sweep 1: {'done': 2, 'failed': 1}
sweep 2: {'done': 2, 'failed': 1}
sweep 3: {'done': 2, 'dead': 1}
emails sent: ['sara@example.com', 'omar@example.com']
dead letters: [('report', 'report template missing', 3)]
the user's request returned immediately; the failure is visible, not silent`,
    algorithmExplanation: "Anything slow or failure-prone — sending mail, rendering a report, calling a third party — belongs outside the request, so the user gets an answer immediately and a failure does not lose their work. A job needs four things to be operable: a persisted state, an attempt count, a bounded retry policy and a terminal 'dead' state that a human can inspect. Without the last one, a job either retries forever or disappears. Add a lock or a single scheduler instance, because two workers picking up the same job is the same duplicate-processing problem queues have.",
    steps: [
        { line: 7, text: "The request stores a job and returns; the work happens later." },
        { line: 15, text: "Only new and retryable jobs are picked up." },
        { line: 23, text: "Bounded retries, then a terminal state." },
        { line: 38, text: "Three sweeps: the failing job retries and then dies." },
        { line: 44, text: "Dead jobs keep their error and attempt count." },
        { line: 46, text: "The point of moving the work out of the request." },
    ],
    challenge: {
        title: "Schedule It",
        difficulty: "Intermediate",
        description: "Add a run_at timestamp so a job can be delayed, and a lock so two workers cannot claim the same job. Which database feature gives you that lock cheaply?",
        hint: "An UPDATE ... WHERE state = 'queued' that checks rowcount claims a job atomically."
    }
},
{
    id: 2449,
    order: 1065.009,
    title: "Feature Flags and Safe Rollout",
    category: "applications",
    tag: "Reliability • Delivery",
    description: "Separate deploying code from releasing a feature: roll out to a percentage of users deterministically, and turn it off without another deployment.",
    concepts: ["feature flags", "percentage rollout", "kill switch", "consistent bucketing"],
    codeExample: `import hashlib

FLAGS = {
    "new_checkout": {"enabled": True, "percentage": 25, "allow": {"sara"}, "deny": set()},
    "beta_search": {"enabled": True, "percentage": 100, "allow": set(), "deny": {"omar"}},
    "risky_import": {"enabled": False, "percentage": 100, "allow": set(), "deny": set()},
}

def bucket(flag_name, user):
    digest = hashlib.sha256(f"{flag_name}:{user}".encode()).hexdigest()
    return int(digest[:8], 16) % 100

def is_on(flag_name, user):
    flag = FLAGS[flag_name]
    if not flag["enabled"]:
        return False
    if user in flag["deny"]:
        return False
    if user in flag["allow"]:
        return True
    return bucket(flag_name, user) < flag["percentage"]

users = [f"user{i:03d}" for i in range(200)] + ["sara", "omar"]
for flag_name in FLAGS:
    on = [user for user in users if is_on(flag_name, user)]
    print(f"{flag_name:<13} on for {len(on):>3}/{len(users)} users, e.g. {on[:3]}")

print("sara is always in new_checkout:", is_on("new_checkout", "sara"))
print("omar is never in beta_search:  ", is_on("beta_search", "omar"))
repeat = [is_on("new_checkout", "user007") for _ in range(3)]
print("bucketing is stable for a user:", repeat)
FLAGS["new_checkout"]["enabled"] = False
print("kill switch, no deployment:    ", is_on("new_checkout", "sara"))`,
    output: `new_checkout  on for  60/202 users, e.g. ['user003', 'user007', 'user008']
beta_search   on for 201/202 users, e.g. ['user000', 'user001', 'user002']
risky_import  on for   0/202 users, e.g. []
sara is always in new_checkout: True
omar is never in beta_search:   False
bucketing is stable for a user: [True, True, True]
kill switch, no deployment:     False`,
    algorithmExplanation: "Deploying code and releasing a feature are different events, and separating them is what makes frequent deployment safe. A flag lets the new path ship dark, open to 1% of users, then 25%, and switch off in seconds if the error rate moves — no rebuild, no rollback, no waiting for a pipeline. Bucketing must be deterministic, hashing the flag name with the user id, so a user does not flip between old and new on every request, and hashing the flag name too means the same 25% is not chosen for every experiment. Delete flags once a feature is permanent, or the code becomes a maze of dead branches.",
    steps: [
        { line: 9, text: "Hashing flag and user gives a stable bucket per user." },
        { line: 17, text: "Explicit lists override the percentage, for support and testing." },
        { line: 21, text: "A percentage rollout, evaluated with no coordination." },
        { line: 24, text: "Three flags: a partial rollout, a full one with an exception, and one off." },
        { line: 30, text: "The same user gets the same answer every time." },
        { line: 32, text: "The kill switch: off for everyone, immediately." },
    ],
    challenge: {
        title: "Plan the Rollout",
        difficulty: "Intermediate",
        description: "Write the rollout plan for a payment change: which metrics you watch at 1%, 10% and 50%, and the condition that triggers the kill switch.",
        hint: "Decide the abort condition before you start, when you are not under pressure."
    }
},
{
    id: 2450,
    order: 1065.01,
    title: "Capstone: A Resilient Client",
    category: "applications",
    tag: "Reliability • Project",
    description: "Combine timeouts, bounded retries with jitter, a circuit breaker, a fallback and metrics into one client, and watch it survive a dependency that fails and recovers.",
    concepts: ["composition", "resilience", "fallbacks", "observability"],
    codeExample: `import random
from collections import Counter

class Dependency:
    """Fails for a while, then recovers."""
    def __init__(self, clock, down_until=6.0, latency=0.2, slow_after=3.0):
        self.clock, self.down_until = clock, down_until
        self.latency, self.slow_after = latency, slow_after
        self.calls = 0

    def fetch(self, timeout):
        self.calls += 1
        if self.clock[0] < self.slow_after:
            raise TimeoutError(f"exceeded {timeout}s")
        if self.clock[0] < self.down_until:
            raise ConnectionError("upstream 503")
        return {"price_cents": 4999}

class ResilientClient:
    def __init__(self, dependency, clock, metrics, rng=random.Random(7)):
        self.dependency, self.clock, self.metrics, self.rng = dependency, clock, metrics, rng
        self.failures, self.state, self.opened_at = 0, "closed", 0.0
        self.cached = {"price_cents": 4799, "stale": True}

    def _circuit_allows(self):
        if self.state != "open":
            return True
        if self.clock[0] - self.opened_at >= 4.0:
            self.state = "half-open"
            return True
        self.metrics["short_circuited"] += 1
        return False

    def price(self, timeout=0.5, attempts=3):
        if not self._circuit_allows():
            return self.cached, "fallback (circuit open)"
        for attempt in range(attempts):
            try:
                result = self.dependency.fetch(timeout)
            except (TimeoutError, ConnectionError) as error:
                self.metrics[type(error).__name__] += 1
                self.failures += 1
                if self.state == "half-open" or self.failures >= 3:
                    self.state, self.opened_at = "open", self.clock[0]
                    break
                self.clock[0] += round(self.rng.uniform(0, 0.1 * 2 ** attempt), 3)
                continue
            self.metrics["success"] += 1
            self.failures, self.state = 0, "closed"
            return result, "live"
        return self.cached, "fallback (after failures)"

clock = [0.0]
metrics = Counter()
client = ResilientClient(Dependency(clock), clock, metrics)

for moment in (0.0, 2.0, 5.0, 9.0, 12.0):
    clock[0] = moment
    value, source = client.price()
    print(f"t={moment:>4.1f}s  circuit={client.state:<9} {source:<24} {value}")

print("metrics:", dict(metrics))
print(f"the dependency was called {client.dependency.calls} times; "
      f"every request still returned a price")`,
    output: `t= 0.0s  circuit=open      fallback (after failures) {'price_cents': 4799, 'stale': True}
t= 2.0s  circuit=open      fallback (circuit open)  {'price_cents': 4799, 'stale': True}
t= 5.0s  circuit=open      fallback (after failures) {'price_cents': 4799, 'stale': True}
t= 9.0s  circuit=closed    live                     {'price_cents': 4999}
t=12.0s  circuit=closed    live                     {'price_cents': 4999}
metrics: {'TimeoutError': 3, 'short_circuited': 1, 'ConnectionError': 1, 'success': 2}
the dependency was called 6 times; every request still returned a price`,
    algorithmExplanation: "A resilient client is not one technique but a stack of them, each covering the previous one's failure mode. The timeout bounds how long a call may take. Bounded retries with jitter absorb a brief failure without becoming a stampede. The circuit breaker stops calling a dependency that is clearly down, so failures cost nothing. The cached fallback means every caller still gets a usable answer, marked stale rather than silently wrong. And the metrics make all of it visible, which is the difference between a system that degrades gracefully and one that degrades invisibly.",
    steps: [
        { line: 4, text: "A dependency that times out, then errors, then recovers." },
        { line: 25, text: "Open circuits fail fast and count the saved calls." },
        { line: 37, text: "Bounded retries, never an unbounded loop." },
        { line: 46, text: "Jittered exponential backoff between attempts." },
        { line: 51, text: "A stale price beats an error page." },
        { line: 57, text: "Five requests across the outage and the recovery." },
        { line: 62, text: "Every failure mode is counted, not just survived." },
    ],
    challenge: {
        title: "Add a Bulkhead",
        difficulty: "Master",
        description: "Limit this client to four concurrent calls so a slow dependency cannot consume every worker, and decide what a caller gets when the limit is reached.",
        hint: "A bulkhead contains the damage; the answer at the limit is usually the fallback."
    }
},
/* ── end of ap_04_reliability ── */

];
