console.log('A');

setTimeout(() => console.log('B'), 0);

Promise.resolve().then(() => console.log('C'));

(async () => {
    console.log('D');
    await null;
    console.log('E');
})();

console.log('F');

// ANS: AFCDBE

// Task 3, snippet B: Say what this prints, and why, before you run it.
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

async function upload(name, ms) {
    await wait(ms);
    console.log('uploaded', name);
}

async function run() {
    const files = [['one', 300], ['two', 100]];
    files.forEach(async ([name, ms]) => {
        await upload(name, ms);
    });
    console.log('all done');
}

run();

// ANS:
// "all done"
// "Uploaded two"
// "Uploaded one"

// What's wrong with this line?
const qty = item.qty || 1

// add this in also in any ts file with answer
// ANS: const qty = item.qty ?? 1 



