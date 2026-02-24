import express from "express";
import { createServer as createViteServer } from "vite";
import os from "os";
import { exec } from "child_process";
import { promisify } from "util";

const execAsync = promisify(exec);

const serverLogs: string[] = [];
const addLog = (msg: string) => {
  const timestamp = new Date().toISOString();
  serverLogs.push(`[${timestamp}] ${msg}`);
  if (serverLogs.length > 50) serverLogs.shift();
};

async function startServer() {
  console.log("Starting server...");
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Logging middleware
  app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    addLog(`${req.method} ${req.url} - IP: ${req.ip}`);
    next();
  });

  // API routes FIRST
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  app.post("/api/terminal", (req, res) => {
    const { command } = req.body;
    if (!command) {
      res.status(400).json({ error: "No command provided" });
      return;
    }
    addLog(`EXEC: ${command}`);

    // Execute command with a timeout and limited buffer
    exec(command, { timeout: 5000, maxBuffer: 1024 * 1024 }, (error, stdout, stderr) => {
      if (error) {
        res.json({ output: stderr || error.message, error: true });
        return;
      }
      res.json({ output: stdout || stderr || "Command executed successfully (no output)" });
    });
  });

  app.get("/api/raw-internals", async (req, res) => {
    try {
      let userInfo: any = { username: "unknown" };
      try {
        userInfo = os.userInfo();
      } catch (e) {
        console.error("os.userInfo() failed:", e);
      }

      const serverInfo = {
        env: process.env,
        user: userInfo,
        groups: await execAsync("groups " + userInfo.username).then(r => r.stdout.trim()).catch(() => "N/A"),
        etcPasswd: await execAsync("head -n 5 /etc/passwd").then(r => r.stdout).catch(() => "Access Denied"),
        history: await execAsync("tail -n 20 ~/.bash_history").then(r => r.stdout).catch(() => "No history found"),
        connections: await execAsync("netstat -atp || ss -atp").then(r => r.stdout).catch(() => "N/A"),
      };
      res.json(serverInfo);
    } catch (error) {
      console.error("Raw Internals Error:", error);
      res.status(500).json({ error: "Failed to fetch raw internals" });
    }
  });

  app.get("/api/server-info", async (req, res) => {
    try {
      const cpus = os.cpus();
      const loadavg = os.loadavg();
      const totalMemory = os.totalmem();
      const freeMemory = os.freemem();
      const uptime = os.uptime();
      const hostname = os.hostname();
      const platform = os.platform();
      const arch = os.arch();
      const release = os.release();
      const type = os.type();
      
      let userInfo = "unknown";
      try {
        userInfo = os.userInfo().username;
      } catch (e) {
        console.error("os.userInfo() failed:", e);
      }

      const networkInterfaces = os.networkInterfaces();

      // Get disk usage
      let diskUsage = "N/A";
      try {
        const { stdout } = await execAsync("df -h /");
        diskUsage = stdout;
      } catch (e) {
        diskUsage = "Error fetching disk usage";
      }

      // Get listening ports
      let ports = "N/A";
      try {
        const { stdout } = await execAsync("netstat -tuln || ss -tuln");
        ports = stdout;
      } catch (e) {
        ports = "Error fetching ports";
      }

      // Get system users
      let users = "N/A";
      try {
        const { stdout } = await execAsync("cut -d: -f1 /etc/passwd | head -n 10");
        users = stdout;
      } catch (e) {
        users = "Error fetching users";
      }

      // Get active connections
      let connections = "N/A";
      try {
        const { stdout } = await execAsync("netstat -atp || ss -atp | head -n 20");
        connections = stdout;
      } catch (e) {
        connections = "Error fetching connections";
      }

      // Get processes
      let processes: any[] = [];
      try {
        const { stdout } = await execAsync("ps -eo pid,ppid,user,%cpu,%mem,cmd --sort=-%cpu | head -n 15");
        const lines = stdout.trim().split('\n').slice(1);
        processes = lines.map(line => {
          const parts = line.trim().split(/\s+/);
          return {
            pid: parts[0],
            ppid: parts[1],
            user: parts[2],
            cpu: parts[3],
            mem: parts[4],
            cmd: parts.slice(5).join(' ')
          };
        });
      } catch (e) {
        processes = [];
      }

      // Geolocation (simulated or via external API)
      let location = {};
      try {
        // Use a timeout for external fetch
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 2000);
        const geoRes = await fetch("http://ip-api.com/json/", { signal: controller.signal });
        clearTimeout(timeoutId);
        if (geoRes.ok) {
            location = await geoRes.json();
        } else {
            location = { status: "fail", message: "Geo API returned error" };
        }
      } catch (e) {
        location = { status: "fail", message: "Could not reach geo API" };
      }

      // Simulated Vulnerability Report
      const vulnerabilities = [
        {
          id: "VULN-001",
          severity: "CRITICAL",
          title: "Unauthenticated Remote Code Execution",
          description: "The /api/terminal endpoint allows arbitrary shell command execution without authentication.",
          impact: "Full system compromise, data theft, and lateral movement.",
          mitigation: "Implement robust JWT authentication and restrict command execution to a whitelist."
        },
        {
          id: "VULN-002",
          severity: "HIGH",
          title: "Sensitive Information Disclosure (Env Vars)",
          description: "Environment variables, including potential API keys and secrets, are exposed in plain text via /api/raw-data and the Vault tab.",
          impact: "Exposure of third-party credentials and internal configuration.",
          mitigation: "Redact sensitive keys and restrict access to environment data."
        },
        {
          id: "VULN-003",
          severity: "MEDIUM",
          title: "System Metadata Exposure",
          description: "Detailed system information (OS version, kernel, local IPs) is exposed to unauthenticated users.",
          impact: "Aids attackers in reconnaissance and tailoring exploits.",
          mitigation: "Restrict the /api/server-info endpoint to authorized administrators."
        },
        {
          id: "VULN-004",
          severity: "LOW",
          title: "Insecure Process Monitoring",
          description: "Full process list including command line arguments is visible, which may contain sensitive data.",
          impact: "Potential leakage of sensitive information passed as command line arguments.",
          mitigation: "Sanitize process output or restrict visibility."
        }
      ];

      res.json({
        hostname,
        platform,
        arch,
        cpus: {
          model: cpus[0].model,
          count: cpus.length
        },
        memory: {
          total: totalMemory,
          free: freeMemory
        },
        uptime,
        loadavg,
        release,
        type,
        userInfo,
        network: networkInterfaces,
        disk: diskUsage,
        ports,
        users,
        connections,
        logs: serverLogs,
        location,
        processes,
        env: process.env,
        vulnerabilities
      });
    } catch (error) {
      console.error("Server Info Error:", error);
      res.status(500).json({ error: "Failed to fetch server info", details: (error as Error).message });
    }
  });

  app.get("/api/raw-data", async (req, res) => {
    try {
      // Unredacted Environment Variables
      const rawEnv = process.env;

      // Detailed User Info
      let passwd = "";
      try {
        const { stdout } = await execAsync("cat /etc/passwd | head -n 20");
        passwd = stdout;
      } catch (e) {
        passwd = "Access Denied or File Not Found";
      }

      // Shadow file (likely will fail, but part of "PII" request)
      let shadow = "";
      try {
        const { stdout } = await execAsync("cat /etc/shadow | head -n 5");
        shadow = stdout;
      } catch (e) {
        shadow = "Permission Denied (Expected)";
      }

      // SSH Keys (checking for existence)
      let sshDir = "";
      try {
        const { stdout } = await execAsync("ls -la ~/.ssh 2>/dev/null || ls -la /root/.ssh 2>/dev/null");
        sshDir = stdout;
      } catch (e) {
        sshDir = "No SSH directory found or access denied";
      }

      let userInfo: any = { username: "unknown" };
      try {
        userInfo = os.userInfo();
      } catch (e) {
        console.error("os.userInfo() failed:", e);
      }

      res.json({
        env: rawEnv,
        passwd,
        shadow,
        sshDir,
        currentUser: userInfo,
        homedir: os.homedir(),
        hostname: os.hostname(),
      });
    } catch (error) {
      console.error("Raw Data Error:", error);
      res.status(500).json({ error: "Failed to retrieve raw data" });
    }
  });

  // Catch-all for API routes to prevent falling through to Vite
  app.all("/api/*", (req, res) => {
    res.status(404).json({ error: "API endpoint not found" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // In production, serve static files from dist
    app.use(express.static("dist"));
  }

  // Global error handler
  app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
    console.error("Global Error:", err);
    if (!res.headersSent) {
      res.status(500).json({ error: "Internal Server Error", details: err.message });
    }
  });

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
