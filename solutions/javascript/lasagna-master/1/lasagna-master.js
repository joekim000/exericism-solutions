/// <reference path="./global.d.ts" />
// @ts-check

/**
 * Implement the functions needed to solve the exercise here.
 * Do not forget to export them so they are available for the
 * tests. Here an example of the syntax as reminder:
 *
 * export function yourFunction(...) {
 *   ...
 * }
 */
export function cookingStatus(remainingMinutes) {
  if (remainingMinutes === undefined) {
    return 'You forgot to set the timer.';
  } else if (remainingMinutes === 0) {
    return 'Lasagna is done.'
  } else{
    return 'Not done, please wait.';
  }
}

export function preparationTime(layers, minutesPerLayer = 2) {
  let numLayers = layers.length;
  return numLayers * minutesPerLayer;
}

export function quantities(layers) {
  let qtyNoodles = 0, qtySauce = 0;
  for (let i = 0; i <= layers.length - 1; i++) {
    if (layers[i] === 'noodles') {
      qtyNoodles += 50;
    } else if (layers[i] === 'sauce') {
      qtySauce += 0.2;
    }
  }
  const result = {
    noodles: qtyNoodles,
    sauce: qtySauce,
  };
  return result;
}

export function addSecretIngredient(friendList, myList) {
  let secretIngredient = friendList[friendList.length-1];
  myList.push(secretIngredient);
}

export function scaleRecipe(recipe, portions) {
  let scale = portions / 2;
  let i = 0;
  const result = {};

  for (const key in recipe) {
    result[Object.keys(recipe)[i]] = Object.values(recipe)[i] * scale;
    i++;
  }
  return result;
}