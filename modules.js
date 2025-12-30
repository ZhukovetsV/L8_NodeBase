function sortStringsIgnoreSpaces(strings) {
  return strings
    .map(str => ({
      original: str,
      withoutSpaces: str.replace(/\s+/g, '')
    }))
    .sort((a, b) => a.withoutSpaces.localeCompare(b.withoutSpaces))
    .map(item => item.original);
}

module.exports = { sortStringsIgnoreSpaces };