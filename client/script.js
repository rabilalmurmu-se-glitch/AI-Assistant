// === ELEMENT REFERENCES ===
const glow = document.getElementById("glow");
const statusText = document.querySelector(".status-text");
const startButton = document.getElementById("start-btn");
const stopButton = document.getElementById("stop-btn");

// === SPEECH RECOGNITION SETUP ===
const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();
recognition.continuous = true;
recognition.interimResults = false;
recognition.lang = "en-US";

// === SPEECH SYNTHESIS SETUP ===
const synth = window.speechSynthesis;

// === SPEECH SYNTHESIS FUNCTION ===
function speak(text) {
  if (synth.speaking) {
    console.error("Speech synthesis in progress");
    return;
  }
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.onstart = () => {
    recognition.stop();
    statusText.textContent = "Speaking...";
    glow.classList.add("speaking");
  };
  utterance.onend = () => {
    glow.classList.remove("speaking");
    setTimeout(() => {
      recognition.start();
      statusText.textContent = "Listening...";
    }, 100);
  };
  utterance.onerror = (event) => {
    console.error("Speech synthesis error:", event.error);
  };
  synth.speak(utterance);
}

// === HANDLE RECOGNITION RESULTS ===
recognition.onresult = async (event) => {
  const lastResultIndex = event.results.length - 1;
  const transcript = event.results[lastResultIndex][0].transcript.trim();
  statusText.textContent = `Processing.....`;

  try {
    const response = await getAIResponse(transcript);
    speak(response);
  } catch (error) {
    statusText.textContent = `Error: ${error.message}`;
    console.error("Error:", error);
  }
};

// === HANDLE RECOGNITION ERRORS ===
recognition.onerror = (event) => {
  console.error("Speech recognition error:", event.error);
  statusText.textContent = `Error: ${event.error}`;
};

recognition.onend = () => {
  if (!synth.speaking && statusText.textContent != "Stopped listening.") {
    setTimeout(() => {
      recognition.start();
      statusText.textContent = "Listening...";
    }, 100);
  }
};

// === BUTTON EVENT LISTENERS ===
startButton.addEventListener("click", () => {
  recognition.start();
  statusText.textContent = "Listening...";
});

stopButton.addEventListener("click", () => {
  statusText.textContent = "Stopped listening.";
  recognition.stop();
  synth.cancel();
  glow.classList.remove("speaking");
});

// === GET AI RESPONSE FUNCTION ===
async function getAIResponse(message) {
  try {
    const response = await fetch(
      "/assistant?msg=" + encodeURIComponent(message)
    );

    if (!response.ok) {
      throw new Error("Network response was not ok");
    }

    const data = await response.json();
    return data.response.content || data.response;
  } catch (error) {
    console.error("Error:", error);
    return "I'm sorry, I couldn't process your request.";
  }
}
