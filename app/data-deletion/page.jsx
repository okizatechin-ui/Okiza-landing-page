import Link from "next/link";
import LegalPage, { PrivacyContact } from "@/components/LegalPage";

export const metadata = { title: "Data Deletion Instructions | Okiza", description: "Disconnect Google or Meta and request deletion of your Okiza data without needing to sign in." };
const sections = [
  { id: "request", title: "Request data deletion" },
  { id: "disconnect", title: "Disconnect an account" },
  { id: "scope", title: "What deletion covers" },
  { id: "next", title: "What happens next" },
];

export default function DataDeletionPage() {
  return <LegalPage title="Data deletion" description="You control which accounts you connect. You can also ask us to delete the information Okiza holds about you." sections={sections}>
    <section id="request"><h2>Request data deletion</h2><p>You do not need to sign in to submit a request. Email <PrivacyContact subject="Okiza data deletion request" /> with the subject <strong>Okiza data deletion request</strong>.</p><ol>
      <li>Send the request from the email associated with your Okiza account, if you still have access. Otherwise, tell us the account email so we can discuss another way to verify ownership.</li>
      <li>Include the workspace or project name and website, if known.</li>
      <li>Tell us whether you want to delete your account, a workspace or project you control, or data associated with a Google or Meta connection. If relevant, include the property or ad account ID.</li>
    </ol><p>Do not send passwords, access tokens, app secrets or unnecessary identity documents. We will ask if further verification is needed.</p><div className="mt-5 rounded-xl border border-emerald-900/50 bg-emerald-950/20 p-5"><p className="font-medium text-zinc-200">Start your deletion request</p><p><PrivacyContact subject="Okiza data deletion request" /></p><p className="text-sm">Your email app will open. Sending the email submits your request; opening this page does not delete data.</p></div></section>
    <section id="disconnect"><h2>Disconnect a Google or Meta account</h2><p>To stop a project&apos;s connection without deleting your full account:</p><ol>
      <li>Sign in to Okiza and select the relevant project.</li>
      <li>Open <strong>Growth analytics → Manage connections</strong>.</li>
      <li>Choose <strong>Disconnect</strong> on the Google or Meta card, then confirm. A project owner, admin or analyst must perform this action.</li>
    </ol><p>This removes the project&apos;s stored provider credentials, pending connection sessions and selected properties. If the account is connected to other projects, disconnect those separately. Existing account information and unrelated audit reports are not removed.</p><p>You can additionally remove Okiza through your Google account&apos;s connected-app settings or Facebook&apos;s apps/business integrations settings. Revoking provider access and deleting data held by Okiza are separate actions. Email us if you want associated Okiza data deleted.</p></section>
    <section id="scope"><h2>What deletion covers</h2><p>Based on your request and verified authority, deletion can cover account/profile records, connection credentials and selected properties, project information, and associated stored reports or provider-derived data held by Okiza. We will clarify the scope before removing a shared workspace or information belonging to other members.</p><p>Deleting information in Okiza does not delete your Facebook account, Meta ad accounts, Google account, Analytics properties, Search Console sites or their source data. Contact those providers to delete their records.</p></section>
    <section id="next"><h2>What happens next</h2><p>We will respond to your email, verify the request, explain any shared-workspace or retention limitations, and confirm when it has been completed. Reply to the same email thread for an update. We handle requests within the time required by applicable law; if more information or time is needed, we will explain why.</p><p>Limited information may be retained for legal obligations, security or dispute resolution. Backup copies may remain until their backup lifecycle ends. Any applicable limitation will be explained in our response.</p><p>Read our <Link className="text-emerald-300 underline underline-offset-4" href="/privacy">privacy policy</Link> for more information.</p></section>
  </LegalPage>;
}
