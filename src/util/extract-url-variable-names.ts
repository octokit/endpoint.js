const urlVariableRegex = /\{[^{}}]+\}/g;

function removeNonChars(variableName: string) {
  return variableName
    .replace(/(?:^\W+)|(?:(?<!\W)\W+$)/g, "")
    .split(/,/)
    .map((name) => name.replace(/:\d+$/, ""));
}

export function extractUrlVariableNames(url: string) {
  const matches = url.match(urlVariableRegex);

  if (!matches) {
    return [];
  }

  return matches.map(removeNonChars).reduce((a, b) => a.concat(b), []);
}
