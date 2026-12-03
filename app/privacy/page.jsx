import Link from "next/link";
import LegalPage, { PrivacyContact } from "@/components/LegalPage";

export const metadata = { title: "Privacy Policy | Okiza", description: "How Okiza handles account, website and connected Google and Meta reporting data." };
const sections = [
  { id: "about", title: "About this policy" },
  { id: "information", title: "Information we process" },
  { id: "use", title: "How we use information" },
  { id: "google", title: "Google connections" },
  { id: "meta", title: "Meta connections" },
  { id: "sharing", title: "Sharing and providers" },
  { id: "storage", title: "Storage and security" },
  { id: "choices", title: "Your choices and deletion" },
  { id: "contact", title: "Updates and contact" },
];

export default function PrivacyPage() {
  return <LegalPage title="Privacy policy" description="Your website data has a purpose: helping you understand and improve your growth. Here is how Okiza handles it." sections={sections}>
    <section id="about"><h2>About this policy</h2><p>This policy describes how Okiza (&quot;we&quot;, &quot;us&quot;) handles information when you use our growth analytics, website audit and reporting services. It covers your Okiza account and the external accounts you choose to connect. For privacy questions, contact <PrivacyContact />.</p></section>
    <section id="information"><h2>Information we process</h2><ul>
      <li><strong>Account and workspace information:</strong> your name, email address, authentication identifiers, organization memberships, project names, website addresses and settings.</li>
      <li><strong>Information you submit:</strong> business profiles, competitors, prompts and other content you enter to use Okiza features.</li>
      <li><strong>Website and analysis information:</strong> publicly accessible page content, technical audit findings, search and AI-visibility observations, and reports generated for your projects.</li>
      <li><strong>Connected-account information:</strong> account and property identifiers, permissions, authorization tokens and the reporting data described below.</li>
      <li><strong>Operational information:</strong> requests, errors, security events and technical information needed to run and protect the service. Authentication cookies and browser storage keep you signed in and remember preferences such as your active project and theme.</li>
    </ul></section>
    <section id="use"><h2>How we use information</h2><p>We use information to authenticate you, apply workspace permissions, run requested analyses, retrieve and display reports, maintain connections you authorize, respond to support requests, and protect and troubleshoot the service. You authorize external connections through the provider&apos;s consent screen.</p><p>You are responsible for having permission to submit information and connect accounts for your organization or customers.</p></section>
    <section id="google"><h2>Google connections</h2><p>When you connect Google, Okiza requests read access to Search Console and Google Analytics. We can list accessible sites and Analytics properties and retrieve reports for the properties you select.</p><ul>
      <li><strong>Search Console:</strong> site identifiers and access levels, impressions, clicks, click-through rate, average search position and reporting dates.</li>
      <li><strong>Google Analytics:</strong> account and property identifiers, visitors, sessions, new users, key events, revenue, approximate visitor locations and reporting metadata.</li>
    </ul><p>We use this data to provide your analytics experience in Okiza. We do not sell Google user data, use it for advertising targeting, or use it to train general-purpose AI models. Our handling of Google API data follows the <a className="text-emerald-300 underline underline-offset-4" href="https://developers.google.com/terms/api-services-user-data-policy">Google API Services User Data Policy</a>, including its Limited Use requirements.</p></section>
    <section id="meta"><h2>Meta connections</h2><p>When you connect Meta, Okiza requests <strong>ads_read</strong> and <strong>business_management</strong> permissions to discover accessible business and ad accounts and retrieve advertising reports. Reports may include account identifiers and names, currency, account status, impressions, clicks, reach, spend, actions and action values.</p><p>The integration uses this access for reporting. It does not create ads, change campaign budgets or publish content. We do not sell Meta user data or use connected advertising reports to train general-purpose AI models.</p></section>
    <section id="sharing"><h2>Sharing and service providers</h2><p>Project data is available to authorized workspace members according to their roles. Connecting an account can make its permitted assets discoverable to project members who manage integrations. Connect only accounts you intend to share with that team.</p><p>We use providers for authentication, hosting, storage and requested analysis. These include Supabase for authentication and, for applicable search and AI-visibility features, DataForSEO. Analysis requests may contain the website, business names, search terms or prompts needed for the feature. The Google and Meta dashboard integrations do not send their reporting data to an AI model.</p><p>We may disclose information when required by law or when necessary to investigate abuse and protect users or the service. Providers may process information in locations different from your own. Their services are also subject to their own privacy policies.</p></section>
    <section id="storage"><h2>Storage and security</h2><p>Okiza stores account and project records and analysis results needed for its features. Connected-account tokens are stored encrypted on the backend; Google and Meta passwords are not collected by Okiza. The dashboard retrieves connected reports from the providers when requested.</p><p>We retain information while needed to provide the service, maintain security, resolve disputes or meet applicable obligations. Limited records may need to be retained for those obligations, and backup copies may remain until their backup lifecycle ends. No storage or transmission method provides absolute security.</p></section>
    <section id="choices"><h2>Your choices and deletion</h2><p>Disconnecting Google or Meta from Connections removes that project&apos;s stored connection credentials and selected properties and stops future requests using that connection. It does not delete your Okiza account, unrelated reports, other projects&apos; connections or source information held by Google or Meta.</p><p>You may also revoke Okiza&apos;s access through your Google or Facebook account settings. To delete data held by Okiza, follow our <Link className="text-emerald-300 underline underline-offset-4" href="/data-deletion">data deletion instructions</Link>. Depending on applicable law, you may request access, correction, a copy of your information, or restrictions on its use by emailing <PrivacyContact />. We may verify your identity and authority before acting, particularly for shared workspaces.</p></section>
    <section id="contact"><h2>Updates and contact</h2><p>We update this page when our practices change and show the revision date above. If a new use of connected data requires additional consent, we will request it before that use. Okiza is intended for business use, not for children.</p><p>For questions or privacy requests, contact the Okiza team at <PrivacyContact />.</p></section>
  </LegalPage>;
}
