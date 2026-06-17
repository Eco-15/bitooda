import type { Metadata } from "next";
import {
  LegalPage,
  LegalSection,
  LegalP,
  LegalUL,
  LegalLI,
  LegalA,
  LegalContact,
} from "@/components/LegalPage";

export const metadata: Metadata = { title: "Cybersecurity Notice — BitOoda" };

export default function CybersecurityNoticePage() {
  return (
    <LegalPage title="Cybersecurity Notice">
      <LegalSection heading="Important Notice: Beware of Social Engineering Attacks">
        <LegalP>{`In light of the increasing threat of social engineering attacks, we urge you to exercise heightened vigilance. As cyber threats become increasingly sophisticated, we want to alert you to the growing risk of social engineering attacks — deceptive tactics used by malicious actors to manipulate individuals into revealing sensitive information or performing actions that compromise security.`}</LegalP>
      </LegalSection>

      <LegalSection heading="What is Social Engineering?">
        <LegalP>{`Social engineering involves tricking you into trusting a fraudulent communication — often through emails, phone calls, text messages, or fake websites — that appears to come from a trusted source, such as our company. The goal is usually to steal personal information, login credentials, or financial data.`}</LegalP>
      </LegalSection>

      <LegalSection heading="How to Identify Legitimate Communication from Us">
        <LegalP>{`To help you distinguish genuine communication from fraudulent attempts, please note that BitOoda will never:`}</LegalP>
        <LegalUL>
          <LegalLI>{`Ask you for your password or full Social Security number via email, phone, or text.`}</LegalLI>
          <LegalLI>{`Ask you to send money or make payments to unknown accounts.`}</LegalLI>
          <LegalLI>{`Urge you to click on suspicious links or download attachments you weren't expecting.`}</LegalLI>
          <LegalLI>{`Ask for your private keys, seed phrases, or passwords to your crypto wallets.`}</LegalLI>
        </LegalUL>
      </LegalSection>

      <LegalSection heading="Legitimate Communications from Us Will Always">
        <LegalUL>
          <LegalLI>{`Come from verified email domains such as @bitooda.io.`}</LegalLI>
          <LegalLI>
            {`Direct you to our official website: `}
            <LegalA href="https://www.bitooda.io/">https://www.bitooda.io/</LegalA>
          </LegalLI>
          <LegalLI>{`Use professional, consistent branding and language.`}</LegalLI>
          <LegalLI>{`Provide a clear method to verify the communication or contact our support team.`}</LegalLI>
        </LegalUL>
      </LegalSection>

      <LegalSection heading="What to Do If You Suspect a Social Engineering Attack">
        <LegalUL>
          <LegalLI>
            <strong className="text-ink font-semibold">Do Not Respond:</strong>
            {` If you receive a suspicious email or call, do not respond or provide any information.`}
          </LegalLI>
          <LegalLI>{`Be skeptical of urgency. Scammers often pressure you to act quickly.`}</LegalLI>
          <LegalLI>{`Verify the source independently. If something seems suspicious, contact us directly using the contact information listed on our official website.`}</LegalLI>
          <LegalLI>{`Do not click on unexpected links or download unverified attachments. Always verify the URL before clicking. Our official website links will start with https://www.bitooda.io`}</LegalLI>
          <LegalLI>{`Keep your software updated and use strong, unique passwords.`}</LegalLI>
          <LegalLI>
            <strong className="text-ink font-semibold">Report Suspicious Activity:</strong>
            {` Immediately report any suspicious emails or calls to your security team and our support desk `}
            <LegalA href="mailto:support@bitooda.io">support@bitooda.io</LegalA>
            {`.`}
          </LegalLI>
        </LegalUL>
      </LegalSection>

      <LegalContact />
    </LegalPage>
  );
}
