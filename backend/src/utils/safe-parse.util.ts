export const safeParseNumber = (input: unknown): number => {
  if (typeof input !== "string" && typeof input !== "number") {
    return 0;
  }

  const parsedValue = Number(input);
  return isNaN(parsedValue) ? 0 : parsedValue;
};
