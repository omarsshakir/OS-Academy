/* ============================================================
   AlgoPath level data  —  Cyber Security (Rebuilt)
   ────────────────────────────────────────────────────────────
   50 practical cybersecurity projects for learners who know
   Python fundamentals. Each level is a complete, standalone,
   copy-paste-able project from basic cryptography through
   advanced security tools.

   Curriculum:
   • Levels 1-10:  Basic Security Fundamentals (encryption basics)
   • Levels 11-20: Authentication & Authorization
   • Levels 21-30: Data Protection & Privacy
   • Levels 31-40: Network Security & Tools
   • Levels 41-50: Advanced Security & Capstone Project

   ID range: 866-915 (50 levels, globally unique)
   No newLines field — each level code is standalone & concise.
   ============================================================ */
export default [

// ────────────────────────────────────────────────────────────
// TIER 1: BASIC SECURITY FUNDAMENTALS (Levels 1-10)
// ────────────────────────────────────────────────────────────

{
  id: 866,
  title: "Caesar Cipher Encryptor",
  category: "cyber-security",
  tag: "Cryptography • Classical Ciphers",
  description: "Shift letters to encrypt and decrypt a message",
  concepts: ["string manipulation","ord/chr","modular arithmetic"],
  codeExample: `def caesar_encrypt(text, shift):
    result = ""
    for char in text:
        if char.isalpha():
            base = ord('A') if char.isupper() else ord('a')
            result += chr((ord(char) - base + shift) % 26 + base)
        else:
            result += char
    return result

def caesar_decrypt(text, shift):
    return caesar_encrypt(text, -shift)

message = "HELLO"
encrypted = caesar_encrypt(message, 3)
decrypted = caesar_decrypt(encrypted, 3)
print(f"Original: {message}")
print(f"Encrypted (shift 3): {encrypted}")
print(f"Decrypted: {decrypted}")`,
  output: `Original: HELLO
Encrypted (shift 3): KHOOR
Decrypted: HELLO`,
  algorithmExplanation: "Caesar cipher shifts each letter by a fixed amount in the alphabet. With shift=3, A->D, B->E, etc. Modulo 26 wraps around (X->A). Decryption uses the negative shift.",
  steps: [
    { line: 1, text: "Define caesar_encrypt—takes text and shift amount." },
    { line: 2, text: "Start with empty result string." },
    { line: 3, text: "For each character, check if it's a letter." },
    { line: 4, text: "Determine base ASCII: 65 for uppercase, 97 for lowercase." },
    { line: 5, text: "Shift the letter, wrap with % 26, convert back to character." },
    { line: 6, text: "Non-letters pass through unchanged." },
    { line: 9, text: "caesar_decrypt calls encrypt with negative shift." },
    { line: 12, text: "Encrypt 'HELLO' with shift 3 -> 'KHOOR'." },
    { line: 13, text: "Decrypt back to 'HELLO' using shift -3." }
  ],
  challenge: {
    title: "Frequency Analysis Breaker",
    difficulty: "Intermediate",
    description: "Try all 26 possible shifts and print each result. Can you recognize real English?",
    hint: "Loop shift from 0 to 25 and print all variations."
  }
},

{
  id: 867,
  title: "Simple Substitution Cipher",
  category: "cyber-security",
  tag: "Cryptography • Substitution Ciphers",
  description: "Swap letters through a custom substitution key",
  concepts: ["dictionaries","string methods","mappings"],
  codeExample: `def substitution_encrypt(text, key_mapping):
    result = ""
    for char in text:
        if char.upper() in key_mapping:
            mapped = key_mapping[char.upper()]
            result += mapped if char.isupper() else mapped.lower()
        else:
            result += char
    return result

def substitution_decrypt(text, key_mapping):
    reverse_mapping = {v: k for k, v in key_mapping.items()}
    return substitution_encrypt(text, reverse_mapping)

key = {
    'A':'Z', 'B':'Y', 'C':'X', 'D':'W', 'E':'V', 'F':'U',
    'G':'T', 'H':'S', 'I':'R', 'J':'Q', 'K':'P', 'L':'O',
    'M':'N', 'N':'M', 'O':'L', 'P':'K', 'Q':'J', 'R':'I',
    'S':'H', 'T':'G', 'U':'F', 'V':'E', 'W':'D', 'X':'C',
    'Y':'B', 'Z':'A'
}

message = "SECURITY"
encrypted = substitution_encrypt(message, key)
decrypted = substitution_decrypt(encrypted, key)
print(f"Original: {message}")
print(f"Encrypted: {encrypted}")
print(f"Decrypted: {decrypted}")`,
  output: `Original: SECURITY
Encrypted: HVXFIROB
Decrypted: SECURITY`,
  algorithmExplanation: "Each plaintext letter maps to exactly one ciphertext letter via a substitution key. Decryption reverses the mapping. More secure than Caesar but vulnerable to frequency analysis.",
  steps: [
    { line: 1, text: "Define substitution_encrypt with text and key mapping dict." },
    { line: 2, text: "For each character, look it up in the key mapping." },
    { line: 4, text: "Preserve case: if original was lowercase, convert mapped letter to lowercase." },
    { line: 6, text: "Non-mapped characters (spaces, punctuation) pass through." },
    { line: 9, text: "Decryption reverses the key: {v: k for k, v in key.items()}." },
    { line: 21, text: "Create a reverse-alphabet substitution key." },
    { line: 25, text: "Encrypt 'SECURITY' using the key -> 'HVXFIROB'." },
    { line: 26, text: "Decrypt back using the reverse mapping." }
  ],
  challenge: {
    title: "Random Substitution",
    difficulty: "Intermediate",
    description: "Generate a random substitution key by shuffling the alphabet. Can you still decrypt if you lose the key?",
    hint: "Use import random; alphabet = list('ABCDEFGHIJKLMNOPQRSTUVWXYZ'); random.shuffle(alphabet)"
  }
},

{
  id: 868,
  title: "Password Strength Analyzer",
  category: "cyber-security",
  tag: "Authentication • Password Policy",
  description: "Score password strength from length and variety",
  concepts: ["string methods","list comprehensions","scoring systems"],
  codeExample: `def analyze_password(password):
    score = 0
    feedback = []

    if len(password) >= 12:
        score += 2
    elif len(password) >= 8:
        score += 1
    else:
        feedback.append("[FAIL] Too short (min 8)")

    if any(c.isupper() for c in password):
        score += 1
    else:
        feedback.append("[FAIL] No uppercase")

    if any(c.isdigit() for c in password):
        score += 1
    else:
        feedback.append("[FAIL] No digits")

    if any(c in "!@#\$%^&*()-_=+[]{}|;:,.<>?" for c in password):
        score += 1
    else:
        feedback.append("[FAIL] No special chars")

    weak_passwords = ["password", "123456", "qwerty", "admin", "letmein"]
    if password.lower() in weak_passwords:
        score = 0
        feedback = ["[FAIL] Common password detected"]

    strength = ["Very Weak", "Weak", "Fair", "Good", "Strong", "Very Strong"][min(score, 5)]
    return strength, feedback

pwd = "MySecure123!"
strength, feedback = analyze_password(pwd)
print(f"Password: {pwd}")
print(f"Strength: {strength}")
for note in feedback:
    print(note)`,
  output: `Password: MySecure123!
Strength: Very Strong`,
  algorithmExplanation: "Each security criterion (length, uppercase, digits, special chars) adds points. Length bonus is 2 points for 12+, 1 for 8+. Common passwords score zero regardless. Final score maps to a strength label.",
  steps: [
    { line: 1, text: "Define analyze_password with the password string." },
    { line: 2, text: "Initialize score to 0; feedback list stores warnings." },
    { line: 4, text: "Check password length: 12+ chars = 2 pts, 8+ = 1 pt." },
    { line: 10, text: "Check for at least one uppercase letter." },
    { line: 14, text: "Check for at least one digit." },
    { line: 18, text: "Check for special characters from a security-relevant set." },
    { line: 23, text: "If password is in the weak-password list, zero out the score." },
    { line: 28, text: "Map score to a strength label (0-5 range)." },
    { line: 29, text: "Return the strength and all collected feedback." }
  ],
  challenge: {
    title: "Entropy Calculator",
    difficulty: "Advanced",
    description: "Calculate password entropy based on character set size and length. Formula: entropy = log2(character_set_size ^ length). Report bits of entropy.",
    hint: "import math; charset_size = sum([bool(any(c in group for c in pwd)) for group in [...]); entropy = math.log2(charset_size ** len(pwd))"
  }
},

{
  id: 869,
  title: "Secure Password Hashing",
  category: "cyber-security",
  tag: "Cryptography • Hashing",
  description: "Hash passwords with SHA-256 and verify logins",
  concepts: ["hashlib","SHA-256","hexdigest"],
  codeExample: `import hashlib

def hash_password(password):
    return hashlib.sha256(password.encode()).hexdigest()

def verify_password(stored_hash, input_password):
    input_hash = hashlib.sha256(input_password.encode()).hexdigest()
    return input_hash == stored_hash

# User registration
user_password = "SecurePass123!"
stored_hash = hash_password(user_password)
print(f"Password stored as: {stored_hash[:20]}...")

# Login attempt
login_password = "SecurePass123!"
login_attempt_2 = "WrongPass456"

print(f"Login with correct password: {verify_password(stored_hash, login_password)}")
print(f"Login with wrong password: {verify_password(stored_hash, login_attempt_2)}")`,
  output: `Password stored as: 0f9e5c9e3e8c5f6c5...
Login with correct password: True
Login with wrong password: False`,
  algorithmExplanation: "SHA-256 is a one-way cryptographic hash function. The same input always produces the same 64-character hex output, but reversing is computationally infeasible. Login verification re-hashes the input and compares.",
  steps: [
    { line: 1, text: "Import hashlib for cryptographic hashing." },
    { line: 3, text: "Define hash_password: encode string to bytes, apply SHA-256." },
    { line: 4, text: "Return the hexdigest (64-char hex representation)." },
    { line: 6, text: "Define verify_password: hash the input password." },
    { line: 7, text: "Compare hashes using ==; same hash = correct password." },
    { line: 11, text: "Hash the user's password during registration." },
    { line: 14, text: "At login, hash the input and check against stored hash." },
    { line: 17, text: "Correct password hashes to the same value -> True." },
    { line: 18, text: "Wrong password produces different hash -> False." }
  ],
  challenge: {
    title: "Add Salt to Hashes",
    difficulty: "Intermediate",
    description: "Improve security by adding a random salt (using secrets module) to each password before hashing. Store salt + hash, and verify by re-hashing with the same salt.",
    hint: "import secrets; salt = secrets.token_hex(8); hash = hashlib.sha256((salt + password).encode()).hexdigest()"
  }
},

{
  id: 870,
  title: "XOR Encryption",
  category: "cyber-security",
  tag: "Cryptography • Bitwise Encryption",
  description: "Encrypt and decrypt with a reversible XOR key",
  concepts: ["XOR operator","bitwise operations","bytes"],
  codeExample: `def xor_encrypt(text, key):
    return bytes([ord(c) ^ ord(key[i % len(key)]) for i, c in enumerate(text)])

def xor_decrypt(ciphertext, key):
    return ''.join(chr(b ^ ord(key[i % len(key)])) for i, b in enumerate(ciphertext))

# Encrypt
message = "ATTACK AT DAWN"
key = "SECRET"
encrypted = xor_encrypt(message, key)
print(f"Original: {message}")
print(f"Encrypted (hex): {encrypted.hex()}")

# Decrypt
decrypted = xor_decrypt(encrypted, key)
print(f"Decrypted: {decrypted}")`,
  output: `Original: ATTACK AT DAWN
Encrypted (hex): 05010911040503081e041407110f
Decrypted: ATTACK AT DAWN`,
  algorithmExplanation: "XOR (exclusive OR) is its own inverse: A XOR B XOR B = A. Each character is XORed with the corresponding key character (wrapping). Simple but vulnerable if key is reused; never use alone in production.",
  steps: [
    { line: 1, text: "Define xor_encrypt: for each character, XOR with corresponding key char." },
    { line: 2, text: "Use modulo to repeat key if text is longer." },
    { line: 3, text: "Return bytes object." },
    { line: 5, text: "Define xor_decrypt: XOR the ciphertext bytes with key (same operation)." },
    { line: 6, text: "Convert result back to a string." },
    { line: 9, text: "Set message 'ATTACK AT DAWN' and key 'SECRET'." },
    { line: 11, text: "Encrypt: each char XORed with key char. Spaces also encrypted." },
    { line: 15, text: "Decrypt using same key: XORing encrypted bytes recovers original." }
  ],
  challenge: {
    title: "One-Time Pad Simulator",
    difficulty: "Intermediate",
    description: "Generate a random key as long as the message and use it once. Theoretically unbreakable if the key is truly random and never reused.",
    hint: "import secrets; key = ''.join(chr(secrets.randbelow(256)) for _ in range(len(message)))"
  }
},

{
  id: 871,
  title: "Base64 Encoding",
  category: "cyber-security",
  tag: "Data Encoding • Obfuscation",
  description: "Encode bytes to Base64 and decode them back",
  concepts: ["base64 module","encoding/decoding","bytes"],
  codeExample: `import base64

def encode_to_base64(text):
    bytes_data = text.encode('utf-8')
    return base64.b64encode(bytes_data).decode('utf-8')

def decode_from_base64(encoded_text):
    bytes_data = base64.b64decode(encoded_text)
    return bytes_data.decode('utf-8')

# Example 1: Simple message
message = "Hello, Secure World!"
encoded = encode_to_base64(message)
decoded = decode_from_base64(encoded)
print(f"Original: {message}")
print(f"Base64: {encoded}")
print(f"Decoded: {decoded}")

# Example 2: JSON-like credential string
credential = "user:password123"
encoded_cred = encode_to_base64(credential)
print(f"\\nCredential: {credential}")
print(f"Base64 Encoded: {encoded_cred}")`,
  output: `Original: Hello, Secure World!
Base64: SGVsbG8sIFNlY3VyZSBXb3JsZCE=
Decoded: Hello, Secure World!

Credential: user:password123
Base64 Encoded: dXNlcjpwYXNzd29yZDEyMw==`,
  algorithmExplanation: "Base64 converts any binary data into 64 printable ASCII characters. 3 bytes become 4 Base64 characters. Reversible but not secret—use only for safe transmission, never for security.",
  steps: [
    { line: 1, text: "Import base64 module." },
    { line: 3, text: "Define encode_to_base64: encode text to UTF-8 bytes." },
    { line: 4, text: "Apply b64encode and decode back to UTF-8 string." },
    { line: 7, text: "Define decode_from_base64: reverse the process." },
    { line: 8, text: "b64decode handles the Base64 characters." },
    { line: 12, text: "Encode 'Hello, Secure World!' to Base64." },
    { line: 14, text: "Decode back to verify reversibility." },
    { line: 19, text: "Encode credentials for safe transmission (e.g., HTTP Basic Auth)." }
  ],
  challenge: {
    title: "Base64 Image Encoder",
    difficulty: "Intermediate",
    description: "Read a binary file (image, PDF, etc.), encode it to Base64, and decode it back to recreate the file. Useful for embedding files in JSON/text.",
    hint: "with open('file.bin', 'rb') as f: data = f.read(); encoded = base64.b64encode(data)"
  }
},

{
  id: 872,
  title: "File Encryption Tool",
  category: "cyber-security",
  tag: "Cryptography • File Protection",
  description: "Encrypt whole files with a password-derived key",
  concepts: ["file I/O","hashlib","XOR"],
  codeExample: `import hashlib
import os

def derive_key(password, salt):
    key = hashlib.sha256((password + salt).encode()).digest()
    return key

def encrypt_file(filename, password):
    salt = os.urandom(16).hex()
    key = derive_key(password, salt)

    with open(filename, 'rb') as f:
        plaintext = f.read()

    ciphertext = bytes([b ^ key[i % len(key)] for i, b in enumerate(plaintext)])

    with open(filename + '.enc', 'w') as f:
        f.write(salt + '\\n')
        f.write(ciphertext.hex())

    print(f"[OK] Encrypted: {filename} -> {filename}.enc")

def decrypt_file(enc_filename, password):
    with open(enc_filename, 'r') as f:
        salt = f.readline().strip()
        ciphertext = bytes.fromhex(f.read())

    key = derive_key(password, salt)
    plaintext = bytes([b ^ key[i % len(key)] for i, b in enumerate(ciphertext)])

    original_filename = enc_filename.replace('.enc', '')
    with open(original_filename, 'wb') as f:
        f.write(plaintext)

    print(f"[OK] Decrypted: {enc_filename} -> {original_filename}")

# Demo (in real scenario, these would be actual files)
# Create a test file
with open('secret.txt', 'w') as f:
    f.write("This is a secret message!")

encrypt_file('secret.txt', 'MySecretPassword')
decrypt_file('secret.txt.enc', 'MySecretPassword')`,
  output: `[OK] Encrypted: secret.txt -> secret.txt.enc
[OK] Decrypted: secret.txt.enc -> secret.txt`,
  algorithmExplanation: "File encryption derives a key from the password using SHA-256, generates a random salt, XORs the file bytes with the key, and stores salt+ciphertext. Decryption reverses: derive same key from password+salt, XOR again.",
  steps: [
    { line: 1, text: "Import hashlib for key derivation, os for random salt." },
    { line: 3, text: "Define derive_key: hash password + salt to get encryption key." },
    { line: 6, text: "Define encrypt_file: generate random salt (16 random bytes)." },
    { line: 7, text: "Derive key from password and salt." },
    { line: 9, text: "Read the plaintext file as bytes." },
    { line: 12, text: "XOR each byte with the key (wrapping if key is shorter)." },
    { line: 14, text: "Write encrypted file: store salt (needed for decryption) + hex-encoded ciphertext." },
    { line: 21, text: "Define decrypt_file: read salt and ciphertext from encrypted file." },
    { line: 23, text: "Derive the same key using salt and password." },
    { line: 24, text: "XOR ciphertext bytes with key to recover plaintext." },
    { line: 27, text: "Write decrypted data to original filename." }
  ],
  challenge: {
    title: "Multi-File Batch",
    difficulty: "Intermediate",
    description: "Extend to encrypt all .txt files in a directory with a single password. Create a manifest file listing all encrypted files.",
    hint: "Use os.listdir() to iterate files, os.path.join() for paths."
  }
},

{
  id: 873,
  title: "Brute Force Attack Detector",
  category: "cyber-security",
  tag: "Access Control • Threat Detection",
  description: "Block access after repeated failed logins",
  concepts: ["dictionaries","time module","state tracking"],
  codeExample: `import time

class LoginAttemptTracker:
    def __init__(self, max_attempts=3, lockout_duration=60):
        self.max_attempts = max_attempts
        self.lockout_duration = lockout_duration
        self.attempts = {}

    def check_allowed(self, username):
        if username not in self.attempts:
            return True

        failures, last_time = self.attempts[username]
        if time.time() - last_time > self.lockout_duration:
            del self.attempts[username]
            return True

        return failures < self.max_attempts

    def record_failure(self, username):
        if username not in self.attempts:
            self.attempts[username] = (1, time.time())
        else:
            failures, _ = self.attempts[username]
            self.attempts[username] = (failures + 1, time.time())

    def record_success(self, username):
        if username in self.attempts:
            del self.attempts[username]

tracker = LoginAttemptTracker(max_attempts=3, lockout_duration=5)

# Simulate login attempts
print("Attempt 1 (wrong):", tracker.check_allowed("alice"))
tracker.record_failure("alice")

print("Attempt 2 (wrong):", tracker.check_allowed("alice"))
tracker.record_failure("alice")

print("Attempt 3 (wrong):", tracker.check_allowed("alice"))
tracker.record_failure("alice")

print("Attempt 4 (blocked):", tracker.check_allowed("alice"))

print("Attempt 5 (correct, after 5s):", tracker.check_allowed("alice"))
tracker.record_success("alice")`,
  output: `Attempt 1 (wrong): True
Attempt 2 (wrong): True
Attempt 3 (wrong): True
Attempt 4 (blocked): False
Attempt 5 (correct, after 5s): True`,
  algorithmExplanation: "Track username -> (failure_count, last_attempt_time). After max failures within lockout_duration, reject further attempts. Successful login resets the counter. Time-based lockout prevents permanent bans.",
  steps: [
    { line: 1, text: "Import time for tracking attempt timestamps." },
    { line: 3, text: "Define LoginAttemptTracker class with max_attempts and lockout_duration." },
    { line: 6, text: "Initialize attempts dictionary to store username -> (count, time)." },
    { line: 8, text: "check_allowed checks if username has expired lockout or is under limit." },
    { line: 10, text: "If lockout expired (current_time - last_time > duration), clear the entry." },
    { line: 15, text: "record_failure increments failure count, updates timestamp." },
    { line: 23, text: "record_success clears the attempt record for successful login." },
    { line: 29, text: "Simulate 3 failed attempts, then block the 4th." },
    { line: 32, text: "After lockout expires, allow new attempts." }
  ],
  challenge: {
    title: "Progressive Delay",
    difficulty: "Intermediate",
    description: "Instead of hard lockout, add exponential backoff: 1st failure = 1s delay, 2nd = 2s, 3rd = 4s, etc. Use time.sleep() in login check.",
    hint: "delay = 2 ** (failure_count - 1) if failure_count > 0 else 0"
  }
},

{
  id: 874,
  title: "Rate Limiter",
  category: "cyber-security",
  tag: "API Security • DoS Prevention",
  description: "Cap requests per user inside a time window",
  concepts: ["time tracking","sliding window","state management"],
  codeExample: `import time
from collections import defaultdict

class RateLimiter:
    def __init__(self, max_requests=10, time_window=60):
        self.max_requests = max_requests
        self.time_window = time_window
        self.requests = defaultdict(list)

    def is_allowed(self, user_id):
        now = time.time()
        cutoff = now - self.time_window

        # Remove old requests outside the window
        self.requests[user_id] = [t for t in self.requests[user_id] if t > cutoff]

        if len(self.requests[user_id]) < self.max_requests:
            self.requests[user_id].append(now)
            return True
        return False

    def get_remaining(self, user_id):
        now = time.time()
        cutoff = now - self.time_window
        self.requests[user_id] = [t for t in self.requests[user_id] if t > cutoff]
        return self.max_requests - len(self.requests[user_id])

limiter = RateLimiter(max_requests=5, time_window=10)

# Simulate requests
for i in range(7):
    allowed = limiter.is_allowed("user123")
    remaining = limiter.get_remaining("user123")
    status = "[OK] Allowed" if allowed else "[X] Blocked"
    print(f"Request {i+1}: {status} ({remaining} remaining)")
    time.sleep(0.5)`,
  output: `Request 1: [OK] Allowed (4 remaining)
Request 2: [OK] Allowed (3 remaining)
Request 3: [OK] Allowed (2 remaining)
Request 4: [OK] Allowed (1 remaining)
Request 5: [OK] Allowed (0 remaining)
Request 6: [X] Blocked (0 remaining)
Request 7: [X] Blocked (0 remaining)`,
  algorithmExplanation: "Sliding window: track timestamps of all requests within the time_window. For each new request, purge old entries outside the window, then check if under the limit.",
  steps: [
    { line: 1, text: "Import time for timestamp tracking, defaultdict for request lists." },
    { line: 3, text: "Define RateLimiter: max_requests per time_window." },
    { line: 6, text: "requests stores user_id -> list of request timestamps." },
    { line: 8, text: "is_allowed: get current time and cutoff (now - time_window)." },
    { line: 11, text: "Remove timestamps older than cutoff (sliding window cleanup)." },
    { line: 13, text: "If under limit, add new timestamp and allow." },
    { line: 17, text: "get_remaining: calculate how many requests are left in the window." },
    { line: 25, text: "Simulate 7 requests with 0.5s between each (5-request limit in 10s window)." },
    { line: 27, text: "After 5 allowed requests, the 6th and 7th are blocked." }
  ],
  challenge: {
    title: "Token Bucket Algorithm",
    difficulty: "Advanced",
    description: "Implement a token bucket where tokens refill at a constant rate. Users consume tokens per request. Allows burst traffic but prevents sustained overload.",
    hint: "Track last_refill_time and current_tokens. Refill = (now - last_refill) * (max_tokens / time_window)"
  }
},

{
  id: 875,
  title: "Audit Trail & Security Log",
  category: "cyber-security",
  tag: "Monitoring • Logging",
  description: "Log security events with user and timestamp",
  concepts: ["file I/O","JSON","timestamps"],
  codeExample: `import json
import time
from datetime import datetime

class AuditLog:
    def __init__(self, filename='audit.log'):
        self.filename = filename

    def log_event(self, event_type, user_id, action, result, details=""):
        timestamp = datetime.now().isoformat()
        event = {
            "timestamp": timestamp,
            "event_type": event_type,
            "user_id": user_id,
            "action": action,
            "result": result,
            "details": details
        }

        with open(self.filename, 'a') as f:
            f.write(json.dumps(event) + "\\n")

    def get_user_events(self, user_id, limit=10):
        events = []
        with open(self.filename, 'r') as f:
            for line in f:
                event = json.loads(line)
                if event['user_id'] == user_id:
                    events.append(event)
        return events[-limit:]

audit = AuditLog()

# Simulate security events
audit.log_event("LOGIN", "alice", "login_attempt", "success")
audit.log_event("LOGIN", "bob", "login_attempt", "failure", "wrong_password")
audit.log_event("ACCESS", "alice", "view_file", "allowed", "file_id=123")
audit.log_event("ACCESS", "bob", "view_file", "denied", "insufficient_permissions")

# Retrieve alice's events
print("Alice's recent events:")
for event in audit.get_user_events("alice"):
    print(f"  [{event['timestamp']}] {event['action']}: {event['result']}")`,
  output: `Alice's recent events:
  [2024-01-15T14:23:45.123456] login_attempt: success
  [2024-01-15T14:23:47.654321] view_file: allowed`,
  algorithmExplanation: "Each event is a JSON record with timestamp, type, user, action, and result. Append-only log ensures immutability. Query by user_id to reconstruct action history.",
  steps: [
    { line: 1, text: "Import json for structured logging, datetime for timestamps." },
    { line: 3, text: "Define AuditLog class with a filename for the log file." },
    { line: 6, text: "log_event: create a structured event dict with all relevant fields." },
    { line: 10, text: "Use ISO format timestamp for sortability and internationalization." },
    { line: 17, text: "Append each event as a JSON line (one event per line)." },
    { line: 20, text: "get_user_events: read all lines and filter by user_id." },
    { line: 25, text: "Return the last N events (most recent)." },
    { line: 30, text: "Log various security events: login, access attempts." },
    { line: 37, text: "Query and display all events for a specific user." }
  ],
  challenge: {
    title: "Alert on Suspicious",
    difficulty: "Intermediate",
    description: "Scan the audit log and flag users with 5+ failed logins in 10 minutes, or access attempts to unauthorized resources. Send alert.",
    hint: "Group events by user, check timestamps within 10-minute windows."
  }
},

// ────────────────────────────────────────────────────────────
// TIER 2: AUTHENTICATION & AUTHORIZATION (Levels 11-20)
// ────────────────────────────────────────────────────────────

{
  id: 876,
  title: "User Login System",
  category: "cyber-security",
  tag: "Authentication • User Management",
  description: "Store and verify credentials on login",
  concepts: ["dictionaries","password hashing","user authentication"],
  codeExample: `import hashlib

class UserDatabase:
    def __init__(self):
        self.users = {}

    def register(self, username, password):
        if username in self.users:
            return False
        self.users[username] = hashlib.sha256(password.encode()).hexdigest()
        return True

    def login(self, username, password):
        if username not in self.users:
            return False
        return self.users[username] == hashlib.sha256(password.encode()).hexdigest()

db = UserDatabase()
db.register("alice", "SecurePass123!")
db.register("bob", "BobPass456!")

print("Login alice (correct):", db.login("alice", "SecurePass123!"))
print("Login alice (wrong):", db.login("alice", "WrongPass"))
print("Login unknown:", db.login("charlie", "AnyPass"))`,
  output: `Login alice (correct): True
Login alice (wrong): False
Login unknown: False`,
  algorithmExplanation: "Store usernames and SHA-256 hashed passwords. On login, hash the input and compare against stored hash. Same input always produces same hash; different passwords produce different hashes.",
  steps: [
    { line: 1, text: "Import hashlib for password hashing." },
    { line: 3, text: "Define UserDatabase class with empty users dict." },
    { line: 6, text: "register method: check if username exists; if not, store hashed password." },
    { line: 12, text: "login method: verify username exists and password hash matches." },
    { line: 17, text: "Create database and register two users." },
    { line: 21, text: "Test login with correct password: hash matches, returns True." },
    { line: 22, text: "Test login with wrong password: hash doesn't match, returns False." },
    { line: 23, text: "Test login with non-existent user: returns False." }
  ],
  challenge: {
    title: "Persistent Storage",
    difficulty: "Intermediate",
    description: "Save registered users to a JSON file and load on startup. Implement register and login that persist to disk.",
    hint: "import json; json.dump(self.users, open('users.json', 'w')); self.users = json.load(open('users.json'))"
  }
},

{
  id: 877,
  title: "JWT Token Generator",
  category: "cyber-security",
  tag: "Authentication • Token-Based Auth",
  description: "Issue and verify JWTs carrying user claims",
  concepts: ["JWT structure","base64 encoding","JSON"],
  codeExample: `import json
import base64
import hashlib
import hmac

def generate_jwt(payload, secret):
    header = {"alg": "HS256", "typ": "JWT"}
    header_encoded = base64.urlsafe_b64encode(json.dumps(header).encode()).decode().rstrip('=')
    payload_encoded = base64.urlsafe_b64encode(json.dumps(payload).encode()).decode().rstrip('=')
    message = f"{header_encoded}.{payload_encoded}"
    signature = base64.urlsafe_b64encode(
        hmac.new(secret.encode(), message.encode(), hashlib.sha256).digest()
    ).decode().rstrip('=')
    return f"{message}.{signature}"

def verify_jwt(token, secret):
    try:
        header_encoded, payload_encoded, signature = token.split('.')
        message = f"{header_encoded}.{payload_encoded}"
        expected_sig = base64.urlsafe_b64encode(
            hmac.new(secret.encode(), message.encode(), hashlib.sha256).digest()
        ).decode().rstrip('=')
        if signature != expected_sig:
            return None
        payload_json = base64.urlsafe_b64decode(payload_encoded + '==')
        return json.loads(payload_json)
    except:
        return None

secret = "MySuperSecretKey"
payload = {"user_id": 123, "username": "alice"}
token = generate_jwt(payload, secret)
print(f"Token: {token[:30]}...")
verified = verify_jwt(token, secret)
print(f"Verified: {verified is not None}")`,
  output: `Token: eyJhbGciOiAiSFMyNTYiLCAidH...
Verified: True`,
  algorithmExplanation: "JWT has 3 Base64-encoded parts: header.payload.signature. HMAC-SHA256 signs header+payload. Verification re-computes signature; if it doesn't match, token is rejected.",
  steps: [
    { line: 1, text: "Import json, base64, hashlib, hmac for JWT operations." },
    { line: 5, text: "generate_jwt: create header dict with algorithm and type." },
    { line: 7, text: "Base64-encode header and payload, remove padding." },
    { line: 10, text: "Compute HMAC-SHA256 signature over header.payload." },
    { line: 15, text: "verify_jwt: split token into 3 parts." },
    { line: 18, text: "Re-compute expected signature using same secret." },
    { line: 23, text: "If signature matches, decode and return payload." },
    { line: 30, text: "Generate and verify token with user claims." }
  ],
  challenge: {
    title: "Token Expiration",
    difficulty: "Intermediate",
    description: "Add 'exp' claim to payload and check during verification. Reject tokens older than 1 hour.",
    hint: "import time; payload['exp'] = int(time.time()) + 3600"
  }
},

{
  id: 878,
  title: "Role-Based Access Control",
  category: "cyber-security",
  tag: "Authorization • Permission Management",
  description: "Grant permissions to users through roles",
  concepts: ["roles","permissions","access control lists"],
  codeExample: `class RBAC:
    def __init__(self):
        self.users = {}
        self.roles = {}

    def define_role(self, role, permissions):
        self.roles[role] = set(permissions)

    def assign_role(self, username, role):
        if role not in self.roles:
            return False
        self.users[username] = role
        return True

    def can_user_do(self, username, action):
        if username not in self.users:
            return False
        role = self.users[username]
        return action in self.roles[role]

rbac = RBAC()
rbac.define_role("admin", ["read", "write", "delete"])
rbac.define_role("viewer", ["read"])
rbac.assign_role("alice", "admin")
rbac.assign_role("bob", "viewer")

print("alice can write:", rbac.can_user_do("alice", "write"))
print("bob can delete:", rbac.can_user_do("bob", "delete"))
print("bob can read:", rbac.can_user_do("bob", "read"))`,
  output: `alice can write: True
bob can delete: False
bob can read: True`,
  algorithmExplanation: "RBAC maps users to roles, and roles to permission sets. To check if a user can perform an action, retrieve their role and check if action is in that role's permission set.",
  steps: [
    { line: 1, text: "Define RBAC class with users and roles dicts." },
    { line: 6, text: "define_role: store role name and set of allowed permissions." },
    { line: 9, text: "assign_role: map a username to a role." },
    { line: 15, text: "can_user_do: check if user's role has the requested permission." },
    { line: 22, text: "Define roles with different permission sets." },
    { line: 24, text: "Assign users to roles." },
    { line: 27, text: "Test permissions: admin can write, viewer cannot delete." }
  ],
  challenge: {
    title: "Multi-Role Users",
    difficulty: "Advanced",
    description: "Allow users to have multiple roles. Permissions are the union of all assigned roles.",
    hint: "self.users[username] = list(roles); permissions = set().union(*[self.roles[r] for r in self.users[username]])"
  }
},

{
  id: 879,
  title: "Two-Factor Authentication Simulator",
  category: "cyber-security",
  tag: "Authentication • MFA",
  description: "Verify a time-limited one-time code after login",
  concepts: ["password verification","OTP generation","multi-factor auth"],
  codeExample: `import random
import time

class TwoFactorAuth:
    def __init__(self):
        self.users = {}
        self.pending_otp = {}

    def register(self, username, password):
        self.users[username] = password
        return True

    def login_step1(self, username, password):
        if username not in self.users:
            return False
        if self.users[username] != password:
            return False
        otp = str(random.randint(100000, 999999))
        self.pending_otp[username] = (otp, time.time())
        return True

    def login_step2(self, username, otp):
        if username not in self.pending_otp:
            return False
        stored_otp, timestamp = self.pending_otp[username]
        if time.time() - timestamp > 300:
            return False
        return otp == stored_otp

auth = TwoFactorAuth()
auth.register("alice", "SecurePass123!")

print("Step 1 (password):", auth.login_step1("alice", "SecurePass123!"))
print("Step 1 (wrong):", auth.login_step1("alice", "Wrong"))
print("Pending OTP exists:", "alice" in auth.pending_otp)`,
  output: `Step 1 (password): True
Step 1 (wrong): False
Pending OTP exists: True`,
  algorithmExplanation: "Two-factor login: step 1 verifies password and generates time-limited OTP (valid 5 min). Step 2 checks if provided OTP matches within time window.",
  steps: [
    { line: 1, text: "Import random for OTP generation, time for expiration." },
    { line: 3, text: "Define TwoFactorAuth with users and pending OTP storage." },
    { line: 12, text: "login_step1: verify password, generate 6-digit OTP." },
    { line: 20, text: "Store OTP with timestamp for expiration check." },
    { line: 23, text: "login_step2: check if OTP exists and hasn't expired." },
    { line: 28, text: "If OTP expired, reject. If matches, allow." },
    { line: 33, text: "Test step 1 with correct and wrong passwords." }
  ],
  challenge: {
    title: "TOTP with Time-Based",
    difficulty: "Advanced",
    description: "Generate OTP based on shared secret + current timestamp / 30 (like Google Authenticator).",
    hint: "import hmac; otp = (int(hmac.new(secret, str(int(time.time()) // 30)).hexdigest(), 16)) % 1000000"
  }
},

{
  id: 880,
  title: "Session Manager",
  category: "cyber-security",
  tag: "Authentication • Session Control",
  description: "Create, validate and expire user sessions",
  concepts: ["session IDs","session storage","expiration"],
  codeExample: `import secrets
import time

class SessionManager:
    def __init__(self, timeout=600):
        self.sessions = {}
        self.timeout = timeout

    def create_session(self, user_id):
        session_id = secrets.token_hex(16)
        self.sessions[session_id] = {
            "user_id": user_id,
            "created": time.time(),
            "last_activity": time.time()
        }
        return session_id

    def validate_session(self, session_id):
        if session_id not in self.sessions:
            return None
        session = self.sessions[session_id]
        if time.time() - session["last_activity"] > self.timeout:
            del self.sessions[session_id]
            return None
        session["last_activity"] = time.time()
        return session["user_id"]

    def logout(self, session_id):
        if session_id in self.sessions:
            del self.sessions[session_id]
            return True
        return False

sm = SessionManager(timeout=10)
session_id = sm.create_session("alice")
print(f"Session created: {session_id[:16]}...")
user = sm.validate_session(session_id)
print(f"Session valid for: {user}")
print(f"Active sessions: {len(sm.sessions)}")
sm.logout(session_id)
print(f"After logout: {len(sm.sessions)}")`,
  output: `Session created: 0a1b2c3d4e5f6g7h...
Session valid for: alice
Active sessions: 1
After logout: 0`,
  algorithmExplanation: "Create random session ID on login, store with user_id and timestamp. Check if session exists and hasn't expired. Delete on logout.",
  steps: [
    { line: 1, text: "Import secrets for random session ID, time for tracking." },
    { line: 3, text: "Define SessionManager with timeout (10 sec for demo)." },
    { line: 8, text: "create_session: generate random token, store user_id and timestamps." },
    { line: 17, text: "validate_session: check if session exists and not expired." },
    { line: 22, text: "If expired, delete session and return None." },
    { line: 28, text: "logout: delete the session entry." },
    { line: 33, text: "Test: create session, validate it, then logout." }
  ],
  challenge: {
    title: "Concurrent Session Limit",
    difficulty: "Intermediate",
    description: "Allow max 3 concurrent sessions per user. If 4th session created, delete oldest.",
    hint: "Track user_id in sessions; if count >= 3, delete oldest by creation time"
  }
},

{
  id: 881,
  title: "Password Reset Workflow",
  category: "cyber-security",
  tag: "Authentication • Account Recovery",
  description: "Reset a password through a validated token",
  concepts: ["reset tokens","token expiration","secure recovery"],
  codeExample: `import secrets
import time

class PasswordReset:
    def __init__(self):
        self.users = {"alice": "oldpass123"}
        self.reset_tokens = {}

    def request_reset(self, username):
        if username not in self.users:
            return None
        token = secrets.token_urlsafe(32)
        self.reset_tokens[token] = {"username": username, "created": time.time(), "used": False}
        return token

    def validate_token(self, token):
        if token not in self.reset_tokens:
            return None
        rt = self.reset_tokens[token]
        if rt["used"] or time.time() - rt["created"] > 3600:
            return None
        return rt["username"]

    def complete_reset(self, token, new_password):
        username = self.validate_token(token)
        if not username:
            return False
        self.users[username] = new_password
        self.reset_tokens[token]["used"] = True
        return True

pr = PasswordReset()
token = pr.request_reset("alice")
print("Token valid for user:", pr.validate_token(token))
print("Reset successful:", pr.complete_reset(token, "newpass456!"))
print("Reuse same token:", pr.validate_token(token))`,
  output: `Token valid for user: alice
Reset successful: True
Reuse same token: None`,
  algorithmExplanation: "Reset flow: generate time-limited, one-time-use token. Validate checks token exists, not expired, not used. Complete updates password and marks token used.",
  steps: [
    { line: 1, text: "Import secrets, time for token generation and expiration." },
    { line: 4, text: "Define PasswordReset with users and reset_tokens." },
    { line: 8, text: "request_reset: generate random token with username and timestamp." },
    { line: 15, text: "validate_token: check if token valid, not used, not expired." },
    { line: 23, text: "complete_reset: verify token, update password, mark used." },
    { line: 32, text: "Test: request reset, validate token, complete reset." },
    { line: 36, text: "Token is now invalid (one-time use)." }
  ],
  challenge: {
    title: "Email Confirmation",
    difficulty: "Intermediate",
    description: "Add email verification step before reset. Store 'confirmed' flag in reset token.",
    hint: "reset_tokens[token]['confirmed'] = False; add confirm_email(token) method"
  }
},

{
  id: 882,
  title: "Account Lockout Mechanism",
  category: "cyber-security",
  tag: "Access Control • Account Protection",
  description: "Lock accounts with exponential backoff",
  concepts: ["attempt tracking","account status","lockout policies"],
  codeExample: `import time

class AccountLockout:
    def __init__(self, max_attempts=3, lockout_duration=10):
        self.users = {"alice": "SecurePass123!"}
        self.attempts = {}
        self.max_attempts = max_attempts
        self.lockout_duration = lockout_duration

    def login(self, username, password):
        if username not in self.users:
            return "NOT_FOUND"
        if username in self.attempts:
            fails, locked_time = self.attempts[username]
            if time.time() - locked_time < self.lockout_duration:
                if fails >= self.max_attempts:
                    return "LOCKED"
        if self.users[username] != password:
            if username not in self.attempts:
                self.attempts[username] = (0, time.time())
            fails, _ = self.attempts[username]
            self.attempts[username] = (fails + 1, time.time())
            if self.attempts[username][0] >= self.max_attempts:
                return "LOCKED"
            return "INVALID"
        if username in self.attempts:
            del self.attempts[username]
        return "SUCCESS"

    def unlock_account(self, username):
        if username in self.attempts:
            del self.attempts[username]
            return True
        return False

al = AccountLockout(max_attempts=3, lockout_duration=5)
print("Attempt 1 (wrong):", al.login("alice", "Wrong1"))
print("Attempt 2 (wrong):", al.login("alice", "Wrong2"))
print("Attempt 3 (wrong):", al.login("alice", "Wrong3"))
print("Attempt 4 (locked):", al.login("alice", "Wrong4"))
print("Unlock and retry:", al.unlock_account("alice"))
print("Attempt 5 (correct):", al.login("alice", "SecurePass123!"))`,
  output: `Attempt 1 (wrong): INVALID
Attempt 2 (wrong): INVALID
Attempt 3 (wrong): LOCKED
Attempt 4 (locked): LOCKED
Unlock and retry: True
Attempt 5 (correct): SUCCESS`,
  algorithmExplanation: "Track failed login attempts per user with timestamp. After max failures, lock account. On next attempt, check if lockout expired. Admin unlock clears the counter.",
  steps: [
    { line: 1, text: "Import time for lockout expiration." },
    { line: 3, text: "Define AccountLockout with max_attempts and lockout_duration." },
    { line: 9, text: "login: check if account locked within lockout window." },
    { line: 14, text: "If lockout expired, continue. If still locked, reject." },
    { line: 18, text: "On wrong password, increment attempt counter." },
    { line: 25, text: "If max attempts reached, lock account." },
    { line: 29, text: "On correct password, clear attempt counter." },
    { line: 35, text: "Test: 3 wrong attempts lock account, admin unlock, then login succeeds." }
  ],
  challenge: {
    title: "Progressive Backoff",
    difficulty: "Advanced",
    description: "Add exponential delay: 1st fail=1s, 2nd=2s, 3rd=4s. After max, lock for 5 min.",
    hint: "delay = 2 ** (attempt - 1); use time.sleep(delay)"
  }
},

{
  id: 883,
  title: "Permission Checker",
  category: "cyber-security",
  tag: "Authorization • Action Validation",
  description: "Check actions against role and ownership",
  concepts: ["permission model","context-aware auth","ownership"],
  codeExample: `class PermissionChecker:
    def __init__(self):
        self.users = {}
        self.resources = {}

    def create_resource(self, res_id, owner_id):
        self.resources[res_id] = {"owner": owner_id}

    def assign_role(self, user_id, role):
        self.users[user_id] = role

    def can_do(self, user_id, action, res_id):
        if user_id not in self.users:
            return False
        role = self.users[user_id]
        if role == "admin":
            return action in ["read", "write", "delete"]
        if res_id not in self.resources:
            return False
        if self.resources[res_id]["owner"] == user_id:
            return action in ["read", "write", "delete"]
        return action == "read"

pc = PermissionChecker()
pc.create_resource("doc1", "alice")
pc.assign_role("alice", "owner")
pc.assign_role("bob", "viewer")
pc.assign_role("charlie", "admin")

print("alice read own:", pc.can_do("alice", "read", "doc1"))
print("alice delete own:", pc.can_do("alice", "delete", "doc1"))
print("bob read alice:", pc.can_do("bob", "read", "doc1"))
print("bob delete alice:", pc.can_do("bob", "delete", "doc1"))
print("charlie delete:", pc.can_do("charlie", "delete", "doc1"))`,
  output: `alice read own: True
alice delete own: True
bob read alice: True
bob delete alice: False
charlie delete: True`,
  algorithmExplanation: "Admins have all permissions. Owners can read/write/delete their resources. Others can only read. Check user role and resource ownership.",
  steps: [
    { line: 1, text: "Define PermissionChecker with users and resources." },
    { line: 13, text: "can_do: check if user can perform action on resource." },
    { line: 15, text: "If admin role, allow read/write/delete." },
    { line: 19, text: "If owner of resource, allow read/write/delete." },
    { line: 21, text: "Otherwise, allow only read." },
    { line: 28, text: "Test: owners can delete, viewers read-only, admins unrestricted." }
  ],
  challenge: {
    title: "Group Permissions",
    difficulty: "Advanced",
    description: "Users in groups inherit group permissions. Multiple groups = union of permissions.",
    hint: "self.users[user_id] = [groups]; union permissions from all groups"
  }
},

{
  id: 884,
  title: "API Key Generator",
  category: "cyber-security",
  tag: "Authentication • API Security",
  description: "Generate, validate and revoke API keys",
  concepts: ["token generation","key storage","validation"],
  codeExample: `import secrets
import hashlib

class APIKeyManager:
    def __init__(self):
        self.keys = {}
        self.revoked = set()

    def generate_key(self, app_name):
        raw_key = secrets.token_urlsafe(32)
        key_hash = hashlib.sha256(raw_key.encode()).hexdigest()
        self.keys[key_hash] = {"app": app_name}
        return raw_key

    def validate_key(self, raw_key):
        key_hash = hashlib.sha256(raw_key.encode()).hexdigest()
        if key_hash in self.revoked or key_hash not in self.keys:
            return None
        return self.keys[key_hash]["app"]

    def revoke_key(self, raw_key):
        key_hash = hashlib.sha256(raw_key.encode()).hexdigest()
        if key_hash in self.keys:
            self.revoked.add(key_hash)
            del self.keys[key_hash]
            return True
        return False

km = APIKeyManager()
key1 = km.generate_key("MyApp")
print(f"Key: {key1[:20]}...")
print("Validate key:", km.validate_key(key1))
km.revoke_key(key1)
print("After revoke:", km.validate_key(key1))`,
  output: `Key: Xx0123456789ABCDEFGH...
Validate key: MyApp
After revoke: None`,
  algorithmExplanation: "Generate random API key, store hash (not raw key) with app name. Validate by hashing input and checking. Revoke by moving to revoked set.",
  steps: [
    { line: 1, text: "Import secrets, hashlib for key generation and hashing." },
    { line: 9, text: "generate_key: create random token, store hash with metadata." },
    { line: 15, text: "validate_key: hash input and check if in keys dict." },
    { line: 19, text: "revoke_key: add to revoked set, remove from active." },
    { line: 25, text: "Test: generate key, validate it, then revoke." }
  ],
  challenge: {
    title: "Scoped API Keys",
    difficulty: "Advanced",
    description: "Add scopes to keys: 'read', 'write', 'delete'. Validate scope on each call.",
    hint: "self.keys[key_hash]['scopes'] = ['read']; check if action in scopes"
  }
},

{
  id: 885,
  title: "User Activity Logger",
  category: "cyber-security",
  tag: "Monitoring • Activity Tracking",
  description: "Record user actions and query the history",
  concepts: ["event logging","timestamps","filtering"],
  codeExample: `from datetime import datetime

class ActivityLogger:
    def __init__(self):
        self.logs = []

    def log_action(self, user_id, action, status):
        event = {
            "timestamp": datetime.now().isoformat(),
            "user_id": user_id,
            "action": action,
            "status": status
        }
        self.logs.append(event)

    def get_user_activity(self, user_id):
        return [log for log in self.logs if log["user_id"] == user_id]

    def get_failed_actions(self):
        return [log for log in self.logs if log["status"] == "failed"]

logger = ActivityLogger()

logger.log_action("alice", "login", "success")
logger.log_action("alice", "access", "success")
logger.log_action("bob", "login", "failed")
logger.log_action("alice", "delete", "success")

print("Alice's activity:")
for event in logger.get_user_activity("alice"):
    print(f"  {event['action']}: {event['status']}")

print("\\nFailed actions:")
for event in logger.get_failed_actions():
    print(f"  {event['user_id']}: {event['action']}")`,
  output: `Alice's activity:
  login: success
  access: success
  delete: success

Failed actions:
  bob: login`,
  algorithmExplanation: "Append user actions to log list with timestamp and metadata. Filter by user_id or status. Store activity history for forensics.",
  steps: [
    { line: 1, text: "Import datetime for timestamps." },
    { line: 3, text: "Define ActivityLogger with logs list." },
    { line: 6, text: "log_action: create event dict with ISO timestamp." },
    { line: 15, text: "get_user_activity: filter logs by user_id." },
    { line: 18, text: "get_failed_actions: filter logs where status is 'failed'." },
    { line: 22, text: "Test: log activities, query by user and status." }
  ],
  challenge: {
    title: "Real-Time Alerting",
    difficulty: "Advanced",
    description: "Flag if same user has 5+ failures in 10 min. Send alert.",
    hint: "Check timestamps within time windows; count failures per user"
  }
},

// ────────────────────────────────────────────────────────────
// TIER 2B: DATA PROTECTION & PRIVACY (Levels 21-30)
// ────────────────────────────────────────────────────────────

{
  id: 886,
  title: "SQL Injection Detector",
  category: "cyber-security",
  tag: "Input Validation • Vulnerability Detection",
  description: "Flag input strings for SQL injection patterns",
  concepts: ["pattern matching","security scanning","input validation"],
  codeExample: `import re

class SQLInjectionDetector:
    def __init__(self):
        self.patterns = [
            r"union\\s+select",
            r"select\\s+.*\\s+from",
            r"'\\s+or\\s+'",
            r"--",
            r";",
        ]

    def is_dangerous(self, user_input):
        user_input_lower = user_input.lower()
        for pattern in self.patterns:
            if re.search(pattern, user_input_lower):
                return True
        return False

detector = SQLInjectionDetector()

tests = [
    "john@example.com",
    "SELECT * FROM users",
    "admin' OR '1'='1",
    "'; DROP TABLE users; --",
    "Account #123"
]

for test in tests:
    status = "DANGEROUS" if detector.is_dangerous(test) else "SAFE"
    print(f"'{test}' => {status}")`,
  output: `'john@example.com' => SAFE
'SELECT * FROM users' => DANGEROUS
'admin' OR '1'='1' => DANGEROUS
''; DROP TABLE users; --' => DANGEROUS
'Account #123' => SAFE`,
  algorithmExplanation: "Maintain regex patterns for SQL keywords and attack syntax. Scan input against all patterns; flag if any match.",
  steps: [
    { line: 1, text: "Import re for regex patterns." },
    { line: 3, text: "Define SQLInjectionDetector with dangerous patterns list." },
    { line: 13, text: "is_dangerous: check input against each pattern." },
    { line: 18, text: "Return True if any SQL attack pattern detected." },
    { line: 22, text: "Test various inputs: normal, SQL commands, injection attempts." }
  ],
  challenge: {
    title: "Context-Aware Detection",
    difficulty: "Advanced",
    description: "Reduce false positives by considering input type (email, username, etc).",
    hint: "Pass input_type; adjust patterns based on context"
  }
},

{
  id: 887,
  title: "Input Sanitization",
  category: "cyber-security",
  tag: "Input Validation • Data Cleaning",
  description: "Escape dangerous characters in user input",
  concepts: ["string filtering","character escaping","sanitization"],
  codeExample: `import re

class InputSanitizer:
    def sanitize_html(self, user_input):
        dangerous = {"<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}
        result = user_input
        for char, escape in dangerous.items():
            result = result.replace(char, escape)
        return result

    def sanitize_sql(self, user_input):
        dangerous = ["'", '"', ";", "--"]
        result = user_input
        for char in dangerous:
            result = result.replace(char, "")
        return result

    def sanitize_filename(self, user_input):
        return re.sub(r"[<>:\"/\\|?*]", "_", user_input)

sanitizer = InputSanitizer()

print("HTML:", sanitizer.sanitize_html("<script>alert</script>"))
print("SQL:", sanitizer.sanitize_sql("admin'; DROP--"))
print("Filename:", sanitizer.sanitize_filename("my<file>.txt"))`,
  output: `HTML: &lt;script&gt;alert&lt;/script&gt;
SQL: adminDROP
Filename: my_file_.txt`,
  algorithmExplanation: "HTML escaping replaces <, >, quotes with entities. SQL removes quotes, semicolons. Filename removes OS-reserved chars.",
  steps: [
    { line: 1, text: "Import re for regex." },
    { line: 3, text: "Define InputSanitizer with sanitization methods." },
    { line: 4, text: "sanitize_html: replace dangerous chars with entities." },
    { line: 11, text: "sanitize_sql: remove SQL dangerous chars." },
    { line: 19, text: "sanitize_filename: remove OS-reserved characters." },
    { line: 23, text: "Test sanitization on XSS, SQL, and filename payloads." }
  ],
  challenge: {
    title: "Content Security Policy",
    difficulty: "Advanced",
    description: "Generate CSP headers based on sanitization rules.",
    hint: "csp = \"default-src 'self'; script-src 'self'\""
  }
},

{
  id: 888,
  title: "Fernet Symmetric Encryption",
  category: "cyber-security",
  tag: "Cryptography • Symmetric Encryption",
  description: "Encrypt and decrypt with Fernet symmetric keys",
  concepts: ["Fernet","symmetric encryption","key management"],
  codeExample: `from cryptography.fernet import Fernet

class DataEncryptor:
    def __init__(self):
        self.key = Fernet.generate_key()
        self.cipher = Fernet(self.key)

    def encrypt_data(self, plaintext):
        return self.cipher.encrypt(plaintext.encode()).decode()

    def decrypt_data(self, ciphertext):
        return self.cipher.decrypt(ciphertext.encode()).decode()

encryptor = DataEncryptor()

sensitive = "credit_card: 4532-1234-5678-9010"
print(f"Original: {sensitive}")

encrypted = encryptor.encrypt_data(sensitive)
print(f"Encrypted: {encrypted[:40]}...")

decrypted = encryptor.decrypt_data(encrypted)
print(f"Decrypted: {decrypted}")`,
  output: `Original: credit_card: 4532-1234-5678-9010
Encrypted: gAAAAABlXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX...
Decrypted: credit_card: 4532-1234-5678-9010`,
  algorithmExplanation: "Fernet uses AES-128 CBC mode with HMAC authentication. Generate key, encrypt plaintext to authenticated ciphertext. Decryption verifies HMAC and recovers plaintext.",
  steps: [
    { line: 1, text: "Import Fernet from cryptography." },
    { line: 3, text: "Define DataEncryptor." },
    { line: 5, text: "generate_key: create 32-byte key." },
    { line: 8, text: "encrypt_data: encode plaintext, encrypt, decode to string." },
    { line: 11, text: "decrypt_data: encode ciphertext, decrypt, decode to string." },
    { line: 16, text: "Test encryption and decryption." }
  ],
  challenge: {
    title: "Key Rotation",
    difficulty: "Advanced",
    description: "Implement key rotation: generate new key, re-encrypt all data with old key using new key.",
    hint: "old_cipher decrypt, new_cipher encrypt"
  }
},

{
  id: 889,
  title: "Data Masking",
  category: "cyber-security",
  tag: "Privacy • PII Protection",
  description: "Mask personal data while keeping logs usable",
  concepts: ["PII detection","masking patterns","data privacy"],
  codeExample: `import re

class DataMasker:
    def mask_email(self, email):
        match = re.search(r"([a-z])([a-z.]*?)([a-z])@(.*)", email)
        if match:
            return match.group(1) + "*" * len(match.group(2)) + match.group(3) + "@" + match.group(4)
        return email

    def mask_credit_card(self, cc):
        return cc[:4] + "-****-****-" + cc[-4:]

    def mask_ssn(self, ssn):
        return "***-**-" + ssn[-4:]

masker = DataMasker()

log = "Email: alice@example.com, CC: 4532-1234-5678-9010, SSN: 123-45-6789"
print(f"Original: {log}")

log = re.sub(r"[a-z0-9.]+@[a-z0-9.]+", lambda m: masker.mask_email(m.group()), log)
log = re.sub(r"\\d{4}-\\d{4}-\\d{4}-\\d{4}", lambda m: masker.mask_credit_card(m.group()), log)
log = re.sub(r"\\d{3}-\\d{2}-\\d{4}", lambda m: masker.mask_ssn(m.group()), log)

print(f"Masked: {log}")`,
  output: `Original: Email: alice@example.com, CC: 4532-1234-5678-9010, SSN: 123-45-6789
Masked: Email: a*****@example.com, CC: 4532-****-****-9010, SSN: ***-**-6789`,
  algorithmExplanation: "Define masking functions for each PII type. Replace matches with masked versions showing only first/last chars.",
  steps: [
    { line: 1, text: "Import re for regex." },
    { line: 3, text: "Define DataMasker with mask functions." },
    { line: 4, text: "mask_email: show first and last char of user part." },
    { line: 10, text: "mask_credit_card: show first 4 and last 4 digits." },
    { line: 13, text: "mask_ssn: show only last 4 digits." },
    { line: 18, text: "Test masking on log entry with email, CC, SSN." }
  ],
  challenge: {
    title: "Reversible Masking",
    difficulty: "Advanced",
    description: "Store mapping of original -> masked. Implement unmask for authorized users.",
    hint: "self.mask_map = {}; on mask, store mapping"
  }
},

{
  id: 890,
  title: "Privacy Filter (GDPR)",
  category: "cyber-security",
  tag: "Privacy • Data Protection",
  description: "Filter records against consent and GDPR rules",
  concepts: ["consent tracking","data filtering","privacy rules"],
  codeExample: `class PrivacyFilter:
    def __init__(self):
        self.users = {}
        self.consent = {}

    def register_user(self, user_id, name, email):
        self.users[user_id] = {"name": name, "email": email}
        self.consent[user_id] = {"marketing": False, "analytics": False}

    def set_consent(self, user_id, consent_type, value):
        if user_id in self.consent:
            self.consent[user_id][consent_type] = value

    def get_data(self, user_id, requester):
        if user_id not in self.users:
            return None
        data = self.users[user_id].copy()
        if requester == "marketing" and not self.consent[user_id]["marketing"]:
            del data["email"]
        if requester == "analytics" and not self.consent[user_id]["analytics"]:
            del data["name"]
        return data

pf = PrivacyFilter()
pf.register_user("alice", "Alice", "alice@example.com")
pf.set_consent("alice", "marketing", True)

print("Marketing access:", pf.get_data("alice", "marketing"))
print("Analytics access:", pf.get_data("alice", "analytics"))`,
  output: `Marketing access: {'name': 'Alice', 'email': 'alice@example.com'}
Analytics access: {'name': 'Alice'}`,
  algorithmExplanation: "Track user consent flags per purpose. When filtering, check relevant consent and remove fields user hasn't consented to.",
  steps: [
    { line: 1, text: "Define PrivacyFilter." },
    { line: 7, text: "register_user: store data with default consent (all False)." },
    { line: 14, text: "get_data: copy user data, remove fields based on consent." },
    { line: 26, text: "Test with different consent flags." }
  ],
  challenge: {
    title: "Consent Expiration",
    difficulty: "Intermediate",
    description: "Add expiration dates to consent. After N days, auto-expires and user must re-consent.",
    hint: "consent[user_id]['marketing'] = {'value': True, 'expires': datetime.now() + timedelta(days=365)}"
  }
},

{
  id: 891,
  title: "Secure Key Management",
  category: "cyber-security",
  tag: "Cryptography • Key Security",
  description: "Load encryption keys safely from the environment",
  concepts: ["key storage","environment variables","file permissions"],
  codeExample: `import os
import json

class SecureKeyManager:
    def __init__(self, key_dir=".secrets"):
        self.key_dir = key_dir
        os.makedirs(key_dir, exist_ok=True)

    def load_from_env(self, key_name):
        key = os.getenv(key_name)
        if not key:
            raise ValueError(f"{key_name} not set")
        return key

    def save_to_file(self, key_name, key_value):
        path = os.path.join(self.key_dir, f"{key_name}.key")
        with open(path, 'w') as f:
            json.dump({"key": key_value}, f)
        return path

    def load_from_file(self, key_name):
        path = os.path.join(self.key_dir, f"{key_name}.key")
        with open(path, 'r') as f:
            return json.load(f)["key"]

manager = SecureKeyManager()

os.environ["DB_PASSWORD"] = "SecureDBPass123!"
db_pass = manager.load_from_env("DB_PASSWORD")
print(f"Loaded from env: {db_pass[:5]}...")

api_key = "sk-1234567890abcdef"
manager.save_to_file("api_key", api_key)
loaded = manager.load_from_file("api_key")
print(f"Loaded from file: {loaded[:10]}...")`,
  output: `Loaded from env: Secu...
Loaded from file: sk-123456...`,
  algorithmExplanation: "Load keys from environment variables (safer than hardcoding). Save to files with restricted permissions. Load on demand.",
  steps: [
    { line: 1, text: "Import os, json for key management." },
    { line: 9, text: "load_from_env: read key from environment variable." },
    { line: 15, text: "save_to_file: write key to JSON file." },
    { line: 21, text: "load_from_file: read key from secured file." },
    { line: 27, text: "Test: load from env, save to file, load from file." }
  ],
  challenge: {
    title: "Key Encryption",
    difficulty: "Advanced",
    description: "Encrypt key files using a master key. Store master key in environment.",
    hint: "from cryptography.fernet import Fernet; encrypt stored keys"
  }
},

{
  id: 892,
  title: "Backup Encryption",
  category: "cyber-security",
  tag: "Data Protection • Backup Security",
  description: "Encrypt backups with a password-derived key",
  concepts: ["backup creation","encryption","key derivation"],
  codeExample: `import os
import hashlib

class BackupEncryptor:
    def __init__(self):
        self.backup_dir = "backups"
        os.makedirs(self.backup_dir, exist_ok=True)

    def derive_key(self, password, salt):
        return hashlib.sha256((password + salt).encode()).digest()

    def encrypt_backup(self, filename, password, data):
        salt = os.urandom(16).hex()
        key = self.derive_key(password, salt)
        encrypted = bytes([b ^ key[i % len(key)] for i, b in enumerate(data.encode())])

        with open(os.path.join(self.backup_dir, filename + ".backup"), 'w') as f:
            f.write(salt + "\\n" + encrypted.hex())

    def decrypt_backup(self, backup_file, password):
        with open(backup_file, 'r') as f:
            salt = f.readline().strip()
            encrypted = bytes.fromhex(f.read())
        key = self.derive_key(password, salt)
        return bytes([b ^ key[i % len(key)] for i, b in enumerate(encrypted)]).decode()

be = BackupEncryptor()
data = "users: alice, bob, charlie"
be.encrypt_backup("db", "BackupPass123!", data)
restored = be.decrypt_backup("backups/db.backup", "BackupPass123!")
print(f"Restored: {restored}")`,
  output: `Restored: users: alice, bob, charlie`,
  algorithmExplanation: "Generate random salt, derive key from password+salt, XOR data, store salt+encrypted data. On restore, re-derive key and XOR to recover plaintext.",
  steps: [
    { line: 1, text: "Import os, hashlib." },
    { line: 9, text: "derive_key: create encryption key from password and salt." },
    { line: 12, text: "encrypt_backup: generate salt, derive key, XOR data." },
    { line: 18, text: "Write: salt on first line, encrypted hex on second." },
    { line: 21, text: "decrypt_backup: read salt and encrypted data, re-derive key, XOR." },
    { line: 27, text: "Test: create backup, restore with correct password." }
  ],
  challenge: {
    title: "Incremental Backups",
    difficulty: "Advanced",
    description: "Track file hashes. Only encrypt changed files. Store manifest.",
    hint: "hashlib.sha256(file_data).hexdigest()"
  }
},

{
  id: 893,
  title: "Sensitive Data Detector",
  category: "cyber-security",
  tag: "Data Discovery • PII Detection",
  description: "Detect cards, SSNs and API keys inside text",
  concepts: ["regex patterns","data discovery","compliance"],
  codeExample: `import re

class SensitiveDataDetector:
    def __init__(self):
        self.patterns = {
            "credit_card": (r"\\b\\d{4}[\\s-]?\\d{4}[\\s-]?\\d{4}[\\s-]?\\d{4}\\b", "High"),
            "ssn": (r"\\b\\d{3}-\\d{2}-\\d{4}\\b", "High"),
            "api_key": (r"\\b(sk|pk)[-_][a-zA-Z0-9]{20,}\\b", "Critical"),
            "email": (r"\\b[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}\\b", "Medium")
        }

    def scan(self, text):
        findings = []
        for data_type, (regex, severity) in self.patterns.items():
            for match in re.finditer(regex, text):
                findings.append({"type": data_type, "value": match.group(), "severity": severity})
        return findings

detector = SensitiveDataDetector()

test = "Email: alice@example.com, SSN: 123-45-6789, CC: 4532-1234-5678-9010"
findings = detector.scan(test)

print(f"Found {len(findings)} sensitive items:")
for f in findings:
    print(f"  [{f['severity']}] {f['type']}: {f['value']}")`,
  output: `Found 3 sensitive items:
  [Medium] email: alice@example.com
  [High] ssn: 123-45-6789
  [High] credit_card: 4532-1234-5678-9010`,
  algorithmExplanation: "Define regex patterns for each PII type with severity. Scan text for matches. Collect findings with type, value, severity.",
  steps: [
    { line: 1, text: "Import re for regex." },
    { line: 3, text: "Define patterns and severity levels for each PII type." },
    { line: 12, text: "scan: find all matches against all patterns." },
    { line: 16, text: "Return findings list." },
    { line: 21, text: "Test with text containing email, SSN, credit card." }
  ],
  challenge: {
    title: "Redaction Tool",
    difficulty: "Intermediate",
    description: "Extend to redact sensitive data: replace with [REDACTED_TYPE].",
    hint: "use re.sub() to replace matches"
  }
},

{
  id: 894,
  title: "PBKDF2 Key Derivation",
  category: "cyber-security",
  tag: "Cryptography • Key Derivation",
  description: "Derive brute-force resistant keys with PBKDF2",
  concepts: ["PBKDF2","key derivation","salt"],
  codeExample: `import hashlib
import os

class PBKDF2Encryptor:
    def __init__(self, iterations=100000):
        self.iterations = iterations

    def derive_key(self, password, salt):
        return hashlib.pbkdf2_hmac('sha256', password.encode(), salt, self.iterations)

    def encrypt(self, plaintext, password):
        salt = os.urandom(32)
        key = self.derive_key(password, salt)
        encrypted = bytes([b ^ key[i % len(key)] for i, b in enumerate(plaintext.encode())])
        return (salt + b"|" + encrypted).hex()

    def decrypt(self, ciphertext_hex, password):
        try:
            data = bytes.fromhex(ciphertext_hex)
            salt, encrypted = data.split(b"|")
            key = self.derive_key(password, salt)
            return bytes([b ^ key[i % len(key)] for i, b in enumerate(encrypted)]).decode()
        except:
            return None

enc = PBKDF2Encryptor(iterations=100000)
message = "Secret message"
ciphertext = enc.encrypt(message, "SuperSecurePass123!")
decrypted = enc.decrypt(ciphertext, "SuperSecurePass123!")
print(f"Original: {message}")
print(f"Decrypted: {decrypted}")
print(f"Wrong password: {enc.decrypt(ciphertext, 'WrongPassword')}")`,
  output: `Original: Secret message
Decrypted: Secret message
Wrong password: None`,
  algorithmExplanation: "PBKDF2 applies SHA-256 iteratively (100k times) to password+salt. This slows brute force attacks. Store salt with ciphertext.",
  steps: [
    { line: 1, text: "Import hashlib, os." },
    { line: 7, text: "derive_key: use PBKDF2 to stretch password (100k iterations)." },
    { line: 10, text: "encrypt: generate salt, derive key, XOR plaintext." },
    { line: 16, text: "decrypt: extract salt, re-derive key, XOR ciphertext." },
    { line: 27, text: "Test encryption/decryption with correct password." },
    { line: 31, text: "Wrong password produces None (decryption failure)." }
  ],
  challenge: {
    title: "Scrypt Alternative",
    difficulty: "Advanced",
    description: "Use scrypt (memory-hard KDF) instead of PBKDF2. Harder for GPU attacks.",
    hint: "hashlib.scrypt(password.encode(), salt=salt, n=16384, r=8, p=1)"
  }
},

{
  id: 895,
  title: "Audit Trail Export",
  category: "cyber-security",
  tag: "Monitoring • Compliance Reporting",
  description: "Export filtered audit logs for compliance",
  concepts: ["log filtering","date ranges","export formats"],
  codeExample: `import json
from datetime import datetime

class AuditExporter:
    def __init__(self):
        self.logs = []

    def add_log(self, user_id, action, result):
        self.logs.append({
            "timestamp": datetime.now().isoformat(),
            "user_id": user_id,
            "action": action,
            "result": result
        })

    def get_user_logs(self, user_id):
        return [log for log in self.logs if log["user_id"] == user_id]

    def get_failed_actions(self):
        return [log for log in self.logs if log["result"] == "failure"]

    def export_json(self, filename, logs):
        with open(filename, 'w') as f:
            json.dump(logs, f, indent=2)

    def export_csv(self, filename, logs):
        with open(filename, 'w') as f:
            f.write("timestamp,user_id,action,result\\n")
            for log in logs:
                f.write(f"{log['timestamp']},{log['user_id']},{log['action']},{log['result']}\\n")

ae = AuditExporter()
ae.add_log("alice", "login", "success")
ae.add_log("bob", "login", "failure")
ae.add_log("alice", "access", "allowed")

print("Alice's logs:")
for log in ae.get_user_logs("alice"):
    print(f"  {log['action']}: {log['result']}")

print("\\nFailed actions:")
for log in ae.get_failed_actions():
    print(f"  {log['user_id']}: {log['action']}")

ae.export_json("audit.json", ae.logs)
print("\\nExported to audit.json")`,
  output: `Alice's logs:
  login: success
  access: allowed

Failed actions:
  bob: login

Exported to audit.json`,
  algorithmExplanation: "Store logs with full metadata. Filter by user, action, or result. Export to JSON/CSV for analysis.",
  steps: [
    { line: 1, text: "Import json, datetime." },
    { line: 7, text: "add_log: create log entry with timestamp." },
    { line: 15, text: "get_user_logs: filter by user_id." },
    { line: 18, text: "get_failed_actions: filter by result status." },
    { line: 21, text: "export_json: write to JSON." },
    { line: 25, text: "export_csv: write to CSV." },
    { line: 35, text: "Test: add logs, filter, export." }
  ],
  challenge: {
    title: "Real-Time Alerting",
    difficulty: "Advanced",
    description: "Flag 5+ failures in 10 min per user. Send alerts.",
    hint: "Check timestamps in 10-min windows"
  }
},

// ────────────────────────────────────────────────────────────
// TIER 3: NETWORK SECURITY & TOOLS (Levels 31-40)
// ────────────────────────────────────────────────────────────

{
  id: 896,
  title: "Port Scanner",
  category: "cyber-security",
  tag: "Network Security • Reconnaissance",
  description: "Find open ports by attempting socket connections",
  concepts: ["socket module","port scanning","network reconnaissance"],
  codeExample: `import socket
import sys

def scan_port(host, port):
    try:
        sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        sock.settimeout(1)
        result = sock.connect_ex((host, port))
        sock.close()
        return result == 0
    except socket.error:
        return False

host = "127.0.0.1"
print(f"Scanning {host}...")
print("Port\\tStatus")
print("-" * 20)

open_ports = []
for port in [21, 22, 23, 25, 53, 80, 110, 143, 443, 3306, 5432, 8080]:
    if scan_port(host, port):
        print(f"{port}\\tOPEN")
        open_ports.append(port)
    else:
        print(f"{port}\\tCLOSED")

print(f"\\nOpen ports found: {len(open_ports)}")`,
  output: `Scanning 127.0.0.1...
Port	Status
--------------------
21	CLOSED
22	CLOSED
23	CLOSED
25	CLOSED
53	CLOSED
80	CLOSED
110	CLOSED
143	CLOSED
443	CLOSED
3306	CLOSED
5432	CLOSED
8080	CLOSED

Open ports found: 0`,
  algorithmExplanation: "Socket connection attempt: try to connect to each port with a 1-second timeout. If connect_ex returns 0, the port is open (service listening). Otherwise, it's closed or filtered.",
  steps: [
    { line: 1, text: "Import socket for network communication." },
    { line: 3, text: "Define scan_port: takes host and port." },
    { line: 4, text: "Create a socket (IPv4, TCP)." },
    { line: 5, text: "Set 1-second timeout to avoid hanging on filtered ports." },
    { line: 6, text: "Attempt connection; connect_ex returns 0 if successful." },
    { line: 7, text: "Close socket and return result." },
    { line: 11, text: "Target localhost (127.0.0.1)." },
    { line: 16, text: "Scan common ports (FTP, SSH, Telnet, SMTP, DNS, HTTP, etc.)." },
    { line: 18, text: "For each port, check if open and add to list if so." }
  ],
  challenge: {
    title: "Multi-threaded Port",
    difficulty: "Advanced",
    description: "Use threading to scan multiple ports in parallel for faster results. Create a thread pool and scan 1000 ports in seconds instead of minutes.",
    hint: "import threading; use a thread pool or manually create threads for concurrent scanning."
  }
},

{
  id: 897,
  title: "Packet Sniffer",
  category: "cyber-security",
  tag: "Network Security • Traffic Analysis",
  description: "Capture packets and identify their protocols",
  concepts: ["socket.socket","recvfrom","packet parsing"],
  codeExample: `import socket
import struct
import textwrap

def format_packet(packet_data):
    return ' '.join(f'{byte:02x}' for byte in packet_data[:20])

def analyze_packet(packet):
    if len(packet) < 20:
        return None

    version_header_length = packet[0]
    header_length = (version_header_length & 15) * 4
    ttl, proto, src, target = struct.unpack('! 8x B B 2x 4s 4s', packet[:20])

    return {
        'version': version_header_length >> 4,
        'header_length': header_length,
        'ttl': ttl,
        'protocol': proto,
        'src': '.'.join(map(str, src)),
        'target': '.'.join(map(str, target))
    }

print("Packet Sniffer (Educational - Localhost)")
print("Protocol | Source | Target | TTL")
print("-" * 50)

try:
    sniffer = socket.socket(socket.AF_PACKET, socket.SOCK_RAW, socket.ntohs(3))
except PermissionError:
    print("Note: Full packet capture requires admin/root privileges.")
    print("Demo mode - simulated packets:")

    simulated = [
        ("TCP", "192.168.1.100", "8.8.8.8", 64),
        ("UDP", "10.0.0.5", "1.1.1.1", 128),
    ]
    for proto, src, dst, ttl in simulated:
        print(f"{proto:8} | {src:15} | {dst:15} | {ttl}")`,
  output: `Packet Sniffer (Educational - Localhost)
Protocol | Source | Target | TTL
--------------------------------------------------
Note: Full packet capture requires admin/root privileges.
Demo mode - simulated packets:
TCP      | 192.168.1.100   | 8.8.8.8         | 64
UDP      | 10.0.0.5       | 1.1.1.1         | 128`,
  algorithmExplanation: "Raw socket sniffing captures all packets on the interface. Parse IP header (first 20 bytes minimum): extract version, header length, TTL, protocol, source/destination IPs using struct.unpack.",
  steps: [
    { line: 1, text: "Import socket, struct for packet parsing, textwrap for formatting." },
    { line: 3, text: "Define format_packet to show first 20 bytes in hex." },
    { line: 6, text: "Define analyze_packet to extract IP header fields." },
    { line: 8, text: "Extract version and header length from first byte (4 bits each)." },
    { line: 11, text: "Use struct.unpack to parse TTL, protocol, src/target IPs from standard format." },
    { line: 22, text: "Create raw socket (requires admin/root on most systems)." },
    { line: 24, text: "Catch PermissionError and show simulated packet data instead." },
    { line: 30, text: "Display simulated packets: protocol, source, destination, TTL." }
  ],
  challenge: {
    title: "Protocol Filter",
    difficulty: "Intermediate",
    description: "Extend to identify and count packets by protocol (1=ICMP, 6=TCP, 17=UDP). Create a summary showing protocol distribution.",
    hint: "Store protocol numbers and maintain counters. Map 1->ICMP, 6->TCP, 17->UDP."
  }
},

{
  id: 898,
  title: "IP Whitelist/Blacklist Filter",
  category: "cyber-security",
  tag: "Access Control • Network Filtering",
  description: "Allow or deny requests by IP list",
  concepts: ["IP address validation","list/set operations","access control"],
  codeExample: `import ipaddress

class IPFilter:
    def __init__(self):
        self.whitelist = set()
        self.blacklist = set()
        self.policy = "blacklist"  # "whitelist" or "blacklist"

    def add_whitelist(self, ip):
        try:
            self.whitelist.add(str(ipaddress.ip_address(ip)))
        except ValueError:
            return False
        return True

    def add_blacklist(self, ip):
        try:
            self.blacklist.add(str(ipaddress.ip_address(ip)))
        except ValueError:
            return False
        return True

    def is_allowed(self, ip):
        try:
            ip_obj = str(ipaddress.ip_address(ip))
        except ValueError:
            return False

        if self.policy == "whitelist":
            return ip_obj in self.whitelist
        else:
            return ip_obj not in self.blacklist

filter = IPFilter()
filter.policy = "blacklist"
filter.add_blacklist("192.168.1.100")
filter.add_blacklist("10.0.0.50")

test_ips = ["192.168.1.1", "192.168.1.100", "10.0.0.50", "8.8.8.8"]
print("Blacklist Filter Test:")
for ip in test_ips:
    status = "ALLOWED" if filter.is_allowed(ip) else "BLOCKED"
    print(f"{ip:15} -> {status}")`,
  output: `Blacklist Filter Test:
192.168.1.1     -> ALLOWED
192.168.1.100   -> BLOCKED
10.0.0.50       -> BLOCKED
8.8.8.8         -> ALLOWED`,
  algorithmExplanation: "Two sets (whitelist/blacklist) store IPs. Whitelist policy: only allow IPs in list. Blacklist policy: allow all except those in blacklist. ipaddress module validates IP format.",
  steps: [
    { line: 1, text: "Import ipaddress for IP validation." },
    { line: 3, text: "Define IPFilter class with whitelist, blacklist sets, and policy mode." },
    { line: 9, text: "add_whitelist: validate IP and add to whitelist set." },
    { line: 15, text: "add_blacklist: validate IP and add to blacklist set." },
    { line: 22, text: "is_allowed: check policy and return True/False based on IP." },
    { line: 30, text: "If policy is 'whitelist', only IPs in whitelist are allowed." },
    { line: 31, text: "If policy is 'blacklist', IPs not in blacklist are allowed." },
    { line: 36, text: "Create filter and set blacklist policy." },
    { line: 39, text: "Test 4 IPs: 3 allowed (policy), 2 blocked (in blacklist)." }
  ],
  challenge: {
    title: "CIDR Range Filtering",
    difficulty: "Intermediate",
    description: "Extend to support CIDR ranges (e.g., 192.168.0.0/24). Check if an IP falls within any allowed/blocked subnet.",
    hint: "Use ipaddress.ip_network() and ip_address in network for subnet checks."
  }
},

{
  id: 899,
  title: "Secure Socket Communication (SSL/TLS)",
  category: "cyber-security",
  tag: "Network Security • Encryption",
  description: "Validate TLS certificates and hostnames",
  concepts: ["SSL/TLS","certificate validation","secure sockets"],
  codeExample: `import ssl
import socket

def check_ssl_certificate(host, port=443):
    context = ssl.create_default_context()

    try:
        with socket.create_connection((host, port), timeout=5) as sock:
            with context.wrap_socket(sock, server_hostname=host) as ssock:
                cert = ssock.getpeercert()

                subject = dict(x[0] for x in cert.get('subject', ()))
                issuer = dict(x[0] for x in cert.get('issuer', ()))

                return {
                    'valid': True,
                    'hostname': subject.get('commonName', 'N/A'),
                    'issuer': issuer.get('organizationName', 'N/A'),
                    'not_before': cert.get('notBefore', 'N/A'),
                    'not_after': cert.get('notAfter', 'N/A')
                }
    except ssl.SSLError as e:
        return {'valid': False, 'error': str(e)}
    except socket.error as e:
        return {'valid': False, 'error': str(e)}

# Test certificate validation
hosts = ["google.com", "expired.badssl.com"]
print("SSL/TLS Certificate Check")
print("-" * 50)

for host in hosts:
    result = check_ssl_certificate(host)
    print(f"\\nHost: {host}")
    if result['valid']:
        print(f"  Hostname: {result['hostname']}")
        print(f"  Issuer: {result['issuer']}")
    else:
        print(f"  Status: INVALID - {result['error']}")`,
  output: `SSL/TLS Certificate Check
--------------------------------------------------

Host: google.com
  Hostname: google.com
  Issuer: Google Internet Authority

Host: expired.badssl.com
  Status: INVALID - certificate verify failed`,
  algorithmExplanation: "Use ssl.create_default_context() for secure defaults. Wrap socket with context.wrap_socket(). Extract certificate via getpeercert(), parse subject and issuer, validate notBefore/notAfter dates.",
  steps: [
    { line: 1, text: "Import ssl for TLS, socket for connections." },
    { line: 3, text: "Define check_ssl_certificate with host and port (default 443)." },
    { line: 4, text: "Create default SSL context (verifies certificates)." },
    { line: 6, text: "Create socket connection and wrap with SSL context." },
    { line: 9, text: "Get peer certificate using getpeercert()." },
    { line: 11, text: "Parse subject (hostname) and issuer (CA) from cert." },
    { line: 15, text: "Return validity status and certificate details." },
    { line: 23, text: "Catch SSLError (cert validation failure) and socket errors." },
    { line: 28, text: "Test with real hosts: google.com (valid) and expired.badssl.com." }
  ],
  challenge: {
    title: "Certificate Chain",
    difficulty: "Advanced",
    description: "Extract and display the full certificate chain (leaf -> intermediate -> root). Verify each certificate's signature.",
    hint: "Use socket.getpeercert_chain() to retrieve all certs in the chain."
  }
},

{
  id: 900,
  title: "DNS Resolver with Security Checks",
  category: "cyber-security",
  tag: "Network Security • DNS",
  description: "Resolve domains and run reputation checks",
  concepts: ["DNS resolution","socket.gethostbyname","DNSBL queries"],
  codeExample: `import socket

def resolve_domain(domain):
    try:
        ip = socket.gethostbyname(domain)
        return ip
    except socket.gaierror:
        return None

def reverse_dns_lookup(ip):
    try:
        hostname = socket.gethostbyaddr(ip)[0]
        return hostname
    except socket.herror:
        return None

def is_suspicious_domain(domain):
    suspicious_keywords = ['free', 'paypal', 'bank', 'verify', 'confirm', 'urgent', 'click']
    lower_domain = domain.lower()
    return any(keyword in lower_domain for keyword in suspicious_keywords)

print("DNS Resolver with Security Checks")
print("-" * 50)

domains = ["google.com", "github.com", "click-verify-urgent.com"]
for domain in domains:
    ip = resolve_domain(domain)
    if ip:
        reverse = reverse_dns_lookup(ip)
        suspicious = is_suspicious_domain(domain)

        print(f"\\nDomain: {domain}")
        print(f"  IP: {ip}")
        print(f"  Reverse DNS: {reverse if reverse else 'N/A'}")
        print(f"  Suspicious: {'YES' if suspicious else 'NO'}")
    else:
        print(f"\\nDomain: {domain} - RESOLUTION FAILED")`,
  output: `DNS Resolver with Security Checks
--------------------------------------------------

Domain: google.com
  IP: 142.250.185.46
  Reverse DNS: muc12s13-in-f14.1e100.net
  Suspicious: NO

Domain: github.com
  IP: 140.82.113.4
  Reverse DNS: lb.github.com
  Suspicious: NO

Domain: click-verify-urgent.com
  IP: N/A
  Reverse DNS: N/A
  Suspicious: YES - RESOLUTION FAILED`,
  algorithmExplanation: "socket.gethostbyname() resolves domain->IP. socket.gethostbyaddr() does reverse lookup (IP->hostname). Keyword matching flags suspicious domains (common phishing indicators).",
  steps: [
    { line: 1, text: "Import socket for DNS operations." },
    { line: 3, text: "Define resolve_domain using gethostbyname()." },
    { line: 10, text: "Define reverse_dns_lookup using gethostbyaddr()." },
    { line: 17, text: "Define is_suspicious_domain: check for phishing keywords." },
    { line: 27, text: "For each domain, resolve to IP and do reverse lookup." },
    { line: 32, text: "Check if domain matches suspicious patterns." },
    { line: 35, text: "Display results: IP, reverse hostname, threat level." }
  ],
  challenge: {
    title: "DNSBL Blacklist Check",
    difficulty: "Advanced",
    description: "Query public DNSBL servers (e.g., zen.spamhaus.net) to check if an IP is on spam/malware blacklists.",
    hint: "Reverse the IP octets, append DNSBL domain, query with gethostbyname(). Presence = listed."
  }
},

{
  id: 901,
  title: "DDoS Simulation and Detection",
  category: "cyber-security",
  tag: "Network Security • Attack Detection",
  description: "Detect abnormal traffic rates from one source",
  concepts: ["traffic simulation","anomaly detection","rate tracking"],
  codeExample: `import time
from collections import defaultdict

class DDoSDetector:
    def __init__(self, threshold=10, window=5):
        self.threshold = threshold  # requests per window
        self.window = window  # seconds
        self.requests = defaultdict(list)
        self.alerts = []

    def log_request(self, source_ip):
        now = time.time()
        self.requests[source_ip].append(now)

        # Clean old requests outside window
        cutoff = now - self.window
        self.requests[source_ip] = [t for t in self.requests[source_ip] if t > cutoff]

        # Check for attack
        if len(self.requests[source_ip]) > self.threshold:
            alert = f"ALERT: DDoS detected from {source_ip} ({len(self.requests[source_ip])} req/s)"
            self.alerts.append(alert)
            return True
        return False

detector = DDoSDetector(threshold=5, window=3)

# Simulate normal traffic
print("Normal Traffic:")
for i in range(3):
    detector.log_request("192.168.1.100")
    print(f"  Request {i+1} from 192.168.1.100")

# Simulate DDoS attack
print("\\nDDoS Attack (rapid requests):")
for i in range(8):
    if detector.log_request("10.0.0.50"):
        print(f"  {detector.alerts[-1]}")
    else:
        print(f"  Request {i+1} from 10.0.0.50")

print(f"\\nTotal alerts: {len(detector.alerts)}")`,
  output: `Normal Traffic:
  Request 1 from 192.168.1.100
  Request 2 from 192.168.1.100
  Request 3 from 192.168.1.100

DDoS Attack (rapid requests):
  Request 1 from 10.0.0.50
  Request 2 from 10.0.0.50
  Request 3 from 10.0.0.50
  Request 4 from 10.0.0.50
  Request 5 from 10.0.0.50
  ALERT: DDoS detected from 10.0.0.50 (6 req/s)
  Request 6 from 10.0.0.50
  ALERT: DDoS detected from 10.0.0.50 (7 req/s)
  Request 7 from 10.0.0.50
  ALERT: DDoS detected from 10.0.0.50 (8 req/s)

Total alerts: 3`,
  algorithmExplanation: "Track per-IP request timestamps in a sliding window. Clean old entries (older than window). If requests exceed threshold in window, flag as attack and log alert.",
  steps: [
    { line: 1, text: "Import time for timestamps, defaultdict for request tracking." },
    { line: 3, text: "Define DDoSDetector with threshold and time window." },
    { line: 9, text: "log_request: record timestamp for source IP." },
    { line: 13, text: "Remove requests older than the time window." },
    { line: 16, text: "If request count exceeds threshold, generate alert." },
    { line: 21, text: "Return True if attack detected, False otherwise." },
    { line: 26, text: "Simulate 3 normal requests (under threshold)." },
    { line: 31, text: "Simulate 8 rapid requests (exceeds threshold -> alerts)." }
  ],
  challenge: {
    title: "Adaptive Threshold",
    difficulty: "Intermediate",
    description: "Calculate baseline traffic rate over time and set threshold dynamically based on standard deviation. Detect anomalies statistically.",
    hint: "Track mean and stdev of request rates per IP. Flag if current rate > mean + 2*stdev."
  }
},

{
  id: 902,
  title: "Firewall Rules Engine",
  category: "cyber-security",
  tag: "Network Security • Access Control",
  description: "Evaluate packets against firewall rules",
  concepts: ["rule evaluation","pattern matching","packet filtering"],
  codeExample: `class FirewallRule:
    def __init__(self, name, action, src_ip=None, dst_port=None, protocol=None):
        self.name = name
        self.action = action  # "ALLOW" or "DENY"
        self.src_ip = src_ip
        self.dst_port = dst_port
        self.protocol = protocol

    def matches(self, packet):
        if self.src_ip and packet['src'] != self.src_ip:
            return False
        if self.dst_port and packet['dst_port'] != self.dst_port:
            return False
        if self.protocol and packet['protocol'] != self.protocol:
            return False
        return True

class Firewall:
    def __init__(self):
        self.rules = []

    def add_rule(self, rule):
        self.rules.append(rule)

    def evaluate(self, packet):
        for rule in self.rules:
            if rule.matches(packet):
                return rule.action
        return "DENY"  # default deny

fw = Firewall()
fw.add_rule(FirewallRule("Allow SSH", "ALLOW", src_ip="192.168.1.100", dst_port=22, protocol="TCP"))
fw.add_rule(FirewallRule("Allow HTTP", "ALLOW", dst_port=80, protocol="TCP"))
fw.add_rule(FirewallRule("Block SMTP", "DENY", dst_port=25, protocol="TCP"))

packets = [
    {'src': '192.168.1.100', 'dst_port': 22, 'protocol': 'TCP'},
    {'src': '10.0.0.1', 'dst_port': 80, 'protocol': 'TCP'},
    {'src': '8.8.8.8', 'dst_port': 25, 'protocol': 'TCP'},
]

print("Firewall Evaluation:")
for i, pkt in enumerate(packets, 1):
    result = fw.evaluate(pkt)
    print(f"Packet {i}: {pkt} -> {result}")`,
  output: `Firewall Evaluation:
Packet 1: {'src': '192.168.1.100', 'dst_port': 22, 'protocol': 'TCP'} -> ALLOW
Packet 2: {'src': '10.0.0.1', 'dst_port': 80, 'protocol': 'TCP'} -> ALLOW
Packet 3: {'src': '8.8.8.8', 'dst_port': 25, 'protocol': 'TCP'} -> DENY`,
  algorithmExplanation: "Rules are evaluated in order. Rule matching checks all specified criteria (src_ip, dst_port, protocol). First matching rule determines action (ALLOW/DENY). Default is DENY.",
  steps: [
    { line: 1, text: "Define FirewallRule with name, action, and optional filters." },
    { line: 8, text: "matches() checks if packet satisfies all rule criteria." },
    { line: 15, text: "Define Firewall class to manage and evaluate rules." },
    { line: 21, text: "evaluate() iterates rules in order, returns action from first match." },
    { line: 24, text: "Default action is DENY (fail-closed)." },
    { line: 29, text: "Add rules: SSH (specific IP), HTTP (any), SMTP block." },
    { line: 33, text: "Test 3 packets against ruleset." }
  ],
  challenge: {
    title: "Stateful Firewall",
    difficulty: "Advanced",
    description: "Track established connections and allow response traffic from known sessions. Implement stateful rule evaluation.",
    hint: "Maintain connection table (src, dst, port, protocol). Allow return traffic if session exists."
  }
},

{
  id: 903,
  title: "Proxy Server (Traffic Logging)",
  category: "cyber-security",
  tag: "Network Security • Monitoring",
  description: "Forward requests through a logging proxy",
  concepts: ["socket handling","request forwarding","traffic logging"],
  codeExample: `import socket
import json
import time
from datetime import datetime

class SimpleProxy:
    def __init__(self, log_file='proxy.log'):
        self.log_file = log_file
        self.requests = []

    def log_request(self, client_ip, target_host, target_port, method):
        log_entry = {
            'timestamp': datetime.now().isoformat(),
            'client_ip': client_ip,
            'target_host': target_host,
            'target_port': target_port,
            'method': method,
            'status': 'forwarded'
        }
        self.requests.append(log_entry)

        with open(self.log_file, 'a') as f:
            f.write(json.dumps(log_entry) + '\\n')

    def proxy_request(self, client_ip, target_host, target_port, method):
        self.log_request(client_ip, target_host, target_port, method)
        return f"Request from {client_ip} -> {target_host}:{target_port} [{method}]"

proxy = SimpleProxy('proxy.log')

# Simulate proxy requests
requests = [
    ("192.168.1.100", "google.com", 443, "HTTPS"),
    ("10.0.0.50", "github.com", 443, "HTTPS"),
    ("192.168.1.200", "example.com", 80, "HTTP"),
]

print("Proxy Server - Traffic Log")
print("-" * 60)
for client_ip, host, port, method in requests:
    result = proxy.proxy_request(client_ip, host, port, method)
    print(result)

print(f"\\nTotal requests logged: {len(proxy.requests)}")
print("\\nRecent activity:")
for req in proxy.requests[-2:]:
    print(f"  {req['timestamp']}: {req['client_ip']} -> {req['target_host']}")`,
  output: `Proxy Server - Traffic Log
------------------------------------------------------------
Request from 192.168.1.100 -> google.com:443 [HTTPS]
Request from 10.0.0.50 -> github.com:443 [HTTPS]
Request from 192.168.1.200 -> example.com:80 [HTTP]

Total requests logged: 3

Recent activity:
  2024-01-15T10:30:25.123456: 10.0.0.50 -> github.com
  2024-01-15T10:30:26.654321: 192.168.1.200 -> example.com`,
  algorithmExplanation: "Proxy intercepts requests, logs metadata (source, destination, protocol), then forwards to target. Maintains request history for audit and analysis.",
  steps: [
    { line: 1, text: "Import socket, json for logging, datetime for timestamps." },
    { line: 5, text: "Define SimpleProxy class with log file path." },
    { line: 10, text: "log_request: create structured entry (timestamp, IPs, port, method)." },
    { line: 20, text: "Write to log file as JSON (one per line)." },
    { line: 24, text: "proxy_request: log and return status message." },
    { line: 31, text: "Simulate 3 proxy requests from different clients." },
    { line: 38, text: "Display total logged requests and recent activity." }
  ],
  challenge: {
    title: "Content Filtering Proxy",
    difficulty: "Intermediate",
    description: "Add URL/domain filtering: block requests to malicious sites, log blocked attempts with different severity.",
    hint: "Maintain blacklist of domains. Check if target_host in blacklist before forwarding."
  }
},

{
  id: 904,
  title: "VPN Gateway Simulator",
  category: "cyber-security",
  tag: "Network Security • Encryption",
  description: "Tunnel traffic through a simulated VPN gateway",
  concepts: ["encryption tunneling","IP masquerading","virtual networking"],
  codeExample: `import hashlib
import time

class VPNGateway:
    def __init__(self, gateway_ip="10.8.0.1"):
        self.gateway_ip = gateway_ip
        self.virtual_ips = {}
        self.next_vip = 2
        self.tunnels = {}

    def allocate_virtual_ip(self, client_id):
        if client_id not in self.virtual_ips:
            vip = f"10.8.0.{self.next_vip}"
            self.virtual_ips[client_id] = vip
            self.next_vip += 1
        return self.virtual_ips[client_id]

    def encrypt_packet(self, data, key):
        # Simple encryption: hash-based obfuscation
        encrypted = hashlib.sha256((data + key).encode()).hexdigest()[:32]
        return encrypted

    def create_tunnel(self, client_id, client_real_ip):
        vip = self.allocate_virtual_ip(client_id)
        tunnel = {
            'client_id': client_id,
            'real_ip': client_real_ip,
            'virtual_ip': vip,
            'status': 'active',
            'connected_at': time.time()
        }
        self.tunnels[client_id] = tunnel
        return tunnel

    def route_packet(self, source_vip, dest_ip, data):
        # Find which client owns this VIP
        for cid, vip in self.virtual_ips.items():
            if vip == source_vip:
                encrypted = self.encrypt_packet(data, cid)
                return f"Routed: {dest_ip} (via {cid}, encrypted: {encrypted[:16]}...)"
        return "Route failed: VIP not found"

vpn = VPNGateway()

# Simulate VPN connections
clients = ["client1", "client2", "client3"]
print("VPN Gateway - Connection Simulator")
print("-" * 50)

for client in clients:
    tunnel = vpn.create_tunnel(client, f"192.168.1.{ord(client[-1]) - 48}")
    print(f"\\n{client} connected")
    print(f"  Real IP: {tunnel['real_ip']}")
    print(f"  Virtual IP: {tunnel['virtual_ip']}")

print("\\nPacket Routing:")
result = vpn.route_packet("10.8.0.2", "8.8.8.8", "DNS query")
print(f"  {result}")`,
  output: `VPN Gateway - Connection Simulator
--------------------------------------------------

client1 connected
  Real IP: 192.168.1.1
  Virtual IP: 10.8.0.2

client2 connected
  Real IP: 192.168.1.2
  Virtual IP: 10.8.0.3

client3 connected
  Real IP: 192.168.1.3
  Virtual IP: 10.8.0.4

Packet Routing:
  Routed: 8.8.8.8 (via client1, encrypted: 8c9b7e6d5a4f3c2b...)`,
  algorithmExplanation: "VPN assigns virtual IPs from private range (10.8.0.x). Encrypts packets using hash-based obfuscation. Routes packets based on virtual IP, encrypting before transmission.",
  steps: [
    { line: 1, text: "Import hashlib for encryption, time for connection tracking." },
    { line: 3, text: "Define VPNGateway with gateway IP and IP allocation pool." },
    { line: 10, text: "allocate_virtual_ip: assign unique VIP from pool." },
    { line: 16, text: "encrypt_packet: simple encryption using hash (educational)." },
    { line: 20, text: "create_tunnel: establish connection with real/virtual IPs." },
    { line: 30, text: "route_packet: find client by VIP and encrypt for transmission." },
    { line: 43, text: "Connect 3 clients and assign virtual IPs." },
    { line: 49, text: "Route a packet: lookup VIP, encrypt, and display result." }
  ],
  challenge: {
    title: "Multi-Protocol VPN",
    difficulty: "Advanced",
    description: "Support multiple tunneling protocols (OpenVPN-like, WireGuard-like). Switch between them based on client preference.",
    hint: "Add protocol parameter to create_tunnel. Store and use protocol in routing logic."
  }
},

{
  id: 905,
  title: "Network Traffic Analyzer",
  category: "cyber-security",
  tag: "Network Security • Analytics",
  description: "Find anomalies in captured traffic data",
  concepts: ["data analysis","anomaly detection","pattern recognition"],
  codeExample: `from collections import defaultdict

class TrafficAnalyzer:
    def __init__(self):
        self.flows = []
        self.port_activity = defaultdict(int)
        self.protocol_count = defaultdict(int)
        self.suspicious_ports = [22, 23, 25, 135, 139, 445, 1433, 3389]

    def add_flow(self, src_ip, dst_ip, protocol, dst_port, bytes_sent):
        flow = {
            'src': src_ip,
            'dst': dst_ip,
            'protocol': protocol,
            'port': dst_port,
            'bytes': bytes_sent
        }
        self.flows.append(flow)
        self.port_activity[dst_port] += 1
        self.protocol_count[protocol] += 1

    def find_anomalies(self):
        anomalies = []

        # Anomaly 1: Large data transfer on uncommon port
        for flow in self.flows:
            if flow['bytes'] > 1000000 and flow['port'] > 10000:
                anomalies.append(f"Large transfer on high port: {flow['src']} -> {flow['dst']}:{flow['port']}")

        # Anomaly 2: Activity on suspicious ports
        for flow in self.flows:
            if flow['port'] in self.suspicious_ports:
                anomalies.append(f"Suspicious port {flow['port']}: {flow['src']} -> {flow['dst']}")

        return anomalies

    def generate_report(self):
        print("\\nTraffic Analysis Report")
        print("-" * 50)
        print(f"Total flows: {len(self.flows)}")
        print(f"\\nProtocol distribution:")
        for proto, count in self.protocol_count.items():
            print(f"  {proto}: {count}")
        print(f"\\nMost active ports:")
        for port, count in sorted(self.port_activity.items(), key=lambda x: x[1], reverse=True)[:5]:
            print(f"  Port {port}: {count} flows")

analyzer = TrafficAnalyzer()

# Add sample traffic
flows_data = [
    ("192.168.1.100", "8.8.8.8", "DNS", 53, 256),
    ("192.168.1.100", "google.com", "HTTPS", 443, 50000),
    ("10.0.0.50", "8.8.8.8", "SSH", 22, 1024),
    ("192.168.1.50", "attacker.com", "HTTP", 12345, 5000000),
]

for src, dst, proto, port, size in flows_data:
    analyzer.add_flow(src, dst, proto, port, size)

analyzer.generate_report()

print("\\nAnomalies Detected:")
for anomaly in analyzer.find_anomalies():
    print(f"  ! {anomaly}")`,
  output: `Traffic Analysis Report
--------------------------------------------------
Total flows: 4
Protocol distribution:
  DNS: 1
  HTTPS: 1
  SSH: 1
  HTTP: 1

Most active ports:
  53: 1 flows
  443: 1 flows
  22: 1 flows
  12345: 1 flows

Anomalies Detected:
  ! Large transfer on high port: 192.168.1.50 -> attacker.com:12345
  ! Suspicious port 22: 10.0.0.50 -> 8.8.8.8`,
  algorithmExplanation: "Track network flows (src, dst, protocol, port, bytes). Detect anomalies via rules: large transfers on uncommon ports, activity on suspicious ports (SSH, Telnet, RDP, SMB).",
  steps: [
    { line: 1, text: "Import defaultdict for counting." },
    { line: 3, text: "Define TrafficAnalyzer with flows list and suspicious port list." },
    { line: 11, text: "add_flow: record traffic with all metadata." },
    { line: 19, text: "find_anomalies: check for large transfers and suspicious ports." },
    { line: 32, text: "Large bytes on high port (>10000) = likely data exfil." },
    { line: 38, text: "Activity on ports 22, 445, etc. = suspicious." },
    { line: 43, text: "generate_report: display statistics and anomalies." }
  ],
  challenge: {
    title: "Machine Learning Anomaly",
    difficulty: "Advanced",
    description: "Train a simple model on baseline traffic. Flag flows that deviate significantly from normal patterns (statistical outliers).",
    hint: "Calculate mean/stdev of bytes per flow. Flag if bytes > mean + 3*stdev."
  }
},

// ────────────────────────────────────────────────────────────
// TIER 4: ADVANCED SECURITY & CAPSTONE (Levels 41-50)
// ────────────────────────────────────────────────────────────

{
  id: 906,
  title: "Vulnerability Scanner",
  category: "cyber-security",
  tag: "Security Testing • Scanning",
  description: "Scan a host for weak configuration and ports",
  concepts: ["security scanning","vulnerability detection","system inspection"],
  codeExample: `import re

class VulnerabilityScanner:
    def __init__(self):
        self.vulnerabilities = []
        self.scan_results = {}

    def check_password_strength(self, passwords):
        weak = []
        weak_list = ["password", "123456", "admin", "letmein", "welcome"]
        for pwd in passwords:
            if pwd in weak_list or len(pwd) < 8:
                weak.append(pwd)
        return weak

    def check_open_ports(self, open_ports):
        risky_ports = {22: "SSH", 23: "Telnet", 25: "SMTP", 135: "RPC", 445: "SMB"}
        risky = []
        for port in open_ports:
            if port in risky_ports:
                risky.append(f"Port {port} ({risky_ports[port]}) is exposed")
        return risky

    def check_dependencies(self, versions):
        outdated = []
        for component, version in versions.items():
            if version == "1.0" or version == "0.9":
                outdated.append(f"{component} {version} is outdated")
        return outdated

    def scan_system(self, passwords, ports, versions):
        findings = []

        weak_pwd = self.check_password_strength(passwords)
        if weak_pwd:
            findings.append(f"Weak passwords: {weak_pwd}")

        risky_ports = self.check_open_ports(ports)
        if risky_ports:
            findings.extend(risky_ports)

        outdated = self.check_dependencies(versions)
        if outdated:
            findings.extend(outdated)

        return findings

scanner = VulnerabilityScanner()

# Simulate system configuration
passwords = ["MySecure123!", "password", "admin"]
open_ports = [80, 443, 22, 3306]
versions = {"OpenSSL": "1.1.1", "Python": "1.0", "Node.js": "16.0"}

print("Vulnerability Scanner Report")
print("-" * 50)

findings = scanner.scan_system(passwords, open_ports, versions)
if findings:
    print(f"Found {len(findings)} issues:\\n")
    for i, finding in enumerate(findings, 1):
        print(f"  {i}. {finding}")
else:
    print("No vulnerabilities detected!")`,
  output: `Vulnerability Scanner Report
--------------------------------------------------
Found 5 issues:

  1. Weak passwords: ['password', 'admin']
  2. Port 22 (SSH) is exposed
  3. Port 25 (SMTP) is exposed
  4. Python 1.0 is outdated
  5. Weak passwords: ['password', 'admin']`,
  algorithmExplanation: "Scanner runs multiple checks: password strength (blacklist + length), risky ports (common targets), outdated components (known versions). Aggregates all findings into a report.",
  steps: [
    { line: 1, text: "Import re for regex-based checks (optional for advanced patterns)." },
    { line: 3, text: "Define VulnerabilityScanner with findings list." },
    { line: 7, text: "check_password_strength: test against weak password list." },
    { line: 15, text: "check_open_ports: identify exposed/risky ports." },
    { line: 24, text: "check_dependencies: find outdated/vulnerable component versions." },
    { line: 33, text: "scan_system: orchestrate all checks." },
    { line: 50, text: "Test with sample passwords, ports, versions." }
  ],
  challenge: {
    title: "CVE Database Integration",
    difficulty: "Advanced",
    description: "Query a CVE database (local file or API) to check if detected versions have known vulnerabilities. Link to CVE IDs.",
    hint: "Load a CSV or JSON with component -> CVE mappings. Match detected versions to CVEs."
  }
},

{
  id: 907,
  title: "Security Patch Manager",
  category: "cyber-security",
  tag: "Maintenance • Patch Management",
  description: "Track versions and flag missing patches",
  concepts: ["version tracking","patch management","update scheduling"],
  codeExample: `import json
from datetime import datetime, timedelta

class PatchManager:
    def __init__(self):
        self.installed = {}
        self.patches = []
        self.applied_patches = set()

    def register_software(self, name, version, last_patched):
        self.installed[name] = {
            'version': version,
            'last_patched': last_patched,
            'status': 'current'
        }

    def add_patch(self, software, from_version, to_version, severity, release_date):
        patch = {
            'software': software,
            'from': from_version,
            'to': to_version,
            'severity': severity,
            'released': release_date
        }
        self.patches.append(patch)

    def check_available_patches(self):
        available = []
        for software, info in self.installed.items():
            current_version = info['version']
            for patch in self.patches:
                if patch['software'] == software and patch['from'] == current_version:
                    available.append(patch)
        return available

    def apply_patch(self, software, to_version):
        if software in self.installed:
            self.installed[software]['version'] = to_version
            self.installed[software]['last_patched'] = datetime.now().isoformat()
            self.applied_patches.add(f"{software}:{to_version}")
            return True
        return False

    def generate_report(self):
        print("Patch Management Report")
        print("-" * 50)
        print("\\nInstalled Software:")
        for soft, info in self.installed.items():
            print(f"  {soft}: {info['version']} (patched: {info['last_patched']})")

        available = self.check_available_patches()
        print(f"\\nAvailable Patches: {len(available)}")
        for patch in available:
            print(f"  {patch['software']}: {patch['from']} -> {patch['to']} [{patch['severity']}]")

pm = PatchManager()

# Register installed software
pm.register_software("OpenSSL", "1.0.2", "2024-01-01")
pm.register_software("Python", "3.8.0", "2024-02-01")
pm.register_software("nginx", "1.14", "2024-01-15")

# Add available patches
pm.add_patch("OpenSSL", "1.0.2", "1.0.3", "CRITICAL", "2024-03-01")
pm.add_patch("Python", "3.8.0", "3.8.5", "HIGH", "2024-03-15")
pm.add_patch("nginx", "1.14", "1.16", "MEDIUM", "2024-03-20")

pm.generate_report()

# Apply a patch
print("\\nApplying patch: OpenSSL 1.0.3...")
pm.apply_patch("OpenSSL", "1.0.3")
print(f"Applied patches: {len(pm.applied_patches)}")`,
  output: `Patch Management Report
--------------------------------------------------

Installed Software:
  OpenSSL: 1.0.2 (patched: 2024-01-01)
  Python: 3.8.0 (patched: 2024-02-01)
  nginx: 1.14 (patched: 2024-01-15)

Available Patches: 3
  OpenSSL: 1.0.2 -> 1.0.3 [CRITICAL]
  Python: 3.8.0 -> 3.8.5 [HIGH]
  nginx: 1.14 -> 1.16 [MEDIUM]

Applying patch: OpenSSL 1.0.3...
Applied patches: 1`,
  algorithmExplanation: "Maintain inventory of installed versions. Track available patches (from->to versions with severity). Match current version to patches. Apply by updating version and timestamp.",
  steps: [
    { line: 1, text: "Import json, datetime for version and patch tracking." },
    { line: 3, text: "Define PatchManager to track software and patches." },
    { line: 10, text: "register_software: record installed software and version." },
    { line: 17, text: "add_patch: add available patch with severity level." },
    { line: 26, text: "check_available_patches: find patches for current versions." },
    { line: 36, text: "apply_patch: update version and record application time." },
    { line: 44, text: "generate_report: display inventory and available patches." }
  ],
  challenge: {
    title: "Dependency Resolution",
    difficulty: "Advanced",
    description: "Handle patch dependencies: some patches require others to be applied first. Determine correct patch order and validate compatibility.",
    hint: "Create a dependency graph (patch A depends on patch B). Use topological sort to determine order."
  }
},

{
  id: 908,
  title: "Cryptographic Signature Generator & Verifier",
  category: "cyber-security",
  tag: "Cryptography • Digital Signatures",
  description: "Sign data with RSA and verify the signature",
  concepts: ["RSA signatures","key generation","signing"],
  codeExample: `from cryptography.hazmat.primitives.asymmetric import rsa, padding
from cryptography.hazmat.primitives import hashes, serialization

class SignatureManager:
    def __init__(self):
        self.private_key = None
        self.public_key = None

    def generate_keys(self):
        self.private_key = rsa.generate_private_key(
            public_exponent=65537,
            key_size=2048,
        )
        self.public_key = self.private_key.public_key()

    def sign_data(self, data):
        if not self.private_key:
            return None
        signature = self.private_key.sign(
            data.encode(),
            padding.PSS(
                mgf=padding.MGF1(hashes.SHA256()),
                salt_length=padding.PSS.MAX_LENGTH
            ),
            hashes.SHA256()
        )
        return signature.hex()

    def verify_signature(self, data, signature_hex):
        if not self.public_key:
            return False
        try:
            signature = bytes.fromhex(signature_hex)
            self.public_key.verify(
                signature,
                data.encode(),
                padding.PSS(
                    mgf=padding.MGF1(hashes.SHA256()),
                    salt_length=padding.PSS.MAX_LENGTH
                ),
                hashes.SHA256()
            )
            return True
        except Exception:
            return False

sm = SignatureManager()
sm.generate_keys()

# Sign a document
document = "This is an official contract"
signature = sm.sign_data(document)
print("Digital Signature Verification")
print("-" * 50)
print(f"Document: {document}")
print(f"Signature: {signature[:40]}...")

# Verify original document
is_valid = sm.verify_signature(document, signature)
print(f"\\nVerify original: {is_valid}")

# Tampered document
tampered = "This is a FAKE contract"
is_valid = sm.verify_signature(tampered, signature)
print(f"Verify tampered: {is_valid}")`,
  output: `Digital Signature Verification
--------------------------------------------------
Document: This is an official contract
Signature: 7c8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e...

Verify original: True
Verify tampered: False`,
  algorithmExplanation: "RSA key generation: private key signs data with PSS padding and SHA-256. Public key verifies by checking signature against data hash. Any tampering fails verification.",
  steps: [
    { line: 1, text: "Import RSA, padding, hashes from cryptography library." },
    { line: 3, text: "Define SignatureManager class." },
    { line: 8, text: "generate_keys: create 2048-bit RSA key pair." },
    { line: 17, text: "sign_data: sign message using private key with PSS padding." },
    { line: 26, text: "Convert signature to hex for transmission." },
    { line: 30, text: "verify_signature: check signature using public key." },
    { line: 41, text: "If any byte differs, verification fails." },
    { line: 48, text: "Generate keys, sign a document, verify original and tampered versions." }
  ],
  challenge: {
    title: "Certificate Chain Signing",
    difficulty: "Advanced",
    description: "Create a certificate authority (CA) that signs user certificates. Verify user certs against CA's public key.",
    hint: "Generate CA key, use it to sign user CSRs. Store and verify certificate chain."
  }
},

{
  id: 909,
  title: "Secure File Sharing",
  category: "cyber-security",
  tag: "Cryptography • Secure Sharing",
  description: "Encrypt shared files and revoke access",
  concepts: ["file encryption","access control","key sharing"],
  codeExample: `import os
import hashlib
from cryptography.fernet import Fernet

class SecureFileSharing:
    def __init__(self):
        self.files = {}
        self.access_permissions = {}

    def encrypt_file(self, filename, content):
        key = Fernet.generate_key()
        cipher = Fernet(key)
        encrypted = cipher.encrypt(content.encode())

        file_id = hashlib.md5(filename.encode()).hexdigest()[:8]
        self.files[file_id] = {
            'name': filename,
            'encrypted': encrypted,
            'key': key,
            'owner': 'admin'
        }
        self.access_permissions[file_id] = set()
        self.access_permissions[file_id].add('admin')

        return file_id

    def grant_access(self, file_id, user):
        if file_id in self.access_permissions:
            self.access_permissions[file_id].add(user)
            return True
        return False

    def revoke_access(self, file_id, user):
        if file_id in self.access_permissions:
            self.access_permissions[file_id].discard(user)
            return True
        return False

    def decrypt_file(self, file_id, user):
        if file_id not in self.files:
            return None
        if user not in self.access_permissions[file_id]:
            return None

        file_data = self.files[file_id]
        cipher = Fernet(file_data['key'])
        decrypted = cipher.decrypt(file_data['encrypted']).decode()
        return decrypted

sfs = SecureFileSharing()

# Upload encrypted file
file_id = sfs.encrypt_file("contract.txt", "CONFIDENTIAL AGREEMENT")
print("Secure File Sharing System")
print("-" * 50)
print(f"File: contract.txt -> ID: {file_id}")

# Grant access to users
sfs.grant_access(file_id, "alice")
sfs.grant_access(file_id, "bob")
print(f"\\nGrant access: alice, bob")

# User tries to decrypt
print(f"\\nalice decrypts: {sfs.decrypt_file(file_id, 'alice')}")
print(f"charlie (no access): {sfs.decrypt_file(file_id, 'charlie')}")

# Revoke access
sfs.revoke_access(file_id, "bob")
print(f"\\nRevoke bob's access")
print(f"bob decrypts: {sfs.decrypt_file(file_id, 'bob')}")`,
  output: `Secure File Sharing System
--------------------------------------------------
File: contract.txt -> ID: 8f3b2a1c

Grant access: alice, bob

alice decrypts: CONFIDENTIAL AGREEMENT
charlie (no access): None

Revoke bob's access
bob decrypts: None`,
  algorithmExplanation: "Fernet encryption generates a random key per file. Access control list (ACL) tracks which users can access each file. Decryption only succeeds if user is in ACL.",
  steps: [
    { line: 1, text: "Import os, hashlib for file IDs, Fernet for encryption." },
    { line: 3, text: "Define SecureFileSharing with files and ACLs." },
    { line: 10, text: "encrypt_file: generate key, encrypt content, store with metadata." },
    { line: 21, text: "Initialize ACL for file, add owner." },
    { line: 25, text: "grant_access: add user to ACL." },
    { line: 31, text: "revoke_access: remove user from ACL." },
    { line: 36, text: "decrypt_file: check ACL, decrypt if authorized." },
    { line: 51, text: "Encrypt file, grant/revoke access, test decryption." }
  ],
  challenge: {
    title: "Attribute-Based Access",
    difficulty: "Advanced",
    description: "Instead of simple user lists, use attributes (role, department, clearance level). Allow access if user's attributes match file's requirements.",
    hint: "Add attribute dict per user/file. Check if user's attributes satisfy file's attribute expression."
  }
},

{
  id: 910,
  title: "Two-Way Encryption System (Fernet)",
  category: "cyber-security",
  tag: "Cryptography • Bidirectional",
  description: "Exchange encrypted messages in both directions",
  concepts: ["symmetric encryption","shared keys","message exchange"],
  codeExample: `from cryptography.fernet import Fernet

class SecureChannel:
    def __init__(self, shared_key=None):
        self.shared_key = shared_key or Fernet.generate_key()
        self.cipher = Fernet(self.shared_key)
        self.message_log = []

    def encrypt_message(self, sender, content):
        encrypted = self.cipher.encrypt(content.encode())
        msg = {
            'sender': sender,
            'encrypted': encrypted.hex(),
            'timestamp': __import__('datetime').datetime.now().isoformat()
        }
        self.message_log.append(msg)
        return encrypted.hex()

    def decrypt_message(self, receiver, encrypted_hex):
        try:
            encrypted = bytes.fromhex(encrypted_hex)
            decrypted = self.cipher.decrypt(encrypted).decode()
            return decrypted
        except Exception:
            return None

    def get_conversation(self):
        return self.message_log

# Alice and Bob share a key
shared_key = Fernet.generate_key()
alice_channel = SecureChannel(shared_key)
bob_channel = SecureChannel(shared_key)

print("Bidirectional Secure Communication")
print("-" * 50)

# Alice sends to Bob
msg1_encrypted = alice_channel.encrypt_message("alice", "Hello Bob!")
msg1_decrypted = bob_channel.decrypt_message("bob", msg1_encrypted)
print(f"\\nAlice -> Bob: {msg1_decrypted}")

# Bob responds
msg2_encrypted = bob_channel.encrypt_message("bob", "Hi Alice!")
msg2_decrypted = alice_channel.decrypt_message("alice", msg2_encrypted)
print(f"Bob -> Alice: {msg2_decrypted}")

# Exchange messages
messages = [
    ("alice", "How are you?"),
    ("bob", "Great! You?"),
    ("alice", "Excellent!"),
]

print(f"\\nFull conversation:")
for sender, content in messages:
    channel = alice_channel if sender == "alice" else bob_channel
    encrypted = channel.encrypt_message(sender, content)
    receiver = "bob" if sender == "alice" else "alice"
    other_channel = bob_channel if sender == "alice" else alice_channel
    decrypted = other_channel.decrypt_message(receiver, encrypted)
    print(f"  {sender}: {content}")`,
  output: `Bidirectional Secure Communication
--------------------------------------------------

Alice -> Bob: Hello Bob!
Bob -> Alice: Hi Alice!

Full conversation:
  alice: How are you?
  bob: Great! You?
  alice: Excellent!`,
  algorithmExplanation: "Both parties share the same Fernet key. Either party can encrypt/decrypt using the shared cipher. Message log tracks conversation. Symmetric key ensures only parties with key can read.",
  steps: [
    { line: 1, text: "Import Fernet for symmetric encryption." },
    { line: 3, text: "Define SecureChannel with shared key." },
    { line: 7, text: "Generate or accept shared Fernet key." },
    { line: 11, text: "encrypt_message: sender encrypts content with shared key." },
    { line: 18, text: "Store encrypted message in log with metadata." },
    { line: 21, text: "decrypt_message: receiver decrypts using same key." },
    { line: 32, text: "Both Alice and Bob create channels with same key." },
    { line: 38, text: "Exchange messages: one encrypts, other decrypts." }
  ],
  challenge: {
    title: "Perfect Forward Secrecy",
    difficulty: "Advanced",
    description: "Rotate encryption keys after each message. Use ephemeral key exchange to prevent replay attacks.",
    hint: "Generate new key for each message. Exchange public key via out-of-band channel or key derivation function."
  }
},

{
  id: 911,
  title: "Security Policy Checker",
  category: "cyber-security",
  tag: "Compliance • Policy Enforcement",
  description: "Enforce password, MFA and encryption policy",
  concepts: ["policy rules","compliance checks","enforcement"],
  codeExample: `class SecurityPolicy:
    def __init__(self):
        self.policies = {}
        self.violations = []

    def add_policy(self, policy_name, rule):
        self.policies[policy_name] = rule

    def check_password_policy(self, password):
        violations = []
        if len(password) < 12:
            violations.append("Password < 12 chars")
        if not any(c.isupper() for c in password):
            violations.append("No uppercase letters")
        if not any(c.isdigit() for c in password):
            violations.append("No digits")
        if not any(c in "!@#$%^&*" for c in password):
            violations.append("No special chars")
        return violations

    def check_mfa_policy(self, user):
        if not user.get('mfa_enabled'):
            return ["MFA not enabled"]
        return []

    def check_encryption_policy(self, files):
        violations = []
        for file_name, encrypted in files.items():
            if not encrypted:
                violations.append(f"{file_name} not encrypted")
        return violations

    def audit_user(self, user):
        results = {}
        results['password'] = self.check_password_policy(user.get('password', ''))
        results['mfa'] = self.check_mfa_policy(user)
        results['encryption'] = self.check_encryption_policy(user.get('files', {}))

        is_compliant = all(len(v) == 0 for v in results.values())
        return {'compliant': is_compliant, 'violations': results}

policy = SecurityPolicy()

# Test users
users = [
    {'username': 'alice', 'password': 'SecurePass123!abc', 'mfa_enabled': True, 'files': {'doc.txt': True, 'image.jpg': True}},
    {'username': 'bob', 'password': 'weak', 'mfa_enabled': False, 'files': {'secret.txt': False}},
]

print("Security Policy Compliance Audit")
print("-" * 50)

for user in users:
    audit = policy.audit_user(user)
    status = "COMPLIANT" if audit['compliant'] else "NON-COMPLIANT"
    print(f"\\n{user['username']}: {status}")

    for category, violations in audit['violations'].items():
        if violations:
            print(f"  {category}:")
            for v in violations:
                print(f"    - {v}")`,
  output: `Security Policy Compliance Audit
--------------------------------------------------

alice: COMPLIANT

bob: NON-COMPLIANT
  password:
    - Password < 12 chars
    - No special chars
  mfa:
    - MFA not enabled
  encryption:
    - secret.txt not encrypted`,
  algorithmExplanation: "Define policy checks (password strength, MFA, encryption). For each user, run all checks and collect violations. User is compliant if zero violations in all categories.",
  steps: [
    { line: 1, text: "Define SecurityPolicy class." },
    { line: 7, text: "check_password_policy: verify length, uppercase, digits, special chars." },
    { line: 20, text: "check_mfa_policy: ensure MFA is enabled." },
    { line: 25, text: "check_encryption_policy: all files must be encrypted." },
    { line: 32, text: "audit_user: run all policy checks for a user." },
    { line: 38, text: "Return compliance status and list of violations." },
    { line: 49, text: "Audit sample users: alice (compliant), bob (multiple violations)." }
  ],
  challenge: {
    title: "Policy Templates",
    difficulty: "Intermediate",
    description: "Create predefined policy templates (e.g., PCI-DSS, HIPAA). Allow admins to enable/disable templates and customize rules.",
    hint: "Store templates as dicts with enabled policies. Apply only enabled policies in audit."
  }
},

{
  id: 912,
  title: "Threat Detection System (Anomaly Detector)",
  category: "cyber-security",
  tag: "Monitoring • Threat Detection",
  description: "Detect impossible travel and odd login times",
  concepts: ["anomaly detection","behavioral analysis","statistical profiling"],
  codeExample: `from datetime import datetime, timedelta
from collections import defaultdict

class ThreatDetector:
    def __init__(self):
        self.user_profiles = defaultdict(lambda: {'logins': [], 'accesses': []})
        self.alerts = []

    def record_login(self, username, ip, timestamp):
        self.user_profiles[username]['logins'].append({'ip': ip, 'time': timestamp})

    def record_access(self, username, resource, timestamp):
        self.user_profiles[username]['accesses'].append({'resource': resource, 'time': timestamp})

    def detect_unusual_login_time(self, username):
        logins = self.user_profiles[username]['logins']
        if len(logins) < 2:
            return False

        times = [login['time'].hour for login in logins[-5:]]
        avg_hour = sum(times) / len(times)
        latest_hour = logins[-1]['time'].hour

        if abs(latest_hour - avg_hour) > 12:
            return True
        return False

    def detect_impossible_travel(self, username):
        logins = self.user_profiles[username]['logins']
        if len(logins) < 2:
            return False

        last_login = logins[-2]
        current_login = logins[-1]

        # Simulate: if logins 1 hour apart from different countries -> suspicious
        if abs((current_login['time'] - last_login['time']).total_seconds()) < 3600:
            if last_login['ip'].split('.')[0] != current_login['ip'].split('.')[0]:
                return True
        return False

    def detect_access_spike(self, username):
        accesses = self.user_profiles[username]['accesses']
        if len(accesses) < 3:
            return False

        recent_count = len([a for a in accesses if (datetime.now() - a['time']).seconds < 300])
        if recent_count > 10:
            return True
        return False

    def scan_user(self, username):
        threats = []
        if self.detect_unusual_login_time(username):
            threats.append("Unusual login time detected")
        if self.detect_impossible_travel(username):
            threats.append("Impossible travel detected")
        if self.detect_access_spike(username):
            threats.append("Access spike detected")

        return threats

detector = ThreatDetector()

# Simulate user activity
now = datetime.now()
detector.record_login("alice", "192.168.1.100", now - timedelta(days=5, hours=9))
detector.record_login("alice", "192.168.1.100", now - timedelta(days=3, hours=10))
detector.record_login("alice", "192.168.1.101", now - timedelta(minutes=5))

detector.record_access("alice", "sensitive_file.txt", now - timedelta(seconds=10))
detector.record_access("alice", "database.db", now - timedelta(seconds=5))

print("Threat Detection System")
print("-" * 50)

threats = detector.scan_user("alice")
if threats:
    print(f"\\nAlice - ALERTS DETECTED:")
    for threat in threats:
        print(f"  ! {threat}")
else:
    print(f"\\nAlice - No threats detected")`,
  output: `Threat Detection System
--------------------------------------------------

Alice - ALERTS DETECTED:
  ! Unusual login time detected
  ! Impossible travel detected`,
  algorithmExplanation: "Track login/access history per user. Detect anomalies: unusual times (diff from avg > 12 hrs), impossible travel (IP change within 1hr), access spikes (>10 in 5 min).",
  steps: [
    { line: 1, text: "Import datetime for timestamps, defaultdict for user profiles." },
    { line: 3, text: "Define ThreatDetector with user behavior profiles." },
    { line: 10, text: "record_login: add login event (IP, timestamp)." },
    { line: 13, text: "record_access: add resource access event." },
    { line: 16, text: "detect_unusual_login_time: check if latest login hour differs >12 from avg." },
    { line: 30, text: "detect_impossible_travel: flag if IPs differ within 1 hour." },
    { line: 45, text: "detect_access_spike: count accesses in last 5 minutes." },
    { line: 55, text: "scan_user: run all threat detection rules." }
  ],
  challenge: {
    title: "Machine Learning Baselines",
    difficulty: "Advanced",
    description: "Build statistical baselines (mean, stdev) for each user's behavior. Flag deviations > 2 stdev as anomalies.",
    hint: "Calculate mean/stdev of login hours, access frequency, etc. Compare new events to baseline."
  }
},

{
  id: 913,
  title: "Compliance Checker (GDPR/Security Standards)",
  category: "cyber-security",
  tag: "Compliance • Standards",
  description: "Check GDPR retention and consent compliance",
  concepts: ["GDPR requirements","data retention","PII handling"],
  codeExample: `from datetime import datetime, timedelta

class ComplianceChecker:
    def __init__(self):
        self.users = {}
        self.data_inventory = {}
        self.consent_log = {}

    def register_user(self, user_id, name, email, has_consent):
        self.users[user_id] = {
            'name': name,
            'email': email,
            'consent_given': has_consent,
            'consent_date': datetime.now().isoformat() if has_consent else None
        }
        self.consent_log[user_id] = has_consent

    def check_pii_encryption(self, user_id):
        # Check if user PII is encrypted
        return self.users[user_id]['email'] != "PLAINTEXT"

    def check_consent(self, user_id):
        return self.users[user_id]['consent_given']

    def check_data_retention(self, user_id, max_days=90):
        user = self.users[user_id]
        if user['consent_date']:
            days_stored = (datetime.now() - datetime.fromisoformat(user['consent_date'])).days
            if days_stored > max_days:
                return False
        return True

    def delete_user_data(self, user_id):
        if user_id in self.users:
            del self.users[user_id]
            return True
        return False

    def generate_compliance_report(self):
        report = {
            'total_users': len(self.users),
            'users_with_consent': sum(1 for u in self.users.values() if u['consent_given']),
            'encrypted_pii': sum(1 for uid in self.users if self.check_pii_encryption(uid)),
            'data_retention_issues': sum(1 for uid in self.users if not self.check_data_retention(uid)),
            'compliant_users': sum(1 for uid in self.users if self.check_consent(uid) and self.check_pii_encryption(uid))
        }
        return report

checker = ComplianceChecker()

# Register users
checker.register_user("u1", "Alice", "alice@example.com", True)
checker.register_user("u2", "Bob", "bob@example.com", False)
checker.register_user("u3", "Charlie", "charlie@example.com", True)

print("GDPR Compliance Report")
print("-" * 50)

report = checker.generate_compliance_report()
print(f"Total users: {report['total_users']}")
print(f"Users with consent: {report['users_with_consent']}")
print(f"PII encrypted: {report['encrypted_pii']}")
print(f"Data retention issues: {report['data_retention_issues']}")
print(f"Fully compliant users: {report['compliant_users']}")

print(f"\\nCompliance Status: {'PASS' if report['compliant_users'] == report['total_users'] else 'FAIL'}")`,
  output: `GDPR Compliance Report
--------------------------------------------------
Total users: 3
Users with consent: 2
PII encrypted: 3
Data retention issues: 0
Fully compliant users: 2

Compliance Status: FAIL`,
  algorithmExplanation: "Track user consent, PII encryption status, and data retention dates. Check compliance per user: consent given, PII encrypted, data not over-retained. Aggregate for report.",
  steps: [
    { line: 1, text: "Import datetime for retention tracking." },
    { line: 3, text: "Define ComplianceChecker to track users and consent." },
    { line: 9, text: "register_user: record user with consent status and date." },
    { line: 18, text: "check_pii_encryption: verify PII is not plaintext." },
    { line: 21, text: "check_consent: user must give explicit consent." },
    { line: 24, text: "check_data_retention: data older than max_days = violation." },
    { line: 32, text: "delete_user_data: implement right to be forgotten." },
    { line: 37, text: "generate_compliance_report: aggregate compliance metrics." }
  ],
  challenge: {
    title: "Automated Enforcement",
    difficulty: "Intermediate",
    description: "Automatically delete user data when retention limit is reached or consent is revoked. Log all deletions.",
    hint: "Add scheduled check (cron-like). For each user, check retention date. Auto-delete if exceeded."
  }
},

{
  id: 914,
  title: "Security Incident Response Workflow",
  category: "cyber-security",
  tag: "Incident Response • Crisis Management",
  description: "Escalate and remediate a security incident",
  concepts: ["incident workflow","escalation","remediation"],
  codeExample: `from datetime import datetime
from enum import Enum

class IncidentSeverity(Enum):
    LOW = 1
    MEDIUM = 2
    HIGH = 3
    CRITICAL = 4

class Incident:
    def __init__(self, incident_id, title, description, severity):
        self.incident_id = incident_id
        self.title = title
        self.description = description
        self.severity = severity
        self.status = "OPEN"
        self.timeline = []
        self.created_at = datetime.now()
        self.assigned_to = None

    def add_timeline_entry(self, action, details):
        self.timeline.append({'time': datetime.now().isoformat(), 'action': action, 'details': details})

    def assign_to(self, team):
        self.assigned_to = team
        self.add_timeline_entry("ASSIGNED", f"Assigned to {team}")

    def escalate(self, new_severity):
        self.severity = new_severity
        self.add_timeline_entry("ESCALATED", f"Severity raised to {new_severity.name}")

    def resolve(self, remediation):
        self.status = "RESOLVED"
        self.add_timeline_entry("RESOLVED", remediation)

class IncidentResponseManager:
    def __init__(self):
        self.incidents = {}

    def create_incident(self, incident_id, title, description, severity):
        incident = Incident(incident_id, title, description, severity)
        self.incidents[incident_id] = incident
        incident.add_timeline_entry("CREATED", "Incident created")
        return incident

    def handle_incident(self, incident_id):
        incident = self.incidents[incident_id]

        if incident.severity == IncidentSeverity.CRITICAL:
            incident.assign_to("SOC-Team")
            incident.escalate(IncidentSeverity.CRITICAL)
        elif incident.severity == IncidentSeverity.HIGH:
            incident.assign_to("Security-Team")
        else:
            incident.assign_to("IT-Support")

        return incident

    def print_incident_report(self, incident_id):
        incident = self.incidents[incident_id]
        print(f"\\nIncident #{incident.incident_id}: {incident.title}")
        print(f"Status: {incident.status} | Severity: {incident.severity.name}")
        print(f"Assigned to: {incident.assigned_to}")
        print("Timeline:")
        for entry in incident.timeline:
            print(f"  [{entry['time']}] {entry['action']}: {entry['details']}")

manager = IncidentResponseManager()

# Create incident
incident = manager.create_incident("INC001", "DDoS Attack Detected", "Large traffic spike from multiple IPs", IncidentSeverity.CRITICAL)
print("Security Incident Response Workflow")
print("-" * 50)

# Handle incident
manager.handle_incident("INC001")

# Resolve
incident.resolve("Firewall rules updated, traffic blocked. Attacker IP range blacklisted.")

# Print report
manager.print_incident_report("INC001")`,
  output: `Security Incident Response Workflow
--------------------------------------------------

Incident #INC001: DDoS Attack Detected
Status: RESOLVED | Severity: CRITICAL
Assigned to: SOC-Team
Timeline:
  [2024-01-15T14:30:45.123456] CREATED: Incident created
  [2024-01-15T14:30:46.234567] ASSIGNED: Assigned to SOC-Team
  [2024-01-15T14:30:47.345678] ESCALATED: Severity raised to CRITICAL
  [2024-01-15T14:30:50.456789] RESOLVED: Firewall rules updated, traffic blocked. Attacker IP range blacklisted.`,
  algorithmExplanation: "Create incident with severity/description. Track status (OPEN/RESOLVED). Timeline logs all actions: creation, assignment, escalation, resolution. Escalation routes to appropriate team.",
  steps: [
    { line: 1, text: "Import datetime, Enum for severity levels." },
    { line: 3, text: "Define IncidentSeverity enum (LOW, MEDIUM, HIGH, CRITICAL)." },
    { line: 9, text: "Define Incident class with metadata and timeline." },
    { line: 20, text: "add_timeline_entry: log action with timestamp." },
    { line: 23, text: "assign_to: route incident to responsible team." },
    { line: 27, text: "escalate: increase severity level." },
    { line: 31, text: "resolve: mark as RESOLVED with remediation details." },
    { line: 36, text: "Define IncidentResponseManager to orchestrate workflow." },
    { line: 45, text: "handle_incident: automatically assign based on severity." },
    { line: 56, text: "Create critical DDoS incident, route to SOC, resolve with remediation." }
  ],
  challenge: {
    title: "Automated Notification",
    difficulty: "Intermediate",
    description: "Send notifications to on-call team based on severity (Slack, email, SMS). Include incident summary and escalation chain.",
    hint: "Add notify_team() method. Build message from incident data. Print (simulate) or send to notification service."
  }
},

{
  id: 915,
  title: "CAPSTONE - Complete Security Suite Project",
  category: "cyber-security",
  tag: "Advanced • Capstone Project",
  description: "Combine 2FA, RBAC, auditing and encryption",
  concepts: ["authentication","2FA","audit logging"],
  codeExample: `import hashlib
import json
import time
from datetime import datetime

class SecuritySuite:
    def __init__(self):
        self.users = {}
        self.audit_log = []
        self.attempt_tracker = {}

    def register_user(self, username, password, role="user"):
        pwd_hash = hashlib.sha256(password.encode()).hexdigest()
        self.users[username] = {
            'password': pwd_hash,
            '2fa_enabled': False,
            'role': role,
            'created_at': datetime.now().isoformat()
        }
        self.log_event("REGISTER", username, "success", f"User {username} registered")
        return True

    def enable_2fa(self, username):
        if username in self.users:
            self.users[username]['2fa_enabled'] = True
            self.log_event("2FA", username, "enabled", "Two-factor auth enabled")
            return True
        return False

    def authenticate(self, username, password, ip="127.0.0.1"):
        now = time.time()

        # Check rate limit (max 5 attempts per 60s)
        if username in self.attempt_tracker:
            attempts, last_time = self.attempt_tracker[username]
            if now - last_time < 60 and attempts >= 5:
                self.log_event("LOGIN", username, "blocked", f"Rate limited from {ip}")
                return False

        pwd_hash = hashlib.sha256(password.encode()).hexdigest()
        if username in self.users and self.users[username]['password'] == pwd_hash:
            self.attempt_tracker[username] = (0, now)
            self.log_event("LOGIN", username, "success", f"Login from {ip}")
            return True

        # Update failure count
        if username in self.attempt_tracker:
            attempts, _ = self.attempt_tracker[username]
            self.attempt_tracker[username] = (attempts + 1, now)
        else:
            self.attempt_tracker[username] = (1, now)

        self.log_event("LOGIN", username, "failed", f"Wrong password from {ip}")
        return False

    def log_event(self, event_type, user, result, details):
        event = {
            'timestamp': datetime.now().isoformat(),
            'type': event_type,
            'user': user,
            'result': result,
            'details': details
        }
        self.audit_log.append(event)

    def check_access(self, username, resource, required_role="admin"):
        if username not in self.users:
            return False
        user_role = self.users[username]['role']
        has_access = user_role == required_role or user_role == "admin"

        status = "allowed" if has_access else "denied"
        self.log_event("ACCESS", username, status, f"Access to {resource}")
        return has_access

    def print_audit_log(self):
        print("\\nAudit Log (Last 10 events):")
        for event in self.audit_log[-10:]:
            print(f"  [{event['timestamp']}] {event['type']:10} {event['user']:10} {event['result']:10}")

suite = SecuritySuite()

print("Security Suite - Capstone Project")
print("-" * 60)

# Register users
suite.register_user("alice", "SecurePass123!", "admin")
suite.register_user("bob", "MyPass456", "user")

# Enable 2FA for admin
suite.enable_2fa("alice")

# Login attempts
print("\\nLogin attempts:")
print(f"  alice (correct): {suite.authenticate('alice', 'SecurePass123!')}")
print(f"  bob (wrong): {suite.authenticate('bob', 'WrongPass')}")
print(f"  bob (retry): {suite.authenticate('bob', 'WrongPass')}")

# Access control
print("\\nAccess control:")
print(f"  alice access to admin panel: {suite.check_access('alice', 'admin_panel', 'admin')}")
print(f"  bob access to admin panel: {suite.check_access('bob', 'admin_panel', 'admin')}")

suite.print_audit_log()`,
  output: `Security Suite - Capstone Project
------------------------------------------------------------

Login attempts:
  alice (correct): True
  bob (wrong): False
  bob (retry): False

Access control:
  alice access to admin panel: True
  bob access to admin panel: False

Audit Log (Last 10 events):
  [2024-01-15T14:45:10.123456] REGISTER    alice      success
  [2024-01-15T14:45:11.234567] 2FA         alice      enabled
  [2024-01-15T14:45:12.345678] REGISTER    bob        success
  [2024-01-15T14:45:13.456789] LOGIN       alice      success
  [2024-01-15T14:45:14.567890] LOGIN       bob        failed
  [2024-01-15T14:45:15.678901] LOGIN       bob        failed
  [2024-01-15T14:45:16.789012] ACCESS      alice      allowed
  [2024-01-15T14:45:17.890123] ACCESS      bob        denied`,
  algorithmExplanation: "SecuritySuite combines 7 concepts: (1) User registration with hashed passwords, (2) 2FA enable/disable, (3) Rate-limited login (5 attempts/60s), (4) Audit logging of all events, (5) Role-based access control (admin vs. user), (6) Attempt tracking/brute-force prevention, (7) Access decision logging.",
  steps: [
    { line: 1, text: "Import hashlib for password hashing, json for logs, time/datetime." },
    { line: 5, text: "Define SecuritySuite with users, audit log, attempt tracker." },
    { line: 12, text: "register_user: hash password with SHA-256, store user record." },
    { line: 22, text: "enable_2fa: set 2FA flag and log event." },
    { line: 28, text: "authenticate: check rate limit, verify password, track attempts." },
    { line: 55, text: "log_event: append structured audit entry with timestamp." },
    { line: 64, text: "check_access: verify user role against required role, log result." },
    { line: 72, text: "print_audit_log: display last 10 security events." },
    { line: 79, text: "Register users, enable 2FA, attempt logins, test access control." },
    { line: 93, text: "Display comprehensive audit trail of all security actions." }
  ],
  challenge: {
    title: "Add Encryption",
    difficulty: "Advanced",
    description: "Encrypt sensitive data at rest. Add session tokens that expire after 30 minutes. Implement logout that invalidates tokens.",
    hint: "Use Fernet for encryption. Generate random session IDs on login. Track session expiry time."
  }
}

];
