// ============================================================
//  SITE SETTINGS — edit these, nothing else needs to change
// ============================================================
window.SITE_CONFIG = {
  BUSINESS_NAME: "Monsur Kaftan & Caps",
  TAGLINE: "Hand-picked caps and premium kaftan fabrics, delivered to your door.",

  // Monsur's WhatsApp number, international format, digits only (234...)
  WHATSAPP_NUMBER: "2340000000000",

  // ---- Paystack ------------------------------------------------
  // Hakeem owns the main Paystack account. Use the PUBLIC key only
  // (pk_test_... while testing, pk_live_... when going live).
  // NEVER put the secret key (sk_...) in this file — it is public.
  PAYSTACK_PUBLIC_KEY: "pk_test_REPLACE_ME",

  // Monsur's subaccount code from Paystack dashboard > Subaccounts.
  // The subaccount's "percentage charge" (set in the dashboard) is the
  // share the MAIN account (Hakeem) keeps — e.g. 10.
  MONSUR_SUBACCOUNT: "ACCT_REPLACE_ME",

  // Who pays the Paystack fee: "account" = Hakeem's share pays it,
  // "subaccount" = Monsur's share pays it. Agree this with Monsur.
  FEE_BEARER: "subaccount",

  CURRENCY: "NGN",

  // Delivery options shown at checkout (fees in Naira)
  DELIVERY_ZONES: [
    { name: "Pick-up (arrange on WhatsApp)", fee: 0 },
    { name: "Delivery within the city", fee: 3000 },
    { name: "Delivery to other states", fee: 6000 }
  ]
};
