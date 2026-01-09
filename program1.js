function percentileBuckets(arr) {
    const result = new Array(10).fill(0);

    if (arr.length === 0) return result;

    const max = Math.max(...arr);

    for (let num of arr) {
        let percentage = (num / max) * 100;
        let index = Math.floor(percentage / 10);

        if (index === 10) index = 9;

        result[index]++;
    }

    return result;
}
const arr = [13, 5, 67, 100, 82];
const output = percentileBuckets(arr);

// Print output
console.log(output);
