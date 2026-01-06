# AI Legal Review Feature Guide

## Overview

The AI Legal Review feature provides optional legal analysis of your generated documents using OpenAI's GPT-4 model. This feature acts as a "30-year experienced lawyer" to review your policies and suggest improvements.

## How It Works

### 1. After Document Generation

After completing the 8-step wizard, you'll see the **AI Legal Review** screen with two options:

- **Review Documents** - Get AI-powered legal analysis
- **Skip Review** - Continue directly to download

### 2. Provide Context

To get personalized legal advice, you'll need to provide:

- **Business Location** - Where your business operates legally (e.g., "United States", "European Union")
- **Type of Services** - What you offer (e.g., "SaaS software", "E-commerce", "Mobile app")
- **City** - Primary city where services are sold (e.g., "San Francisco", "London")
- **Website URL** - Your business website (pre-filled from wizard)
- **OpenAI API Key** - Your personal OpenAI API key (required for AI review)

### 3. AI Analysis

The AI will:

- Review your Privacy Policy and Terms & Conditions
- Analyze compliance for your specific location and service type
- Provide an overall quality score (0-100)
- Generate specific, actionable suggestions

### 4. Review Suggestions

Each suggestion includes:

- **Document Type** - Privacy Policy or Terms & Conditions
- **Section** - Which part needs attention
- **Issue** - What's wrong or missing
- **Suggestion** - Specific change to make
- **YES/NO buttons** - Accept or reject the suggestion

### 5. Apply Changes

- Select which suggestions to apply using YES/NO buttons
- Click "Apply Selected Changes"
- AI will update your documents automatically
- Continue to download with improved documents

## Getting an OpenAI API Key

1. Go to [platform.openai.com](https://platform.openai.com/)
2. Sign up or log in
3. Navigate to [API Keys](https://platform.openai.com/api-keys)
4. Click "Create new secret key"
5. Copy and save your key securely
6. Paste it into the API Key field in the app

**Important:** Your API key is only used for the review and is never stored.

## Costs

The AI review uses OpenAI's API, which has usage costs:

- **Model Used:** GPT-4 Turbo
- **Estimated Cost:** $0.01 - $0.10 per review
- **Cost Breakdown:**
  - Initial review: ~$0.02-0.05
  - Applying changes: ~$0.01-0.05
  - Total: Usually under $0.10

**You pay OpenAI directly** - the app doesn't charge any fees. You only pay for what you use through your OpenAI account.

## Example Review Output

```
Overall Score: 85/100

Summary: Your documents are well-structured and cover most
essential areas. Minor improvements needed for GDPR compliance
and specific service disclosures.

Suggestions:
1. Privacy Policy - Data Retention
   Issue: No specific retention periods mentioned
   Suggestion: Add: "We retain personal data for 2 years after
   account closure, or as required by law."

2. Terms & Conditions - Liability Limitation
   Issue: Liability clause may not be enforceable in California
   Suggestion: Add California-specific carve-out for consumer
   protection laws.

3. Privacy Policy - Cookie Consent
   Issue: Missing explicit opt-in for non-essential cookies
   Suggestion: Add: "We will only use non-essential cookies
   with your explicit consent."
```

## Privacy & Security

- **Your API Key** - Used only for the current session, never stored
- **Documents** - Sent to OpenAI for analysis, subject to OpenAI's privacy policy
- **Context Data** - Only used to personalize the review
- **No Storage** - We don't store any of your data

## When to Use AI Review

### Good Use Cases:

- First time creating legal documents
- Operating in multiple jurisdictions
- Complex business models
- Want extra peace of mind
- Launching a new product/service

### Consider Skipping If:

- Simple, straightforward service
- Documents for internal testing only
- Want to minimize costs
- Already have legal counsel reviewing

## Limitations

⚠️ **Important Disclaimers:**

1. **Not Legal Advice** - AI suggestions are helpful but not a substitute for licensed attorney review
2. **Jurisdiction-Specific** - AI knowledge may not cover all local regulations
3. **Accuracy** - While generally accurate, AI can make mistakes
4. **Final Responsibility** - You're responsible for ensuring legal compliance

### Always Consider:

- Having a licensed attorney review documents for your specific situation
- Checking current local laws and regulations
- Updating documents as laws change
- Getting specific legal advice for complex situations

## Troubleshooting

### "Failed to review documents"

- Check your API key is correct
- Ensure you have OpenAI API credits
- Verify your internet connection
- Try again in a few moments

### "API key is invalid"

- Make sure you copied the full key
- Check for extra spaces
- Generate a new key if needed

### "Rate limit exceeded"

- Your OpenAI account has usage limits
- Wait a few minutes and try again
- Check your OpenAI account status

### High costs

- Each review costs $0.01-0.10
- If applying many changes, costs may be higher
- Consider reviewing fewer suggestions at once

## Best Practices

1. **Be Specific** - Provide accurate location and service type for better advice
2. **Review Carefully** - Don't blindly accept all suggestions
3. **Understand Changes** - Read what each suggestion does before accepting
4. **Test API Key First** - Make sure your key works before starting
5. **Budget Aware** - Know that each review costs a small amount

## FAQ

**Q: Is the AI review required?**  
A: No, it's completely optional. You can skip directly to download.

**Q: How much does it cost?**  
A: Usually $0.01-0.10 per review, paid through your OpenAI account.

**Q: Is it as good as a real lawyer?**  
A: No. It's a helpful tool but not a replacement for licensed legal counsel.

**Q: Can I use it multiple times?**  
A: Yes, but each review will incur OpenAI API costs.

**Q: What happens to my API key?**  
A: It's used only for the current session and never stored anywhere.

**Q: Are suggestions always correct?**  
A: No. AI can make mistakes. Always review suggestions carefully.

**Q: Can I edit the suggestions?**  
A: You can accept or reject them, but not edit. Rejected suggestions won't be applied.

**Q: What if I don't have an API key?**  
A: Click "Skip Review" to continue without AI analysis.

## Alternative Options

If you prefer not to use the AI review:

1. **Skip the Review** - Download documents directly
2. **Self-Review** - Carefully read generated documents yourself
3. **Legal Templates** - Compare with other policy examples
4. **Attorney Review** - Have a lawyer review your documents
5. **Legal Services** - Use professional legal document services

## Support

For issues with:

- **The AI Review Feature** - Check this guide or open a GitHub issue
- **OpenAI API** - Contact OpenAI support
- **Legal Questions** - Consult with a licensed attorney

---

**Remember:** This AI review is a tool to help improve your documents, but it should not replace professional legal advice. Always consult with a qualified attorney for your specific legal needs.

