import { FormData } from "../types";
import { getServiceTemplate } from "./serviceTemplates";
import { format } from "date-fns";

export function generatePrivacyPolicy(formData: FormData): string {
  const effectiveDate = format(new Date(), "MMMM d, yyyy");

  let policy = `# Privacy Policy for ${formData.companyName}

**Effective Date:** ${effectiveDate}

**Last Updated:** ${effectiveDate}

---

## 1. Introduction

Welcome to ${
    formData.companyName
  }. We respect your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our ${getPlatformText(
    formData
  )}.

Please read this Privacy Policy carefully. By using our services, you agree to the collection and use of information in accordance with this policy.

## 2. Information We Collect

We collect several types of information from and about users of our service:

${generateDataCollectionSection(formData)}

## 3. How We Use Your Information

We use the information we collect for the following purposes:

${generateDataUsageSection(formData)}

## 4. Third-Party Services

We may use third-party service providers to help us operate our service. These third parties have access to your personal information only to perform specific tasks on our behalf and are obligated not to disclose or use it for any other purpose.

${generateThirdPartySection(formData)}

## 5. Data Retention

We retain your personal information only for as long as necessary to fulfill the purposes outlined in this Privacy Policy, unless a longer retention period is required or permitted by law.

## 6. Data Security

We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet or electronic storage is 100% secure.

${generateGDPRSection(formData)}

${generateCCPASection(formData)}

${generateCalOPPASection(formData)}

## ${getNextSectionNumber(formData)}. Children's Privacy

Our service is not intended for children under the age of 13. We do not knowingly collect personal information from children under 13. If you are a parent or guardian and believe your child has provided us with personal information, please contact us.

## ${getNextSectionNumber(formData)}. International Data Transfers

Your information may be transferred to and maintained on computers located outside of your state, province, country, or other governmental jurisdiction where data protection laws may differ. We ensure appropriate safeguards are in place for such transfers.

## ${getNextSectionNumber(formData)}. Changes to This Privacy Policy

We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last Updated" date. You are advised to review this Privacy Policy periodically for any changes.

## ${getNextSectionNumber(formData)}. Contact Us

If you have any questions about this Privacy Policy or our data practices, please contact us:

- **Email:** ${formData.contactEmail}
- **Website:** ${formData.websiteUrl}

---

*This Privacy Policy was generated using a free policy generator and should be reviewed by a legal professional for your specific circumstances.*
`;

  return policy;
}

function getPlatformText(formData: FormData): string {
  const platforms = formData.platforms;
  if (platforms.length === 0) return "service";

  const platformNames = platforms.map((p) => {
    switch (p) {
      case "website":
        return "website";
      case "ios-app":
        return "iOS application";
      case "android-app":
        return "Android application";
      case "desktop-app":
        return "desktop application";
      case "browser-extension":
        return "browser extension";
      default:
        return "service";
    }
  });

  if (platformNames.length === 1) return platformNames[0];
  if (platformNames.length === 2)
    return `${platformNames[0]} and ${platformNames[1]}`;

  const last = platformNames.pop();
  return `${platformNames.join(", ")}, and ${last}`;
}

function generateDataCollectionSection(formData: FormData): string {
  if (formData.dataCollected.length === 0) {
    return "- We currently do not collect any personal information from our users.";
  }

  const dataTypeDescriptions: { [key: string]: string } = {
    name: "**Personal Identification Information:** Name, username, or similar identifiers.",
    email:
      "**Email Address:** Used for account creation, communication, and service notifications.",
    phone:
      "**Phone Number:** Used for account verification, support, and optional communications.",
    address:
      "**Physical Address:** Including street address, city, state, postal code, and country.",
    payment:
      "**Payment Information:** Credit card numbers, billing address, and transaction details (processed securely through third-party payment processors).",
    location:
      "**Location Data:** Precise geographic location through GPS, Wi-Fi, or IP address.",
    "device-info":
      "**Device Information:** Device type, operating system, browser type, screen resolution, and device identifiers.",
    "usage-data":
      "**Usage Data:** Pages visited, features used, time spent on pages, click patterns, and interaction data.",
    cookies:
      "**Cookies and Tracking Technologies:** We use cookies, web beacons, and similar technologies to track activity and store certain information.",
  };

  return formData.dataCollected
    .map((type) => dataTypeDescriptions[type] || "")
    .filter((desc) => desc)
    .map((desc) => `- ${desc}`)
    .join("\n\n");
}

function generateDataUsageSection(formData: FormData): string {
  const purposeDescriptions: { [key: string]: string } = {
    "service-provision":
      "- **To Provide and Maintain Our Service:** Processing your requests, managing your account, and delivering core functionality.",
    analytics:
      "- **Analytics and Improvement:** Understanding how users interact with our service to improve functionality and user experience.",
    marketing:
      "- **Marketing and Promotional Communications:** Sending newsletters, promotional materials, and other marketing communications (you can opt-out at any time).",
    communication:
      "- **Communication:** Responding to your inquiries, providing customer support, and sending important service updates.",
    personalization:
      "- **Personalization:** Customizing your experience based on your preferences and usage patterns.",
    security:
      "- **Security and Fraud Prevention:** Detecting, preventing, and addressing fraud, security issues, and technical problems.",
    "legal-compliance":
      "- **Legal Compliance:** Complying with applicable laws, regulations, legal processes, or enforceable governmental requests.",
    "payment-processing":
      "- **Payment Processing:** Processing payments, preventing fraud, and maintaining transaction records.",
  };

  if (formData.dataUsagePurposes.length === 0) {
    return "- We use information to provide, maintain, and improve our services.\n- We use information to communicate with you about our services.";
  }

  return formData.dataUsagePurposes
    .map((purpose) => purposeDescriptions[purpose] || "")
    .filter((desc) => desc)
    .join("\n\n");
}

