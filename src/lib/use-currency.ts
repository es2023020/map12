// The currency a component should use, and the formatters bound to it.
// Every component that shows money uses this, so a switch moves every figure at once.
import { useStore } from "./store";
import {
  CURRENCY_CONFIG,
  formatCurrency,
  formatExactPrice,
  formatMoney,
  formatMoneyRange,
  formatPricePerSqm,
  toCurrency,
  toEgp,
  type CurrencyCode,
} from "./currency";

export function useCurrency() {
  const currency = ((useStore((s) => s.currency) as CurrencyCode) || "EGP") as CurrencyCode;
  return {
    currency,
    config: CURRENCY_CONFIG[currency],
    /** A price stated in millions of EGP, as the project data holds it. */
    moneyM: (priceEgpM: number) => formatCurrency(priceEgpM, currency),
    /** An amount in EGP, however large. */
    money: (amountEgp: number) => formatMoney(amountEgp, currency),
    exact: (amountEgp: number) => formatExactPrice(amountEgp, currency),
    perSqm: (egpPerSqm: number) => formatPricePerSqm(egpPerSqm, currency),
    rangeM: (fromEgpM: number, toEgpM: number) => formatMoneyRange(fromEgpM, toEgpM, currency),
    /** EGP amount in the selected currency, for inputs and sliders. */
    fromEgp: (amountEgp: number) => toCurrency(amountEgp, currency),
    /** A typed amount in the selected currency, back to EGP for the maths. */
    toEgp: (amount: number) => toEgp(amount, currency),
  };
}
