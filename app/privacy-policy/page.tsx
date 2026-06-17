import type { Metadata } from "next";
import {
  LegalPage,
  LegalSection,
  LegalH3,
  LegalP,
  LegalUL,
  LegalLI,
  LegalA,
  LegalContact,
} from "@/components/LegalPage";

export const metadata: Metadata = { title: "Privacy Policy — BitOoda" };

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="February 28, 2025"
      intro={`BitOoda Holdings, Inc. and its subsidiaries and affiliates (collectively “BitOoda”) is committed to safeguarding the “Personal Information” entrusted to us by our clients and visitors to our Website. BitOoda has implemented this Privacy Policy to govern the use of Personal Information that we collect through the Website, including Personal Information you send to us.`}
    >
      <LegalSection>
        <LegalP>{`This Privacy Policy does not govern Personal Information collected from any other source or in any other manner. This Privacy Policy is intended to provide you with information as to: (i) the type of information that is collected, (ii) how the collected information is used and with whom it is shared; (iii) how we intend to protect the information; and (iv) how you can access such information and have it modified and/or removed.`}</LegalP>
        <LegalP>{`This Privacy Policy may be changed from time to time, and we reserve the right to make changes without prior individual notice. Such changes are effective upon publication of the revised Privacy Policy. Please review this Privacy Policy often so that you will remain up to date with respect to BitOoda's current policies, including its policies concerning the gathering and use of information that may be collected on our Website. You are responsible for making sure you are aware of the provisions of BitOoda's most current Privacy Policy. You can tell when the Privacy Policy was last modified by checking the “last updated” date at the top of the policy.`}</LegalP>
      </LegalSection>

      <LegalSection heading="Collection and Use of Information">
        <LegalH3>Personal Information</LegalH3>
        <LegalP>{`“Personal Information” is information that uniquely identifies you, such as your name, address, email address, and telephone number. When you register with BitOoda and subscribe to one of our services, BitOoda will collect your Personal Information. For example, we collect your Personal Information if you subscribe to one of our research packages. When you subscribe to one or more of our services, your subscription and account information is password-protected. Only you have access to password-protected areas of the Website. Do not share your password with anyone. Additionally, when you enter any password-protected area of the Website, then the Website will recognize who you are and will collect information that you submit. Any information collected about you from the Website may be associated with other information that BitOoda has collected about you. We may ask for additional information subject to laws and regulations governing the financial industry, which may require additional information for Know-Your-Customer and Anti-Money Laundering Purposes.`}</LegalP>

        <LegalH3>IP Address</LegalH3>
        <LegalP>{`An IP (Internet Protocol) address is a number that is automatically assigned to your computer by your internet service provider when you log on. Your IP address is not linked to your Personal Information, but BitOoda does reserve the right to use IP addresses to identify individuals who threaten the Website or other users or visitors. IP addresses may also be used to help diagnose problems with the Site and to gather broad demographic information. The information we collect in this manner is usually anonymized, and we will not identify you from this data, subject to a need to do so to protect the Site and/or other users.`}</LegalP>

        <LegalH3>Other Information</LegalH3>
        <LegalP>{`When you access the Website, BitOoda will automatically receive some information about your use of the service. The type of information that is automatically collected by BitOoda includes such things as the date and time of access of the Website, the Internet protocol (IP) address of the computer that you are using, the domain and host from which you access the Internet, your browser software and operating system, the referring website address, and the specific activities you are engaged in while visiting the Site. This aggregate tracking information is used to help BitOoda improve and enhance the website experience for all of its visitors. The information we collect in this manner is usually anonymized, and we will not identify you from this data, subject to a need to do so to protect the Site and/or other users.`}</LegalP>
      </LegalSection>

      <LegalSection heading="Your Consent">
        <LegalP>{`We only collect, use and/or disclose your Personal Information with your consent. We will request your consent to use your Personal Information for a particular purpose when we collect such information. Additionally, when you submit your Personal Information to us to become a subscriber and/or registered user of our services, you are consenting to the collection of your Personal Information for the purposes identified or apparent at the time of collection and/or as otherwise described in this Privacy Policy.`}</LegalP>
        <LegalP>{`You must be 18 years of age and a resident of the United States to use this Site. BitOoda does not knowingly collect or maintain any Personal Information from children under the age of 13, and no part of any of the Website is designed with the purpose of attracting such children.`}</LegalP>
      </LegalSection>

      <LegalSection heading="Use of Your Personal Information">
        <LegalP>{`We use your Personal Information with your consent for the purposes for which it is submitted, such as to provide our research services and other services and products offered by BitOoda through the Website; to reply to your requests for information; and to respond to other requests you have. Your Personal Information may also be used in the following ways:`}</LegalP>
        <LegalUL>
          <LegalLI>{`to deliver materials, information and services to you;`}</LegalLI>
          <LegalLI>{`to give you notice of and/or resolve any problems that may arise in connection with our services;`}</LegalLI>
          <LegalLI>{`to better understand the needs and interests of our customers;`}</LegalLI>
          <LegalLI>{`to analyze the success of our products and services and Website;`}</LegalLI>
          <LegalLI>{`to manage the Website's interactive functionality;`}</LegalLI>
          <LegalLI>{`to help BitOoda improve and enhance the Website experience for all of its visitors, and customize the content on our Site;`}</LegalLI>
          <LegalLI>{`to provide information about potential client/consultant projects;`}</LegalLI>
          <LegalLI>{`for compliance with BitOoda's legal and regulatory obligations;`}</LegalLI>
          <LegalLI>{`as otherwise reasonably required to provide customer services and maintain the Site;`}</LegalLI>
          <LegalLI>{`to investigate potentially unlawful activity;`}</LegalLI>
          <LegalLI>{`for any other purpose outlined in this Privacy Policy;`}</LegalLI>
          <LegalLI>{`with your consent, to communicate with you about BitOoda products or services we think may be of interest to you; and`}</LegalLI>
          <LegalLI>{`as permitted by law.`}</LegalLI>
        </LegalUL>
        <LegalP>{`We may also use your Personal Information to contact you via direct postal mail and/or electronically, with your consent, regarding your relationship with BitOoda.`}</LegalP>
      </LegalSection>

      <LegalSection heading="Opting in and opting out of electronic communications">
        <LegalP>{`You may opt out of receiving future electronic communications, such as emails, from BitOoda at any time by (i) sending an e-mail directly to info@bitooda.io; (ii) writing to BitOoda's corporate offices at 55 Arch Street, Greenwich, CT 06830 or (iii) clicking on the “opt-out” or “unsubscribe” link in any electronic communication you receive.`}</LegalP>
      </LegalSection>

      <LegalSection heading="Do Not Track Signals">
        <LegalP>{`Certain web browsers provide users with an option to send a “Do Not Track” signal to the website that you are visiting, advising the recipient website that you do not want to have your online activity tracked. However, the way browsers communicate, such “Do Not Track” signals are not yet uniform and accordingly, our Website do not take any action in response to such signals. In the event a final standard is developed and accepted, we may reassess how we should respond to such signals.`}</LegalP>
      </LegalSection>

      <LegalSection heading="Use of Your Personal Information By BitOoda">
        <LegalP>{`BitOoda does not share your Personal Information with our affiliates, which are companies controlled or owned by us, or companies that control us, or are under common control with us (“Affiliates”) without your consent. We will not share your Personal Information with unaffiliated third parties, except as stated in this Privacy Policy, without your consent. Your Personal Information will be stored on servers located in the United States.`}</LegalP>
      </LegalSection>

      <LegalSection heading="Use of Your Personal Information by Our Service Providers">
        <LegalP>{`From time to time, we may hire third parties to assist us with certain functions and services, such as data processing, computer software and website maintenance and development, transaction processing, promotional and marketing services, customer service, professional, compliance, legal or accounting services and/or business and sales analysis. BitOoda may share your Personal Information, without restriction (and regardless of whether you have chosen to limit our sharing of your Personal Information as collected on the Website), with such companies that we hire to perform services for us. In such situations, BitOoda requires that these companies agree to maintain the confidentiality of your Personal Information and to comply with the safeguards described in this Privacy Policy. These companies have access to the Personal Information needed to perform their functions but are not permitted to share or use such information for any other purposes.`}</LegalP>
      </LegalSection>

      <LegalSection heading="Lawful Access, Legal Action and Investigations">
        <LegalP>{`Your Personal Information may be disclosed to nonaffiliated third parties as either required by, or to comply with, applicable laws and regulations. We may disclose Personal Information if we believe it is necessary to investigate, prevent, or take action regarding suspected illegal activities or fraud, situations involving the physical safety of any person, violations of our Privacy Policy, or otherwise in accordance with applicable law. For example, BitOoda may disclose your Personal Information to comply with investigations by regulatory authorities or enforcement agencies in the United States of America or elsewhere, or to protect against or prevent actual or potential fraud. Furthermore, BitOoda may disclose your Personal Information if it has a reasonable good faith basis to believe that it is required to do so by law, compelled by court order or legal process, or is reasonably necessary and/or appropriate to: (i) protect the rights, property and/or safety of BitOoda or any other person or entity; or (ii) prevent or take action concerning any alleged: (a) illegal activity or (b) breach of the Privacy Policy of the Website.`}</LegalP>
      </LegalSection>

      <LegalSection heading="Use of Cookies, Google Analytics">
        <LegalP>{`The Site may make use of “cookies” – small data files which we may send to your computer on the basis of the information that we have collected about your visit. They contain information allowing us to recognize when you are visiting the Site and to keep track of your preferences. Through the use of a cookie, we also may automatically collect information about your online activity on our Site, such as the web pages you visit, the links you click, and the searches you conduct on our site. Cookies are stored in your computer's browser or on your hard disk and can then be retrieved by the website.`}</LegalP>
        <LegalP>{`If you want to delete any cookies that were already sent to your computer or personal device, please refer to your web browser's “Help” facility. In addition, most web browsers can be set to prevent you from receiving new cookies, notify you before accepting cookies or disable cookies altogether. Details about this can normally be found in the “Help” facility provided with your browser. Please note that if you disable cookies you may not be able to take advantage of some of the Website's interactive functionality.`}</LegalP>
        <LegalP>
          {`The Website may also use Google Analytics, a web analytics tool that helps website owners understand how visitors engage with their website. We can view a variety of reports about how visitors interact with our Site so we can improve it. Google Analytics collects information anonymously, uses cookies and IP addresses, and reports website trends without identifying individual visitors. For more information related to Google Analytics, click here `}
          <LegalA href="https://www.google.com/analytics/learn/privacy.html">
            https://www.google.com/analytics/learn/privacy.html
          </LegalA>
          {`. You can opt-out of Google Analytics by installing the Google Analytics Opt-out Browser Add-On. For more information about and to install Google Analytics Opt-out Browser Add-on, click here: `}
          <LegalA href="https://tools.google.com/dlpage/gaoptout?hl=en">
            https://tools.google.com/dlpage/gaoptout?hl=en
          </LegalA>
          {`.`}
        </LegalP>
      </LegalSection>

      <LegalSection heading="Other Third Party Services">
        <LegalP>{`The Website is enhanced by other third-party services to understand our users in order to help us provide a better browsing experience.`}</LegalP>
      </LegalSection>

      <LegalSection heading="Disclosure of Personal Information to Non-Affiliated Third Parties">
        <LegalP>{`We will not sell, rent or market Personal Information collected on this Site to non-affiliated third parties for their marketing purposes, unless we have your consent. However, we may disclose aggregated statistics about visitors to the Site, along with anonymous information concerning individual users of the Site. We may combine anonymous information and/or aggregate information we collect with additional anonymous and/or aggregate information collected from other sources. We may share anonymous information (including aggregate information) we collect regarding our users with third parties (such as advisors, and/or consultants) for various business purposes including conducting general business analysis, and developing website content and services.`}</LegalP>
      </LegalSection>

      <LegalSection heading="Retention of Personal Information">
        <LegalP>{`Personal Information is retained to deliver our services, to otherwise fulfill identified or apparent purposes, to fulfill regulatory and compliance requirements, and for recordkeeping. At some point BitOoda may elect to destroy, erase or anonymize your Personal Information. Once anonymized, BitOoda undertakes not to re-identify the information. You have the right to have your Personal Information removed from the Website. You are also able to edit your own account on the Website. If you want your Personal Information deleted from the Website and/or BitOoda's records, please e-mail BitOoda at info@bitooda.io.`}</LegalP>
      </LegalSection>

      <LegalSection heading="Your Privacy Choices – Limiting Information Sharing/Accessing Your Information">
        <LegalP>{`You have the right to access the Personal Information that we hold about you, which includes the right to amend or correct that information, as appropriate, and to receive an account of how it has been used and a list of the organizations to whom it has been disclosed. In some circumstances, you may have the right to object to BitOoda's use of that Personal Information. If you wish to update, amend, or change your Personal Information, please contact us at info@bitooda.io or make edits directly to your account. You also have the right to request a copy of the Personal Information you have provided to BitOoda by writing to 1 Home Place, Greenwich, CT 06830 or contacting BitOoda at info@bitooda.io.`}</LegalP>
        <LegalP>{`To protect the confidentiality of your information and respect your wishes for how it is used, BitOoda offers “opt out” alternatives. If you have consented to the sharing of your Personal Information at any point, you may instruct us not to share Personal Information about you in the future. As noted above, you may also opt-out of receiving future electronic communications from us at any time. You may make your privacy choice at any time and it will remain in effect until you change it.`}</LegalP>
        <LegalP>{`If you would like to check, change, or confirm your privacy choices please contact us at: info@bitooda.io.`}</LegalP>
      </LegalSection>

      <LegalSection heading="Protection and Security of Information">
        <LegalP>{`BitOoda maintains reasonable standards of confidentiality and security for the Website and the Personal Information collected from the Website. Physical, technical, electronic and managerial procedures have been employed to safeguard the security and integrity of Personal Information collected through the Website. The Personal Information you provide is secured using industry standard security technology. BitOoda also restricts its own employees' access to Personal Information. However, it is possible that someone may intercept or access communications, transmissions and/or Personal Information. You must also seek to protect against unauthorized access to any passwords and/or accounts that you use in connection with the Website, and you should remember to log off of the Website once you have completed your activities on the Website or if you have decided to step away from your computer.`}</LegalP>
        <LegalP>{`In the event that BitOoda determines that there has been a security breach that results in the unauthorized disclosure of Personal Information to a third party, BitOoda will promptly notify consumers whose Personal Information it reasonably believes has been compromised by posting information on the Website and, if email contact is possible, then also by sending an email notification with respect to the situation.`}</LegalP>
        <LegalP>{`You acknowledge that the security of online transactions you conduct using the Website cannot be guaranteed. To the fullest extent permitted by law, BitOoda shall not accept responsibility for misuse or loss of, or unauthorized access to, your Personal Information.`}</LegalP>
      </LegalSection>

      <LegalSection heading="Links to Other Website and Services">
        <LegalP>{`From time to time, the BitOoda Website may contain links to other websites or social media features (collectively, “other websites”) that are not controlled and/or maintained by BitOoda. Please be aware that these other websites may have different privacy policies which may subject you to different privacy practices. Please review the privacy policies of such other websites for information concerning what information is collected on such websites and how it is used. BitOoda is not responsible for the contents or privacy practices of any linked site or any link on a linked site.`}</LegalP>
      </LegalSection>

      <LegalSection heading="Governing Law">
        <LegalP>{`This Privacy Policy shall be governed by the laws of the State of New York of the United States of America, without regard to its conflict of law provisions.`}</LegalP>
      </LegalSection>

      <LegalSection heading="Contact Us">
        <LegalP>{`If you have any questions or complaints concerning this Privacy Policy or our handling of your Personal Information you may contact us at 55 Arch Street, Greenwich, CT 06830 or by e-mail at info@bitooda.io.`}</LegalP>
      </LegalSection>

      <LegalContact />
    </LegalPage>
  );
}
