# Free Policy Generator

A completely free, no-paywall web application for generating professional Privacy Policies and Terms & Conditions with full GDPR and CCPA compliance.

## Features

- **100% Free** - No paywalls, no premium features, completely free forever
- **GDPR Compliant** - Full General Data Protection Regulation compliance
- **CCPA Compliant** - California Consumer Privacy Act compliance
- **CalOPPA Compliant** - California Online Privacy Protection Act compliance
- **AI Legal Review (Optional)** - Get your documents reviewed by AI with 30 years of legal expertise
- **Comprehensive Third-Party Services** - 60+ pre-built service templates (Google Analytics, Stripe, Facebook Pixel, etc.)
- **Multiple Export Formats** - Download as PDF, HTML, or plain text
- **Simple Wizard Interface** - Easy step-by-step form, takes 5-10 minutes
- **No Registration Required** - Generate documents instantly without creating an account
- **Privacy-Focused** - No data stored, everything generated client-side
- **Modern Tech Stack** - Built with React, TypeScript, and Tailwind CSS

## What This Generator Creates

### Privacy Policy

- Information collection disclosure
- Data usage purposes
- Third-party service integrations
- GDPR rights (for EU users)
- CCPA rights (for California residents)
- CalOPPA compliance
- Data security measures
- Children's privacy
- International data transfers
- Contact information

### Terms & Conditions

- Service agreement
- User accounts
- Acceptable use policy
- Intellectual property rights
- Payment terms
- Disclaimers
- Limitation of liability
- Dispute resolution
- Termination policy
- Governing law

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

The app will be available at `http://localhost:5173`

## Usage

1. **Select Document Type** - Choose Privacy Policy, Terms & Conditions, or both
2. **Choose Platforms** - Select where your policy will be used (website, mobile app, etc.)
3. **Enter Business Info** - Company name, website URL, contact email
4. **Select Geographic Coverage** - Choose regions (auto-detects compliance requirements)
5. **Specify Data Collection** - Select what personal information you collect
6. **Add Third-Party Services** - Choose from 60+ pre-built service templates
7. **Define Data Usage** - Specify how you use collected data
8. **Review & Generate** - Review your selections and generate documents
9. **AI Legal Review (Optional)** - Get personalized legal advice from AI lawyer
10. **Download** - Download as PDF, HTML, or plain text

## Deployment

### Deploy to Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Deploy to Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod
```

### Deploy to GitHub Pages

```bash
# Build the project
npm run build

# Deploy the dist folder to GitHub Pages
```

## Tech Stack

- **Frontend Framework:** React 18 with TypeScript
- **Styling:** Tailwind CSS
- **PDF Generation:** jsPDF
- **Build Tool:** Vite
- **Date Handling:** date-fns

## Project Structure

```
src/
├── components/          # React components
│   ├── steps/          # Wizard step components
│   ├── Header.tsx      # App header
│   ├── Wizard.tsx      # Wizard container
│   └── DocumentPreview.tsx  # Document preview and download
├── data/               # Static data
│   ├── countries.ts    # Country and region data
│   └── services.ts     # Third-party service definitions
├── templates/          # Document templates
│   ├── privacyPolicyTemplate.ts  # Privacy policy generator
│   ├── termsTemplate.ts          # Terms & conditions generator
│   └── serviceTemplates.ts       # Third-party service clauses
├── utils/              # Utility functions
│   ├── documentGenerator.ts  # Document generation logic
│   └── pdfGenerator.ts       # PDF export functionality
├── types.ts            # TypeScript type definitions
├── App.tsx            # Main app component
└── main.tsx           # App entry point
```

## Supported Third-Party Services

The generator includes pre-built clauses for 60+ services:

### Analytics (12)

Google Analytics, Firebase Analytics, Mixpanel, Amplitude, Heap, Segment, Hotjar, Matomo, Plausible, Fathom, Clicky, StatCounter

### Advertising (8)

Google AdSense, Google AdMob, Facebook Audience Network, Unity Ads, AppLovin, ironSource, Chartboost, Media.net

### Payment Processors (8)

Stripe, PayPal, Square, Braintree, Apple Pay, Google Pay, Amazon Pay, Paddle

### Remarketing (8)

Facebook Pixel, Google Ads, Twitter Pixel, LinkedIn Insight Tag, Pinterest Tag, TikTok Pixel, Snapchat Pixel, AdRoll

### Social Media (6)

Facebook Login, Google Sign-In, Twitter OAuth, LinkedIn OAuth, Apple Sign In, GitHub OAuth

### Cloud Services (8)

AWS, Google Cloud, Microsoft Azure, Firebase, Supabase, Cloudflare, Vercel, Netlify

### Email & Communication (7)

SendGrid, Mailchimp, Mailgun, Postmark, Twilio, Intercom, Zendesk

## Compliance Features

### GDPR (General Data Protection Regulation)

- Right of access
- Right to rectification
- Right to erasure (right to be forgotten)
- Right to restrict processing
- Right to data portability
- Right to object
- Right to withdraw consent
- Right to lodge a complaint
- Legal basis for processing

### CCPA (California Consumer Privacy Act)

- Right to know
- Right to delete
- Right to correct
- Right to opt-out of sale/sharing
- Right to limit use of sensitive personal information
- Right to non-discrimination
- Authorized agent provisions

### CalOPPA (California Online Privacy Protection Act)

- Conspicuous posting requirements
- Policy update notifications
- Do Not Track signal disclosure
- Third-party behavioral tracking disclosure

## Legal Disclaimer

This generator provides templates for informational purposes only. These are not legal advice. While we strive for accuracy and compliance with current laws, every business is unique. We strongly recommend having these documents reviewed and customized by a licensed attorney familiar with your specific circumstances and jurisdiction. Laws change frequently, and you are responsible for keeping your policies up to date.

## Contributing

This is an open-source project. Contributions are welcome!

### How to Contribute

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Adding New Services

To add a new third-party service:

1. Add the service to `src/data/services.ts`
2. Add the service template to `src/templates/serviceTemplates.ts`
3. Test the generation to ensure the clause renders correctly

## License

MIT License - See LICENSE file for details

## Motivation

This project was created to provide a completely free alternative to paid policy generators. Many services charge $7-50+ for essential compliance features like GDPR and CCPA clauses. We believe access to basic legal documents should be free for everyone, especially small businesses, indie developers, and low-income users.

## Acknowledgments

- Analysis based on research of existing policy generators
- Templates derived from public legal requirements (GDPR, CCPA, CalOPPA official texts)
- Service information from public privacy policies
- Built with modern open-source tools

## Support

If you find this tool helpful, please:

- ⭐ Star the repository
- 🐛 Report bugs or request features via Issues
- 📢 Share with others who might benefit
- 🤝 Contribute improvements

---

**Made with ❤️ for the open-source community**
