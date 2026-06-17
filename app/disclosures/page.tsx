import type { Metadata } from "next";
import {
  LegalPage,
  LegalSection,
  LegalH3,
  LegalP,
  LegalOL,
  LegalLI,
  LegalA,
  LegalContact,
} from "@/components/LegalPage";

export const metadata: Metadata = { title: "Disclosures — BitOoda" };

export default function DisclosuresPage() {
  return (
    <LegalPage
      title="Disclosures"
      updated="February 28, 2025"
      intro={
        <>
          {`Consolidated disclosures for the BitOoda group of companies — Ooda Commodities, BitOoda Digital, and BitOoda Technologies. See also the `}
          <LegalA href="/privacy-policy">Privacy Policy</LegalA>
          {`, `}
          <LegalA href="/terms-of-use">Terms of Use</LegalA>
          {`, `}
          <LegalA href="/complaints">Complaints</LegalA>
          {`, and `}
          <LegalA href="/cybersecurity-notice">Cybersecurity Notice</LegalA>
          {`.`}
        </>
      }
    >
      <LegalSection index="§01" heading="Ooda Commodities LLC" id="ooda-commodities">
        <LegalH3>Member of the National Futures Association.</LegalH3>
        <LegalP>{`Ooda Commodities, LLC (“OODA”) is a member of the National Futures Association (“NFA”) and is subject to NFA's regulatory oversight and examinations. NFA does not have regulatory oversight authority over underlying or spot virtual currency products or transactions or virtual currency exchanges, custodians or markets.`}</LegalP>
        <LegalP>{`Trading futures, swaps and any derivatives thereof (collectively “Commodity Interests”) involves substantial risk and is not appropriate for everyone. Past performance is not indicative of future results. Unless specified, any information posted on this site by OODA should NOT be regarded as a solicitation of an offer to buy or sell any Commodity Interests. Information contained on this site may be: (i) based solely on the opinion of OODA; (ii) incomplete; and/or (iii) unverified. OODA makes no representation, warranty or guarantee as to, and shall not be responsible for, the accuracy or completeness of any information contained on this site.`}</LegalP>
      </LegalSection>

      <LegalSection index="§02" heading="BitOoda Digital LLC" id="bitooda-digital">
        <LegalH3>Licensed for virtual currency business activity by NYDFS.</LegalH3>
        <LegalP>{`BitOoda Digital, LLC is licensed to engage in virtual currency business activity by the New York State Department of Financial Services.`}</LegalP>

        <LegalH3>Material risk related to digital assets</LegalH3>
        <LegalOL marker="decimal">
          <LegalLI>{`virtual currency is not legal tender, is not backed by the government, and accounts and value balances are not subject to Federal Deposit Insurance Corporation or Securities Investor Protection Corporation protections;`}</LegalLI>
          <LegalLI>{`legislative and regulatory changes or actions at the State, Federal, or international level may adversely affect the use, transfer, exchange, and value of virtual currency;`}</LegalLI>
          <LegalLI>{`transactions in virtual currency may be irreversible, and, accordingly, losses due to fraudulent or accidental transactions may not be recoverable;`}</LegalLI>
          <LegalLI>{`some virtual currency transactions shall be deemed to be made when recorded on a public ledger, which is not necessarily the date or time that the customer initiates the transaction;`}</LegalLI>
          <LegalLI>{`the value of virtual currency may be derived from the continued willingness of market participants to exchange fiat currency for virtual currency, which may result in the potential for permanent and total loss of value of a particular virtual currency should the market for that virtual currency disappear;`}</LegalLI>
          <LegalLI>{`there is no assurance that a person who accepts a virtual currency as payment today will continue to do so in the future;`}</LegalLI>
          <LegalLI>{`the volatility and unpredictability of the price of virtual currency relative to fiat currency may result in significant loss over a short period of time;`}</LegalLI>
          <LegalLI>{`the nature of virtual currency may lead to an increased risk of fraud or cyber attack;`}</LegalLI>
          <LegalLI>{`the nature of virtual currency means that any technological difficulties experienced by the licensee may prevent the access or use of a customer's virtual currency; and`}</LegalLI>
          <LegalLI>{`any bond or trust account maintained by BitOoda Digital for the benefit of its customers may not be sufficient to cover all losses incurred by customer.`}</LegalLI>
        </LegalOL>

        <LegalH3>In addition</LegalH3>
        <LegalOL marker="decimal">
          <LegalLI>{`customers are generally liable for unauthorized virtual currency transactions except in instances of unauthorized transactions by BitOoda Digital employees, a cyber-attack on BitOoda's platform, or other fraudulent account activities with no contributory negligence on the part of the customers;`}</LegalLI>
          <LegalLI>{`customers maintain the right to stop payment of a preauthorized virtual currency transfer by initiating a stop-payment order via written communication with any BitOoda representative;`}</LegalLI>
          <LegalLI>{`customers maintain the right to receive periodic account statements and valuations from BitOoda;`}</LegalLI>
          <LegalLI>{`customers maintain the right to receive a receipt, trade ticket, or other confirmation of a transaction upon request;`}</LegalLI>
          <LegalLI>{`customers maintain the right to receive a prior notice of material changes in BitOoda's rules or policies.`}</LegalLI>
        </LegalOL>
      </LegalSection>

      <LegalSection index="§03" heading="BitOoda Technologies LLC" id="bitooda-technologies">
        <LegalH3>Member of FINRA and SIPC. Institutional use only.</LegalH3>
        <LegalP>{`BitOoda Technologies, LLC (“BitOoda Technologies”) is a member of FINRA and SIPC. The services of BitOoda Technologies, and many of the materials on this website, are intended for institutional use only, and are not intended for retail investors. Financial professionals seeking additional information should contact BitOoda Technologies. Individual investors should contact their financial advisor. This material is not intended as an offer or solicitation for the purchase or sale of any financial instrument. Although the information contained herein is believed to be correct, BitOoda Technologies makes no guarantees, express or implied, as to its completeness or accuracy. Information on this web site is subject to change. BitOoda Technologies aims to maintain the information as current and accurate but undertakes no duty to update information or to supply corrections.`}</LegalP>
        <LegalP>{`Certain investment strategies, investments and products discussed by BitOoda Technologies may not be available or suitable for all institutions or investors. Regarding any investment product, investors should prudently review the relevant offering material, including the section(s) regarding risks, and consult with a qualified financial advisor prior to investing. No representations are made regarding accuracy or completeness of the information contained herein. Certain products are offered by prospectus or offering circular only. Investors should consult their financial, legal, and tax advisors to determine whether a product is suitable. Investors must make their own independent decision regarding any securities or financial transactions as their particular needs, investment objectives, and financial situations were not taken into account in the preparation of this website and the materials contained herein. Users of this website agree that the information contained herein will not be the primary basis of any investment decisions and that this website does not contain an exhaustive list of all risks related to any financial products.`}</LegalP>
        <LegalP>{`This site and the documents on this site are solely for informational purposes and may not be reproduced in any manner or provided to any other person. Any opinions expressed on this site are solely those of the respective author. As such, they may differ in material respects from those of, or expressed or published by or on behalf of BitOoda Technologies, its officers, directors, employees or affiliates.`}</LegalP>
        <LegalP>{`Securities are offered through BitOoda Technologies, a broker-dealer registered with the United States Securities and Exchange Commission and a member of FINRA and SIPC, as applicable. Non-securities products and services are offered through BitOoda Technologies' affiliates. Securities: Are Not FDIC Insured – Are Not Bank Guaranteed – May Lose Value – Are Not a Bank Deposit – Are Not a Condition to Any Banking Service or Activity – Are Not Insured by Any Federal Government Agency.`}</LegalP>
      </LegalSection>

      <LegalContact />
    </LegalPage>
  );
}
