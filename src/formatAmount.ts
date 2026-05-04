const formatAmt = (amount: number) => {
  if (typeof amount === "number") {
    return `₦${Number(amount)
      .toFixed(2)
      .replace(/\d(?=(\d{3})+\.)/g, "$&,")}`;
  } else {
    return "NGN 0.00";
  }
};

console.log(formatAmt(5430023));
