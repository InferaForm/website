import type { Metadata } from "next"
import Link from "next/link"
import { pageMeta } from "@/app/lib/seo"
import { LegalPage, LegalSection } from "@/app/components/site/LegalPage"

export const metadata: Metadata = pageMeta({
  title: "Terms | Inferaform",
  description: "The terms for using inferaform.com, the text demo and Pronto, including SMS terms: opt-in, STOP and HELP, message frequency and rates.",
  path: "/terms",
})

export default function TermsPage() {
  return (
    <LegalPage
      label="Terms"
      title="Terms of Service"
      updated="7 December 2026"
      intro={
        <p>
          These terms cover inferaform.com, its free tools (the text demo, the missed-lead calculator and the audit), and Pronto,
          our instant reply and booking assistant. By using them you agree to these terms. Questions:{" "}
          <a href="mailto:hello@inferaform.com" className="text-primary hover:underline">hello@inferaform.com</a>.
        </p>
      }
    >
      <LegalSection title="1. The website and free tools">
        <p>
          The website, the calculator and the audit are free and are there to help you decide whether our services fit. Calculator
          results are estimates based on the numbers you enter, not a promise of results. The text demo shows how Pronto answers a
          new lead, using a sample business; its replies, prices and appointment times are examples, not real offers.
        </p>
      </LegalSection>

      <LegalSection title="2. Pronto and our other services">
        <p>
          If you become a client, what we provide, the price and any pilot period are set out in what we agree with you in writing
          (for example, an email or order form). Unless that says otherwise, services are month to month and you can cancel by
          emailing us before the next month starts.
        </p>
        <p>As a client you agree to:</p>
        <ul>
          <li>
            only have Pronto text or call people who have asked to hear from your business, and follow the laws and carrier rules that
            apply to you (such as the TCPA, CTIA guidelines and carrier registration for business texting);
          </li>
          <li>give us accurate business details (services, prices, hours, service area) so Pronto&apos;s replies are correct;</li>
          <li>help with the registration your phone numbers need for business texting, and keep your account login safe;</li>
          <li>keep an eye on conversations and step in when needed. Pronto&apos;s replies are written by AI and can occasionally be wrong.</li>
        </ul>
        <p>
          We may pause messages from an account if we need to in order to follow the law or carrier rules, or to stop misuse. We&apos;ll
          tell you if we do.
        </p>
      </LegalSection>

      <LegalSection id="sms" title="3. SMS terms">
        <ul>
          <li>
            <strong>Program description.</strong> Inferaform sends text messages (a) from our demo assistant when you request the text
            demo on inferaform.com: a reply conversation as our sample business, a few follow-ups if you don&apos;t reply, and appointment
            reminders if you book a demo appointment; and (b) about an enquiry you sent us. Businesses that use Pronto send texts to
            their own leads and customers under their own name.
          </li>
          <li>
            <strong>Opt-in.</strong> You opt in by entering your mobile number and ticking the consent box on our website, or by
            otherwise asking us to text you. Consent is not a condition of any purchase.
          </li>
          <li>
            <strong>Opt-out.</strong> Reply <strong>STOP</strong> to any message to stop receiving texts. You&apos;ll get one message
            confirming you&apos;re unsubscribed and nothing after that. Reply <strong>START</strong> to resubscribe.
          </li>
          <li>
            <strong>Help.</strong> Reply <strong>HELP</strong> for help, or email <a href="mailto:hello@inferaform.com">hello@inferaform.com</a>.
          </li>
          <li><strong>Frequency.</strong> Message frequency varies.</li>
          <li><strong>Rates.</strong> Message and data rates may apply. Check your mobile plan for details.</li>
          <li>
            <strong>Carriers.</strong> Mobile carriers are not liable for delayed or undelivered messages.
          </li>
          <li><strong>Coverage.</strong> The demo works with US and Canadian mobile numbers.</li>
          <li>
            <strong>Privacy.</strong> No mobile information will be shared with third parties or affiliates for marketing or promotional
            purposes. See our <Link href="/privacy#sms">Privacy Policy</Link>.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="4. Acceptable use">
        <p>
          Don&apos;t use the website, the demo or Pronto to send spam or unlawful messages, to enter someone else&apos;s phone number
          or email without their permission, to overload or attack our systems, or to copy or resell the service.
        </p>
      </LegalSection>

      <LegalSection title="5. Your content and ours">
        <p>
          You keep ownership of your business information and your leads&apos; data; you let us use it only to provide the service, as
          described in our <Link href="/privacy">Privacy Policy</Link>. We keep ownership of the website, Pronto and our materials.
        </p>
      </LegalSection>

      <LegalSection title="6. No guarantees">
        <p>
          We work hard to keep things running and accurate, but the website, the free tools and Pronto are provided &ldquo;as is&rdquo;.
          We can&apos;t guarantee a particular number of leads, bookings or sales, or that every message will be delivered, since that
          also depends on phone carriers and other providers.
        </p>
      </LegalSection>

      <LegalSection title="7. Limits on liability">
        <p>
          To the extent the law allows, we aren&apos;t liable for indirect or consequential losses (such as lost profits or lost
          business), and our total liability for any claim is limited to the fees you paid us in the three months before the claim.
          Nothing here limits liability that can&apos;t be limited by law.
        </p>
      </LegalSection>

      <LegalSection title="8. Ending the service">
        <p>
          You can stop using the website or the demo at any time. Either side can end a client arrangement as set out in what we
          agreed in writing. We may suspend access if these terms are seriously broken.
        </p>
      </LegalSection>

      <LegalSection title="9. Changes and contact">
        <p>
          If we change these terms we&apos;ll update the date at the top; for clients, we&apos;ll give notice of material changes by
          email. Questions: <a href="mailto:hello@inferaform.com">hello@inferaform.com</a>.
        </p>
      </LegalSection>
    </LegalPage>
  )
}
