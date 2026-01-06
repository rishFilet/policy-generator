import { useState } from "react";
import { FormData, LLMReviewData, LLMSuggestion } from "../types";
import { GeneratedDocuments } from "../utils/documentGenerator";

interface LLMReviewProps {
  formData: FormData;
  generatedDocuments: GeneratedDocuments;
  onComplete: (updatedDocuments: GeneratedDocuments) => void;
  onSkip: () => void;
}

export default function LLMReview({
  formData,
  generatedDocuments,
  onComplete,
  onSkip,
}: LLMReviewProps) {
  const [reviewData, setReviewData] = useState<LLMReviewData>({
    location: "",
    serviceType: "",
    city: "",
    website: formData.websiteUrl,
  });
  const [isReviewing, setIsReviewing] = useState(false);
  const [reviewComplete, setReviewComplete] = useState(false);
  const [suggestions, setSuggestions] = useState<LLMSuggestion[]>([]);
  const [overallScore, setOverallScore] = useState<number>(0);
  const [summary, setSummary] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [showApiKeyInput, setShowApiKeyInput] = useState(false);
  const [apiKey, setApiKey] = useState("");

  const handleInputChange = (field: keyof LLMReviewData, value: string) => {
    setReviewData({ ...reviewData, [field]: value });
  };

  const isFormValid = () => {
    return (
      reviewData.location.trim() !== "" &&
      reviewData.serviceType.trim() !== "" &&
      reviewData.city.trim() !== "" &&
      reviewData.website.trim() !== ""
    );
  };

  const handleReview = async () => {
    if (!isFormValid()) {
      setError("Please fill in all fields before reviewing.");
      return;
    }

    if (!apiKey.trim()) {
      setError("Please provide your OpenAI API key.");
      return;
    }

    setIsReviewing(true);
    setError("");

    try {
      // Call OpenAI API to review documents
      const response = await reviewWithLLM(
        generatedDocuments,
        reviewData,
        apiKey
      );

      setSuggestions(response.suggestions);
      setOverallScore(response.overallScore);
      setSummary(response.summary);
      setReviewComplete(true);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to review documents. Please try again."
      );
    } finally {
      setIsReviewing(false);
    }
  };

  const handleSuggestionToggle = (suggestionId: string) => {
    setSuggestions(
      suggestions.map((s) =>
        s.id === suggestionId ? { ...s, accepted: !s.accepted } : s
      )
    );
  };

  const handleApplyChanges = async () => {
    setIsReviewing(true);
    try {
      // Apply accepted suggestions
      const acceptedSuggestions = suggestions.filter((s) => s.accepted);
      
      if (acceptedSuggestions.length === 0) {
        onComplete(generatedDocuments);
        return;
      }

      const updatedDocuments = await applyLLMSuggestions(
        generatedDocuments,
        acceptedSuggestions,
        reviewData,
        apiKey
      );

      onComplete(updatedDocuments);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to apply changes. Please try again."
      );
    } finally {
      setIsReviewing(false);
    }
  };

  if (!reviewComplete) {
    return (
      <div className="space-y-6">
        <div className="card bg-blue-50 border-2 border-blue-200">
          <div className="flex items-start">
            <span className="text-4xl mr-4">🤖</span>
            <div>
              <h2 className="text-2xl font-bold text-blue-900 mb-2">
                AI Legal Review (Optional)
              </h2>
              <p className="text-blue-800">
                Get your documents reviewed by an AI lawyer with 30 years of
                experience. Receive personalized suggestions to improve your
                legal documents.
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="text-xl font-semibold mb-4">Review Details</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Your Business Location (Country/Region) *
              </label>
              <input
                type="text"
                value={reviewData.location}
                onChange={(e) => handleInputChange("location", e.target.value)}
                placeholder="e.g., United States, European Union"
                className="input-field"
              />
              <p className="text-xs text-gray-500 mt-1">
                Where your business operates legally
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Type of Services *
              </label>
              <input
                type="text"
                value={reviewData.serviceType}
                onChange={(e) =>
                  handleInputChange("serviceType", e.target.value)
                }
                placeholder="e.g., SaaS software, E-commerce, Mobile app"
                className="input-field"
              />
              <p className="text-xs text-gray-500 mt-1">
                What kind of services/products you offer
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                City *
              </label>
              <input
                type="text"
                value={reviewData.city}
                onChange={(e) => handleInputChange("city", e.target.value)}
                placeholder="e.g., San Francisco, London"
                className="input-field"
              />
              <p className="text-xs text-gray-500 mt-1">
                Primary city where services are sold
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Website URL *
              </label>
              <input
                type="url"
                value={reviewData.website}
                onChange={(e) => handleInputChange("website", e.target.value)}
                placeholder="https://www.example.com"
                className="input-field"
              />
            </div>

            <div className="pt-4 border-t border-gray-200">
              <button
                onClick={() => setShowApiKeyInput(!showApiKeyInput)}
                className="text-sm text-blue-600 hover:text-blue-700 mb-2"
              >
                {showApiKeyInput ? "Hide" : "Show"} OpenAI API Key Input
              </button>
              
              {showApiKeyInput && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    OpenAI API Key *
                  </label>
                  <input
                    type="password"
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    placeholder="sk-..."
                    className="input-field"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Your API key is only used for this review and never stored.
                    Get one at{" "}
                    <a
                      href="https://platform.openai.com/api-keys"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      platform.openai.com
                    </a>
                  </p>
                </div>
              )}
            </div>
          </div>

          {error && (
            <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-800">
              {error}
            </div>
          )}

          <div className="flex justify-between mt-6 pt-4 border-t border-gray-200">
            <button onClick={onSkip} className="btn-secondary">
              Skip Review
            </button>
            <button
              onClick={handleReview}
              disabled={isReviewing || !isFormValid() || !apiKey}
              className="btn-primary"
            >
              {isReviewing ? "Reviewing..." : "Review Documents"}
            </button>
          </div>
        </div>

        <div className="card bg-gray-50 border border-gray-200">
          <p className="text-sm text-gray-600">
            <strong>Note:</strong> This AI review uses OpenAI's GPT model to
            provide suggestions. While helpful, it should not replace review by
            a licensed attorney. This feature requires your OpenAI API key and
            will incur API usage costs (typically $0.01-0.10 per review).
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="card bg-green-50 border-2 border-green-200">
        <div className="flex items-start">
          <span className="text-4xl mr-4">✓</span>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-green-900 mb-2">
              Review Complete
            </h2>
            <div className="flex items-center space-x-4">
              <div>
                <span className="text-sm text-green-700">Overall Score:</span>
                <div className="text-3xl font-bold text-green-800">
                  {overallScore}/100
                </div>
              </div>
              <div className="flex-1">
                <p className="text-green-800">{summary}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {suggestions.length > 0 ? (
        <div className="card">
          <h3 className="text-xl font-semibold mb-4">
            Suggested Improvements ({suggestions.length})
          </h3>
          <p className="text-sm text-gray-600 mb-4">
            Review the suggestions below and select which ones you'd like to
            apply. Click the YES/NO buttons to accept or reject each suggestion.
          </p>

          <div className="space-y-4">
            {suggestions.map((suggestion) => (
              <div
                key={suggestion.id}
                className={`p-4 border-2 rounded-lg transition-all ${
                  suggestion.accepted
                    ? "border-green-500 bg-green-50"
                    : suggestion.accepted === false
                    ? "border-gray-300 bg-gray-50 opacity-60"
                    : "border-blue-300 bg-blue-50"
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs font-medium">
                        {suggestion.documentType === "privacy-policy"
                          ? "Privacy Policy"
                          : "Terms & Conditions"}
                      </span>
                      <span className="text-sm font-medium text-gray-700">
                        {suggestion.section}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">
                      <strong>Issue:</strong> {suggestion.issue}
                    </p>
                    <p className="text-sm text-gray-700">
                      <strong>Suggestion:</strong> {suggestion.suggestion}
                    </p>
                  </div>
                </div>

                <div className="flex space-x-2 mt-3">
                  <button
                    onClick={() => handleSuggestionToggle(suggestion.id)}
                    className={`px-4 py-2 rounded font-medium text-sm transition-colors ${
                      suggestion.accepted
                        ? "bg-green-600 text-white"
                        : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                    }`}
                  >
                    {suggestion.accepted ? "✓ " : ""}YES
                  </button>
                  <button
                    onClick={() => handleSuggestionToggle(suggestion.id)}
                    className={`px-4 py-2 rounded font-medium text-sm transition-colors ${
                      suggestion.accepted === false
                        ? "bg-red-600 text-white"
                        : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                    }`}
                  >
                    {suggestion.accepted === false ? "✗ " : ""}NO
                  </button>
                </div>
              </div>
            ))}
          </div>

          {error && (
            <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-800">
              {error}
            </div>
          )}

          <div className="flex justify-between mt-6 pt-4 border-t border-gray-200">
            <button onClick={onSkip} className="btn-secondary">
              Use Original Documents
            </button>
            <button
              onClick={handleApplyChanges}
              disabled={isReviewing}
              className="btn-primary"
            >
              {isReviewing
                ? "Applying Changes..."
                : `Apply Selected Changes (${
                    suggestions.filter((s) => s.accepted).length
                  })`}
            </button>
          </div>
        </div>
      ) : (
        <div className="card bg-green-50 border border-green-200">
          <p className="text-green-800">
            <strong>Excellent!</strong> No major issues found. Your documents
            are ready to use.
          </p>
          <button onClick={onSkip} className="btn-primary mt-4">
            Continue to Download
          </button>
        </div>
      )}
    </div>
  );
}

async function reviewWithLLM(
  documents: GeneratedDocuments,
  reviewData: LLMReviewData,
  apiKey: string
): Promise<{
  overallScore: number;
  summary: string;
  suggestions: LLMSuggestion[];
}> {
  const systemPrompt = `Act like a lawyer with 30 years experience in privacy policies and terms and conditions for digital apps in ${reviewData.location}, specifically for ${reviewData.serviceType} being sold in ${reviewData.city}. Review the document attached and provide a score/summary on how suitable they are for the purpose of my business at ${reviewData.website}. Advise on any changes or updates needed to the documents.

IMPORTANT: The documents are HTML files with specific CSS styling for A4 PDF rendering. Do NOT modify the CSS or HTML structure. Only review the content.

Respond in JSON format with this structure:
{
  "overallScore": <number 0-100>,
  "summary": "<brief summary of overall quality>",
  "suggestions": [
    {
      "documentType": "privacy-policy" or "terms-conditions",
      "section": "<section name>",
      "issue": "<what's wrong or missing>",
      "suggestion": "<specific change to make>"
    }
  ]
}`;

  const documentText = `
=== PRIVACY POLICY ===
${documents.privacyPolicy || "Not generated"}

=== TERMS & CONDITIONS ===
${documents.termsAndConditions || "Not generated"}
`;

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "gpt-4-turbo-preview",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: documentText },
      ],
      response_format: { type: "json_object" },
      temperature: 0.7,
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error?.message || "Failed to review documents");
  }

  const data = await response.json();
  const result = JSON.parse(data.choices[0].message.content);

  // Add IDs to suggestions
  result.suggestions = result.suggestions.map(
    (s: Omit<LLMSuggestion, "id">, index: number) => ({
      ...s,
      id: `suggestion-${index}`,
      accepted: undefined,
    })
  );

  return result;
}

async function applyLLMSuggestions(
  documents: GeneratedDocuments,
  suggestions: LLMSuggestion[],
  _reviewData: LLMReviewData,
  apiKey: string
): Promise<GeneratedDocuments> {
  const systemPrompt = `You are a legal document editor. Apply the following changes to the documents while maintaining proper formatting and structure.

CRITICAL INSTRUCTIONS FOR HTML OUTPUT:
1. The documents are HTML files with embedded CSS for A4 PDF rendering
2. Do NOT modify, remove, or change the CSS styles in any way
3. Do NOT change the HTML structure (head, body, style tags)
4. Only update the CONTENT within the body tags
5. Preserve all existing HTML tags (h1, h2, h3, p, ul, li, etc.)
6. Preserve all CSS classes (muted, box, small, mono, note)
7. Return the complete, fully-substituted HTML files
8. The HTML should be ready for A4 PDF rendering

Return the complete updated documents with all HTML structure and CSS intact.`;

  const changesText = suggestions
    .map(
      (s, i) =>
        `${i + 1}. Document: ${s.documentType}, Section: ${s.section}, Change: ${s.suggestion}`
    )
    .join("\n");

  const userPrompt = `Apply these changes to the documents:

${changesText}

=== CURRENT PRIVACY POLICY HTML ===
${documents.privacyPolicy || "Not generated"}

=== CURRENT TERMS & CONDITIONS HTML ===
${documents.termsAndConditions || "Not generated"}

IMPORTANT: Return complete HTML files with CSS intact. Do not modify CSS or HTML structure. Only update content within body tags.

Respond in JSON format:
{
  "privacyPolicy": "<complete HTML file with CSS, or null>",
  "termsAndConditions": "<complete HTML file with CSS, or null>"
}`;

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "gpt-4-turbo-preview",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      response_format: { type: "json_object" },
      temperature: 0.3,
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error?.message || "Failed to apply changes");
  }

  const data = await response.json();
  const result = JSON.parse(data.choices[0].message.content);

  return {
    privacyPolicy: result.privacyPolicy || documents.privacyPolicy,
    termsAndConditions:
      result.termsAndConditions || documents.termsAndConditions,
  };
}

