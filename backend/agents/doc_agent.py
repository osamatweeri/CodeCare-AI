import os
from groq import Groq

class DocumentationAgent:
    def __init__(self):
        self.client = Groq(api_key=os.getenv("GROQ_API_KEY"))

    async def analyze(self, code):
        completion = self.client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[
                {"role": "system", "content": "You are a professional code auditor. Analyze this code in 3 clear bullet points (Issue, Risk, Fix). Write 1-2 sentences for each.You are a Documentation Expert. Give 3 tiny bullets: 📝 Issue, ⚠️ Risk, 🛠️ Fix."},
                {"role": "user", "content": f"Analyze this code. Provide 3 bullet points: ⚡ Issue, ⚠️ Risk, and 🛠️ Fix. For each point, write 2 clear sentences to explain it: this code. Provide a brief but informative analysis in 3 bullet points (Issue, Risk, and Fix). For each point, write 1-2 clear sentences. Be professional and concise."}
            ]
        )
        return completion.choices[0].message.content