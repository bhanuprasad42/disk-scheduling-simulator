
let selectedAlgorithm = "FCFS";

// Algorithm selection
const algorithmButtons = document.querySelectorAll(".algorithm");

algorithmButtons.forEach(button => {
    button.addEventListener("click", () => {

        algorithmButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");
        selectedAlgorithm = button.dataset.algo;
    });
});


// Run simulation
document.getElementById("runBtn").addEventListener("click", () => {

    const head = Number(document.getElementById("head").value);
    const diskSize = Number(document.getElementById("diskSize").value);

    const requestInput = document.getElementById("requests").value;

    const requests = requestInput
        .split(",")
        .map(value => value.trim())
        .map(Number);

    // Validate input
    if (
        !Number.isInteger(head) ||
        !Number.isInteger(diskSize) ||
        diskSize <= 0 ||
        head < 0 ||
        head >= diskSize ||
        requests.length === 0 ||
        requests.some(value =>
            !Number.isInteger(value) ||
            value < 0 ||
            value >= diskSize
        )
    ) {
        alert("Please enter valid disk positions.");
        return;
    }

    let result;

    const direction = document.getElementById("direction").value;

    // Run selected algorithm
    if (selectedAlgorithm === "FCFS") {
        result = fcfs(head, requests);
    }
    else if (selectedAlgorithm === "SSTF") {
        result = sstf(head, requests);
    }
    else if (selectedAlgorithm === "SCAN") {
        result = scan(head, requests, diskSize, direction);
    }
    else if (selectedAlgorithm === "CSCAN") {
        result = cscan(head, requests, diskSize, direction);
    }
    else if (selectedAlgorithm === "LOOK") {
        result = look(head, requests, direction);
    }
    else if (selectedAlgorithm === "CLOOK") {
        result = clook(head, requests, direction);
    }

    // Update dashboard statistics
    document.getElementById("headStat").textContent = head;
    document.getElementById("diskSizeStat").textContent = diskSize;
    document.getElementById("requestStat").textContent = requests.length;

    // Display simulation result
    document.getElementById("result").innerHTML = `
        <h3>${selectedAlgorithm} Results</h3>

        <div class="result-box">
            <p>Total Head Movement</p>
            <h2>${result.totalMovement} Cylinders</h2>
        </div>

        <h3>Seek Sequence</h3>

        <p class="sequence">
            ${result.sequence.join(" → ")}
        </p>
    `;

});
