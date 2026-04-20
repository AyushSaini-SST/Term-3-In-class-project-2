export const formatPrice = (price) => {
  // Base API price multiplied by 150 to keep max items (e.g. $999) under ₹1,50,000
  const luxuryPrice = price * 150; 
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(luxuryPrice);
};
