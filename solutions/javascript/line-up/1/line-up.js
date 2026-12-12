//
// This is only a SKELETON file for the 'Line Up' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export function format(name, number) {
  let numString = String(number), lastTwoString;
  if (numString.length > 1) {
    lastTwoString = numString.slice(numString.length-2);
  } else {
    lastTwoString = '0' + numString.slice(numString.length-1);
  }
  
  switch (lastTwoString) {
  case '01':
    if (numString.length>2) {
      return `${name}, you are the ${number}st customer we serve today. Thank you!`;
    } else {
      return `${name}, you are the ${lastTwoString.slice(lastTwoString.length-1)}st customer we serve today. Thank you!`;
    }

  case '21':
    if (numString.length>2) {
      return `${name}, you are the ${number}st customer we serve today. Thank you!`;
    } else {
      return `${name}, you are the 21st customer we serve today. Thank you!`;
    }

  case '31':
    if (numString.length>2) {
      return `${name}, you are the ${number}st customer we serve today. Thank you!`;
    } else {
      return `${name}, you are the 31st customer we serve today. Thank you!`;
    }

  case '41':
    if (numString.length>2) {
      return `${name}, you are the ${number}st customer we serve today. Thank you!`;
    } else {
      return `${name}, you are the 41st customer we serve today. Thank you!`;
    }

  case '51':
    if (numString.length>2) {
      return `${name}, you are the ${number}st customer we serve today. Thank you!`;
    } else {
      return `${name}, you are the 51st customer we serve today. Thank you!`;
    }

  case '61':
    if (numString.length>2) {
      return `${name}, you are the ${number}st customer we serve today. Thank you!`;
    } else {
      return `${name}, you are the 61st customer we serve today. Thank you!`;
    }

  case '71':
    if (numString.length>2) {
      return `${name}, you are the ${number}st customer we serve today. Thank you!`;
    } else {
      return `${name}, you are the 71st customer we serve today. Thank you!`;
    }

  case '81':
    if (numString.length>2) {
      return `${name}, you are the ${number}st customer we serve today. Thank you!`;
    } else {
      return `${name}, you are the 81st customer we serve today. Thank you!`;
    }

  case '91':
    if (numString.length>2) {
      return `${name}, you are the ${number}st customer we serve today. Thank you!`;
    } else {
      return `${name}, you are the 91st customer we serve today. Thank you!`;
    }

  case '02':
    if (numString.length>2) {
      return `${name}, you are the ${number}nd customer we serve today. Thank you!`;
    } else {
      return `${name}, you are the ${lastTwoString.slice(lastTwoString.length-1)}nd customer we serve today. Thank you!`;
    }

  case '22':
    if (numString.length>2) {
      return `${name}, you are the ${number}nd customer we serve today. Thank you!`;
    } else {
      return `${name}, you are the 22nd customer we serve today. Thank you!`;
    }

  case '32':
    if (numString.length>2) {
      return `${name}, you are the ${number}nd customer we serve today. Thank you!`;
    } else {
      return `${name}, you are the 32nd customer we serve today. Thank you!`;
    }

  case '42':
    if (numString.length>2) {
      return `${name}, you are the ${number}nd customer we serve today. Thank you!`;
    } else {
      return `${name}, you are the 42nd customer we serve today. Thank you!`;
    }

  case '52':
    if (numString.length>2) {
      return `${name}, you are the ${number}nd customer we serve today. Thank you!`;
    } else {
      return `${name}, you are the 52nd customer we serve today. Thank you!`;
    }

  case '62':
    if (numString.length>2) {
      return `${name}, you are the ${number}nd customer we serve today. Thank you!`;
    } else {
      return `${name}, you are the 62nd customer we serve today. Thank you!`;
    }

  case '72':
    if (numString.length>2) {
      return `${name}, you are the ${number}nd customer we serve today. Thank you!`;
    } else {
      return `${name}, you are the 72nd customer we serve today. Thank you!`;
    }

  case '82':
    if (numString.length>2) {
      return `${name}, you are the ${number}nd customer we serve today. Thank you!`;
    } else {
      return `${name}, you are the 82nd customer we serve today. Thank you!`;
    }

  case '92':
    if (numString.length>2) {
      return `${name}, you are the ${number}nd customer we serve today. Thank you!`;
    } else {
      return `${name}, you are the 92nd customer we serve today. Thank you!`;
    }

  case '03':
    if (numString.length>2) {
      return `${name}, you are the ${number}rd customer we serve today. Thank you!`;
    } else {
      return `${name}, you are the ${lastTwoString.slice(lastTwoString.length-1)}rd customer we serve today. Thank you!`;
    }

  case '23':
    if (numString.length>2) {
      return `${name}, you are the ${number}rd customer we serve today. Thank you!`;
    } else {
      return `${name}, you are the 23rd customer we serve today. Thank you!`;
    }

  case '33':
    if (numString.length>2) {
      return `${name}, you are the ${number}rd customer we serve today. Thank you!`;
    } else {
      return `${name}, you are the 33rd customer we serve today. Thank you!`;
    }

  case '43':
    if (numString.length>2) {
      return `${name}, you are the ${number}rd customer we serve today. Thank you!`;
    } else {
      return `${name}, you are the 43rd customer we serve today. Thank you!`;
    }

  case '53':
    if (numString.length>2) {
      return `${name}, you are the ${number}rd customer we serve today. Thank you!`;
    } else {
      return `${name}, you are the 53rd customer we serve today. Thank you!`;
    }

  case '63':
    if (numString.length>2) {
      return `${name}, you are the ${number}rd customer we serve today. Thank you!`;
    } else {
      return `${name}, you are the 63rd customer we serve today. Thank you!`;
    }

  case '73':
    if (numString.length>2) {
      return `${name}, you are the ${number}rd customer we serve today. Thank you!`;
    } else {
      return `${name}, you are the 73rd customer we serve today. Thank you!`;
    }

  case '83':
    if (numString.length>2) {
      return `${name}, you are the ${number}rd customer we serve today. Thank you!`;
    } else {
      return `${name}, you are the 83rd customer we serve today. Thank you!`;
    }

  case '93':
    if (numString.length>2) {
      return `${name}, you are the ${number}rd customer we serve today. Thank you!`;
    } else {
      return `${name}, you are the 93rd customer we serve today. Thank you!`;
    }

  default:
    if (numString.length>2) {
      return `${name}, you are the ${number}th customer we serve today. Thank you!`;
    } else if (numString.length>1) {
        return `${name}, you are the ${number}th customer we serve today. Thank you!`;
    } else {
        return `${name}, you are the ${lastTwoString.slice(lastTwoString.length-1)}th customer we serve today. Thank you!`;
    break;
    }
  }
};
