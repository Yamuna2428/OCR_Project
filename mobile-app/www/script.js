const video = document.getElementById("camera");
const outputBox = document.getElementById("output");
const autoBtn = document.getElementById("autoScanBtn");
const photoBtn = document.getElementById("photoBtn");

// Start camera
navigator.mediaDevices.getUserMedia({
    video: { facingMode: "environment" }
})
.then(stream => {
    video.srcObject = stream;
})
.catch(err => {
    alert("Camera permission denied: " + err);
});

// --- COMMON SCAN FUNCTION ---
async function processFrame() {

    outputBox.innerText = "⏳ Scanning...";

    // Capture frame
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    // OCR
    const result = await Tesseract.recognize(canvas, "eng");
    const extractedText = result.data.text.trim();

    // Show output
    outputBox.innerText = extractedText;

    // Save to backend
    fetch("http://10.180.183.6:5000/scans", {

        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: extractedText })
    })
    .then(res => res.json())
    .then(data => console.log("Saved:", data))
    .catch(err => console.error("Save Error:", err));
}

// ---- AUTO SCAN MODE ----
autoBtn.addEventListener("click", () => {
    processFrame(); // Auto scan without clicking photo
});

// ---- MANUAL PHOTO CAPTURE ----
photoBtn.addEventListener("click", () => {
    processFrame(); // Photo mode
});