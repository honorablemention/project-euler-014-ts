/**
 * Project Euler #14
 */

/**
 * n -> n/2, for n is even
 * n -> 3n + 1, for n is odd
 */

const isEven = (n: number) => n % 2 === 0;
const nextCollatz = (n: number) => (isEven(n) ? n / 2 : 3 * n + 1);

/**
 * Generates Collatz sequence after 'start' and up to when 'stop(next)' is true
 * @param start number to start Collatz sequence
 */
function* collatzSequenceUntil(start: number, stop: (n: number) => boolean) {
    let i = start;
    while (true) {
        i = nextCollatz(i);
        yield i;
        if (stop(i) || i === 1) return;
    }
}

const nToSeqLength = new Map<number, number>([
    [1, 1],
]);

/**
 * Computes and memoizes chain length (terms count) for 'start'
 * Walks until we hit a cached value then backfills
 * @param start 
 * @returns number
 */
const getLen = (start: number): number => {
    const cached = nToSeqLength.get(start);
    if (cached !== undefined) {
        return cached;
    }

    const path: number[] = [start];
    for (const x of collatzSequenceUntil(start, n => nToSeqLength.has(n))) {
        path.push(x);
        if (nToSeqLength.has(x)) {
            break;
        }
    }

    const tail = path[path.length - 1];
    let len = nToSeqLength.get(tail) ?? 1;

    for (let i = path.length -2; i >= 0; i--) {
        len += 1;
        nToSeqLength.set(path[i], len);
    }

    return nToSeqLength.get(start);
 }



// Main loop
const findLongestChain = (limit: number): number => {
    let bestStart = 1;
    let bestLen = 1;

    for(let n = 1; n < limit; n++) {
        let len = getLen(n);
        if (len > bestLen) {
            bestLen = len;
            bestStart = n;
        }
    }
    return bestStart;
}

console.log(findLongestChain(1000000));
