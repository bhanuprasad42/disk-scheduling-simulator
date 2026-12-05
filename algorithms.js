
function fcfs(head, requests) {

    // Start with initial head position
    let sequence = [head];

    // Add requests in original order
    for (let i = 0; i < requests.length; i++) {
        sequence.push(requests[i]);
    }

    // Calculate total head movement
    let totalMovement = 0;

    for (let i = 1; i < sequence.length; i++) {

        let movement = Math.abs(
            sequence[i] - sequence[i - 1]
        );

        totalMovement += movement;
    }

    return {
        sequence: sequence,
        totalMovement: totalMovement
    };
}

function sstf(head, requests) {

    // Copy requests so original array is not modified
    let remaining = [...requests];

    // Store the head movement sequence
    let sequence = [head];

    let totalMovement = 0;

    let currentHead = head;

    // Process all requests
    while (remaining.length > 0) {

        let nearestIndex = 0;

        let shortestDistance = Math.abs(
            remaining[0] - currentHead
        );

        // Find nearest request
        for (let i = 1; i < remaining.length; i++) {

            let distance = Math.abs(
                remaining[i] - currentHead
            );

            if (distance < shortestDistance) {

                shortestDistance = distance;
                nearestIndex = i;

            }
        }

        // Select nearest request
        let nextRequest = remaining[nearestIndex];

        // Calculate movement
        totalMovement += shortestDistance;

        // Update head position
        currentHead = nextRequest;

        sequence.push(nextRequest);

        // Remove completed request
        remaining.splice(nearestIndex, 1);

    }

    return {
        sequence: sequence,
        totalMovement: totalMovement
    };
}

function scan(head, requests, diskSize, direction) {

    let left = requests.filter(r => r < head).sort((a, b) => b - a);

    let right = requests.filter(r => r >= head).sort((a, b) => a - b);

    let sequence = [head];

    let totalMovement = 0;

    let currentHead = head;

    function move(position) {

        totalMovement += Math.abs(position - currentHead);

        currentHead = position;

        sequence.push(position);
    }

    if (direction === "right") {

        // First service requests on the right
        right.forEach(r => move(r));

        // Reach the last cylinder
        move(diskSize - 1);

        // Reverse direction
        left.forEach(r => move(r));

        // Reach cylinder zero
        move(0);

    } else {

        // First service requests on the left
        left.forEach(r => move(r));

        // Reach cylinder zero
        move(0);

        // Reverse direction
        right.forEach(r => move(r));

        // Reach the last cylinder
        move(diskSize - 1);

    }

    return {
        sequence: sequence,
        totalMovement: totalMovement
    };
}

function cscan(head, requests, diskSize, direction) {

    let left = requests.filter(r => r < head).sort((a, b) => a - b);

    let right = requests.filter(r => r >= head).sort((a, b) => a - b);

    let sequence = [head];

    let totalMovement = 0;

    let currentHead = head;

    function move(position) {

        totalMovement += Math.abs(position - currentHead);

        currentHead = position;

        sequence.push(position);
    }

    if (direction === "right") {

        // Service right-side requests
        right.forEach(r => move(r));

        // Move to last cylinder
        move(diskSize - 1);

        // Circular jump to cylinder zero
        move(0);

        // Service left-side requests in ascending order
        left.forEach(r => move(r));

    } else {

        // Service left-side requests
        left.slice().reverse().forEach(r => move(r));

        // Move to cylinder zero
        move(0);

        // Circular jump to last cylinder
        move(diskSize - 1);

        // Service right-side requests in descending order
        right.slice().reverse().forEach(r => move(r));

    }

    return {
        sequence: sequence,
        totalMovement: totalMovement
    };
}

function look(head, requests, direction) {

    let left = requests
        .filter(r => r < head)
        .sort((a, b) => b - a);

    let right = requests
        .filter(r => r >= head)
        .sort((a, b) => a - b);

    let sequence = [head];

    let totalMovement = 0;

    let currentHead = head;

    function move(position) {

        totalMovement += Math.abs(
            position - currentHead
        );

        currentHead = position;

        sequence.push(position);
    }

    if (direction === "right") {

        // Service right requests first
        right.forEach(r => move(r));

        // Reverse and service left requests
        left.forEach(r => move(r));

    } else {

        // Service left requests first
        left.forEach(r => move(r));

        // Reverse and service right requests
        right.slice().reverse().forEach(r => move(r));

    }

    return {
        sequence: sequence,
        totalMovement: totalMovement
    };
}

function clook(head, requests, direction) {

    let left = requests
        .filter(r => r < head)
        .sort((a, b) => a - b);

    let right = requests
        .filter(r => r >= head)
        .sort((a, b) => a - b);

    let sequence = [head];

    let totalMovement = 0;

    let currentHead = head;

    function move(position) {

        totalMovement += Math.abs(
            position - currentHead
        );

        currentHead = position;

        sequence.push(position);
    }

    if (direction === "right") {

        // Service right requests
        right.forEach(r => move(r));

        // Circular jump to lowest request
        if (left.length > 0) {

            move(left[0]);

            // Continue in ascending order
            for (let i = 1; i < left.length; i++) {
                move(left[i]);
            }
        }

    } else {

        // Service left requests in descending order
        left.slice().reverse().forEach(r => move(r));

        // Circular jump to highest request
        if (right.length > 0) {

            move(right[right.length - 1]);

            // Continue in descending order
            for (let i = right.length - 2; i >= 0; i--) {
                move(right[i]);
            }
        }

    }

    return {
        sequence: sequence,
        totalMovement: totalMovement
    };
}
