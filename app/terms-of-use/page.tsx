import type { Metadata } from "next";
import {
  LegalPage,
  LegalSection,
  LegalP,
  LegalOL,
  LegalUL,
  LegalLI,
  LegalContact,
} from "@/components/LegalPage";

export const metadata: Metadata = { title: "Terms of Use — BitOoda" };

export default function TermsOfUsePage() {
  return (
    <LegalPage
      title="Terms of Use"
      updated="February 28, 2025"
      intro={`This website is operated by, or on behalf of BitOoda Holdings, Inc. and its subsidiaries and affiliates (“BitOoda”).`}
    >
      <LegalSection>
        <LegalP>{`Please read these Terms of Use (“Terms of Use”) carefully and ensure you understand them. These Terms of Use, including all documents referenced herein, represent the entire understanding and agreement between BitOoda and you regarding your use of this Website and supersede any prior statements or representations. BitOoda's Privacy Policy is incorporated into these Terms of Use by reference and is made a part hereof. You are not authorized to use the Website if you do not agree to all of these Terms and Conditions.`}</LegalP>
      </LegalSection>

      <LegalSection heading="Changes to the Terms of Use">
        <LegalP>{`From time to time, these Terms of Use may change. BitOoda reserves the right to modify these Terms of Use without prior individual notice. We will post changes to the Terms of Use on this Website and changes will become effective once posted. Your continued access to or use of the Website will be deemed as acceptance by you of the then-current Terms of Use. Please review these Terms of Use often so that you will remain abreast of our current policies.`}</LegalP>
        <LegalP>{`You can tell when the Terms of Use were last modified by checking the “last updated” date that appears at the top.`}</LegalP>
      </LegalSection>

      <LegalSection heading="Use of this Website">
        <LegalP>{`You must be 18 years of age to use this Website. BitOoda makes no representation that this Website, or the materials contained hereon, are appropriate for users located in other countries. Those who choose to access this Website from countries outside the United States do so on their own initiative and are responsible for compliance with all laws in that country, if and to the extent that such laws are applicable.`}</LegalP>
        <LegalP>{`Access to, distribution and/or use of this Website is subject to all applicable laws and regulations. To the extent that access to, distribution and/or use of this Website would be deemed illegal by applicable law, such access, distribution and/or use is prohibited. Each time you visit any area on the Website and/or register for any interactive functionality of the Website, you are deemed to have confirmed your acceptance to these Terms of Use and the Website's Privacy Policy. If you do not agree to abide by these Terms of Use and the Privacy Policy, please do not use this Website.`}</LegalP>
        <LegalP>{`By participating in the activities offered on this Site, you affirm, represent and warrant that: (a) you are 18 years of age or older and reside in the United States; (b) all information you submit via the Website shall be truthful and accurate (and you will maintain the accuracy of such information); (c) you will abide by these Terms of Use; and (d) your use of the Website shall not otherwise violate any applicable law, rule or regulation.`}</LegalP>
        <LegalP>{`BitOoda may terminate your right to access and/or use this Website at any time.`}</LegalP>
      </LegalSection>

      <LegalSection heading="Use of Materials">
        <LegalP>{`Materials on this Website, including but not limited to sound recordings, images, reports, trademarks, compilations, and graphics (collectively referred to as the “Materials”), are protected under various intellectual property laws and owned or controlled by BitOoda, or used with permission of the owner(s) of such Materials. The display of Materials at this Website does not imply that a license of any kind has been granted to you.`}</LegalP>
        <LegalP>{`In order to access some features of the Website and subscribe to the services and products offered by BitOoda through the Website, you may have to create an account. When creating an account, you must provide your accurate and complete information and you may not use a fake identity or any other individual's identity.`}</LegalP>
        <LegalP>{`Except as otherwise indicated on this Website, copying, reproducing, uploading, downloading, transmitting or any other use of this Website or of any of the Material, in whole or part, without the express permission of BitOoda, is strictly prohibited. You may download digital files where expressly permitted. Any use of information or materials from this Website must cite BitOoda as the source and clearly identify BitOoda in any visuals used. Any unauthorized access to, use or copying of this Website and/or the Materials may subject you to liability under applicable law, and may result in legal action.`}</LegalP>
      </LegalSection>

      <LegalSection heading="Availability of Product Offerings">
        <LegalP>{`Not all of the product offerings and/or services referenced on this Website may be available to all individuals accessing this Website. Certain product offerings may not be available in all areas of the United States, and certain individuals may not be eligible for all of the product offerings referenced on this Site. Subject to applicable law, BitOoda retains the right to determine each individual's eligibility for such products.`}</LegalP>
        <LegalP>{`You are not allowed to access or use the service if you are located, incorporated or otherwise established in, or a citizen or resident of: (i) any state, country or other jurisdiction that is embargoed by the United States of America; (ii) a jurisdiction where it would be illegal according to applicable law for you (by reason of your nationality, domicile, citizenship, residence or otherwise) to access or use the service; or (iii) where the publication or availability of the service is prohibited or contrary to local law or regulation.`}</LegalP>
      </LegalSection>

      <LegalSection heading="Research Disclosures">
        <LegalP>{`BitOoda Advisory, LLC is an independent research company and is not a registered investment advisor or acting as a broker dealer under any federal or state securities laws. The research provided in the on the Website is for the clients of BitOoda only. Information has been obtained from sources believed to be reliable, but BitOoda does not warrant its completeness or accuracy. Opinions and estimates constitute our judgment as of the date of this material and are subject to change without notice. Past performance is not indicative of future results. This material is not intended as an offer or solicitation for the purchase or sale of any financial instrument. The opinions and recommendations herein do not take into account individual client circumstances, risk tolerance, objectives, or needs and are not intended as recommendations of particular securities, financial instruments or strategies. The recipient of any BitOoda generated research and/or report must make his/her own independent decision regarding any financial instruments mentioned herein.`}</LegalP>
      </LegalSection>

      <LegalSection heading="Links">
        <LegalP>{`The BitOoda Website may contain links to other websites and to social media features (collectively, “other sites”) that are not controlled and/or maintained by BitOoda. Access to and use of such other websites is at your own risk and subject to any Terms of Use and Privacy Policies which govern other sites. By providing such links, BitOoda shall not be deemed to endorse, recommend, approve, guarantee or introduce any third parties or their services or products, or any facts, views, advice, information, promotions and/or products found on other sites. BitOoda is not responsible for the content contained on other sites, or for the failure of any product or service offered for sale or advertised on any other sites or for any damages that may result therefrom. Copyrights in the materials or information on the linked other sites are owned and/or controlled by other organizations. Moreover, such other sites may have privacy policies or terms of use that differ from those of the BitOoda Website and/or may provide their users with less security than the BitOoda Website. Accordingly, you should review the privacy policies and terms of use on such other sites before using them.`}</LegalP>
      </LegalSection>

      <LegalSection heading="Account Registration and Password Responsibility">
        <LegalP>{`In order to access and subscribe to and/or purchase the product and service offerings on this Website, you may be required to register and to create an account and a password. As part of the process for creating such an account and password, you will be asked to confirm that you have read, consent to, and agree to be bound by the Terms and Conditions of use of this Website (including but not limited to its Privacy Policy).`}</LegalP>
        <LegalP>{`If you are asked to choose a password, you will be responsible for maintaining the confidentiality of your password. You agree not to (i) use the account, username or password of any other user of the Site at any time, (ii) share your account, or (iii) disclose your password to any third party. You agree to notify BitOoda immediately if you suspect any unauthorized access to or use of your account or password. You are solely responsible for any and all use of your account and password.`}</LegalP>
        <LegalP>{`BitOoda has no obligation to accept, use, or transmit all or any part of any data or information you choose to send or submit through the Website. Without limitation of the foregoing, BitOoda has no responsibility for transmissions that are inaccurate, are not received, or are delayed by the Website. For the avoidance of doubt, you are not a customer of BitOoda unless you and BitOoda mutually execute a legal agreement separate from the use of this Website.`}</LegalP>
      </LegalSection>

      <LegalSection heading="Non-Commercial Use">
        <LegalP>{`You may not use the Website or any Materials provided herein in connection with any commercial endeavors except those that are specifically endorsed or approved by BitOoda.`}</LegalP>
      </LegalSection>

      <LegalSection heading="Additional/Different Terms">
        <LegalP>{`Certain pages or sections of this Website may contain Terms of Use of use which are in addition to or different from these Terms of Use. In the event that there is a conflict between such additional or different Terms of Use and these Terms of Use, the additional or different Terms of Use of use will govern with respect to the specific pages or sections to which they apply.`}</LegalP>
      </LegalSection>

      <LegalSection heading="No Specific Advice Is Provided by this Website">
        <LegalP>{`This Website is for general informational purposes, and is not intended to provide specific legal, accounting, tax, investment or other professional advice to any specific user. You should consult with appropriate legal advisors or other professionals with respect to your investment, retirement, and/or related financial decisions.`}</LegalP>
        <LegalP>{`The information and data provided through this Website are provided for information purposes only. BitOoda is not a financial advisor. You should consult your financial advisor before you make financial decisions. Your use of the Website is at your own risk. If you choose to use information and/or data for any purpose, you do so voluntarily and you assume all risks associated with such activities. To the maximum extent permitted by applicable law, you expressly agree that BitOoda is not providing financial advice.`}</LegalP>
        <LegalP>{`You acknowledge that:`}</LegalP>
        <LegalUL>
          <LegalLI>{`BitOoda does not guarantee the accuracy or consistency of any of the data provided.`}</LegalLI>
          <LegalLI>{`BitOoda does not provide investment advice and that you will not treat any of the Website's content as such.`}</LegalLI>
          <LegalLI>{`BitOoda does not recommend any financial product.`}</LegalLI>
          <LegalLI>{`BitOoda does not recommend that any financial product should be bought, sold or held by you.`}</LegalLI>
          <LegalLI>{`The information on this Website may not be suitable for you and that you should not make any investment decision without consulting a fully qualified financial advisor.`}</LegalLI>
        </LegalUL>
      </LegalSection>

      <LegalSection heading="Limitation of Liability and Use Disclaimer">
        <LegalP>{`BitOoda endeavors to make sure that all information and data it originates on the Website is accurate. However, BitOoda is not responsible for any damages or loss related to the use of this Website or the products and/or services provided through the Website.`}</LegalP>
        <LegalP>{`THIS WEBSITE, ALL MATERIAL CONTAINED ON THIS WEBSITE, AND ALL LINKS OR OTHER ITEMS RELATED THERETO ARE TRANSMITTED AND DISTRIBUTED “AS IS” AND TO THE FULLEST EXTENT PERMITTED AT LAW WITHOUT GUARANTEES, REPRESENTATIONS, WARRANTIES AND/OR CONDITIONS OF ANY KIND, EITHER EXPRESS OR IMPLIED (BY STATUTE OR OTHERWISE), INCLUDING, WITHOUT LIMITATION, THAT THE WEBSITE AND/OR ITS FEATURES AND FUNCTIONS WILL BE AVAILABLE FOR USE OR WORK AS DESCRIBED. THERE ARE NO GUARANTEES, REPRESENTATIONS, WARRANTIES AND/OR CONDITIONS REGARDING TITLE, SECURITY, ACCURACY, ACCEPTABLE QUALITY, MERCHANTABILITY OR FITNESS FOR A PARTICULAR PURPOSE OR USE WITH RESPECT TO THE WEBSITE OR THE MATERIALS CONTAINED HEREON. ANY INFORMATION CONTAINED WITHIN OR ON THIS WEBSITE IS SUBJECT TO AMENDMENT, REVISION OR UPDATING. BITOODA RESERVES THE RIGHT TO SUSPEND OR WITHDRAW ACCESS TO THE PAGES OF THIS WEBSITE WITHOUT NOTICE AT ANY TIME AND TO THE FULLEST EXTENT PERMITTED AT LAW, ACCEPTS NO RESPONSIBILITY FOR THESE PAGES NOT BEING AVAILABLE AT ALL TIMES.`}</LegalP>
        <LegalP>{`UNLESS PROHIBITED BY LAW, NEITHER BITOODA (INCLUDING ITS OFFICERS, DIRECTORS, AGENTS AND EMPLOYEES), NOR ANY PARTY INVOLVED IN CREATING, PRODUCING OR DELIVERING THIS SITE, SHALL BE LIABLE FOR ANY ALLEGED DAMAGE OR INJURY WHATSOEVER, INCLUDING BUT NOT LIMITED TO ANY COMPENSATORY, PUNITIVE, EXEMPLARY, INCIDENTAL, CONSEQUENTIAL, DIRECT, INDIRECT, SPECIAL AND/OR ANY OTHER DAMAGES THAT RESULT FROM YOUR USE OR INABILITY TO USE OR ACCESS THIS WEBSITE OR FROM ANY MATERIALS CONTAINED HEREON OR FROM ANY COMPUTER VIRUS, MALFUNCTION OR OTHER FAILURE. SOME JURISDICTIONS PROHIBIT THE EXCLUSION OR LIMITATION OF LIABILITY FOR CERTAIN TYPES OF DAMAGES, IN WHICH CASE THE ABOVE LIMITATION MAY NOT APPLY TO YOU.`}</LegalP>
        <LegalP>{`TO THE FULLEST EXTENT PERMITTED BY LAW, BITOODA MAKES NO GUARANTEES, WARRANTIES, REPRESENTATIONS OR CONDITIONS ABOUT THE ACCURACY OR SUITABILITY FOR ANY PURPOSE OF THE SITE'S CONTENT OR THE CONTENT OF ANY SITES LINKED TO THIS SITE AND TO THE FULLEST EXTENT PERMITTED BY LAW ASSUMES NO LIABILITY OR RESPONSIBILITY FOR (I) MISTAKES, OR INACCURACIES OF CONTENT, (II) PERSONAL INJURY OR PROPERTY DAMAGE OF ANY NATURE WHATSOEVER FROM ACCESS TO, REPRODUCTION, DISTRIBUTION AND/OR USE OF THIS WEBSITE, (III) ANY UNAUTHORIZED ACCESS TO, REPRODUCTION, DISTRIBUTION OR USE OF BITOODA'S SECURE SERVER AND/OR ANY PERSONAL INFORMATION AND/OR FINANCIAL INFORMATION STORED THEREON, (IV) ANY INTERRUPTION OF OR CESSATION OF THE SITE, (V) ANY BUGS, VIRUSES, TROJAN HORSES OR THE LIKE WHICH MAY BE TRANSMITTED VIA THE SITE AND/OR BY ANY THIRD PARTY, AND/OR (VI) ANY ERRORS OR OMISSIONS IN ANY CONTENT OR ANY LOSS OF TRANSMITTED INFORMATION OR DATA, OR DAMAGE THAT IS THE RESULT OF THE USE OF ANY CONTENT POSTED, EMAILED, TRANSMITTED OR OTHERWISE MADE AVAILABLE BY OR THROUGH THE WEBSITE.`}</LegalP>
        <LegalP>{`BitOoda is not responsible for any damages or loss related to your reliance on any outdated version of these Terms of Use, including, but not limited, to any outdated version of our Privacy Policy.`}</LegalP>
      </LegalSection>

      <LegalSection heading="Your Responsibilities">
        <LegalP>{`You are responsible for undertaking suitable precautions to scan for computer viruses and maintaining a backup of all data and/or equipment.`}</LegalP>
        <LegalP>{`By having clicked your acceptance of these Terms of Use and/or using this Website, you agree that you will be responsible for maintaining the confidentiality of your password and account information, and that you will restrict access to your computer to avoid disclosure of such. You further agree that you will be responsible for all activity taken under your password and/or account.`}</LegalP>
      </LegalSection>

      <LegalSection heading="Indemnity">
        <LegalP>{`Unless prohibited by law, you will indemnify BitOoda, and each of its parent, subsidiary and affiliated entities, furnishing entities, officers, directors, members, employees, representatives, licensees, agents, successors, assignees and partners, from and against any and all claims, demands, losses, liabilities, damages, costs and expenses (including but not limited to attorneys' fees) suffered, incurred or brought against any one or more of them by a third party relating to, or arising from or in connection with: (i) your breach or alleged breach of any of your representations and/or warranties set forth in these Terms of Use or the Privacy Policy; (ii) your use of the Website; and/or (iii) any violation of these Terms of Use or the Privacy Policy. You agree that your representations and warranties, and your obligation to indemnify BitOoda, shall survive beyond any term for which these Terms of Use are in effect.`}</LegalP>
      </LegalSection>

      <LegalSection heading="Communications">
        <LegalP>{`With respect to all communications you make to or through the Website, including but not limited to feedback, questions, comments, suggestions and the like: (i) you shall have no right to confidentiality in your communications and BitOoda shall have no obligation to protect your communications from disclosure; (ii) BitOoda shall be free to reproduce, use, publish, display, disclose and distribute your communications to others without limitation; and (iii) BitOoda shall be free to use any ideas, concepts, know-how, information, data content or techniques contained in your communications for any purpose whatsoever, including but not limited to the development, production and marketing of products and services that incorporate such information.`}</LegalP>
      </LegalSection>

      <LegalSection heading="Acquisition of Business">
        <LegalP>{`In the event that BitOoda and/or any of its affiliated entities is involved in a merger, acquisition, consolidation, restructuring, reorganization, liquidation, sale or similar transaction relating to any portion of its business and/or assets, you hereby acknowledge and agree that this Website, all data collected on this Website, and all rights of BitOoda and its affiliated entities hereunder may be included in the assets of, and/or transferred pursuant to, such transaction. If that occurs, BitOoda will post a notice to such effect on this Website.`}</LegalP>
      </LegalSection>

      <LegalSection heading="Contact Us">
        <LegalP>{`If you have any questions concerning this Website or any of the policies set forth in these Terms of Use, please contact us at:`}</LegalP>
        <LegalP>
          {`BitOoda Holdings, Inc.`}
          <br />
          {`55 Arch Street, Greenwich, CT 06830`}
          <br />
          {`Email: info@bitooda.io`}
        </LegalP>
      </LegalSection>

      <LegalSection heading="Copyright Infringement – Notice and Take-Down Policy">
        <LegalP>{`BitOoda values intellectual property and respects the intellectual property rights of others, and will remove materials on its Website that infringe the copyrights of others. If you believe that your copyrighted material has been infringed by material contained on this Website, you should provide the following notice to BitOoda:`}</LegalP>
        <LegalP>
          {`Address: BitOoda Holdings, Inc.`}
          <br />
          {`55 Arch Street, Greenwich, CT 06830`}
          <br />
          {`Electronic Mail Address: info@bitooda.io`}
        </LegalP>
        <LegalP>{`In your notice, you must include the following:`}</LegalP>
        <LegalOL marker="decimal">
          <LegalLI>{`a physical or electronic signature of the owner of an exclusive right that is being infringed or of a person authorized to act on behalf of such owner;`}</LegalLI>
          <LegalLI>{`identification of the copyrighted work(s) that is (are) allegedly being infringed;`}</LegalLI>
          <LegalLI>{`identification of the materials that are causing the infringement and that are to be removed, along with sufficient information to allow BitOoda to locate such materials;`}</LegalLI>
          <LegalLI>{`contact information (i.e., name, address, email address) sufficient to enable BitOoda to contact you;`}</LegalLI>
          <LegalLI>{`a statement to the effect that you have a good faith belief that the complained of use of the material was not authorized by the owner of the copyright, its agent or the law; and`}</LegalLI>
          <LegalLI>{`a statement that the information in the notification is accurate, and under penalty of perjury, that the complaining party is authorized to act on behalf of the owner of the exclusive right that is allegedly being infringed.`}</LegalLI>
        </LegalOL>
      </LegalSection>

      <LegalSection heading="U.S. Export Controls">
        <LegalP>{`Software and the products obtained through or related to this Website may be subject to United States export controls or the export controls of other countries from where you access the Site. No software or products may be downloaded from the Website or otherwise exported or reexported in violation of U.S. or other countries' export laws, as applicable. Downloading or using the software or products is at your sole risk.`}</LegalP>
      </LegalSection>

      <LegalSection heading="Disputes and Governing Law">
        <LegalP>{`Use of this Website and these Terms of Use shall be governed by the laws of the State of New York of the United States of America, without regard to its conflict of law provisions. In the event that any portion of these Terms of Use are deemed unenforceable, unlawful or void by a tribunal of competent jurisdiction, in any jurisdiction for any reason, unless narrowed by construction, such portion of these Terms of Use shall, for purposes of such jurisdiction only, be construed as if such invalid, prohibited or unenforceable portion had been more narrowly constructed so as not to be invalid, prohibited or unenforceable (or if such provision cannot be drawn narrowly enough, the tribunal making any such determination shall have the power to modify such portion of these Terms of Use to the extent necessary to make such portion of these Terms of Use enforceable in such jurisdiction, and such portion shall then be applicable in such modified form in such jurisdiction). If, notwithstanding the foregoing, any such portion of these Terms of Use would be held to be invalid, prohibited or unenforceable in any jurisdiction for any reason, such portion, as to such jurisdiction only, shall be ineffective to the extent of such invalidity, prohibition or unenforceability, without invalidating the remaining provisions set forth in these Terms of Use. No narrowed construction, modification or invalidation of any portion of the Terms of Use shall affect the construction, validity or enforceability of such portion in any other jurisdiction. No waiver by BitOoda of any term or condition of these Terms of Use shall be deemed a further or continuing waiver of such term or condition or of any other term or condition, and BitOoda's failure to assert any right or demand compliance with any provision of these Terms of Use shall not be deemed to constitute a waiver of any such right or provision.`}</LegalP>
        <LegalP>{`Except where prohibited by law, as a condition of you clicking acceptance of these Terms of Use and/or accessing and/or using this Website, you agree that (1) any and all disputes and causes of action arising out of or connected with this Website shall be resolved individually, without resort to any form of class action, and exclusively by final and binding arbitration in New York within one year from the date that the cause of action arose (or, if multiple cause of actions are involved, from the date that the first cause of action arose), with such arbitration conducted pursuant to the then prevailing rules of the American Arbitration Association; and (2) judgment upon such arbitration award may be entered in any court having jurisdiction. To the fullest extent permitted by law, no arbitration brought pursuant hereto shall be joined to any other action or arbitration.`}</LegalP>
        <LegalP>{`The rules governing arbitration are different than those in court. Arbitration does not involve a judge or jury and review is limited, but an arbitrator can award the same damages as a court. You understand that by accepting these Terms and Conditions, you are giving up your right to a trial in court, either with or without a jury.`}</LegalP>
        <LegalP>{`To the fullest extent permitted at law, under no circumstances will you be permitted to obtain an award for, and by accessing and/or using the Website you waive all rights to claim, punitive, incidental, consequential or any other damages (including multiplied and/or increased damages and/or attorneys' fees and court costs) for, any dispute or cause of action that you may have that relates in whole or part to this Website and/or the Materials. Notwithstanding anything to the contrary set forth in these Terms of Use or otherwise, your recovery with respect to any and all claims, judgments, and awards for which you are entitled shall, to the fullest extent permitted at law, be limited to your actual out-of-pocket costs incurred, excluding attorneys' fees and court costs.`}</LegalP>
        <LegalP>{`Notwithstanding anything to the contrary set forth in these Terms of Use, BitOoda may at any time seek injunctive or other appropriate relief against you and/or against others, in any state or federal court in the state of New York and/or in any other court chosen by BitOoda, in the event that BitOoda believes that there is a violation, or a threatened violation, of any of BitOoda's intellectual property rights and, in such case, you hereby consent to the exclusive jurisdiction and venue of such court.`}</LegalP>
      </LegalSection>

      <LegalContact />
    </LegalPage>
  );
}
