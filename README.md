# Monsur Kaftan & Caps — shop website

A static shop (no server needed) for GitHub Pages, with Paystack checkout that splits each payment automatically.

## Files
- `index.html`: the site. You don't need to edit it.
- `config.js`: business name, WhatsApp number, Paystack keys, delivery fees.
- `products.js`: the catalogue (name, size, price, stock, photo).
- `img/`: product photos.

## 1. Put it on GitHub Pages
1. Create a new public repo on GitHub, e.g. `monsur-shop`.
2. Upload every file in this folder, keeping the `img` folder.
3. Go to Settings > Pages and set Source to "Deploy from a branch", branch `main`, folder `/ (root)`.
4. The site goes live at `https://<your-username>.github.io/monsur-shop/` within a minute or two.

## 2. Set up Paystack (Hakeem owns the main account)
1. Sign up at paystack.com in **your** name, with your Nigerian bank account as the settlement account.
2. Go to Settings > Subaccounts > New subaccount and enter **Monsur's** bank details.
   - Set **Percentage charge = 10**. This is the share YOUR main account keeps; Monsur gets the rest.
3. Copy the subaccount code (`ACCT_...`) into `MONSUR_SUBACCOUNT` in `config.js`.
4. Copy your **test** public key (`pk_test_...`) from Settings > API Keys into `PAYSTACK_PUBLIC_KEY`.
5. Set `FEE_BEARER` to `"subaccount"` if Monsur pays the Paystack fee, or `"account"` if it comes out of your share.

The public key is safe to publish. **Never put the secret key (`sk_...`) in any file in this repo.**

## 3. Test, then go live
1. With the test key, buy something using a Paystack test card. Check the Transactions page shows the split.
2. Once Paystack activates your business, swap in the live key (`pk_live_...`). The red "test mode" bar then disappears.

## Day-to-day
- **New stock:** add a photo to `img/` and a line to `products.js`.
- **Sold out:** set `stock: 0` on the item, or delete its line.
- **After a sale:** the buyer gets a button that sends the order and Paystack reference to Monsur on WhatsApp. Every payment and both shares are also listed in your Paystack dashboard.

## Why the split is safe for you
The split is set in your own Paystack account. If anyone edits the checkout to remove the subaccount, the full payment lands in **your** account rather than Monsur's.

## Later upgrades
- Automatic stock updates and server-side payment verification, using a Paystack webhook and a small serverless function (e.g. Supabase).
- Photos of the items being worn on the runway.
