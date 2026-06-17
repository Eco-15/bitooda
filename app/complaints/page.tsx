import type { Metadata } from "next";
import {
  LegalPage,
  LegalSection,
  LegalP,
  LegalOL,
  LegalUL,
  LegalLI,
  LegalA,
  LegalContact,
} from "@/components/LegalPage";

export const metadata: Metadata = { title: "Complaints — BitOoda" };

export default function ComplaintsPage() {
  return (
    <LegalPage
      title="Complaints"
      intro={`BitOoda Digital, LLC holds a license for virtual currency business activity issued by the New York State Department of Financial Services.`}
    >
      <LegalSection heading="How to Submit Consumer Complaints">
        <LegalP>{`Consumers can contact BitOoda Digital, LLC regarding complaints through these channels:`}</LegalP>
        <LegalOL marker="decimal">
          <LegalLI>{`Mail: 55 Arch Street, Greenwich CT 06830`}</LegalLI>
          <LegalLI>
            {`Email: `}
            <LegalA href="mailto:info@bitooda.io">info@bitooda.io</LegalA>
          </LegalLI>
          <LegalLI>
            {`Phone: `}
            <LegalA href="tel:+17035851925">1-703-585-1925</LegalA>
          </LegalLI>
          <LegalLI>
            {`New York clients may escalate unresolved complaints to NYDFS via:`}
            <LegalUL>
              <LegalLI>
                {`NYDFS Consumer Complaint Portal at `}
                <LegalA href="https://www.dfs.ny.gov/complaint">
                  https://www.dfs.ny.gov/complaint
                </LegalA>
              </LegalLI>
              <LegalLI>{`Direct contact: NYDFS, Attn: Consumer Affairs, One Commerce Plaza, Albany, NY 12257`}</LegalLI>
              <LegalLI>
                {`Phone: `}
                <LegalA href="tel:+18003423736">1-800-342-3736</LegalA>
              </LegalLI>
              <LegalLI>
                {`Email: `}
                <LegalA href="mailto:consumer@dfs.ny.gov">consumer@dfs.ny.gov</LegalA>
              </LegalLI>
            </LegalUL>
          </LegalLI>
        </LegalOL>
      </LegalSection>

      <LegalSection heading="Entity">
        <LegalP>{`BitOoda Digital, LLC`}</LegalP>
      </LegalSection>

      <LegalContact />
    </LegalPage>
  );
}
