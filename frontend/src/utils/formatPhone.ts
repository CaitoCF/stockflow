export const formatPhone = (value: string) => {
  const digits = value.replace(/\D/g, "").slice(0, 11);

  if (digits.length <= 2) {
    return digits ? `(${digits}` : "";
  }

  const ddd = digits.slice(0, 2);
  const number = digits.slice(2);
  const isMobile = digits.length > 10 || digits[2] === "9";
  const firstPartLength = isMobile ? 5 : 4;

  if (number.length <= firstPartLength) {
    return `(${ddd}) ${number}`;
  }

  return `(${ddd}) ${number.slice(0, firstPartLength)}-${number.slice(firstPartLength)}`;
};