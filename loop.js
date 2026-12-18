// problem - 1: print the first 20 numbers

console.log("problem - 1 solution:");
console.log("1-20 all numbers:");
for(var num = 1; num <= 20; num++){
    console.log(num);
}

console.log();
// problem - 2: odd or even numbers from (1 - 100)

console.log("problem - 2 solution:");
console.log("odd numbers:");
for(var num1 = 1; num1 <= 100; num1 += 2){    // odd
    console.log(num1);
}

console.log("even numbers:");
for(var num2 = 2; num2 <= 100; num2 += 2){  // even
    console.log(num2);
}

console.log();
// problem - 3: number from (0 - 100) that are divided by 5
console.log("problem - 2 solutions:");
console.log("divided by 5 from (0-100)");
for(var num3 = 0; num3 <= 100; num3++){
    if(num3 % 5 == 0){
        console.log(num3);
    }
}

console.log();
// problem - 4: sum of the odd numbers from (0 - 50)
console.log("problem - 4 solution:");
var ans = 0;
for(var num4 = 1; num4 <= 50; num4+=2){
    ans += num4;
}
console.log("Total number of odd from(0 - 50) = " + ans);
