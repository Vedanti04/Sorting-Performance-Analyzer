let originalArray = [];
let chartInstance = null;

// Generate Random Array
function generateArray() {
    const size = document.getElementById("arraySize").value;
    originalArray = [];

    for (let i = 0; i < size; i++) {
        originalArray.push(Math.floor(Math.random() * 100));
    }

    document.getElementById("arrayDisplay").innerText =
        "Random Array: " + originalArray.join(", ");
}

// Generate Best Case (Sorted)
function generateBestCase() {
    const size = document.getElementById("arraySize").value;
    originalArray = [];

    for (let i = 1; i <= size; i++) {
        originalArray.push(i);
    }

    document.getElementById("arrayDisplay").innerText =
        "Best Case Array: " + originalArray.join(", ");
}

// Generate Worst Case (Reverse Sorted)
function generateWorstCase() {
    const size = document.getElementById("arraySize").value;
    originalArray = [];

    for (let i = size; i >= 1; i--) {
        originalArray.push(i);
    }

    document.getElementById("arrayDisplay").innerText =
        "Worst Case Array: " + originalArray.join(", ");
}

// Main Analyzer
function analyzeSorting() {

    const algorithms = [
        { name: "Bubble Sort", func: bubbleSort },
        { name: "Selection Sort", func: selectionSort },
        { name: "Insertion Sort", func: insertionSort },
        { name: "Quick Sort", func: quickSortWrapper }
    ];

    let results = [];

    algorithms.forEach(algo => {
        let arr = [...originalArray];
        let comparisons = 0;
        let swaps = 0;

        const start = performance.now();

        algo.func(arr,
            () => comparisons++,
            () => swaps++
        );

        const end = performance.now();

        results.push({
            name: algo.name,
            comparisons: comparisons,
            swaps: swaps,
            time: (end - start).toFixed(4)
        });
    });

    displayResults(results);
    drawChart(results);
}

// Display Table Results
function displayResults(results) {
    const body = document.getElementById("resultsBody");
    body.innerHTML = "";

    results.forEach(r => {
        body.innerHTML += `
            <tr>
                <td>${r.name}</td>
                <td>${r.comparisons}</td>
                <td>${r.swaps}</td>
                <td>${r.time}</td>
            </tr>
        `;
    });
}

// Bubble Sort
function bubbleSort(arr, countComp, countSwap) {
    let n = arr.length;
    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            countComp();
            if (arr[j] > arr[j + 1]) {
                countSwap();
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
            }
        }
    }
}

// Selection Sort
function selectionSort(arr, countComp, countSwap) {
    let n = arr.length;
    for (let i = 0; i < n - 1; i++) {
        let minIndex = i;
        for (let j = i + 1; j < n; j++) {
            countComp();
            if (arr[j] < arr[minIndex]) {
                minIndex = j;
            }
        }
        if (minIndex !== i) {
            countSwap();
            [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
        }
    }
}

// Insertion Sort
function insertionSort(arr, countComp, countSwap) {
    let n = arr.length;
    for (let i = 1; i < n; i++) {
        let key = arr[i];
        let j = i - 1;

        while (j >= 0) {
            countComp();
            if (arr[j] > key) {
                countSwap();
                arr[j + 1] = arr[j];
                j--;
            } else {
                break;
            }
        }
        arr[j + 1] = key;
    }
}

// Quick Sort
function quickSortWrapper(arr, countComp, countSwap) {

    function quickSort(low, high) {
        if (low < high) {
            let pi = partition(low, high);
            quickSort(low, pi - 1);
            quickSort(pi + 1, high);
        }
    }

    function partition(low, high) {
        let pivot = arr[high];
        let i = low - 1;

        for (let j = low; j < high; j++) {
            countComp();
            if (arr[j] < pivot) {
                i++;
                countSwap();
                [arr[i], arr[j]] = [arr[j], arr[i]];
            }
        }

        countSwap();
        [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
        return i + 1;
    }

    quickSort(0, arr.length - 1);
}

// Draw Chart
function drawChart(results) {

    const ctx = document.getElementById("performanceChart").getContext("2d");

    if (chartInstance) {
        chartInstance.destroy();
    }

    chartInstance = new Chart(ctx, {
        type: "bar",
        data: {
            labels: results.map(r => r.name),
            datasets: [{
                label: "Execution Time (ms)",
                data: results.map(r => r.time)
            }]
        }
    });
}
