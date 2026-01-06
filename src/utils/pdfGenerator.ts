import jsPDF from "jspdf";

export function generatePDF(content: string, filename: string) {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  // Configure text settings
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 20;
  const maxWidth = pageWidth - 2 * margin;
  let yPosition = margin;

  // Helper function to add a new page if needed
  const checkAndAddPage = (requiredSpace: number) => {
    if (yPosition + requiredSpace > pageHeight - margin) {
      doc.addPage();
      yPosition = margin;
    }
  };

  // Split content into lines and process markdown-like syntax
  const lines = content.split("\n");

  lines.forEach((line) => {
    // Skip empty lines but add small space
    if (line.trim() === "") {
      yPosition += 3;
      return;
    }

    // Handle horizontal rules
    if (line.trim() === "---") {
      checkAndAddPage(5);
      doc.setDrawColor(200, 200, 200);
      doc.line(margin, yPosition, pageWidth - margin, yPosition);
      yPosition += 8;
      return;
    }

    // Handle headers
    if (line.startsWith("# ")) {
      checkAndAddPage(15);
      doc.setFontSize(20);
      doc.setFont("helvetica", "bold");
      const text = line.replace("# ", "");
      const wrappedText = doc.splitTextToSize(text, maxWidth);
      doc.text(wrappedText, margin, yPosition);
      yPosition += wrappedText.length * 8 + 5;
      return;
    }

    if (line.startsWith("## ")) {
      checkAndAddPage(12);
      doc.setFontSize(16);
      doc.setFont("helvetica", "bold");
      const text = line.replace("## ", "");
      const wrappedText = doc.splitTextToSize(text, maxWidth);
      doc.text(wrappedText, margin, yPosition);
      yPosition += wrappedText.length * 7 + 4;
      return;
    }

    if (line.startsWith("### ")) {
      checkAndAddPage(10);
      doc.setFontSize(14);
      doc.setFont("helvetica", "bold");
      const text = line.replace("### ", "");
      const wrappedText = doc.splitTextToSize(text, maxWidth);
      doc.text(wrappedText, margin, yPosition);
      yPosition += wrappedText.length * 6 + 3;
      return;
    }

    // Handle list items
    if (line.trim().startsWith("- ") || line.trim().startsWith("* ")) {
      checkAndAddPage(8);
      doc.setFontSize(11);
      doc.setFont("helvetica", "normal");
      const text = line.trim().substring(2);
      const wrappedText = doc.splitTextToSize(text, maxWidth - 5);
      doc.text("•", margin, yPosition);
      doc.text(wrappedText, margin + 5, yPosition);
      yPosition += wrappedText.length * 5 + 2;
      return;
    }

    // Handle bold text (simple version - won't work perfectly with mixed formatting)
    const hasBold = line.includes("**");

    // Regular text
    checkAndAddPage(8);
    doc.setFontSize(11);

    if (hasBold) {
      // Simple bold handling - just make the whole line bold if it contains **
      doc.setFont("helvetica", "bold");
      const text = line.replace(/\*\*/g, "");
      const wrappedText = doc.splitTextToSize(text, maxWidth);
      doc.text(wrappedText, margin, yPosition);
      yPosition += wrappedText.length * 5 + 2;
    } else {
      doc.setFont("helvetica", "normal");
      const wrappedText = doc.splitTextToSize(line, maxWidth);
      doc.text(wrappedText, margin, yPosition);
      yPosition += wrappedText.length * 5 + 2;
    }
  });

  // Save the PDF
  doc.save(filename);
}

export function generateCombinedPDF(
  privacyPolicy: string,
  termsAndConditions: string,
  companyName: string
) {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 20;
  const maxWidth = pageWidth - 2 * margin;
  let yPosition = margin;

  // Helper function to add a new page if needed
  const checkAndAddPage = (requiredSpace: number) => {
    if (yPosition + requiredSpace > pageHeight - margin) {
      doc.addPage();
      yPosition = margin;
    }
  };

  const processDocument = (content: string) => {
    const lines = content.split("\n");

    lines.forEach((line) => {
      if (line.trim() === "") {
        yPosition += 3;
        return;
      }

      if (line.trim() === "---") {
        checkAndAddPage(5);
        doc.setDrawColor(200, 200, 200);
        doc.line(margin, yPosition, pageWidth - margin, yPosition);
        yPosition += 8;
        return;
      }

      if (line.startsWith("# ")) {
        checkAndAddPage(15);
        doc.setFontSize(20);
        doc.setFont("helvetica", "bold");
        const text = line.replace("# ", "");
        const wrappedText = doc.splitTextToSize(text, maxWidth);
        doc.text(wrappedText, margin, yPosition);
        yPosition += wrappedText.length * 8 + 5;
        return;
      }

      if (line.startsWith("## ")) {
        checkAndAddPage(12);
        doc.setFontSize(16);
        doc.setFont("helvetica", "bold");
        const text = line.replace("## ", "");
        const wrappedText = doc.splitTextToSize(text, maxWidth);
        doc.text(wrappedText, margin, yPosition);
        yPosition += wrappedText.length * 7 + 4;
        return;
      }

      if (line.startsWith("### ")) {
        checkAndAddPage(10);
        doc.setFontSize(14);
        doc.setFont("helvetica", "bold");
        const text = line.replace("### ", "");
        const wrappedText = doc.splitTextToSize(text, maxWidth);
        doc.text(wrappedText, margin, yPosition);
        yPosition += wrappedText.length * 6 + 3;
        return;
      }

      if (line.trim().startsWith("- ") || line.trim().startsWith("* ")) {
        checkAndAddPage(8);
        doc.setFontSize(11);
        doc.setFont("helvetica", "normal");
        const text = line.trim().substring(2);
        const wrappedText = doc.splitTextToSize(text, maxWidth - 5);
        doc.text("•", margin, yPosition);
        doc.text(wrappedText, margin + 5, yPosition);
        yPosition += wrappedText.length * 5 + 2;
        return;
      }

      const hasBold = line.includes("**");
      checkAndAddPage(8);
      doc.setFontSize(11);

      if (hasBold) {
        doc.setFont("helvetica", "bold");
        const text = line.replace(/\*\*/g, "");
        const wrappedText = doc.splitTextToSize(text, maxWidth);
        doc.text(wrappedText, margin, yPosition);
        yPosition += wrappedText.length * 5 + 2;
      } else {
        doc.setFont("helvetica", "normal");
        const wrappedText = doc.splitTextToSize(line, maxWidth);
        doc.text(wrappedText, margin, yPosition);
        yPosition += wrappedText.length * 5 + 2;
      }
    });
  };

  // Process Privacy Policy
  processDocument(privacyPolicy);

  // Add page break before Terms
  doc.addPage();
  yPosition = margin;

  // Process Terms and Conditions
  processDocument(termsAndConditions);

  // Save the combined PDF
  doc.save(`${companyName.replace(/[^a-zA-Z0-9]/g, "_")}_Legal_Documents.pdf`);
}

