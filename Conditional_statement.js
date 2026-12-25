
function launchBrowser(browserName) {

    if(browserName==="chrome"){
        console.log("Chrome Browser Launched");
    }
    else{
        console.log("Other Browser Launched");      
    }
}

launchBrowser("chrome");


///

function runTests(testType){

switch(testType){
    case "smoke":
        console.log("smoke")
        break;

        case "sanity":
            console.log("sanity")
            break;

        case "regression":
            console.log("regression")
            break;

            default:
                console.log("default(smoke)")
                break;

}
}


runTests("smoke");
runTests("sanity");
runTests("regression");
runTests("other");