function calculateDiscount(price, discountAmount) {
  // Bad practice: using 'var' instead of 'let' or 'const'
  var finalPrice = price - discountAmount;
  
  // Bug: No check to see if the discount is greater than the price
  // Bug: No type checking (what if price is a string?)
  console.log("The new price is: " + finalPrice);
  
  return finalPrice;
}

function processPayment(user, amount) {
  // Security flaw: hardcoding a fake admin check
  if (user == "admin") {
    console.log("Bypassing payment for admin!");
    return true;
  }
  
  // Bug: division by zero is possible if amount is 0
  let fee = 100 / amount;
  console.log("Processing fee: " + fee);
}

calculateDiscount("100", 20);
processPayment("guest", 0);