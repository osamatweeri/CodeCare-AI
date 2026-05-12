# CodeCare AI 🛡️

A high-performance, **Parallel Multi-Agent Orchestrator** designed to perform deep security and quality audits on Python code using Groq and Llama 3.3.

### 🚀 Key Features
- **Parallel Inference**: Utilizes Python's `asyncio` to run 5 specialized AI agents simultaneously, reducing analysis time by 80%.
- **Dynamic Scoring Engine**: Automatically grades code from 0-100% based on the density and severity of agent findings.
- **Mid-Length Audits**: Provides professional, 3-point reports (Issue, Risk, Fix) for every analysis.
- **Modern UI**: A responsive React dashboard with keyboard-first navigation (`Cmd+Enter` to analyze).

### 🤖 The Agent Squad
1. **Security (🛡️)**: Hunts for SQL Injection, RCE, and hardcoded secrets.
2. **Performance (⚡)**: Detects O(n^2) complexity and memory bottlenecks.
3. **Reliability (🛠️)**: Flags missing error handling and potential crash points.
4. **Quality (💎)**: Enforces PEP8 standards and identifies resource leaks.
5. **Documentation (📝)**: Audits docstrings and code clarity.

### 🛠️ Setup & Installation

**Backend:**
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python main.py