# Quick Start Guide

Get your Free Policy Generator up and running in 2 minutes!

## Installation

```bash
# Navigate to the project directory
cd /Users/rishfilet/Projects/policy-generator

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`

## First-Time Setup

No setup required! Just open the URL in your browser and start generating policies.

## Usage Flow

1. **Open the app** → `http://localhost:5173`
2. **Select documents** → Privacy Policy, Terms & Conditions, or both
3. **Fill out the wizard** → 8 simple steps (takes 5-10 minutes)
4. **Review & Generate** → Preview your documents
5. **Download** → Get PDF, HTML, or text format

## Key Features

### ✓ No Paywall

All features are 100% free. No premium tiers, no hidden costs.

### ✓ GDPR & CCPA Compliant

- Full GDPR compliance for EU users
- CCPA/CPRA compliance for California residents
- CalOPPA compliance included

### ✓ 60+ Third-Party Services

Pre-built clauses for popular services:

- **Analytics:** Google Analytics, Mixpanel, Amplitude, Hotjar
- **Payments:** Stripe, PayPal, Square, Braintree
- **Ads:** Google AdSense, Facebook Pixel, AdMob
- **And many more...**

### ✓ Multiple Export Formats

- **PDF** - Professional, ready to print
- **HTML** - Web-ready with styling
- **TXT** - Plain text, maximum compatibility

### ✓ Privacy-Focused

- No data stored on servers
- No user accounts required
- Everything generated client-side

## Building for Production

```bash
# Build the production-ready version
npm run build

# Preview the production build
npm run preview
```

The build output will be in the `dist/` folder.

## Deployment

### Deploy to Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Follow the prompts to complete deployment. It's free and takes ~2 minutes.

### Deploy to Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

### Manual Deployment

1. Build the project: `npm run build`
2. Upload the `dist/` folder to any static hosting service
3. Configure your hosting to serve `index.html` for all routes

## Customization

### Adding New Services

Edit `src/data/services.ts` and `src/templates/serviceTemplates.ts`:

```typescript
// Add to services.ts
{ id: 'new-service', name: 'New Service', category: 'analytics' }

// Add template to serviceTemplates.ts
'new-service': {
  id: 'new-service',
  name: 'New Service',
  provider: 'Company Name',
  dataCollected: ['data types'],
  purpose: 'Why you use this service',
  privacyPolicyUrl: 'https://...',
}
```

### Modifying Templates

Edit template files in `src/templates/`:

- `privacyPolicyTemplate.ts` - Privacy Policy content
- `termsTemplate.ts` - Terms & Conditions content
- `serviceTemplates.ts` - Third-party service clauses

### Styling Changes

Edit `src/index.css` or component files. The app uses Tailwind CSS.

## Troubleshooting

### Build fails with TypeScript errors

```bash
npm run build
# Read the error messages and fix TypeScript issues
```

### Port 5173 already in use

```bash
# Use a different port
npm run dev -- --port 3000
```

### PDF generation not working

- Check that jsPDF is installed: `npm list jspdf`
- Try clearing node_modules and reinstalling: `rm -rf node_modules && npm install`

## FAQ

**Q: Is this really free?**  
A: Yes! 100% free, no paywalls, no premium features. All compliance frameworks included.

**Q: Do I need to create an account?**  
A: No. Generate documents instantly without any registration.

**Q: Is my data stored anywhere?**  
A: No. Everything is generated client-side in your browser. Nothing is sent to servers.

**Q: Can I use this for commercial purposes?**  
A: Yes! The generated documents are yours to use however you like. The tool itself is MIT licensed.

**Q: Are the documents legally valid?**  
A: The documents follow current legal requirements, but we recommend having them reviewed by a lawyer for your specific situation.

**Q: Can I host my own instance?**  
A: Absolutely! Build and deploy to your own server. It's open-source.

**Q: How do I add my company's third-party service?**  
A: See the "Adding New Services" section above, or open an issue on GitHub.

## Support & Contributing

- **Issues:** Report bugs or request features on GitHub
- **Pull Requests:** Contributions welcome!
- **Questions:** Open a discussion on GitHub

## Next Steps

1. Generate your first policy
2. Review and customize it
3. Download and implement on your website/app
4. Star the repo if you find it useful!

---

**Happy policy generating! 🎉**