function generateThirdPartySection(formData: FormData): string {
  if (formData.thirdPartyServices.length === 0) {
    return "We currently do not use any third-party service providers that have access to your personal information.";
  }

  let section =
    "The following third-party services may collect and process your information:\n\n";

  formData.thirdPartyServices.forEach((serviceId) => {
    const template = getServiceTemplate(serviceId);
    if (template) {
      section += `### ${template.name}\n\n`;
      section += `**Provider:** ${template.provider}\n\n`;
      section += `**Purpose:** ${template.purpose}\n\n`;
      section += `**Data Collected:** ${template.dataCollected.join(", ")}\n\n`;
      section += `**Privacy Policy:** [${template.name} Privacy Policy](${template.privacyPolicyUrl})\n\n`;
      if (template.optOutUrl) {
        section += `**Opt-Out:** [Opt out of ${template.name}](${template.optOutUrl})\n\n`;
      }
      section += "---\n\n";
    }
  });

  return section;
}

function generateGDPRSection(formData: FormData): string {
  if (!formData.complianceFrameworks.includes("gdpr")) {
    return "";
  }

  return `## 7. Your Rights Under GDPR (European Users)

If you are located in the European Economic Area (EEA), you have certain data protection rights under the General Data Protection Regulation (GDPR):

### Right of Access
You have the right to request a copy of the personal information we hold about you.

### Right to Rectification
You have the right to request correction of inaccurate or incomplete personal information.

### Right to Erasure (Right to be Forgotten)
You have the right to request deletion of your personal information under certain circumstances.

### Right to Restrict Processing
You have the right to request restriction of processing of your personal information under certain circumstances.

### Right to Data Portability
You have the right to receive your personal information in a structured, commonly used, and machine-readable format.

### Right to Object
You have the right to object to processing of your personal information based on legitimate interests or for direct marketing purposes.

### Right to Withdraw Consent
If we rely on consent to process your personal information, you have the right to withdraw consent at any time.

### Right to Lodge a Complaint
You have the right to lodge a complaint with a supervisory authority in your country.

### Legal Basis for Processing

We process your personal information based on the following legal grounds:

- **Consent:** You have given explicit consent for processing your personal information for specific purposes.
- **Contract:** Processing is necessary for the performance of a contract with you.
- **Legal Obligation:** Processing is necessary for compliance with legal obligations.
- **Legitimate Interests:** Processing is necessary for our legitimate interests, except where overridden by your data protection interests or fundamental rights and freedoms.

To exercise any of these rights, please contact us at ${formData.contactEmail}.`;
}

function generateCCPASection(formData: FormData): string {
  if (!formData.complianceFrameworks.includes("ccpa")) {
    return "";
  }

  const sectionNumber = formData.complianceFrameworks.includes("gdpr")
    ? "8"
    : "7";

  return `## ${sectionNumber}. Your Rights Under CCPA (California Residents)

If you are a California resident, you have specific rights under the California Consumer Privacy Act (CCPA) and California Privacy Rights Act (CPRA):

### Right to Know
You have the right to request information about the personal information we have collected about you in the past 12 months, including:
- Categories of personal information collected
- Categories of sources from which personal information was collected
- Business or commercial purpose for collecting or selling personal information
- Categories of third parties with whom we share personal information
- Specific pieces of personal information we have collected about you

### Right to Delete
You have the right to request deletion of your personal information, subject to certain exceptions.

### Right to Correct
You have the right to request correction of inaccurate personal information.

### Right to Opt-Out of Sale/Sharing
You have the right to opt-out of the sale or sharing of your personal information. We do not sell your personal information.

### Right to Limit Use of Sensitive Personal Information
You have the right to limit the use and disclosure of sensitive personal information.

### Right to Non-Discrimination
You have the right not to receive discriminatory treatment for exercising your CCPA privacy rights.

### Authorized Agents
You may designate an authorized agent to make requests on your behalf. We may require verification of the agent's authority.

### How to Exercise Your Rights
To exercise your rights under CCPA, please contact us at ${formData.contactEmail}. We will verify your identity before processing your request.

### Response Timing
We will respond to verifiable consumer requests within 45 days. If we need more time, we will inform you of the reason and extension period.`;
}

function generateCalOPPASection(formData: FormData): string {
  if (!formData.complianceFrameworks.includes("caloppa")) {
    return "";
  }

  let sectionNumber = "7";
  if (formData.complianceFrameworks.includes("gdpr")) sectionNumber = "8";
  if (formData.complianceFrameworks.includes("ccpa")) {
    sectionNumber = formData.complianceFrameworks.includes("gdpr") ? "9" : "8";
  }

  return `## ${sectionNumber}. CalOPPA Compliance

In accordance with the California Online Privacy Protection Act (CalOPPA), we disclose the following:

### Conspicuous Posting
This Privacy Policy is conspicuously posted on our website/application.

### Policy Updates
We will notify users of material changes to this Privacy Policy by updating the "Last Updated" date and posting the revised policy on our website/application. Users are encouraged to review this policy periodically.

### Do Not Track Signals
We do not currently respond to "Do Not Track" (DNT) signals from web browsers. However, you can control cookies through your browser settings.

### Third-Party Behavioral Tracking
Third parties may collect personally identifiable information about your online activities over time and across different websites when you use our service, as described in the "Third-Party Services" section above.`;
}

function getNextSectionNumber(formData: FormData): string {
  let base = 7;
  if (formData.complianceFrameworks.includes("gdpr")) base++;
  if (formData.complianceFrameworks.includes("ccpa")) base++;
  if (formData.complianceFrameworks.includes("caloppa")) base++;
  return base.toString();
}

