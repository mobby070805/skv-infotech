import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { LegalPage, type LegalSection } from "@/components/Legal";
import { SITE_URL, company, mailHref, telHref } from "@/lib/site";

const title = "Terms & Conditions";
const description = `The terms that apply when you use the ${company.name} website or buy, rent, sell or recycle IT equipment with us.`;

export const metadata: Metadata = pageMetadata("/terms", `${title} | ${company.name}`, description);

const site = SITE_URL.replace(/^https?:\/\//, "");

const sections: LegalSection[] = [
  {
    id: "about",
    title: "About these terms",
    body: (
      <>
        <p>
          These terms apply when you use {site} (the &ldquo;website&rdquo;) and when you buy, rent, sell or recycle IT
          equipment with {company.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;), {company.address.full}.
        </p>
        <p>
          By using the website or placing an order with us, you agree to these terms. Anything we agree with you in
          writing for a specific order, such as a quotation, invoice or rental agreement, takes priority over these
          general terms where the two differ.
        </p>
      </>
    ),
  },
  {
    id: "products",
    title: "Refurbished products",
    body: (
      <>
        <p>
          Most products we sell are <strong>refurbished</strong>. They have had a previous owner and have been inspected,
          repaired or upgraded where needed, and tested by us before sale.
        </p>
        <ul>
          <li>Refurbished devices may show light signs of previous use, such as minor marks on the body or screen.</li>
          <li>
            Specifications such as processor, memory, storage, battery condition and accessories are confirmed for each
            unit when we quote. Please check them before you buy.
          </li>
          <li>Photos on the website show the type of product we stock and may not be the exact unit you receive.</li>
          <li>Brand names and logos belong to their owners. We are not an authorised dealer of every brand we stock.</li>
        </ul>
      </>
    ),
  },
  {
    id: "orders",
    title: "Enquiries, quotes and prices",
    body: (
      <>
        <p>
          The website gives general information about what we offer. It is not an offer to sell at a particular price.
          Sending an enquiry does not create an order.
        </p>
        <ul>
          <li>Prices and stock change often. Our team confirms the price and availability of each item before you buy.</li>
          <li>A quotation is valid for the period stated on it, or for as long as the stock lasts if no period is stated.</li>
          <li>An order is confirmed when we accept it and you receive an invoice or written confirmation from us.</li>
        </ul>
      </>
    ),
  },
  {
    id: "payment",
    title: "Payment",
    body: (
      <p>
        Payment is due as agreed in your quotation or invoice. Ownership of a product passes to you once it has been paid
        for in full.
      </p>
    ),
  },
  {
    id: "delivery",
    title: "Delivery",
    body: (
      <ul>
        <li>If you would like your order delivered, we confirm whether we deliver to your locality, and any delivery charge, before you order.</li>
        <li>Delivery dates we give are estimates. We will tell you as soon as possible if there is a delay.</li>
        <li>
          Please check your products when they arrive and tell us about any damage or missing items as soon as you can,
          ideally on the same day.
        </li>
      </ul>
    ),
  },
  {
    id: "warranty",
    title: "Warranty, returns and replacements",
    body: (
      <>
        <p>
          Any warranty, return or replacement cover for a product is as stated on your invoice or agreed with you in
          writing at the time of sale. If you are unsure what applies to your product, contact us before you buy.
        </p>
        <p>
          To make a claim, contact us with your invoice details and a description of the problem. Cover usually does
          not include damage caused by accidents, liquid, misuse, power surges, unauthorised repairs or normal wear.
        </p>
        <p>Nothing in these terms affects your rights under the Consumer Protection Act, 2019 or other applicable law.</p>
      </>
    ),
  },
  {
    id: "rentals",
    title: "Computer rentals",
    body: (
      <p>
        Rentals are covered by a separate rental agreement that sets out the equipment, rental period, charges, any
        deposit and your responsibilities while the equipment is with you. That agreement applies to each rental.
      </p>
    ),
  },
  {
    id: "buyback",
    title: "Selling us your old equipment",
    body: (
      <>
        <p>When you sell us used computers or IT equipment:</p>
        <ul>
          <li>You confirm that you own the equipment, or are authorised to sell it, and that it is not stolen or under finance.</li>
          <li>Any price we indicate before inspection is an estimate. The final price is confirmed after we inspect the equipment.</li>
          <li>
            Please <strong>back up and remove your personal and business data</strong> before you hand equipment over.
            We are not responsible for data left on devices you sell or recycle.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "recycling",
    title: "E-waste recycling",
    body: (
      <p>
        We collect and process computer waste in line with Government (TNPCB) policies. Charges, pickup arrangements and
        any paperwork you need are confirmed with you before collection. Please back up and remove your data from
        equipment you hand over for recycling, as described in the section above.
      </p>
    ),
  },
  {
    id: "website",
    title: "Using this website",
    body: (
      <ul>
        <li>The text, design, photos and logo on this website belong to {company.name} or are used with permission.</li>
        <li>Please don&apos;t copy or reuse them without our written permission.</li>
        <li>
          Don&apos;t misuse the website, for example by sending spam or false enquiries, trying to break its security or
          interfering with how it works.
        </li>
        <li>
          We work to keep the information on the website accurate and up to date, but it may contain errors and can
          change without notice.
        </li>
      </ul>
    ),
  },
  {
    id: "liability",
    title: "Limitation of liability",
    body: (
      <p>
        To the extent the law allows, we are not liable for indirect or consequential losses, such as loss of data, loss
        of profit or business interruption, arising from the use of our website or products. Our total liability for any
        product is limited to the price you paid for it. Nothing here limits liability that cannot be limited by law.
      </p>
    ),
  },
  {
    id: "law",
    title: "Governing law",
    body: (
      <p>
        These terms are governed by the laws of India. Any dispute will be subject to the jurisdiction of the courts in
        Chennai, Tamil Nadu.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to these terms",
    body: (
      <p>
        We may update these terms from time to time. The version on this page, with the date shown at the top, is the
        one that applies. Orders already confirmed stay under the terms that applied when they were placed.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    body: (
      <p>
        {company.name}, {company.address.full}. Phone / WhatsApp: <a href={telHref}>{company.phoneDisplay}</a>. Email:{" "}
        <a href={mailHref}>{company.email}</a>.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      crumb={title}
      title={title}
      intro="The terms that apply when you use our website or buy, rent, sell or recycle IT equipment with us. Please read them before you place an order."
      sections={sections}
    />
  );
}
