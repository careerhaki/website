/**
 * The Terms of use's words: the copy team's draft of 26 November 2026 (panel
 * 8.6), from Nithish's facts (legal pages doc). The short version was written
 * by the copy team on 28 November (panel 9, 9, 8, 9, 9; each point restates a
 * sentence below, no new facts). The age sentence went past the copy team on
 * 27 November and was kept. No assumed claims: legal pages carry none. The
 * lawyer's sentence on the courts of Ontario is left out until the lawyer
 * supplies it. Not legal advice; a lawyer reads the final text before launch
 * (checkpoint 4.12).
 */
import Link from "next/link";

import type { LegalPageContent } from "@/content/legal";
import { privacyEmail } from "@/content/legal";

const mail = <a href={`mailto:${privacyEmail}`}>{privacyEmail}</a>;
const inc = <span translate="no">CareerHaki, Inc.</span>;
const nithish = <span translate="no">Nithish Reddy</span>;

export const termsPage: LegalPageContent = {
  path: "/terms",
  title: "Terms of use",
  description:
    "The terms for using the CareerHaki website: what booking a discovery call means, who owns the content, the limits of our liability and which laws apply.",
  h1: "Terms of use",
  lead: "These terms cover your use of this website. If you join a program, it runs under a separate written agreement with you.",
  updated: { iso: "2026-11-26", text: "26 November 2026" },
  summary: {
    title: "The short version",
    items: [
      <>
        Booking a discovery call doesn’t sign you up to anything. If you join a program, it runs under
        a separate written agreement with you.
      </>,
      <>
        The results, stories and figures on this site describe what past students achieved. They
        aren’t a forecast of what you’ll achieve, and we don’t promise you a job.
      </>,
      <>
        Please give accurate details when you book, so we can prepare for your call. You need to be
        16 or older to book.
      </>,
      <>
        If you have a question about these terms, email {nithish} at {mail}.
      </>,
    ],
  },
  sections: [
    {
      id: "who-we-are",
      title: "Who we are",
      body: (
        <p>
          This website is run by {inc}, a federally incorporated Canadian corporation based in Ottawa,
          Ontario. In these terms, “we” and “us” mean {inc} By using the site, you agree to these
          terms. If you don’t agree, please don’t use it.
        </p>
      ),
    },
    {
      id: "what-this-site-is",
      title: "What this site is",
      body: (
        <p>
          The site gives information about <span translate="no">CareerHaki</span>’s career coaching
          and mentorship for people in tech. You can also use it to book a discovery call with us.
        </p>
      ),
    },
    {
      id: "booking-a-call",
      title: "Booking a discovery call",
      body: (
        <>
          <p>
            Booking a discovery call doesn’t sign you up to anything. You don’t join a program by
            booking, by having the call or by using the site.
          </p>
          <p>
            We agree program terms separately, in writing, with each student. If you join, your
            program runs under that agreement.
          </p>
          <p>
            Please give accurate details when you book, so we can prepare for your call. You need to
            be 16 or older to book a call.
          </p>
        </>
      ),
    },
    {
      id: "results-and-stories",
      title: "Results and stories",
      body: (
        <p>
          The results on this site, including students’ stories and the figures we share, describe
          what past students achieved. They aren’t a forecast of what you’ll achieve. We don’t promise
          you a job.
        </p>
      ),
    },
    {
      id: "our-content",
      title: "Our content and names",
      body: (
        <>
          <p>
            The text, images, design and tools on this site belong to {inc} or are used with
            permission. <span translate="no">CareerHaki</span>, <span translate="no">The Ascent</span>{" "}
            and <span translate="no">GrowthHaki</span> are trademarks of {inc}
          </p>
          <p>
            You’re welcome to read the site, print pages and share links to them for your own
            personal use. Please ask us in writing before you copy, republish or sell our content, or
            use our names or logo.
          </p>
        </>
      ),
    },
    {
      id: "stories-and-logos",
      title: "Student stories and employer logos",
      body: (
        <>
          <p>We share student stories with each student’s permission.</p>
          <p>
            The company logos on the site show where our alumni work. The logos belong to their
            owners. Showing them doesn’t mean those companies endorse{" "}
            <span translate="no">CareerHaki</span> or partner with us.
          </p>
        </>
      ),
    },
    {
      id: "using-the-site-fairly",
      title: "Using the site fairly",
      body: (
        <>
          <p>When you use the site, please don’t:</p>
          <ul>
            <li>break or overload it, or try to get around its security</li>
            <li>copy content in bulk with bots or scrapers</li>
            <li>book a call with someone else’s details or with false details</li>
            <li>send anything unlawful or anything that contains malware</li>
            <li>use the site to harass or mislead anyone</li>
          </ul>
          <p>We may block access for anyone who does.</p>
        </>
      ),
    },
    {
      id: "links-to-other-sites",
      title: "Links to other sites",
      body: (
        <p>
          The site links to services we don’t run, such as <span translate="no">Cal.com</span> for
          booking and <span translate="no">WhatsApp</span> for messages. Their own terms and privacy
          policies apply there, and we aren’t responsible for their content or how they work.
        </p>
      ),
    },
    {
      id: "the-site-as-it-is",
      title: "The site as it is",
      body: (
        <p>
          We provide the site as it is and as available. The information on it is general and may not
          fit your situation. We don’t promise that the site will always be available or free of
          errors.
        </p>
      ),
    },
    {
      id: "limits-on-liability",
      title: "Limits on our liability",
      body: (
        <>
          <p>
            As far as the law allows, {inc} isn’t liable for any loss or damage that comes from using
            the site or relying on its content. That includes lost income and lost opportunities.
          </p>
          <p>
            Nothing in these terms takes away any right the law says can’t be taken away, including
            your rights as a consumer.
          </p>
        </>
      ),
    },
    {
      id: "changes",
      title: "Changes to these terms",
      body: (
        <p>
          We may update these terms. When we do, we change the “Last updated” date at the top of this
          page. If you keep using the site after a change, you accept the updated terms.
        </p>
      ),
    },
    {
      id: "which-laws-apply",
      title: "Which laws apply",
      body: (
        <p>
          These terms are governed by the laws of Ontario and the federal laws of Canada that apply
          there.
        </p>
      ),
    },
    {
      id: "your-privacy",
      title: "Your privacy",
      body: (
        <p>
          Our <Link href="/privacy">Privacy policy</Link> explains how we handle your information.
        </p>
      ),
    },
    {
      id: "questions",
      title: "Questions",
      body: (
        <p>
          Email {nithish} at {mail}.
        </p>
      ),
    },
  ],
};
