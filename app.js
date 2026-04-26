function postMessage() {
    // 1. Get the text from the input box
    const input = document.getElementById("userInput").value;

    // 2. Find the output box
    const output = document.getElementById("outputBox");

    // 3. Put the text inside the output box
    output.innerText = input;

    // Optional: Clear the input box after posting
    document.getElementById("userInput").value = "";
}