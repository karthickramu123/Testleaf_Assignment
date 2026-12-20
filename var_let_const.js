const browserVersion = "Chrome";

function getBrowserVersion() {
    var browserVersion = "Edge";

    if (browserVersion === "Chrome") {
        console.log("Inside var block: Chrome");
    } else {
        console.log("Inside var block: " + browserVersion);
    }

    console.log("Outside var block: " + browserVersion);
}

function getBrowserVersionUsingLet() {
    let browserVersion = "Firefox";

    if (browserVersion === "Firefox") {
        console.log("Inside let block: " + browserVersion);
    }

    console.log("Outside let block: " + browserVersion);
}

getBrowserVersion();
getBrowserVersionUsingLet();