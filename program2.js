function printNaturalWithFibonacciReplaced(N) {
    // Step 1: Generate Fibonacci numbers up to N
    const fibSet = new Set();
    let a = 0, b = 1;

    fibSet.add(a);
    fibSet.add(b);

    while (b <= N) {
        let next = a + b;
        fibSet.add(next);
        a = b;
        b = next;
    }

    // Step 2: Print result
    let result = [];

    for (let i = 1; i <= N; i++) {
        if (fibSet.has(i)) {
            result.push(-1);
        } else {
            result.push(i);
        }
    }

    console.log(result.join(" "));
}

printNaturalWithFibonacciReplaced(10);
