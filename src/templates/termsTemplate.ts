import { FormData } from "../types";
import { format } from "date-fns";

export function generateTermsAndConditions(formData: FormData): string {
  const effectiveDate = format(new Date(), "MMMM d, yyyy");

  let terms = `# Terms and Conditions for ${formData.companyName}

**Effective Date:** ${effectiveDate}

**Last Updated:** ${effectiveDate}

---

## 1. Agreement to Terms

By accessing or using ${
    formData.companyName
  } ("Service", "we", "us", or "our") through our ${getPlatformText(
    formData
  )}, you agree to be bound by these Terms and Conditions. If you disagree with any part of these terms, you may not access the Service.

## 2. Description of Service

${formData.companyName} provides ${getPlatformText(
    formData
  )} that allows users to access and use our services. We reserve the right to modify, suspend, or discontinue any part of the Service at any time.

## 3. User Accounts

${generateAccountSection(formData)}

## 4. Acceptable Use

### You agree NOT to:

- Use the Service for any illegal purpose or in violation of any laws
- Violate or infringe upon the rights of others
- Transmit any harmful, offensive, or objectionable content
- Attempt to gain unauthorized access to the Service or related systems
- Interfere with or disrupt the Service or servers
- Use automated systems (bots, scrapers) without permission
- Impersonate any person or entity
- Collect or harvest information about other users
- Use the Service to spam, phish, or engage in fraudulent activity

### Consequences of Violation

We reserve the right to suspend or terminate your account if you violate these terms.

## 5. Intellectual Property

### Our Rights

All content, features, and functionality of the Service, including but not limited to text, graphics, logos, icons, images, audio clips, digital downloads, and software, are the exclusive property of ${
    formData.companyName
  } or its licensors and are protected by copyright, trademark, and other intellectual property laws.

### Limited License

We grant you a limited, non-exclusive, non-transferable, revocable license to access and use the Service for personal, non-commercial purposes, subject to these Terms.

### User-Generated Content

${generateUserContentSection()}

## 6. Payment Terms

${generatePaymentSection(formData)}

## 7. Disclaimers

### "AS IS" Basis

THE SERVICE IS PROVIDED ON AN "AS IS" AND "AS AVAILABLE" BASIS WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, NON-INFRINGEMENT, OR COURSE OF PERFORMANCE.

### No Guarantee

We do not guarantee that:
- The Service will be uninterrupted, timely, secure, or error-free
- The results obtained from using the Service will be accurate or reliable
- Any errors in the Service will be corrected
- The Service will meet your requirements

## 8. Limitation of Liability

TO THE MAXIMUM EXTENT PERMITTED BY LAW, ${formData.companyName.toUpperCase()} SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS OR REVENUES, WHETHER INCURRED DIRECTLY OR INDIRECTLY, OR ANY LOSS OF DATA, USE, GOODWILL, OR OTHER INTANGIBLE LOSSES, RESULTING FROM:

- Your access to or use of (or inability to access or use) the Service
- Any conduct or content of any third party on the Service
- Any content obtained from the Service
- Unauthorized access, use, or alteration of your transmissions or content

## 9. Indemnification

You agree to indemnify, defend, and hold harmless ${
    formData.companyName
  }, its officers, directors, employees, and agents from and against any claims, liabilities, damages, losses, and expenses, including reasonable attorneys' fees, arising out of or in any way connected with:

- Your access to or use of the Service
- Your violation of these Terms
- Your violation of any rights of another person or entity
- Your User Content (if applicable)

## 10. Dispute Resolution

### Governing Law

These Terms shall be governed by and construed in accordance with the laws of the jurisdiction in which ${
    formData.companyName
  } operates, without regard to its conflict of law provisions.

### Arbitration

Any disputes arising out of or relating to these Terms or the Service shall be resolved through binding arbitration, except that either party may seek injunctive or other equitable relief in court.

### Class Action Waiver

You agree to resolve disputes with us on an individual basis and waive your right to participate in class actions or class-wide arbitration.

## 11. Modifications to Terms

We reserve the right to modify or replace these Terms at any time at our sole discretion. We will provide notice of material changes by:

- Posting the updated Terms on our ${getPlatformText(formData)}
- Updating the "Last Updated" date
- Sending an email to registered users (if applicable)

Your continued use of the Service after any changes constitutes acceptance of the new Terms.

## 12. Termination

### Your Rights

You may terminate your account and stop using the Service at any time.

### Our Rights

We may terminate or suspend your account and access to the Service immediately, without prior notice or liability, for any reason, including:

- Violation of these Terms
- Fraudulent, abusive, or illegal activity
- Extended periods of inactivity
- Business or regulatory reasons

### Effect of Termination

Upon termination, your right to use the Service will cease immediately. Sections of these Terms that by their nature should survive termination shall survive, including ownership provisions, warranty disclaimers, indemnity, and limitations of liability.

## 13. Severability

If any provision of these Terms is held to be unenforceable or invalid, such provision will be changed and interpreted to accomplish the objectives of such provision to the greatest extent possible under applicable law, and the remaining provisions will continue in full force and effect.

## 14. Entire Agreement

These Terms, together with our Privacy Policy and any other legal notices published by us on the Service, constitute the entire agreement between you and ${
    formData.companyName
  } concerning the Service.

## 15. Waiver

No waiver of any term of these Terms shall be deemed a further or continuing waiver of such term or any other term, and our failure to assert any right or provision under these Terms shall not constitute a waiver of such right or provision.

## 16. Contact Information

If you have any questions about these Terms and Conditions, please contact us:

- **Email:** ${formData.contactEmail}
- **Website:** ${formData.websiteUrl}

---

*These Terms and Conditions were generated using a free policy generator and should be reviewed by a legal professional for your specific circumstances.*
`;

  return terms;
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

function generateAccountSection(formData: FormData): string {
  return `### Account Creation

${
  formData.dataCollected.includes("email")
    ? "To access certain features of the Service, you may be required to create an account. When creating an account, you must provide accurate, complete, and current information."
    : "Our Service may require you to register for an account to access certain features."
}

### Account Security

You are responsible for:
- Maintaining the confidentiality of your account credentials
- All activities that occur under your account
- Notifying us immediately of any unauthorized access or security breach

### Account Termination

You may delete your account at any time by contacting us at ${
    formData.contactEmail
  }. We may suspend or terminate your account if you violate these Terms.`;
}

function generateUserContentSection(): string {
  return `If you submit, upload, or post any content to the Service ("User Content"), you:

- Retain ownership of your User Content
- Grant us a worldwide, non-exclusive, royalty-free license to use, reproduce, modify, adapt, publish, and display your User Content in connection with operating and providing the Service
- Represent and warrant that you own or have the necessary rights to your User Content
- Acknowledge that we may remove any User Content that violates these Terms or is otherwise objectionable`;
}

function generatePaymentSection(formData: FormData): string {
  const hasPayment =
    formData.dataCollected.includes("payment") ||
    formData.dataUsagePurposes.includes("payment-processing");

  if (!hasPayment) {
    return "Our Service is currently provided free of charge. We reserve the right to introduce paid features in the future with advance notice.";
  }

  return `### Pricing

${
  formData.thirdPartyServices.some(
    (s) => s.includes("stripe") || s.includes("paypal")
  )
    ? "Fees for paid features are processed through our third-party payment processors as described in our Privacy Policy."
    : "Fees for paid features will be clearly displayed before purchase."
}

### Billing

- All fees are in U.S. Dollars (USD) unless otherwise stated
- You authorize us to charge your payment method for all fees incurred
- Prices are subject to change with advance notice

### Refunds

${generateRefundPolicy()}

### Free Trials

If we offer a free trial, we will clearly disclose the trial duration and any charges that will apply after the trial ends.

### Payment Processing

We use secure third-party payment processors to handle your payment information. We do not store your complete credit card information on our servers.`;
}

function generateRefundPolicy(): string {
  return `Our refund policy depends on the nature of the service:
- One-time purchases may be eligible for refund within 30 days
- Subscription fees are generally non-refundable, except as required by law
- Contact us for refund requests`;
}
