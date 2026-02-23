function arrayIterable(arr) {
  var maxNum = arr[0];
  for (var i = 0; i < arr.length; i++) {
    var element = arr[i];
    if (element > maxNum) {
      maxNum = element;
    }
  }
  return maxNum;
}
console.log(arrayIterable([100,500,5]));       
console.log(arrayIterable([1,21,5]));      
console.log(arrayIterable([1,2,5,546]));   
console.log(arrayIterable([1,0,-5]));