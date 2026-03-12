/**
 * Calculate monthly payment for a loan
 * Formula: Monthly Payment = [P × r × (1 + r)^n] / [(1 + r)^n - 1]
 * Where:
 * - P = Loan amount (Principal)
 * - r = Monthly interest rate (Annual Rate / 12 / 100)
 * - n = Number of months
 * 
 * @param {number} principal - Loan amount
 * @param {number} annualRate - Annual interest rate (%)
 * @param {number} months - Loan term in months
 * @returns {number} Monthly payment
 */
export function calculateMonthlyPayment(principal: number, annualRate: number, months: number): number {
  if (principal <= 0 || annualRate <= 0 || months <= 0) return 0;
  
  const monthlyRate = annualRate / 12 / 100;
  const payment = (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) 
                  / (Math.pow(1 + monthlyRate, months) - 1);
  return Math.round(payment);
}

/**
 * Calculate total payment and interest
 * @param {number} monthlyPayment 
 * @param {number} months 
 * @param {number} principal 
 * @returns {Object} Total payment and total interest
 */
export function calculateTotals(monthlyPayment: number, months: number, principal: number): { totalPayment: number, totalInterest: number } {
  const totalPayment = monthlyPayment * months;
  const totalInterest = totalPayment - principal;
  return { totalPayment, totalInterest };
}

/**
 * Calculate loan amount from vehicle price and down payment
 * @param {number} vehiclePrice 
 * @param {number} downPaymentPercent 
 * @returns {number} Loan amount
 */
export function calculateLoanAmount(vehiclePrice: number, downPaymentPercent: number): number {
  return vehiclePrice - (vehiclePrice * downPaymentPercent / 100);
}
