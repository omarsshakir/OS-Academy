/* =========================================================
   AlgoPath Bug Bounty — Pyodide execution worker.
   Runs entirely off the main thread so a user's buggy code
   (including accidental infinite loops) can never freeze the
   page. The main thread pairs every "run" message with a
   watchdog timeout and terminates/recreates this worker if it
   doesn't respond in time.
   ========================================================= */

const PYODIDE_CDN_URLS = [
  "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js",
  "https://unpkg.com/pyodide@0.26.4/pyodide.js",
];

let pyodideReadyPromise = null;

function loadPyodideScript() {
  let lastError = null;
  for (const url of PYODIDE_CDN_URLS) {
    try {
      importScripts(url);
      return;
    } catch (e) {
      lastError = e;
    }
  }
  throw lastError || new Error("Could not load Pyodide from any CDN.");
}

async function ensurePyodide() {
  if (!pyodideReadyPromise) {
    pyodideReadyPromise = (async () => {
      loadPyodideScript();
      const pyodide = await self.loadPyodide();
      return pyodide;
    })();
  }
  return pyodideReadyPromise;
}

/* Fixed Python driver — user/test code is passed in as real Python
   string globals (never interpolated into source text), so arbitrary
   quotes/backslashes/triple-quotes in a learner's code can't break it. */
const DRIVER_CODE = `
import io, contextlib, json

def __bb_run():
    buf = io.StringIO()
    result = {"success": False, "stdout": "", "error": None, "phase": None}
    ns = {}

    try:
        with contextlib.redirect_stdout(buf):
            exec(user_code, ns)
    except Exception as e:
        result["stdout"] = buf.getvalue()
        result["error"] = type(e).__name__ + ": " + str(e)
        result["phase"] = "user_code"
        return json.dumps(result)

    try:
        with contextlib.redirect_stdout(buf):
            exec(test_code, ns)
        result["success"] = True
    except Exception as e:
        result["error"] = type(e).__name__ + ": " + str(e)
        result["phase"] = "test"

    result["stdout"] = buf.getvalue()
    return json.dumps(result)

__bb_run()
`;

self.onmessage = async (event) => {
  const msg = event.data || {};

  if (msg.type === "init") {
    try {
      await ensurePyodide();
      self.postMessage({ type: "ready" });
    } catch (e) {
      self.postMessage({ type: "init-error", message: String((e && e.message) || e) });
    }
    return;
  }

  if (msg.type === "run") {
    const { runId, userCode, testCode } = msg;
    try {
      const pyodide = await ensurePyodide();
      pyodide.globals.set("user_code", userCode);
      pyodide.globals.set("test_code", testCode);
      const resultJson = pyodide.runPython(DRIVER_CODE);
      const result = JSON.parse(resultJson);
      self.postMessage({ type: "result", runId, ...result });
    } catch (e) {
      self.postMessage({
        type: "result",
        runId,
        success: false,
        stdout: "",
        error: "WorkerError: " + String((e && e.message) || e),
        phase: "worker",
      });
    }
    return;
  }
};
