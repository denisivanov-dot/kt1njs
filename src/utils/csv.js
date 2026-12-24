function matchesFilter(line, minAge, cityFilter) {
  const [, , age, city] = line.split(',');
  return Number(age) >= minAge && city === cityFilter;
}

module.exports = { matchesFilter };
