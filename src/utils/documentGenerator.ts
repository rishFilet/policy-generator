import { FormData } from "../types";
import { generatePrivacyPolicy } from "../templates/privacyPolicyTemplate";
import { generateTermsAndConditions } from "../templates/termsTemplate";

export interface GeneratedDocuments {
  privacyPolicy?: string;
  termsAndConditions?: string;
}

export function generateDocuments(formData: FormData): GeneratedDocuments {
  const documents: GeneratedDocuments = {};

  if (
    formData.documentType === "privacy-policy" ||
    formData.documentType === "both"
  ) {
    documents.privacyPolicy = generatePrivacyPolicy(formData);
  }

  if (
    formData.documentType === "terms-conditions" ||
    formData.documentType === "both"
  ) {
    documents.termsAndConditions = generateTermsAndConditions(formData);
  }

  return documents;
}

export function downloadAsText(content: string, filename: string) {
  const blob = new Blob([content], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function downloadAsHTML(content: string, filename: string) {
  // If content is already full HTML (starts with <!DOCTYPE or <html), use as-is
  if (
    content.trim().startsWith("<!DOCTYPE") ||
    content.trim().startsWith("<html")
  ) {
    const blob = new Blob([content], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    return;
  }

  // Otherwise, convert markdown to HTML with A4 PDF styling
  const htmlContent = markdownToHTML(content);
  const fullHTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${filename.replace(".html", "")}</title>
  <style>
    @page {
      size: A4;
      margin: 20mm;
    }
    body {
      margin: 0 auto;
      padding: 20px;
      font-family: Arial, Helvetica, sans-serif;
      font-size: 11pt;
      line-height: 1.45;
      color: #222;
    }
    h1 {
      font-size: 20pt;
      margin: 0 0 8px 0;
    }
    h2 {
      font-size: 14pt;
      margin: 16px 0 8px 0;
    }
    h3 {
      font-size: 12pt;
      margin: 12px 0 6px 0;
    }
    p {
      margin: 6px 0;
    }
    ul {
      margin: 6px 0 6px 18px;
    }
    ol {
      margin: 6px 0 6px 18px;
    }
    .muted {
      color: #555;
      font-size: 9.5pt;
    }
    .box {
      border: 1px solid #ddd;
      padding: 10px;
      border-radius: 6px;
      background: #fafafa;
    }
    .small {
      font-size: 9pt;
    }
    .mono {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 9.5pt;
    }
    .note {
      background: #fff8dc;
      border: 1px solid #f0e6b4;
      padding: 10px;
      border-radius: 6px;
    }
    a {
      color: #3498db;
      text-decoration: none;
    }
    a:hover {
      text-decoration: underline;
    }
    strong {
      color: #2c3e50;
    }
  </style>
</head>
<body>
${htmlContent}
</body>
</html>`;

  const blob = new Blob([fullHTML], { type: "text/html" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function markdownToHTML(markdown: string): string {
  let html = markdown;

  // Headers
  html = html.replace(/^### (.*$)/gim, "<h3>$1</h3>");
  html = html.replace(/^## (.*$)/gim, "<h2>$1</h2>");
  html = html.replace(/^# (.*$)/gim, "<h1>$1</h1>");

  // Bold
  html = html.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");

  // Italic
  html = html.replace(/\*(.*?)\*/g, "<em>$1</em>");

  // Links
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');

  // Horizontal rules
  html = html.replace(/^---$/gim, "<hr>");

  // Line breaks
  html = html.replace(/\n\n/g, "</p><p>");
  html = html.replace(/\n/g, "<br>");

  // Wrap in paragraphs
  html = "<p>" + html + "</p>";

  // Fix headers in paragraphs
  html = html.replace(/<p><h/g, "<h");
  html = html.replace(/<\/h([1-6])><\/p>/g, "</h$1>");
  html = html.replace(/<p><hr><\/p>/g, "<hr>");

  // Lists (simple version)
  html = html.replace(/<p>- (.*?)<br>/g, "<ul><li>$1</li>");
  html = html.replace(/<\/li><br>- /g, "</li><li>");
  html = html.replace(/<\/li><\/p>/g, "</li></ul>");

  return html;
}

export function copyToClipboard(content: string): Promise<void> {
  return navigator.clipboard.writeText(content);
}
