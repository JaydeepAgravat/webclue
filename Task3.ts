/*
Task 4: Three uploads at a time.
Upload all ten photos, with never more than three running at once.
As soon as one finishes, the next should start.
Return the file names in the same order as photos.
*/

// let running = 0;

// function uploadPhoto(name: string): Promise<string> {
//     running++;
//     console.log('start', name, 'running now:', running); return new Promise(resolve => {
//         setTimeout(() => {
//             running--;
//             resolve(`${name}.jpg`);
//         }, 200 + Math.random() * 800);
//     });
// }

// const photos = Array.from({ length: 10 }, (_, i) => `photo${i + 1}`);

let running = 0;
let maxRunning = 0;

function uploadPhoto(name: string): Promise<string> {
    running++;
    maxRunning = Math.max(maxRunning, running);
    console.log(`  start  ${name} (running now: ${running})`);

    return new Promise(resolve => {
        setTimeout(() => {
            running--;
            console.log(`  finish ${name}`);
            resolve(`${name}.jpg`);
        }, 200 + Math.random() * 800);
    });
}

async function uploadAll(photos: string[], limit = 3): Promise<string[]> {
    const results = new Array<string>(photos.length);
    let next = 0;

    async function worker(_: unknown, id: number) {
        while (next < photos.length) {
            const i = next++; // claim a photo
            console.log(`worker ${id} takes ${photos[i]}`);
            results[i] = await uploadPhoto(photos[i]); // store in its original slot
        }
        console.log(`worker ${id} done`);
    }

    await Promise.all(Array.from({ length: limit }, worker));
    return results;
}

async function main() {
    const photos = Array.from({ length: 10 }, (_, i) => `photo${i + 1}`);

    const startedAt = Date.now();
    const results = await uploadAll(photos);

    console.log('\nresults:', results);
    console.log('max running at once:', maxRunning);
    console.log('same order as photos:', results.every((r, i) => r === `${photos[i]}.jpg`));
    console.log(`total time: ${Date.now() - startedAt}ms`);
}

main();

// Start three workers that share one list,
//  where each worker takes the next photo, uploads it, and
//  repeats until none are left, so there are never more than three uploads running 
// and a free slot is refilled immediately. Each worker saves its result
//  at the photo's original index, so the output stays in order no matter
//  which upload finishes first.


