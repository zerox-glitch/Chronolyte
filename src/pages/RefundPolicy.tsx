import { ReadingLayout } from '../components/editorial/ReadingLayout';
import { LegalHero, Sheet } from '../components/editorial/EditorialPage';

export function RefundPolicy() {
  return <>
    <LegalHero title="Refund Policy" updated="Last updated: November 28, 2026" />
    <Sheet tone="white"><ReadingLayout docKey="RefundPolicy" label="In this policy"><div className="ed-prose legal-prose">
      <section><h2>1. Refund policy</h2><p>Full refund if you cancel before work starts. Once work begins, deposits are non-refundable. Incomplete work is refunded pro-rata. 14-day satisfaction guarantee on new purchases. Billing errors: contact us within 30 days.</p></section>
      <section><h2>2. Requesting a refund</h2><p>Email <a href="mailto:hello@chronolyteai.site">hello@chronolyteai.site</a> with your receipt or project reference and the email used for the purchase. You may also contact Paddle using the link in your receipt. We will coordinate payment-related requests with Paddle.</p></section>
      <section><h2>3. Payment and support</h2><p>Projects generally require 50% upfront and 50% on completion; milestone payments may be agreed for projects of $15,000 or more. Paddle processes payments securely. Projects include 14 days of free post-launch support.</p></section>
      <section><h2>4. Contact</h2><p>Questions about this policy? Contact <a href="mailto:hello@chronolyteai.site">hello@chronolyteai.site</a> or visit <a href="https://www.chronolyteai.site">www.chronolyteai.site</a>.</p></section>
    </div></ReadingLayout></Sheet>
  </>;
}
