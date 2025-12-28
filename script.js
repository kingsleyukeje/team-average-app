'use strict'

const calcAverage = (a,b,c) => (a+b+c)/3

const avgDolphins = calcAverage(85, 54, 41)
const avgKoalas = calcAverage(23, 34, 27)

if (avgDolphins >= 2 * avgKoalas) {
  console.log(`Dolphins win (${avgDolphins} vs. ${avgKoalas})`);
} else {
  console.log(`Koalas win (${avgKoalas} vs. ${avgDolphins})`);
}

