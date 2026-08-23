var removeElement = function(nums, val) {
    let k = 0; // مؤشر لمكان العنصر الصحيح الجاي
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] !== val) {
            nums[k] = nums[i];
            k++;
        }
    }
    return k;
};

// let nums = [3,2,2,3];
// console.log(removeElement(nums, 3));
// console.log(nums);

let nums = [0,1,2,2,3,0,4,2];
console.log(removeElement(nums, 2));
console.log(nums);