function diningPhilosophers() {
    const n = 5;
    const state = Array(n).fill("THINKING");
    const philosophers = ["P1", "P2", "P3", "P4", "P5"];

    function left(i) { return (i + n - 1) % n; }
    function right(i) { return (i + 1) % n; }

    function test(i) {
        if (state[i] === "HUNGRY" && state[left(i)] !== "EATING" && state[right(i)] !== "EATING") {
            state[i] = "EATING";
            console.log(`${philosophers[i]} starts EATING`);
        }
    }

    function takeForks(i) {
        state[i] = "HUNGRY";
        console.log(`${philosophers[i]} is HUNGRY`);
        test(i);
        if (state[i] !== "EATING") console.log(`${philosophers[i]} can't eat now`);
    }

    function putForks(i) {
        state[i] = "THINKING";
        console.log(`${philosophers[i]} puts down forks and starts THINKING`);
        test(left(i));
        test(right(i));
    }

    for (let i = 0; i < n; i++) {
        takeForks(i);
        if (state[i] === "EATING") {
            putForks(i);
        }
    }
}

diningPhilosophers();
