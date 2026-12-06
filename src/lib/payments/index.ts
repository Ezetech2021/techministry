// The one payments interface every feature uses (giving, event tickets, and later plan billing).
// The real provider is on hold. Until one is chosen, the test provider records payments and moves no money.
// To add a provider later: implement PaymentProvider and return it from getPaymentProvider().

export type ChargeRequest = {
  tenantId: string;
  amountCents: number;
  currency: "usd";
  description: string;
  payerName: string;
  payerEmail: string;
  frequency: "once" | "monthly";
  idempotencyKey: string;
};

export type ChargeResult =
  | { ok: true; providerRef: string; testMode: boolean }
  | { ok: false; error: string };

export interface PaymentProvider {
  readonly name: string;
  readonly testMode: boolean;
  charge(req: ChargeRequest): Promise<ChargeResult>;
}

export const MIN_CHARGE_CENTS = 100;
export const MAX_CHARGE_CENTS = 5_000_000;

export class TestPaymentProvider implements PaymentProvider {
  readonly name = "test";
  readonly testMode = true;
  async charge(req: ChargeRequest): Promise<ChargeResult> {
    if (!Number.isInteger(req.amountCents) || req.amountCents < MIN_CHARGE_CENTS || req.amountCents > MAX_CHARGE_CENTS) {
      return { ok: false, error: "Enter an amount between $1 and $50,000." };
    }
    return { ok: true, providerRef: `test_${req.idempotencyKey}`, testMode: true };
  }
}

export function getPaymentProvider(): PaymentProvider {
  // PAYMENTS_PROVIDER will select a real provider once one is chosen.
  return new TestPaymentProvider();
}

// "$25.50" or "25.5" -> 2550. Returns NaN for anything that isn't a plain amount.
export function parseAmountToCents(input: string): number {
  const v = input.trim().replace(/^\$/, "").replace(/,/g, "");
  if (!/^\d{1,6}(\.\d{1,2})?$/.test(v)) return NaN;
  const [whole, frac = ""] = v.split(".");
  return Number(whole) * 100 + Number(frac.padEnd(2, "0"));
}

export const formatCents = (c: number) => (c / 100).toLocaleString("en-US", { style: "currency", currency: "USD" });
