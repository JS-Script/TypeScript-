let initData: number[] = [];
for (let i = 1; i <= 100; i++) {
    initData.push(i);
}

let results: number[] = [];

for (let i = 0; i < initData.length; i++) {
    let increasedNumber = initData[i] + 2;



    if (increasedNumber % 2 === 0) {
        results.push(increasedNumber);
    }
}

console.log("Результаты:", results);



let squareRootResults: number[] = [];

for (let i = 0; i < initData.length; i++) {
    let squareRoot = Math.sqrt(results[i]);

    squareRootResults.push(squareRoot);
}

console.log("Квадратные корни:", squareRootResults);


let hasNumberGreaterThan7 = false;

for (let i = 0; i < squareRootResults.length; i++) {
    if (squareRootResults[i] > 7) {
        hasNumberGreaterThan7 = true; 
         console.log(`Найдено число больше 7: ${squareRootResults[i].toFixed(4)}`);
    }
}

