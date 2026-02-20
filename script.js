arr = [1, 2, -4, 6, 7];
const newArr = arr.filter((num) => num > 0);
let findArr = [];
arr.find((num) => {
  if (num !== -4) findArr.push(num);
});
console.log(newArr, findArr);
