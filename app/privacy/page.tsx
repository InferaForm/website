import type { Metadata } from "next"
import Link from "next/link"
import { pageMeta } from "@/app/lib/seo"
import { LegalPage, LegalSection } from "@/app/components/site/LegalPage"

export const metadata: Metadata = pageMeta({
  title: "Privacy Policy | Inferaform",
  description: "What Inferaform and Pronto collect, why, who helps us process it, how text messaging consent is handled, and how to reach us.",
  path: "/privacy",
})

export default function PrivacyPage() {
  return (
    <LegalPage
      label="Privacy"
      title="Privacy Policy"
      updated="7 December 2026"
      intro={
        <p>
          Inferaform (&ldquo;we&rdquo;, &ldquo;us&rdquo;) runs this website and Pronto, an assistant that texts and calls new leads
          for local service businesses. This page explains, in plain words, what we collect, what we do with it and who helps us.
          Questions: <a href="mailto:hello@inferaform.com" className="text-primary hover:underline">hello@inferaform.com</a>.
        </p>
      }
    >
      <LegalSection title="What this website collects">
        <ul>
          <li>
            <strong>The audit / contact form:</strong> your name, business name, email, and anything else you choose to give us:
            phone, website, industry, ad budget, the services you&apos;re interested in and your message. It is emailed to us so we
            can reply.
          </li>
          <li>
            <strong>The text demo:</strong> your first name, your mobile number, and the fact and time that you ticked the consent
            box. These go to Pronto, which creates a demo lead and texts you from our demo business. The texts you send and receive
            are stored as part of that demo conversation. Your IP address is used briefly to limit how many demos one visitor can
            request.
          </li>
          <li>
            <strong>The missed-lead calculator:</strong> the numbers you enter stay in your browser. If you ask for the report by
            email, we use your email address (and name, if given) to send it, and we receive a copy.
          </li>
          <li>
            <strong>Personal preview pages</strong> (addresses starting with /for/): when one is opened, we get an email saying
            so, with the approximate location (city, region and country, worked out from the IP address) and the type of device.
          </li>
          <li>
            <strong>Analytics:</strong> we use Vercel Web Analytics to count page views. It records the page, the referring site,
            and the browser, device type and country, does not use cookies, and does not tell us who you are.
          </li>
          <li>
            <strong>Server logs:</strong> like any website, our hosting provider keeps short-lived technical logs (such as IP
            address and browser) to run and protect the service.
          </li>
        </ul>
        <p>We use this information to answer your enquiry, run the demo, send what you asked for, and understand which pages are useful.</p>
      </LegalSection>

      <LegalSection title="What Pronto processes for client businesses">
        <p>
          When a business uses Pronto, we process information about that business&apos;s leads and customers on the business&apos;s
          behalf: names, phone numbers, email addresses, what they wrote in a form or lead ad, the text messages exchanged, details of
          calls connected to the business, appointment details, and where the lead came from (for example the ad or page). Pronto uses
          this to reply to the lead, connect them with the business, book appointments and send reminders.
        </p>
        <p>
          For this information the business is in charge, and we act as its service provider: we use it only to provide Pronto to
          that business, not for our own marketing. If you were contacted by a business that uses Pronto, you can reply STOP to its
          texts at any time, and you can ask that business (or us) to see or delete your information.
        </p>
      </LegalSection>

      <LegalSection title="Who helps us (sub-processors)">
        <p>We use these companies to run the website and Pronto. Each receives only what it needs for its part:</p>
        <ul>
          <li><strong>Vercel</strong>: hosting for this website and Pronto, and the page-view analytics above.</li>
          <li><strong>Resend</strong>: sending email (form notifications, calculator reports, Pronto owner alerts and reports).</li>
          <li><strong>Telnyx</strong>: sending and receiving text messages and connecting phone calls. Twilio may be used instead for some numbers.</li>
          <li><strong>Anthropic</strong>: the Claude AI model that drafts Pronto&apos;s replies from the conversation and the business&apos;s details.</li>
          <li><strong>Supabase</strong>: the database where Pronto stores leads, messages and appointments.</li>
          <li><strong>Inngest</strong>: scheduling Pronto&apos;s timed steps, such as follow-ups and reminders.</li>
          <li><strong>Google</strong>: Google Calendar, only for businesses that connect their calendar so Pronto can offer and book times.</li>
        </ul>
        <p>
          If a business connects Facebook or Instagram lead ads, Pronto receives those leads from Meta. Our providers may store data
          in the United States or other countries, and we may access it from outside the United States.
        </p>
      </LegalSection>

      <LegalSection id="sms" title="Text messages (SMS)">
        <p>
          We send text messages only to people who asked for them: for example by requesting the text demo on this website, or by
          contacting a business that uses Pronto.
        </p>
        <ul>
          <li>
            <strong>No mobile information will be shared with third parties or affiliates for marketing or promotional purposes.</strong>
          </li>
          <li>
            <strong>Text messaging originator opt-in data and consent will not be shared with any third parties.</strong> This does
            not include the providers above that deliver the messages for us (such as Telnyx).
          </li>
          <li>Message frequency varies.</li>
          <li>Message and data rates may apply.</li>
          <li>Reply <strong>STOP</strong> to any message to opt out. Reply <strong>HELP</strong> for help, or email <a href="mailto:hello@inferaform.com">hello@inferaform.com</a>.</li>
        </ul>
        <p>
          After you reply STOP you won&apos;t get further texts from that number, apart from one message confirming the opt-out. We keep
          a record of the opt-out so we keep honouring it. Full SMS terms are in our <Link href="/terms#sms">Terms</Link>.
        </p>
      </LegalSection>

      <LegalSection title="We don't sell your data">
        <p>
          We do not sell or rent personal information, and we do not share it with anyone for their own advertising. We share it only
          with the providers listed above, to run our services, or if the law requires it.
        </p>
      </LegalSection>

      <LegalSection title="How long we keep it">
        <ul>
          <li>Enquiries and calculator requests stay in our mailbox for as long as they&apos;re useful for following up with you, and we delete them when you ask.</li>
          <li>Demo leads and their messages are kept so we can see how the demo performs, and are deleted when you ask.</li>
          <li>Information Pronto processes for a business is kept while that business uses Pronto, and deleted on request or when the business leaves.</li>
          <li>Opt-out (STOP) records are kept for as long as we need them to make sure we don&apos;t text you again.</li>
          <li>Analytics are kept in summary form by Vercel.</li>
        </ul>
      </LegalSection>

      <LegalSection title="Your choices">
        <p>
          You can ask us what we hold about you, ask us to correct it, or ask us to delete it, by emailing{" "}
          <a href="mailto:hello@inferaform.com">hello@inferaform.com</a>. We&apos;ll reply as soon as we can, and in any case within
          the time the law in your state or province allows. We won&apos;t treat you differently for asking.
        </p>
      </LegalSection>

      <LegalSection title="Security">
        <p>
          We use reputable providers, encrypted connections (HTTPS), and access limited to the people who need it. No system is
          perfectly secure, so if something goes wrong that affects your information we&apos;ll tell you as the law requires.
        </p>
      </LegalSection>

      <LegalSection title="Children">
        <p>Our services are for businesses and adults. We don&apos;t knowingly collect information from anyone under 16.</p>
      </LegalSection>

      <LegalSection title="Changes and contact">
        <p>
          If we change this policy we&apos;ll update the date at the top. Questions or requests:{" "}
          <a href="mailto:hello@inferaform.com">hello@inferaform.com</a>.
        </p>
      </LegalSection>
    </LegalPage>
  )
}
