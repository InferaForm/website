import type { Metadata } from "next"
import Link from "next/link"
import { pageMeta } from "@/app/lib/seo"
import { LegalPage, LegalSection } from "@/app/components/site/LegalPage"

export const metadata: Metadata = pageMeta({
  title: "SMS Program | Inferaform",
  description: "How Inferaform and Pronto use text messages: who sends them, how people opt in, message frequency, STOP and HELP, and how we handle mobile numbers.",
  path: "/sms",
})

export default function SmsProgramPage() {
  return (
    <LegalPage
      label="SMS program"
      title="Text message program"
      updated="7 December 2026"
      intro={
        <p>
          This page explains the text messages sent by Inferaform and by businesses that use Pronto, our reply and booking assistant.
          Texting is switched on for a number only after US carriers have approved it.
        </p>
      }
    >
      <LegalSection title="Who sends the messages">
        <p>
          <strong>Inferaform demo:</strong> Inferaform sends demo texts, from its own number, to people who ask for a demo on
          inferaform.com and tick the consent box.
        </p>
        <p>
          <strong>Pronto customer care:</strong> a business that uses Pronto sends texts, in its own name, to people who contacted that
          business, for example by calling it or filling in its website form. Pronto delivers those texts on the business&apos;s behalf.
        </p>
      </LegalSection>

      <LegalSection title="What the messages are about">
        <ul>
          <li>Demo: a short example conversation showing how Pronto replies to a new enquiry.</li>
          <li>Customer care: a reply to your enquiry or missed call, booking your appointment, reminders about it, and one follow-up if the conversation goes quiet.</li>
          <li>No marketing lists. We never text people who did not contact the business or ask for a demo.</li>
        </ul>
      </LegalSection>

      <LegalSection title="How people opt in">
        <ul>
          <li>Demo: by entering a mobile number on inferaform.com and ticking an unticked consent box.</li>
          <li>Customer care: by contacting the business. The first text names the business and says how to opt out.</li>
          <li>Consent is not a condition of purchase.</li>
        </ul>
      </LegalSection>

      <LegalSection id="terms" title="Message frequency, rates and opting out">
        <ul>
          <li>Message frequency varies with your conversation.</li>
          <li>Message and data rates may apply.</li>
          <li>Reply <strong>STOP</strong> to any message to opt out. You&apos;ll get one message confirming it and no further texts from that number.</li>
          <li>Reply <strong>HELP</strong> for help, or email <a href="mailto:hello@inferaform.com">hello@inferaform.com</a>.</li>
          <li>Carriers are not liable for delayed or undelivered messages.</li>
        </ul>
      </LegalSection>

      <LegalSection title="Your mobile number">
        <ul>
          <li><strong>No mobile information will be shared with third parties or affiliates for marketing or promotional purposes.</strong></li>
          <li>
            <strong>Text messaging originator opt-in data and consent will not be shared with any third parties.</strong> Carriers and the
            providers that deliver messages for us (such as Telnyx) process numbers only to deliver the service.
          </li>
        </ul>
        <p>
          More detail is in our <Link href="/privacy">Privacy Policy</Link> and <Link href="/terms#sms">Terms</Link>.
        </p>
      </LegalSection>
    </LegalPage>
  )
}
