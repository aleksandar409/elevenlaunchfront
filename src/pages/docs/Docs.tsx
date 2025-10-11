import { useParams } from "react-router-dom";
import { Card, CardContent } from "../../components/ui/card";
import { Header } from "../../components/Header";
// import { Footer } from "../../components/Footer";

interface DocData {
  title: string;
  lastUpdated: string;
  introduction: string[];
  sections: Array<{
    title: string;
    points?: string[];
  }>;
  contact: string;
}

export const Docs = (): JSX.Element => {
  // const location = useLocation();
  // const id = location.pathname.split("docs/")[1];
  const { id } = useParams();

  const privacyPolicyData: DocData = {
    title: "Privacy Policy",
    lastUpdated: "Last Updated: 20 April 2025",
    introduction: [
      'This Privacy Notice outlines how launcheleven.com ("LaunchEleven", "we", "our", or "us") collects, uses, and protects your personal data when you use our services, including our website and platform (collectively, the "Platform").',
      "By using the Platform, you agree to the terms of this Privacy Notice. If you do not agree, please do not access or use our services.",
    ],
    sections: [
      {
        title: "1. Personal Data We Collect",
        points: [
          "Wallet and Transaction Data: Public wallet addresses and transaction activity.",
          "Usage Information: IP addresses, browser type, operating system, and activity logs.",
          "Identification Data (Utility Tokens Only): Personal data voluntarily submitted for verification purposes, such as ID and contact info.",
        ],
      },
      {
        title: "2. Use of Data We use collected data to:",
        points: [
          "Operate and improve the Platform.",
          "Prevent fraud and malicious activity.",
          "Comply with legal requirements.",
          "Support identity verification for Utility Tokens.",
        ],
      },
      {
        title:
          "3. Cookies & Tracking We use cookies and similar technologies to understand usage patterns and enhance user experience.\nYou can control cookies through browser settings.",
        points: [],
      },
      {
        title: "4. Data Sharing We may share personal data:",
        points: [
          "With service providers under confidentiality agreements.",
          "When legally required.",
          "During business transfers.",
        ],
      },
      {
        title:
          "5. Blockchain Disclosure Please note: Blockchain transactions are immutable and publicly visible. We cannot delete or modify on-chain data.",
      },
      {
        title:
          "6. Data Retention We retain data as long as necessary for the purposes above, or as required by law.",
      },
      {
        title:
          "7. Your Rights Depending on your jurisdiction, you may have rights to access, correct, delete, or restrict your data. Contact us to exercise these rights.",
      },
      {
        title:
          "8. Children's Privacy LaunchEleven is not directed to individuals under 18. We do not knowingly collect data from minors.",
      },
      {
        title:
          "9. Updates to This Notice We may revise this Privacy Notice occasionally. Continued use of the Platform constitutes acceptance of any changes.",
      },
    ],
    contact:
      "Contact Us: For any privacy-related inquiries, please contact: support@launcheleven.com",
  };

  const tosData: DocData = {
    title: "Terms of Service",
    lastUpdated: "Last Updated: 20 April 2025",
    introduction: [
      'Welcome to launcheleven.com ("LaunchEleven", "we", "our"). These Terms of Service ("Terms") govern your use of our website and platform (the "Platform").\nBy using our Platform, you agree to these Terms.',
    ],
    sections: [
      {
        title: "1. Eligibility You must be at least 18 years old to use LaunchEleven. By using the Platform, you affirm you meet this requirement.",
        points: [],
      },
      {
        title: "2. Platform Purpose LaunchEleven is a decentralized launchpad platform enabling users to create, discover, and trade tokens, including meme and utility tokens.",
        points: [],
      },
      {
        title: "3. Wallet & Internal Accounts You may use a third-party crypto wallet or create an internal wallet. You are responsible for securing access to your wallet and any activity through it.",
        points: [],
      },
      {
        title: "4. Utility Token Requirements Creating utility tokens requires identity verification and approval. You must provide accurate and lawful information.",
        points: [],
      },
      {
        title: "5. Conduct & Restrictions You agree not to:",
        points: [
          "Violate any laws.",
          "Engage in market manipulation or abuse.",
          "Impersonate others or submit fraudulent information.",
          "Interfere with the security or integrity of the Platform.",
        ],
      },
      {
        title: "6. Ownership and IP All content, branding, and trademarks on the Platform belong to LaunchEleven or its licensors. You may not reproduce or use without permission.",
        points: [],
      },
      {
        title: "7. Disclaimer of Warranties The Platform is provided “as is” without warranties of any kind. We do not guarantee uninterrupted or error-free operation.",
        points: [],
      },
      {
        title: "8. Limitation of Liability To the maximum extent allowed by law, LaunchEleven is not liable for indirect, incidental, or consequential damages, including lost profits or data.",
        points: [],
      },
      {
        title: "9. Termination We reserve the right to suspend or terminate access for violation of these Terms or applicable laws.",
        points: [],
      },
      {
        title: "10. Changes to Terms We may modify these Terms from time to time. Your continued use of the Platform after changes means you accept them.",
        points: [],
      },
    ],
    contact: "Contact Us: Questions about these Terms? Email: support@launcheleven.com",
  };

  const feesData: DocData = {
    title: "Fees Policy",
    lastUpdated: "Last Updated: 20 April 2025",
    introduction: [
      "launcheleven.com provides a decentralized token launch and trading platform. In order to maintain platform operations and incentivize long-term sustainability, we apply the following fee structure.",
    ],
    sections: [
      {
        title: "1. Trade Fees A small percentage fee is applied to each token trade conducted via the LaunchEleven Platform. This fee supports platform development, maintenance, and ecosystem growth.",
        points: [],
      },
      {
        title: "2. Token Creation Fee To create a token on LaunchEleven, a fixed fee is charged in SOL (Solana). This fee helps cover network transaction costs and verification procedures.",
        points: [],
      },
      {
        title: "3. Fee Visibility",
        points: [
          "Fees are transparently shown at the point of interaction within the platform.",
          "The specific percentages and amounts are subject to change and are updated directly in the app interface.",
        ],
      },
      {
        title: "4. Refund Policy Fees paid for token creation or trades are non-refundable due to the irreversible nature of blockchain transactions.",
        points: [],
      },
      {
        title: "5. Changes to Fees We may revise our fee model at any time. Updates will be reflected on the Platform and become effective upon publication.",
        points: [],
      },
    ],
    contact: "Questions? Email us at support@launcheleven.com for any clarification on our fees.",
  };

  const riskData: DocData = {
    title: "Risk Disclosure Statement",
    lastUpdated: "Last Updated: 20 April 2025",
    introduction: [
      "This document informs users about the inherent risks associated with using the LaunchEleven platform and participating in token creation, purchase, and trading.",
    ],
    sections: [
      {
        title: "1. No Investment Advice LaunchEleven does not provide investment, legal, tax, or financial advice. All content on the Platform is for informational purposes only and should not be considered professional advice.",
        points: [],
      },
      {
        title: "2. Token Risk Tokens launched or traded on LaunchEleven may have no intrinsic value, utility, or future potential. Users may experience partial or total loss of their funds. Conduct your own due diligence before participating",
        points: [],
      },
      {
        title: "3. Volatility Token prices can be highly volatile. Rapid fluctuations may occur due to speculation, market trends, or external events.",
        points: [],
      },
      {
        title: "4. Regulatory Uncertainty The legal and regulatory environment for digital assets is evolving. Tokens available on LaunchEleven may be subject to future legal restrictions or enforcement actions in your jurisdiction.",
        points: [],
      },
      {
        title: "5. Platform Risk Although we strive for secure and uninterrupted service, bugs, outages, exploits, or vulnerabilities may occur. LaunchEleven is not liable for loss resulting from technical issues.",
        points: [],
      },
      {
        title: "6. User Responsibility Users are solely responsible for the security of their wallets, private keys, and credentials. LaunchEleven cannot recover lost access or reverse transactions.",
        points: [],
      },
      {
        title: "7. No Guarantees LaunchEleven does not guarantee the success, profitability, or legitimacy of any project or token listed on the Platform.",
        points: [],
      },
    ],
    contact:
      "Proceed With Caution By using LaunchEleven, you acknowledge and accept these risks. If you do not understand or are unwilling to accept the risks, do not use the Platform.",
  };

  const getContent = () => {
    switch (id) {
      case "privacy-policy":
        return privacyPolicyData;
      case "terms-of-service":
        return tosData;
      case "fees":
        return feesData;
      case "risk-disclosure-statement":
        return riskData;
      default:
        return privacyPolicyData;
    }
  };

  const data = getContent();

  return (
    <div className="bg-dark-purple flex flex-col justify-center w-full min-h-screen">
      <div className="bg-dark-purple w-full min-h-screen relative">
        {/* Gradient effect */}
        {/* <div className="absolute w-[250px] md:w-[650px] h-[250px] md:h-[650px] bottom-0 left-[13px] md:left-[33px] rounded-[324.87px] blur-[350px] bg-gradient-primary" /> */}
        <div className="fixed w-[250px] md:w-[650px] h-[250px] md:h-[650px] bottom-0 left-[13px] md:left-[33px] rounded-[324.87px] blur-[150px] bg-gradient-primary" />
        {/* Gradient decorations */}
        {/* <div className="absolute bottom-0 left-0 w-[150px] md:w-[450px] h-[150px] md:h-[450px] rounded-[324.87px] rotate-[-6.23deg] blur-[150px] [background:linear-gradient(133deg,rgba(220,0,211,1)_54%,rgba(12,250,245,1)_100%)]" />
        <div className="absolute top-0 right-0 w-[150px] md:w-[450px] h-[150px] md:h-[450px] rounded-[324.87px] rotate-[-6.23deg] blur-[150px] [background:linear-gradient(133deg,rgba(220,0,211,1)_54%,rgba(12,250,245,1)_100%)]" /> */}

        {/* <Header /> */}

        <div className="relative z-10 px-5 md:px-14">
        <Card className="bg-transparent border-none shadow-none">
            <CardContent className="p-0">
              <h1 className="font-bold text-neutral-100 text-[22px] mb-6 font-['Inter',Helvetica]">
                {data.title}
              </h1>

              <div className="font-medium text-neutral-100 text-lg font-['Inter',Helvetica] space-y-6">
                <p>{data.lastUpdated}</p>

                {data.introduction.map((paragraph, index) => (
                  <p key={`intro-${index}`}>{paragraph}</p>
                ))}

                {data.sections.map((section, sectionIndex) => (
                  <div key={`section-${sectionIndex}`} className="space-y-2">
                    <p>{section.title}</p>
                    {section.points && (
                      <ul className="space-y-1">
                        {section.points.map((point, pointIndex) => (
                          <li
                            key={`point-${sectionIndex}-${pointIndex}`}
                            className="flex"
                          >
                            <span className="mr-2">·</span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}

                <p>{data.contact}</p>
              </div>
            </CardContent>
          </Card>
        </div>

      </div>
      {/* <Footer /> */}
    </div>
  );
};
