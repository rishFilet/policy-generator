import { ThirdPartyService } from "../types";

export const THIRD_PARTY_SERVICES: ThirdPartyService[] = [
  // Analytics
  { id: "google-analytics", name: "Google Analytics", category: "analytics" },
  {
    id: "firebase-analytics",
    name: "Firebase Analytics",
    category: "analytics",
  },
  { id: "mixpanel", name: "Mixpanel", category: "analytics" },
  { id: "amplitude", name: "Amplitude", category: "analytics" },
  { id: "heap", name: "Heap Analytics", category: "analytics" },
  { id: "segment", name: "Segment", category: "analytics" },
  { id: "hotjar", name: "Hotjar", category: "analytics" },
  { id: "matomo", name: "Matomo (Piwik)", category: "analytics" },
  { id: "plausible", name: "Plausible Analytics", category: "analytics" },
  { id: "fathom", name: "Fathom Analytics", category: "analytics" },
  { id: "clicky", name: "Clicky", category: "analytics" },
  { id: "statcounter", name: "StatCounter", category: "analytics" },

  // Advertising
  { id: "google-adsense", name: "Google AdSense", category: "advertising" },
  { id: "google-admob", name: "Google AdMob", category: "advertising" },
  {
    id: "facebook-audience",
    name: "Facebook Audience Network",
    category: "advertising",
  },
  { id: "unity-ads", name: "Unity Ads", category: "advertising" },
  { id: "applovin", name: "AppLovin", category: "advertising" },
  { id: "ironsource", name: "ironSource", category: "advertising" },
  { id: "chartboost", name: "Chartboost", category: "advertising" },
  { id: "media-net", name: "Media.net", category: "advertising" },

  // Payment
  { id: "stripe", name: "Stripe", category: "payment" },
  { id: "paypal", name: "PayPal", category: "payment" },
  { id: "square", name: "Square", category: "payment" },
  { id: "braintree", name: "Braintree", category: "payment" },
  { id: "apple-pay", name: "Apple Pay", category: "payment" },
  { id: "google-pay", name: "Google Pay", category: "payment" },
  { id: "amazon-pay", name: "Amazon Pay", category: "payment" },
  { id: "paddle", name: "Paddle", category: "payment" },

  // Remarketing
  { id: "facebook-pixel", name: "Facebook Pixel", category: "remarketing" },
  { id: "google-ads", name: "Google Ads Remarketing", category: "remarketing" },
  { id: "twitter-pixel", name: "Twitter Pixel", category: "remarketing" },
  {
    id: "linkedin-insight",
    name: "LinkedIn Insight Tag",
    category: "remarketing",
  },
  { id: "pinterest-tag", name: "Pinterest Tag", category: "remarketing" },
  { id: "tiktok-pixel", name: "TikTok Pixel", category: "remarketing" },
  { id: "snapchat-pixel", name: "Snapchat Pixel", category: "remarketing" },
  { id: "adroll", name: "AdRoll", category: "remarketing" },

  // Social Media
  { id: "facebook-login", name: "Facebook Login", category: "social" },
  { id: "google-signin", name: "Google Sign-In", category: "social" },
  { id: "twitter-oauth", name: "Twitter OAuth", category: "social" },
  { id: "linkedin-oauth", name: "LinkedIn OAuth", category: "social" },
  { id: "apple-signin", name: "Apple Sign In", category: "social" },
  { id: "github-oauth", name: "GitHub OAuth", category: "social" },

  // Cloud Services
  { id: "aws", name: "Amazon Web Services (AWS)", category: "cloud" },
  { id: "google-cloud", name: "Google Cloud Platform", category: "cloud" },
  { id: "azure", name: "Microsoft Azure", category: "cloud" },
  { id: "firebase", name: "Firebase", category: "cloud" },
  { id: "supabase", name: "Supabase", category: "cloud" },
  { id: "cloudflare", name: "Cloudflare", category: "cloud" },
  { id: "vercel", name: "Vercel", category: "cloud" },
  { id: "netlify", name: "Netlify", category: "cloud" },

  // Email & Communication
  { id: "sendgrid", name: "SendGrid", category: "email" },
  { id: "mailchimp", name: "Mailchimp", category: "email" },
  { id: "mailgun", name: "Mailgun", category: "email" },
  { id: "postmark", name: "Postmark", category: "email" },
  { id: "twilio", name: "Twilio", category: "email" },
  { id: "intercom", name: "Intercom", category: "email" },
  { id: "zendesk", name: "Zendesk", category: "email" },
];

export const SERVICE_CATEGORIES = [
  { id: "analytics", name: "Analytics" },
  { id: "advertising", name: "Advertising" },
  { id: "payment", name: "Payment Processors" },
  { id: "remarketing", name: "Remarketing" },
  { id: "social", name: "Social Media" },
  { id: "cloud", name: "Cloud Services" },
  { id: "email", name: "Email & Communication" },
];

