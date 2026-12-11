const conversation = document.getElementById("conversation");
const commandForm = document.getElementById("commandForm");
const commandInput = document.getElementById("commandInput");
const voiceButton = document.getElementById("voiceButton");
const voiceLabel = document.getElementById("voiceLabel");
const voiceHint = document.getElementById("voiceHint");
const orb = document.getElementById("orb");
const clock = document.getElementById("clock");

function updateClock() {
  clock.textContent = new Date().toLocaleString([], { weekday: "short", hour: "2-digit", minute: "2-digit", second: "2-digit" }).toUpperCase();
}

function addMessage(text, sender) {
  const message = document.createElement("article");
  message.className = `message ${sender === "JARVIS" ? "jarvis" : "user"}`;
  const avatar = document.createElement("div");
  avatar.className = "avatar";
  avatar.textContent = sender === "JARVIS" ? "J" : "YOU";
  const bubble = document.createElement("div");
  bubble.className = "bubble";
  const label = document.createElement("span");
  label.className = "sender";
  label.textContent = sender;
  const paragraph = document.createElement("p");
  paragraph.textContent = text;
  bubble.append(label, paragraph);
  message.append(avatar, bubble);
  conversation.append(message);
  conversation.scrollTop = conversation.scrollHeight;
}

function speak(text) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 1.04;
  utterance.pitch = 0.88;
  window.speechSynthesis.speak(utterance);
}

function respond(raw) {
  const text = raw.toLowerCase().trim();
  if (!text) return "Please provide a command.";
  if (text.includes("hello") || text.includes("hey jarvis") || text.includes("hi ")) return "Hello. I am ready and standing by.";
  if (text.includes("time")) return `The current time is ${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}.`;
  if (text.includes("date") || text.includes("day")) return `Today is ${new Date().toLocaleDateString([], { weekday: "long", month: "long", day: "numeric", year: "numeric" })}.`;
  if (text.includes("open google")) { window.open("https://www.google.com", "_blank", "noopener"); return "Opening Google."; }
  if (text.includes("open youtube")) { window.open("https://www.youtube.com", "_blank", "noopener"); return "Opening YouTube."; }
  if (text.includes("open github")) { window.open("https://github.com", "_blank", "noopener"); return "Opening GitHub."; }
  if (text.startsWith("search ") || text.startsWith("google ")) {
    const query = raw.replace(/^(search|google)\s+/i, "").trim();
    if (query) { window.open(`https://www.google.com/search?q=${encodeURIComponent(query)}`, "_blank", "noopener"); return `Searching for ${query}.`; }
  }
  if (text.includes("joke")) return "I checked the system logs. The only bug was the programmer's coffee dependency.";
  if (text.includes("thank")) return "At your service.";
  if (text.includes("status") || text.includes("system")) return "All systems are operational. Network is stable and core services are responding.";
  if (text.includes("who are you")) return "I am JARVIS, a personal digital assistant for commands and conversation.";
  return "I understood the command, but this module is not connected yet. Try asking for the time, date, system status, or opening a website.";
}

function executeCommand(raw) {
  const command = raw.trim();
  if (!command) return;
  addMessage(command, "YOU");
  commandInput.value = "";
  const reply = respond(command);
  addMessage(reply, "JARVIS");
  speak(reply);
}

commandForm.addEventListener("submit", (event) => { event.preventDefault(); executeCommand(commandInput.value); });
commandInput.addEventListener("keydown", (event) => { if (event.key === "Enter") { event.preventDefault(); executeCommand(commandInput.value); } });
document.querySelector(".command-form button").addEventListener("click", (event) => { event.preventDefault(); executeCommand(commandInput.value); });

function animateMetrics() {
  const cpu = 35 + Math.floor(Math.random() * 18);
  const memory = 64 + Math.floor(Math.random() * 8);
  document.getElementById("cpuValue").textContent = `${cpu}%`;
  document.getElementById("memoryValue").textContent = `${memory}%`;
  document.getElementById("cpuBar").style.width = `${cpu}%`;
  document.getElementById("memoryBar").style.width = `${memory}%`;
}

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
if (SpeechRecognition) {
  const recognition = new SpeechRecognition();
  recognition.lang = "en-US";
  recognition.interimResults = false;
  recognition.continuous = false;
  recognition.onstart = () => { orb.classList.add("listening"); voiceLabel.textContent = "LISTENING..."; voiceHint.textContent = "Listening for your command"; };
  recognition.onend = () => { orb.classList.remove("listening"); voiceLabel.textContent = "ACTIVATE VOICE"; voiceHint.textContent = 'Say "Hey Jarvis" or type a command'; };
  recognition.onresult = (event) => executeCommand(event.results[0][0].transcript);
  recognition.onerror = () => { voiceHint.textContent = "Voice recognition unavailable"; };
  voiceButton.addEventListener("click", () => { try { recognition.start(); } catch { voiceHint.textContent = "Already listening"; } });
} else {
  voiceButton.addEventListener("click", () => { voiceHint.textContent = "Voice recognition is not supported by this browser"; });
}

updateClock();
window.setInterval(updateClock, 1000);
window.setInterval(animateMetrics, 2800);
