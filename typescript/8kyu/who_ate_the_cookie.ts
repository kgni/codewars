export function cookie(input: unknown) {
  let sinner = "the dog";
  if (typeof input === "string") {
    sinner = "Zach";
  } else if (typeof input === "number") {
    sinner = "Monica";
  }

  return `Who ate the last cookie? It was ${sinner}!`;
}

export function cookieTernary(input: unknown) {
  const inputType = typeof input;

  return `Who ate the last cookie? It was ${inputType === "string" ? "Zach" : inputType === "number" ? "Monica" : "the dog"}!`;
}

export function cookieSwitch(input: unknown) {
  let resultString = "Who ate the last cookie? It was ";
  switch (typeof input) {
    case "string":
      return (resultString += "Zach!");
    case "number":
      return (resultString += "Monica!");
    default:
      return (resultString += "the dog!");
  }
}

export function cookieObject(input: unknown) {
  const cookieObject: Record<string, string> = {
    string: "Zach",
    number: "Monica",
  };

  return `Who ate the last cookie? It was ${cookieObject[typeof input] ? cookieObject[typeof input] : "the dog"}!`;
}

export function cookieInlineObject(input: unknown) {
  return `Who ate the last cookie? It was ${
    ({ string: "Zach", number: "Monica" } as Record<string, string>)[
      typeof input
    ] || "the dog"
  }!`;
}
