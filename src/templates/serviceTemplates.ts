export interface ServiceTemplate {
  id: string;
  name: string;
  provider: string;
  dataCollected: string[];
  purpose: string;
  privacyPolicyUrl: string;
  optOutUrl?: string;
}

export const SERVICE_TEMPLATES: { [key: string]: ServiceTemplate } = {
  "google-analytics": {
    id: "google-analytics",
    name: "Google Analytics",
    provider: "Google LLC",
    dataCollected: [
      "IP address (anonymized)",
      "Browser type",
      "Operating system",
      "Pages visited",
      "Time spent on pages",
      "Device information",
    ],
    purpose:
      "We use Google Analytics to understand how users interact with our service, improve user experience, and optimize our services.",
    privacyPolicyUrl: "https://policies.google.com/privacy",
    optOutUrl: "https://tools.google.com/dlpage/gaoptout",
  },
  "firebase-analytics": {
    id: "firebase-analytics",
    name: "Firebase Analytics",
    provider: "Google LLC",
    dataCollected: [
      "Device identifiers",
      "App usage data",
      "Device model",
      "Operating system",
      "Location data",
    ],
    purpose:
      "We use Firebase Analytics to analyze app usage patterns and improve app functionality.",
    privacyPolicyUrl: "https://firebase.google.com/support/privacy",
  },
  mixpanel: {
    id: "mixpanel",
    name: "Mixpanel",
    provider: "Mixpanel, Inc.",
    dataCollected: [
      "User interactions",
      "Device information",
      "IP address",
      "Browser information",
    ],
    purpose:
      "We use Mixpanel to analyze user behavior and improve our product.",
    privacyPolicyUrl: "https://mixpanel.com/legal/privacy-policy",
  },
  stripe: {
    id: "stripe",
    name: "Stripe",
    provider: "Stripe, Inc.",
    dataCollected: [
      "Payment card information",
      "Billing address",
      "Transaction details",
    ],
    purpose:
      "We use Stripe to process payments securely. Stripe collects and processes your payment information.",
    privacyPolicyUrl: "https://stripe.com/privacy",
  },
  paypal: {
    id: "paypal",
    name: "PayPal",
    provider: "PayPal Holdings, Inc.",
    dataCollected: [
      "PayPal account information",
      "Transaction details",
      "Billing information",
    ],
    purpose:
      "We use PayPal to process payments. PayPal handles your payment information according to their privacy policy.",
    privacyPolicyUrl: "https://www.paypal.com/privacy",
  },
  "facebook-pixel": {
    id: "facebook-pixel",
    name: "Facebook Pixel",
    provider: "Meta Platforms, Inc.",
    dataCollected: [
      "Browsing behavior",
      "Device information",
      "IP address",
      "Cookies",
    ],
    purpose:
      "We use Facebook Pixel to measure advertising effectiveness and deliver targeted advertisements.",
    privacyPolicyUrl: "https://www.facebook.com/privacy/policy/",
    optOutUrl: "https://www.facebook.com/settings?tab=ads",
  },
  "google-adsense": {
    id: "google-adsense",
    name: "Google AdSense",
    provider: "Google LLC",
    dataCollected: [
      "Cookies",
      "IP address",
      "Browsing behavior",
      "Device information",
    ],
    purpose:
      "We use Google AdSense to display advertisements. Google uses cookies to serve ads based on your prior visits.",
    privacyPolicyUrl: "https://policies.google.com/privacy",
    optOutUrl: "https://adssettings.google.com/",
  },
  amplitude: {
    id: "amplitude",
    name: "Amplitude",
    provider: "Amplitude, Inc.",
    dataCollected: [
      "User interactions",
      "Device information",
      "Session data",
      "User properties",
    ],
    purpose:
      "We use Amplitude to analyze user behavior patterns and improve our product experience.",
    privacyPolicyUrl: "https://amplitude.com/privacy",
  },
  heap: {
    id: "heap",
    name: "Heap Analytics",
    provider: "Heap, Inc.",
    dataCollected: [
      "User interactions",
      "Page views",
      "Device information",
      "Session replays",
    ],
    purpose:
      "We use Heap to automatically capture user interactions and analyze product usage.",
    privacyPolicyUrl: "https://heap.io/privacy",
  },
  hotjar: {
    id: "hotjar",
    name: "Hotjar",
    provider: "Hotjar Ltd.",
    dataCollected: [
      "Mouse movements",
      "Clicks",
      "Scroll behavior",
      "Device information",
      "IP address",
    ],
    purpose:
      "We use Hotjar to understand user behavior through heatmaps and session recordings.",
    privacyPolicyUrl: "https://www.hotjar.com/legal/policies/privacy/",
    optOutUrl: "https://www.hotjar.com/policies/do-not-track/",
  },
  segment: {
    id: "segment",
    name: "Segment",
    provider: "Segment.io, Inc.",
    dataCollected: [
      "User identifiers",
      "Event data",
      "Device information",
      "IP address",
    ],
    purpose:
      "We use Segment as a data infrastructure tool to collect and route analytics data to other services.",
    privacyPolicyUrl: "https://segment.com/legal/privacy/",
  },
  "google-admob": {
    id: "google-admob",
    name: "Google AdMob",
    provider: "Google LLC",
    dataCollected: [
      "Device identifiers",
      "IP address",
      "App usage data",
      "Ad interaction data",
    ],
    purpose:
      "We use Google AdMob to display advertisements in our mobile application.",
    privacyPolicyUrl: "https://policies.google.com/privacy",
    optOutUrl: "https://adssettings.google.com/",
  },
  square: {
    id: "square",
    name: "Square",
    provider: "Square, Inc.",
    dataCollected: [
      "Payment card information",
      "Billing details",
      "Transaction history",
    ],
    purpose: "We use Square to process payments securely.",
    privacyPolicyUrl: "https://squareup.com/privacy",
  },
  braintree: {
    id: "braintree",
    name: "Braintree",
    provider: "PayPal Holdings, Inc.",
    dataCollected: [
      "Payment information",
      "Billing address",
      "Transaction details",
    ],
    purpose:
      "We use Braintree (a PayPal service) to process payments securely.",
    privacyPolicyUrl:
      "https://www.braintreepayments.com/legal/braintree-privacy-policy",
  },
  "google-signin": {
    id: "google-signin",
    name: "Google Sign-In",
    provider: "Google LLC",
    dataCollected: [
      "Name",
      "Email address",
      "Profile picture",
      "Google account ID",
    ],
    purpose:
      "We use Google Sign-In to allow you to authenticate using your Google account.",
    privacyPolicyUrl: "https://policies.google.com/privacy",
  },
  "facebook-login": {
    id: "facebook-login",
    name: "Facebook Login",
    provider: "Meta Platforms, Inc.",
    dataCollected: [
      "Name",
      "Email address",
      "Profile picture",
      "Facebook user ID",
    ],
    purpose:
      "We use Facebook Login to allow you to authenticate using your Facebook account.",
    privacyPolicyUrl: "https://www.facebook.com/privacy/policy/",
  },
  aws: {
    id: "aws",
    name: "Amazon Web Services (AWS)",
    provider: "Amazon Web Services, Inc.",
    dataCollected: [
      "Server logs",
      "IP addresses",
      "User data stored on our servers",
    ],
    purpose:
      "We use AWS to host our application and store data securely in the cloud.",
    privacyPolicyUrl: "https://aws.amazon.com/privacy/",
  },
  "google-cloud": {
    id: "google-cloud",
    name: "Google Cloud Platform",
    provider: "Google LLC",
    dataCollected: [
      "Server logs",
      "IP addresses",
      "User data stored on our servers",
    ],
    purpose:
      "We use Google Cloud Platform to host our application and store data securely.",
    privacyPolicyUrl: "https://cloud.google.com/terms/cloud-privacy-notice",
  },
  firebase: {
    id: "firebase",
    name: "Firebase",
    provider: "Google LLC",
    dataCollected: [
      "Device identifiers",
      "App usage data",
      "Crash reports",
      "User authentication data",
    ],
    purpose:
      "We use Firebase for authentication, database, analytics, and crash reporting.",
    privacyPolicyUrl: "https://firebase.google.com/support/privacy",
  },
  sendgrid: {
    id: "sendgrid",
    name: "SendGrid",
    provider: "Twilio Inc.",
    dataCollected: [
      "Email addresses",
      "Email content",
      "Email engagement data",
    ],
    purpose: "We use SendGrid to send transactional and marketing emails.",
    privacyPolicyUrl: "https://www.twilio.com/legal/privacy",
  },
  mailchimp: {
    id: "mailchimp",
    name: "Mailchimp",
    provider: "The Rocket Science Group LLC",
    dataCollected: [
      "Email addresses",
      "Name",
      "Email engagement data",
      "Subscription preferences",
    ],
    purpose:
      "We use Mailchimp to manage email subscribers and send newsletters.",
    privacyPolicyUrl: "https://www.intuit.com/privacy/statement/",
  },
  intercom: {
    id: "intercom",
    name: "Intercom",
    provider: "Intercom, Inc.",
    dataCollected: [
      "Name",
      "Email",
      "User ID",
      "Conversation history",
      "Usage data",
    ],
    purpose:
      "We use Intercom to provide customer support and in-app messaging.",
    privacyPolicyUrl: "https://www.intercom.com/legal/privacy",
  },
};

export function getServiceTemplate(serviceId: string): ServiceTemplate | null {
  return SERVICE_TEMPLATES[serviceId] || null;
}
