// 1. Declare a global variable
let browser = "Chrome";

// 2. Create a function with callback as an argument
function checkBrowserVersion(callback) {

    // 3. Use setTimeout to simulate a 2-second delay
    setTimeout(function() {

        // 4. Invoke the callback and pass browser value
        callback(browser);

    }, 2000);
}

// 5. Create a callback function
function printBrowserVersion(version) {
    console.log("Browser version using callback: " + version);
}

// 6. Call the function and pass callback
checkBrowserVersion(printBrowserVersion);