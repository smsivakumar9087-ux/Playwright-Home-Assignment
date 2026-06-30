function fibonacci(n) {
  if (n === 0) return 0;
  if (n === 1) return 1;

  let previous = 0; // F(0)
  let current = 1; // F(1)

  for (let i = 2; i <= n; i++) {
    const next = previous + current; 
    previous = current;              
    current = next;              
  }

  return current;
}

console.log(fibonacci(0));  // 0
console.log(fibonacci(1));  // 1
console.log(fibonacci(2));  // 1
console.log(fibonacci(6));  // 8
console.log(fibonacci(12)); // 144
console.log(fibonacci(15)); // 610 