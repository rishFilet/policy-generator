import { useState } from 'react';
import { FormData } from '../types';
import { GeneratedDocuments, downloadAsText, downloadAsHTML, copyToClipboard } from '../utils/documentGenerator';
import { generatePDF, generateCombinedPDF } from '../utils/pdfGenerator';

interface DocumentPreviewProps {
  formData: FormData;
  documents: GeneratedDocuments;
  onReset: () => void;
}

export default function DocumentPreview({ formData, documents, onReset }: DocumentPreviewProps) {
  const [activeTab, setActiveTab] = useState<'privacy' | 'terms'>('privacy');
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const content = activeTab === 'privacy' ? documents.privacyPolicy : documents.termsAndConditions;
    if (content) {
      await copyToClipboard(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownloadPDF = () => {
    if (formData.documentType === 'both' && documents.privacyPolicy && documents.termsAndConditions) {
      generateCombinedPDF(documents.privacyPolicy, documents.termsAndConditions, formData.companyName);
    } else if (activeTab === 'privacy' && documents.privacyPolicy) {
      generatePDF(documents.privacyPolicy, `${formData.companyName.replace(/[^a-zA-Z0-9]/g, '_')}_Privacy_Policy.pdf`);
    } else if (activeTab === 'terms' && documents.termsAndConditions) {
      generatePDF(documents.termsAndConditions, `${formData.companyName.replace(/[^a-zA-Z0-9]/g, '_')}_Terms_Conditions.pdf`);
    }
  };

  const handleDownloadText = () => {
    const content = activeTab === 'privacy' ? documents.privacyPolicy : documents.termsAndConditions;
    const filename = activeTab === 'privacy' 
      ? `${formData.companyName.replace(/[^a-zA-Z0-9]/g, '_')}_Privacy_Policy.txt`
      : `${formData.companyName.replace(/[^a-zA-Z0-9]/g, '_')}_Terms_Conditions.txt`;
    
    if (content) {
      downloadAsText(content, filename);
    }
  };

  const handleDownloadHTML = () => {
    const content = activeTab === 'privacy' ? documents.privacyPolicy : documents.termsAndConditions;
    const filename = activeTab === 'privacy' 
      ? `${formData.companyName.replace(/[^a-zA-Z0-9]/g, '_')}_Privacy_Policy.html`
      : `${formData.companyName.replace(/[^a-zA-Z0-9]/g, '_')}_Terms_Conditions.html`;
    
    if (content) {
      downloadAsHTML(content, filename);
    }
  };

  const renderMarkdown = (content: string) => {
    return content.split('\n').map((line, index) => {
      // Headers
      if (line.startsWith('# ')) {
        return <h1 key={index} className="text-3xl font-bold text-gray-900 mb-4 mt-6 border-b-2 border-blue-600 pb-2">{line.substring(2)}</h1>;
      }
      if (line.startsWith('## ')) {
        return <h2 key={index} className="text-2xl font-bold text-gray-800 mb-3 mt-5 border-b border-gray-300 pb-1">{line.substring(3)}</h2>;
      }
      if (line.startsWith('### ')) {
        return <h3 key={index} className="text-xl font-semibold text-gray-700 mb-2 mt-4">{line.substring(4)}</h3>;
      }

      // Horizontal rule
      if (line.trim() === '---') {
        return <hr key={index} className="my-6 border-gray-300" />;
      }

      // List items
      if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
        const text = line.trim().substring(2);
        return <li key={index} className="ml-6 mb-1 text-gray-700">{renderInlineFormatting(text)}</li>;
      }

      // Empty lines
      if (line.trim() === '') {
        return <br key={index} />;
      }

      // Regular paragraphs
      return <p key={index} className="mb-2 text-gray-700 leading-relaxed">{renderInlineFormatting(line)}</p>;
    });
  };

  const renderInlineFormatting = (text: string) => {
    // Handle bold text
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={index} className="font-semibold text-gray-900">{part.slice(2, -2)}</strong>;
      }
      
      // Handle links [text](url)
      const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
      const linkParts = part.split(linkRegex);
      return linkParts.map((linkPart, linkIndex) => {
        if (linkIndex % 3 === 1) {
          // This is link text
          return null;
        } else if (linkIndex % 3 === 2) {
          // This is link URL
          const linkText = linkParts[linkIndex - 1];
          return <a key={`${index}-${linkIndex}`} href={linkPart} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">{linkText}</a>;
        }
        return linkPart;
      });
    });
  };

  return (
    <div className="space-y-6">
      {/* Success Message */}
      <div className="card bg-green-50 border-2 border-green-200">
        <div className="flex items-center">
          <span className="text-4xl mr-4">✓</span>
          <div>
            <h2 className="text-2xl font-bold text-green-900 mb-1">Documents Generated Successfully!</h2>
            <p className="text-green-800">
              Your legal documents are ready. Review them below and download in your preferred format.
            </p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      {formData.documentType === 'both' && (
        <div className="card">
          <div className="flex space-x-2 border-b border-gray-200">
            <button
              onClick={() => setActiveTab('privacy')}
              className={`px-6 py-3 font-medium transition-colors ${
                activeTab === 'privacy'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Privacy Policy
            </button>
            <button
              onClick={() => setActiveTab('terms')}
              className={`px-6 py-3 font-medium transition-colors ${
                activeTab === 'terms'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Terms & Conditions
            </button>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="card">
        <h3 className="font-semibold text-lg mb-4">Download Options</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          <button
            onClick={handleDownloadPDF}
            className="btn-primary flex items-center justify-center"
          >
            <span className="mr-2">📄</span> Download PDF
          </button>
          <button
            onClick={handleDownloadHTML}
            className="btn-primary flex items-center justify-center"
          >
            <span className="mr-2">🌐</span> Download HTML
          </button>
          <button
            onClick={handleDownloadText}
            className="btn-primary flex items-center justify-center"
          >
            <span className="mr-2">📝</span> Download TXT
          </button>
          <button
            onClick={handleCopy}
            className="btn-secondary flex items-center justify-center"
          >
            <span className="mr-2">{copied ? '✓' : '📋'}</span> {copied ? 'Copied!' : 'Copy Text'}
          </button>
        </div>

        {formData.documentType === 'both' && (
          <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg text-sm text-blue-900">
            <strong>Tip:</strong> The PDF download will include both Privacy Policy and Terms & Conditions in a single file.
          </div>
        )}
      </div>

      {/* Document Preview */}
      <div className="card">
        <div className="flex justify-between items-center mb-4 pb-3 border-b border-gray-200">
          <h3 className="font-semibold text-lg">
            {activeTab === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'} Preview
          </h3>
          <button onClick={onReset} className="text-sm text-blue-600 hover:text-blue-700">
            ← Start Over
          </button>
        </div>

        <div className="prose max-w-none bg-gray-50 p-6 rounded-lg border border-gray-200 max-h-[600px] overflow-y-auto">
          {activeTab === 'privacy' && documents.privacyPolicy && (
            <div>{renderMarkdown(documents.privacyPolicy)}</div>
          )}
          {activeTab === 'terms' && documents.termsAndConditions && (
            <div>{renderMarkdown(documents.termsAndConditions)}</div>
          )}
        </div>
      </div>

      {/* Legal Disclaimer */}
      <div className="card bg-yellow-50 border border-yellow-200">
        <h3 className="font-semibold text-yellow-900 mb-2">⚠️ Important Legal Disclaimer</h3>
        <p className="text-sm text-yellow-800 leading-relaxed">
          These documents are generated templates for informational purposes only and do not constitute legal advice. 
          While we strive for accuracy and compliance with current laws, every business is unique. 
          We strongly recommend having these documents reviewed and customized by a licensed attorney familiar with 
          your specific circumstances and jurisdiction. Laws change frequently, and you are responsible for keeping 
          your policies up to date.
        </p>
      </div>

      {/* Additional Actions */}
      <div className="flex justify-center">
        <button
          onClick={onReset}
          className="btn-secondary px-8"
        >
          Generate New Documents
        </button>
      </div>
    </div>
  );
}

