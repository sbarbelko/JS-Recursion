function pow(base, exponent) {
  if (typeof base !== "number") {
    throw new TypeError("Введіть число");
  }

  if (exponent < 0 || !Number.isInteger(exponent)) {
    throw new RangeError("Введіть ціле число та число >= 0");
  }

  if (exponent === 0) {
    return 1;
  }
  return base * pow(base, exponent - 1);
}
try {
  console.log("pow", pow(0, 2));
  // console.log("pow", pow(2, -2));
  // console.log("pow", pow(6, 2.7));
  console.log("pow", pow("3", 2));
} catch (err) {
  console.log(err);
}
