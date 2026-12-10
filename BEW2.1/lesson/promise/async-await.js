// What is Async/Await
// Syntactic sugar over Promises -> Basically it makes Promises easier
// No new functionality, just simpler usages

async function asyncFunction() {
    let promise1 = new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Promise 1 resolved");
            //   reject("Promise rejected");
        }, 2000);
    });
    let promise2 = new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Promise 2 resolved");
            //   reject("Promise 2 rejected");
        }, 1000);
    });
    try {
        // The "await" key word for the promise to be resolved
        let result1 = await promise1; //  Essentially acts like a .then()
        console.log(result1); //  Promise resolved

        let result2 = await promise2; //  Essentially acts like a .then()
        console.log(result2); //  Promise resolved

        let combinedPromise = await Promise.all([promise1, promise2])
        console.log(combinedPromise)
    } catch (error) {
        console.log("Error : ", error);
    }
}

asyncFunction();
