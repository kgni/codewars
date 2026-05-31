// Write a function that will check if two given characters are the same case.
//
// If either of the characters is not a letter, return -1
// If both characters are the same case, return 1
// If both characters are letters, but not the same case, return 0

export function sameCase(a: string, b: string): number {
  let letters = "abcdefghijklmnopqrstuvwxyz";

  // check if input is a string
  if (typeof a !== "string" || typeof b !== "string") {
    return -1;
  }

  // check if either input is a letter
  if (
    !letters.includes(a.toLowerCase()) ||
    !letters.includes(b.toLowerCase())
  ) {
    return -1;
  }

  const aIsUpperCase = a.toUpperCase() === a;
  const bIsUpperCase = b.toUpperCase() === b;

  // const aIsUpperCase = letters.toUpperCase().includes(a);
  // const bIsUpperCase = letters.toUpperCase().includes(b);

  return (aIsUpperCase && bIsUpperCase) || (!aIsUpperCase && !bIsUpperCase)
    ? 1
    : 0;
}

export function sameCaseRegex(a: string, b: string): number {
  // returns true if char is a-z or A-Z (/i = case-insensitive)
  const isLetter = (c: string) => /[a-z]/i.test(c);
  // same as above, but without case-insensitivity
  const isLowerCase = (c: string) => /[a-z]/.test(c);

  return !isLetter(a) || !isLetter(b)
    ? -1
    : // +() coereces a boolean to number: true -> 1, false -> 0
      +(isLowerCase(a) == isLowerCase(b));
}
