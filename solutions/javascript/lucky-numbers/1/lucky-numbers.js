// @ts-check

/**
 * Calculates the sum of the two input arrays.
 *
 * @param {number[]} array1
 * @param {number[]} array2
 * @returns {number} sum of the two arrays
 */
export function twoSum(array1, array2) {
  let sum1 = Number(array1.join(''));
  let sum2 = Number(array2.join(''));
  return sum1 + sum2;
}

/**
 * Checks whether a number is a palindrome.
 *
 * @param {number} value
 * @returns {boolean} whether the number is a palindrome or not
 */
export function luckyNumber(value) {
  let numString = String(value);
  let numArray = numString.split('');
  numArray = numArray.reverse();
  let reverseString = numArray.join('');
  if (numString === reverseString) {
    return true;
  } else {
    return false;
  }
}

/**
 * Determines the error message that should be shown to the user
 * for the given input value.
 *
 * @param {string|null|undefined} input
 * @returns {string} error message
 */
export function errorMessage(input) {
  if (input === null || input === undefined || input === '') {
    return 'Required field';
  } else if (Number(input) === 0 || !Number(input)) {
    return 'Must be a number besides 0';
  } else {
    return '';
  } 
}
