/**
 * The Privacy policy's words: the copy team's draft of 26 November 2026
 * (summary and lead version A, body 8.4), from Nithish's facts (legal pages
 * doc). The sentences on calls, server logs, access and age were checked by
 * the copy team on 27 November (server logs and age reworded). No assumed
 * claims: legal pages carry none. Not legal advice; a lawyer reads the final
 * text before launch (checkpoint 4.12).
 *
 * Commitments this text makes, kept in practice: replies within 30 days;
 * breach notice; the 24-month deletion covers every copy; analytics kept 14
 * months; analytics only after Accept.
 */
import type { LegalPageContent } from "@/content/legal";
import { privacyEmail } from "@/content/legal";

const mail = <a href={`mailto:${privacyEmail}`}>{privacyEmail}</a>;
const ga = <span translate="no">Google Analytics</span>;
const ph = <span translate="no">PostHog</span>;

export const privacyPage: LegalPageContent = {
  path: "/privacy",
  title: "Privacy policy",
  description:
    "What CareerHaki collects when you visit the site or book a discovery call, why, who handles it, how long we keep it and how to see or delete it.",
  h1: "Privacy policy",
  lead: "This page lists what the site collects when you visit or book a discovery call, what we do with it and how you can see, change or delete it.",
  updated: { iso: "2026-11-26", text: "26 November 2026" },
  summary: {
    title: "The short version",
    items: [
      <>
        When you book a discovery call, we keep your name, your email, the role you want next and
        anything else you choose to add. We use it to prepare for the call and to follow up
        afterwards.
      </>,
      <>
        {ga} and {ph} run only if you accept them in the cookie banner. You can change your choice
        any time with Cookie settings at the bottom of every page.
      </>,
      <>
        We don’t sell your personal information, and we don’t use it to make automated decisions
        about you.
      </>,
      <>
        To see, correct or delete what we hold, email {mail}. If you don’t join a program, we delete
        your information 24 months after we were last in touch, or sooner if you ask.
      </>,
    ],
  },
  sections: [
    {
      id: "who-we-are",
      title: "Who we are",
      body: (
        <>
          <p>
            <span translate="no">CareerHaki, Inc.</span> is a federally incorporated Canadian
            corporation based in Ottawa, Ontario. In this policy, “we” and “us” mean{" "}
            <span translate="no">CareerHaki, Inc.</span> We’re responsible for the personal
            information described here.
          </p>
          <p>
            Our privacy officer is <span translate="no">Nithish Reddy</span>. Email him at {mail} with
            any question about your information.
          </p>
        </>
      ),
    },
    {
      id: "booking-a-call",
      title: "What we collect when you book a discovery call",
      body: (
        <>
          <p>
            You book through a <span translate="no">Cal.com</span> calendar on our Book a call page.
            The form asks for:
          </p>
          <ul>
            <li>your name and email</li>
            <li>the role you want next</li>
            <li>a phone or WhatsApp number (optional)</li>
            <li>a link to a job post (optional)</li>
            <li>how you heard about us (optional)</li>
          </ul>
          <p>
            <span translate="no">Cal.com</span> also records the time you booked. The site sends these
            with your booking: the page you booked from; the site that sent you to us, if there was
            one; campaign tags (UTM tags) and a referral code, if the link you followed had them;
            your answer to “Where are you starting from?” on the Results page, if you used it.
          </p>
          <p>
            We keep all of this as one record in our CRM, which runs on{" "}
            <span translate="no">Airtable</span>. If you reschedule or cancel, we update the same
            record. The call happens on <span translate="no">Google Meet</span>, and the booking is
            saved in our <span translate="no">Google Calendar</span>.
          </p>
          <p>
            We don’t record or transcribe discovery calls. If we ever want to, we’ll update this
            policy and ask you first.
          </p>
        </>
      ),
    },
    {
      id: "while-you-browse",
      title: "What the site collects while you browse",
      body: (
        <>
          <p>
            <strong>Server logs.</strong> <span translate="no">Vercel</span> hosts the site and keeps
            standard logs of each request, such as your IP address and browser type. These help keep
            the site secure and working.
          </p>
          <p>
            <strong>Your “Where are you starting from?” answer.</strong> If you use this picker on the
            Results page, your browser remembers the answer in that tab only (in what’s called
            session storage). It’s cleared when you close the tab. If you book a call from that tab,
            the answer is sent with your booking.
          </p>
          <p>
            <strong>Your cookie choice.</strong> Your browser remembers whether you accepted or
            rejected analytics, so the banner doesn’t ask again on every page.
          </p>
          <p>
            <strong>The booking calendar.</strong> The calendar is served by{" "}
            <span translate="no">Cal.com</span> and may set its own cookies, which it needs for the
            booking to work.
          </p>
          <p>
            <strong>Fonts.</strong> Our fonts load from our own server, so opening a page sends
            nothing to <span translate="no">Google Fonts</span>.
          </p>
        </>
      ),
    },
    {
      id: "cookies-and-analytics",
      title: "Cookies and analytics",
      body: (
        <>
          <p>
            We use two analytics tools, and only if you click Accept analytics in the cookie banner.
            Until you do, they don’t load at all.
          </p>
          <ul>
            <li>
              <span translate="no">Google Analytics 4</span> shows us which pages are read and where
              visitors and bookings come from.
            </li>
            <li>
              {ph} (its US cloud) shows us the same, and also makes session recordings of your
              clicks, scrolls and movement around the page. Anything you type into a field is
              masked, so it isn’t recorded.
            </li>
          </ul>
          <p>
            Both tools store cookies or local storage in your browser, which lets them tell one visit
            from the next.
          </p>
          <p>To change your choice, click Cookie settings at the bottom of any page.</p>
        </>
      ),
    },
    {
      id: "how-we-use-it",
      title: "How we use your information",
      body: (
        <>
          <ul>
            <li>To prepare for your discovery call and follow up afterwards</li>
            <li>To manage your booking, including reschedules and cancellations</li>
            <li>To reply when you email or message us</li>
            <li>If you accept analytics, to see which pages people read and where bookings come from</li>
            <li>To keep the site secure and working (server logs)</li>
          </ul>
          <p>
            We email you about your booking and reply to your messages from{" "}
            <span translate="no">Gmail</span> (<span translate="no">Google Workspace</span>).{" "}
            <span translate="no">Cal.com</span> sends your booking confirmation and calendar invite.
          </p>
          <p>
            We don’t sell your personal information. We don’t use it to make automated decisions
            about you.
          </p>
        </>
      ),
    },
    {
      id: "legal-basis",
      title: "Our legal basis, if you’re in the EU or UK",
      body: (
        <>
          <ul>
            <li>
              Your booking and our emails with you: to take the steps you asked for before any
              agreement with us, and our legitimate interest in following up on a call you booked.
            </li>
            <li>Analytics: your consent.</li>
            <li>Server logs: our legitimate interest in keeping the site secure and working.</li>
          </ul>
          <p>
            In Canada, including Quebec, we rely on your consent. You give it when you book a call or
            accept analytics, and you can withdraw it at any time.
          </p>
        </>
      ),
    },
    {
      id: "who-handles-it",
      title: "Who handles your information for us",
      body: (
        <>
          <p>
            These service providers handle your information for us. Each has its own privacy policy.
          </p>
          <ul>
            <li>
              <span translate="no">Vercel</span> hosts the site and keeps server logs.
            </li>
            <li>
              <span translate="no">Cal.com</span> runs the booking calendar and sends your
              confirmation email and calendar invite.
            </li>
            <li>
              <span translate="no">Google</span> provides <span translate="no">Google Calendar</span>{" "}
              for bookings, <span translate="no">Google Meet</span> for the call,{" "}
              <span translate="no">Gmail</span> through <span translate="no">Google Workspace</span>{" "}
              for our emails with you, and {ga} if you accept it.
            </li>
            <li>
              <span translate="no">Airtable</span> runs our CRM, where your booking record is kept.
            </li>
            <li>{ph} provides analytics and session recordings, if you accept them.</li>
            <li>
              <span translate="no">WhatsApp</span> (<span translate="no">Meta</span>), only if you
              message us there.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "where-its-stored",
      title: "Where your information is stored",
      body: (
        <p>
          Our service providers store and process your information outside your country, mainly in
          the United States and Canada. While it’s there, the laws of that country apply to it, and
          its courts and authorities may be able to access it under those laws.
        </p>
      ),
    },
    {
      id: "how-long-we-keep-it",
      title: "How long we keep it",
      body: (
        <ul>
          <li>
            If you book a call and don’t join a program, we delete your information 24 months after
            our last contact with you, or sooner if you ask.
          </li>
          <li>If you join a program, we keep your records as your program agreement says.</li>
          <li>We keep analytics data for 14 months.</li>
          <li>
            <span translate="no">Vercel</span> keeps server logs for as long as its own policy sets.
          </li>
        </ul>
      ),
    },
    {
      id: "your-rights",
      title: "Your rights",
      body: (
        <>
          <p>
            Depending on where you live, the law gives you some or all of these rights. You can ask
            us to:
          </p>
          <ul>
            <li>show you the personal information we hold about you</li>
            <li>correct anything that’s wrong or out of date</li>
            <li>delete it</li>
            <li>stop using it for a purpose you object to</li>
            <li>give you a copy in a common format you can take to another company</li>
          </ul>
          <p>
            You can also withdraw your consent at any time. For analytics, use Cookie settings at the
            bottom of any page. For anything else, email us. Withdrawing stops our use of your
            information from then on. It doesn’t undo use that has already happened.
          </p>
        </>
      ),
    },
    {
      id: "requests-and-complaints",
      title: "How to make a request or a complaint",
      body: (
        <>
          <p>
            Email {mail} and tell us what you’d like us to do. We may ask you to confirm who you are
            first, so we never hand your information to someone else. We’ll reply within 30 days.
          </p>
          <p>
            If you’re unhappy with how we’ve handled your information, you can complain to a
            regulator. You don’t need to contact us first.
          </p>
          <ul>
            <li>
              Canada: the Office of the Privacy Commissioner of Canada (
              <a href="https://www.priv.gc.ca/" translate="no">
                priv.gc.ca
              </a>
              ).
            </li>
            <li>
              Quebec: the <span lang="fr">Commission d’accès à l’information du Québec</span> (
              <a href="https://www.cai.gouv.qc.ca/" translate="no">
                cai.gouv.qc.ca
              </a>
              ).
            </li>
            <li>European Union: the data protection authority in your country.</li>
            <li>
              United Kingdom: the Information Commissioner’s Office (
              <a href="https://ico.org.uk/" translate="no">
                ico.org.uk
              </a>
              ).
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "keeping-it-safe",
      title: "Keeping it safe",
      body: (
        <>
          <p>
            Only <span translate="no">CareerHaki</span>’s two co-founders,{" "}
            <span translate="no">Nithish Reddy</span> and <span translate="no">Bhogeshwar Reddy</span>,
            can open your booking record.
          </p>
          <p>
            If a privacy breach puts you at real risk of significant harm, we’ll tell you and the
            regulators the law requires us to tell.
          </p>
        </>
      ),
    },
    {
      id: "whatsapp-and-links",
      title: "Messages on WhatsApp and links to other sites",
      body: (
        <p>
          If you message us on <span translate="no">WhatsApp</span>,{" "}
          <span translate="no">WhatsApp</span>’s own terms and privacy policy apply to that
          conversation. When you follow a link from our site to another site, that site’s privacy
          policy applies.
        </p>
      ),
    },
    {
      id: "age",
      title: "Age",
      body: <p>You need to be 16 or older to use the site or book a discovery call.</p>,
    },
    {
      id: "changes",
      title: "Changes to this policy",
      body: (
        <p>When we change this policy, we update the “Last updated” date at the top of this page.</p>
      ),
    },
  ],
};
