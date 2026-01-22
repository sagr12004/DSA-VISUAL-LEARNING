let queue = [];
let capacity = 0;

const queueDiv = document.getElementById("queue");
const output = document.getElementById("output");
const controls = document.getElementById("controls");
const opTitle = document.getElementById("opTitle");
const opDesc = document.getElementById("opDesc");

const enqueueBtn = document.getElementById("enqueueBtn");
const dequeueBtn = document.getElementById("dequeueBtn");

/* Intro animation */
const introSentence =
    "Hi, Myself Sagar from Dayananda Sagar Academy of Technology and Management. Today I am presenting<br> * Queue and its Operations*.";

const introEl = document.getElementById("introText");
let words = introSentence.split(" ");
let i = 0;

const timer = setInterval(() => {
    if (i < words.length) {
        introEl.innerHTML += words[i] + " ";
        i++;
    } else {
        clearInterval(timer);
    }
}, 120);

/* Utility */
function setOutput(msg, type) {
    output.className = `output ${type}`;
    output.innerText = msg;
}

function updateButtons() {
    enqueueBtn.disabled = queue.length >= capacity;
    dequeueBtn.disabled = queue.length === 0;
}

/* Capacity */
function setCapacity() {
    capacity = parseInt(document.getElementById("capacityInput").value);
    if (!capacity || capacity <= 0) {
        setOutput("Enter valid positive capacity", "error");
        return;
    }
    controls.classList.remove("hidden");
    setOutput(`Queue capacity set to ${capacity}`, "success");
    updateButtons();
}

function resetQueue() {
    queue = [];
    capacity = 0;
    queueDiv.innerHTML = "";
    controls.classList.add("hidden");
    setOutput("Queue reset. Set new capacity.", "info");
}

/* Render */
function renderQueue() {
    queueDiv.innerHTML = "";
    queue.forEach((val, idx) => {
        const box = document.createElement("div");
        box.className = "queue-box";
        box.innerText = val;

        if (idx === 0) box.classList.add("front");
        if (idx === queue.length - 1) box.classList.add("rear");

        queueDiv.appendChild(box);
        anime({ targets: box, scale: [0, 1], duration: 250 });
    });
    updateButtons();
}

/* Operations */
function enqueue() {
    opTitle.innerText = "Enqueue Operation";
    opDesc.innerText = "Inserts a positive element at the rear of the queue.";

    const val = parseInt(document.getElementById("valueInput").value);
    if (!val || val <= 0) {
        setOutput("Only positive numbers allowed", "error");
        return;
    }
    if (queue.length >= capacity) return;

    queue.push(val);
    setOutput(`${val} inserted at Rear`, "success");
    renderQueue();
}

function dequeue() {
    opTitle.innerText = "Dequeue Operation";
    opDesc.innerText = "Removes the element from the front of the queue.";

    if (queue.length === 0) return;

    const removed = queue.shift();
    setOutput(`${removed} removed from Front`, "info");
    renderQueue();
}

function peek() {
    setOutput(queue.length ? `Front: ${queue[0]}` : "Queue is Empty", "info");
}

function rear() {
    setOutput(queue.length ? `Rear: ${queue[queue.length - 1]}` : "Queue is Empty", "info");
}

function isEmpty() {
    setOutput(queue.length === 0 ? "Queue is Empty" : "Queue is Not Empty", "info");
}

function size() {
    setOutput(`Queue Size: ${queue.length}`, "info");
}

function clearQueue() {
    queue = [];
    setOutput("Queue cleared", "info");
    renderQueue();
}
