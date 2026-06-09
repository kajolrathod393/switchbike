export interface EMIResult {
  emi: number;
  totalAmount: number;
  totalInterest: number;
  loanAmount: number;
}

export function calculateEMI(
  principal: number,
  annualRate: number,
  tenureMonths: number
): EMIResult {
  if (annualRate === 0) {
    const emi = Math.round(principal / tenureMonths);
    return { emi, totalAmount: principal, totalInterest: 0, loanAmount: principal };
  }
  const monthlyRate = annualRate / 12 / 100;
  const emi = Math.round(
    (principal * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths)) /
    (Math.pow(1 + monthlyRate, tenureMonths) - 1)
  );
  const totalAmount = emi * tenureMonths;
  const totalInterest = totalAmount - principal;
  return { emi, totalAmount, totalInterest, loanAmount: principal };
}

export function formatCurrency(amount: number): string {
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(2)}L`;
  }
  return `₹${amount.toLocaleString('en-IN')}`;
}
