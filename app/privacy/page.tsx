import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { LegalPage, type LegalSection } from "@/components/Legal";
import { SITE_URL, company, mailHref, telHref } from "@/lib/site";

const title = "Privacy Policy";
const description = `How ${company.name} collects, uses and protects the personal information you share through our website, phone, WhatsApp and email.`;

export const metadata: Metadata = pageMetadata("/privacy", `${title} | ${company.name}`, description);

const site = SITE_URL.replace(/^https?:\/\//, "");

const sections: LegalSection[] = [
  {
    id: "who",
    title: "Who we are",
    body: (
      <>
        <p>
          {company.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;) runs {site} and is responsible for the
          personal information described in this policy. Our address is {company.address.full}.
        </p>
        <p>
          This policy explains what information we collect, why we collect it, who we share it with and the choices you
          have. It is written to meet the Digital Personal Data Protection Act, 2023 and other applicable Indian law.
        </p>
      </>
    ),
  },
  {
    id: "collect",
    title: "Information we collect",
    body: (
      <>
        <h3>When you send an enquiry on our website</h3>
        <ul>
          <li>Your name and mobile number</li>
          <li>Your email address, if you give it</li>
          <li>The product category, brand and details you type in</li>
          <li>The web page you sent the enquiry from, and the date and time</li>
        </ul>
        <h3>When you call, WhatsApp, email or visit us</h3>
        <p>
          The information you choose to share, such as your contact details, what you&apos;re looking for, your
          delivery address and, if you buy from us, details needed for your invoice and payment.
        </p>
        <h3>When you browse the website</h3>
        <p>
          Like most websites, our hosting provider automatically records basic technical information, such as your IP
          address, browser type and the pages requested, to run the website and keep it secure. We don&apos;t use this
          to identify you.
        </p>
      </>
    ),
  },
  {
    id: "use",
    title: "How we use your information",
    body: (
      <ul>
        <li>To reply to your enquiry and suggest products, prices or options that suit you</li>
        <li>To process orders, rentals, buy-backs and recycling pickups, arrange delivery and issue invoices</li>
        <li>To provide after-sales support and handle warranty or service requests</li>
        <li>To keep a record of enquiries so we can follow up and improve our service</li>
        <li>To protect the website from spam and misuse, and to meet our legal and tax obligations</li>
      </ul>
    ),
  },
  {
    id: "share",
    title: "Who we share it with",
    body: (
      <>
        <p>
          <strong>We do not sell your personal information.</strong> We share it only with service providers that help
          us run our business, and only as far as they need it:
        </p>
        <ul>
          <li>
            <strong>Google</strong> (Google Workspace / Gmail and Google Sheets), where website enquiries are stored and
            sent to our team
          </li>
          <li>
            <strong>Google</strong> (Google Tag Manager and Google Analytics), which measure how visitors use our website
          </li>
          <li>
            <strong>Our website hosting provider</strong>, which runs the website and processes the enquiry form
          </li>
          <li>
            <strong>WhatsApp</strong> (Meta), when you choose to message us on WhatsApp
          </li>
          <li>Delivery partners or finance providers, only when needed to complete your order</li>
        </ul>
        <p>
          Some of these providers may store data on servers outside India. We may also disclose information where the law
          requires it.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies, analytics and embedded maps",
    body: (
      <>
        <p>
          We use Google Tag Manager and Google Analytics to understand how our website is used, such as which pages are
          visited, how visitors arrive and what type of device they use. These tools set cookies and collect this
          information under the{" "}
          <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
            Google Privacy Policy
          </a>
          . We use it only to improve our website and service.
        </p>
        <p>
          You can block or delete cookies in your browser settings, or opt out of Google Analytics with Google&apos;s{" "}
          <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">
            opt-out browser add-on
          </a>
          .
        </p>
        <p>
          Our location map is an embedded Google Map. When it loads, Google may set its own cookies and collect
          information under the{" "}
          <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
            Google Privacy Policy
          </a>
          .
        </p>
      </>
    ),
  },
  {
    id: "retention",
    title: "How long we keep it",
    body: (
      <p>
        We keep enquiry details for as long as we need them to respond and follow up, and customer and invoice records for
        as long as the law requires for tax and accounting. When information is no longer needed, we delete it.
      </p>
    ),
  },
  {
    id: "rights",
    title: "Your rights and choices",
    body: (
      <>
        <p>You can ask us to:</p>
        <ul>
          <li>Tell you what personal information we hold about you</li>
          <li>Correct information that is wrong or incomplete</li>
          <li>Delete your information, unless we need to keep it by law</li>
          <li>Stop contacting you about offers. We only send promotional messages if you have agreed to them.</li>
        </ul>
        <p>
          To make a request, email <a href={mailHref}>{company.email}</a> or call{" "}
          <a href={telHref}>{company.phoneDisplay}</a>. We may need to confirm your identity first, and we will reply
          within a reasonable time.
        </p>
      </>
    ),
  },
  {
    id: "security",
    title: "Keeping it safe",
    body: (
      <p>
        The website uses an encrypted (HTTPS) connection, and access to enquiry records is limited to our team. No
        system is completely secure, but we take reasonable steps to protect your information from loss and misuse.
      </p>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: (
      <p>
        Our website and services are meant for adults. We do not knowingly collect personal information from children
        under 18. If you believe a child has sent us their details, contact us and we will delete them.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: (
      <p>
        We may update this policy from time to time. The latest version is always on this page, with the date shown at
        the top.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact and grievances",
    body: (
      <p>
        For any question or complaint about how we handle your personal information, contact {company.name},{" "}
        {company.address.full}. Phone / WhatsApp: <a href={telHref}>{company.phoneDisplay}</a>. Email:{" "}
        <a href={mailHref}>{company.email}</a>.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      crumb={title}
      title={title}
      intro="How we collect, use and protect the personal information you share with us through this website, by phone, on WhatsApp or by email."
      sections={sections}
    />
  );
}
