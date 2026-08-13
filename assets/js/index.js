function pow(base, exponent) {
  if (typeof base !== "number") {
    throw new TypeError("Введіть число");
  }

  if (exponent === 0) {
    return 1;
  }
  return base * pow(base, exponent - 1);
}
try {
  console.log("pow", pow(2, 3));
} catch (err) {
  console.log(err);
}
