# 🎙️ AI Podcast Generator

An AI-powered system that converts any topic into a 
ready-to-listen podcast — automatically.
Type a topic, get a full podcast audio in seconds.
Zero recording. Zero editing. Just AI.

---

## 🚀 Live Demo

👉 [ai-podcast-generator.netlify.app](https://ai-podcast-generator.netlify.app)

---

## 📌 What It Does

- 🌐 User types any topic in the web interface
- 🧠 Groq's Llama 3.3 70B writes a 2-minute podcast script
- 🎙️ Murf AI converts the script to real human voice audio
- 🔊 Audio player appears instantly — ready to listen
- ✅ Full pipeline — text in, podcast audio out

---

## 🛠️ Tools & Technologies

| Tool | Purpose |
|------|---------|
| n8n | Workflow automation + webhook handling |
| Groq API (Llama 3.3 70B) | AI podcast script generation |
| Murf AI API | Text to human voice conversion |
| Bolt AI | Frontend UI development |
| Netlify | Website deployment |
| GitHub | Version control |

---

## 🔁 Workflow Architecture

![Workflow Canvas](workflow-screenshot.png)

**Flow:**
User Input (Topic)  → Webhook → 
Podcast Script Generator (Groq LLM) → 
Murf AI (Text to Voice) → 
Audio returned to UI` → User listens

---

## 💻 How to Use

1. Visit [ai-podcast-generator.netlify.app](https://ai-podcast-generator.netlify.app)
2. Type any topic in the input box
   - Example: *"The future of AI in healthcare"*
   - Example: *"How blockchain works"*
   - Example: *"Tips for productivity"*
3. Click **"Generate Podcast"**
4. Wait 10-15 seconds
5. Audio player appears — press play and listen!

---

## ⚙️ How to Run This Yourself

**Backend (n8n workflow):**
1. Create a free account on [n8n.io](https://n8n.io)
2. Import `AI_Podcast_Generator.json` into your workspace
3. Add your Groq API key (free at [console.groq.com](https://console.groq.com))
4. Add your Murf AI API key (at [murf.ai](https://murf.ai))
5. Activate the workflow — copy your webhook URL

**Frontend:**
1. Clone this repository
2. Update the webhook URL in the code with your n8n webhook
3. Deploy on Netlify or any static hosting

---

## 📂 Files

- `AI_Podcast_Generator.json` — Import into n8n to run backend
- `workflow-screenshot.png` — Visual of the n8n workflow
- `index.html` / frontend files — Web interface code

---

## 🎯 Use Cases

- Content creators who want to repurpose blog posts into podcasts
- Students who want to listen to study material
- Businesses that want automated audio content
- Anyone who wants to learn about any topic by listening

---

## 👩‍💻 Built By

**Dhanushiya K**
B.Tech AI & Data Science | DMI College of Engineering, Chennai
[LinkedIn](https://www.linkedin.com/in/dhanushiyak1312005/) | 
dhanushiyakannan24@gmail.com |
