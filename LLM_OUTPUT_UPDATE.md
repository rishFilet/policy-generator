# LLM Output Format Update - A4 PDF HTML Templates

## Overview

The LLM agent that produces final generated documents has been updated to output properly formatted HTML files with embedded CSS styling optimized for A4 PDF rendering.

## What Changed

### 1. LLM System Prompts Updated

**File:** `src/components/LLMReview.tsx`

#### Review Prompt

Added instruction to the review prompt:

```
IMPORTANT: The documents are HTML files with specific CSS styling
for A4 PDF rendering. Do NOT modify the CSS or HTML structure.
Only review the content.
```

#### Apply Changes Prompt

Added critical instructions for HTML output:

```
CRITICAL INSTRUCTIONS FOR HTML OUTPUT:
1. The documents are HTML files with embedded CSS for A4 PDF rendering
2. Do NOT modify, remove, or change the CSS styles in any way
3. Do NOT change the HTML structure (head, body, style tags)
4. Only update the CONTENT within the body tags
5. Preserve all existing HTML tags (h1, h2, h3, p, ul, li, etc.)
6. Preserve all CSS classes (muted, box, small, mono, note)
7. Return the complete, fully-substituted HTML files
8. The HTML should be ready for A4 PDF rendering
```

### 2. HTML Export Updated

**File:** `src/utils/documentGenerator.ts`

The `downloadAsHTML()` function now:

1. **Detects Full HTML** - Checks if content is already a complete HTML document
2. **Preserves Complete HTML** - If content starts with `<!DOCTYPE` or `<html`, uses it as-is
3. **A4 PDF Styling** - Uses professional CSS from the templates for A4 rendering
4. **CSS Classes** - Includes all necessary CSS classes: `.muted`, `.box`, `.small`, `.mono`, `.note`

### 3. CSS Template Integration

The HTML export now uses the exact CSS from your templates:

```css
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

/* Plus all other styles from css_block_llm_output.html */
```

## LLM Behavior

### When Reviewing Documents

The LLM will:

- ✅ Analyze the content for legal accuracy
- ✅ Identify missing or problematic sections
- ✅ Provide specific, actionable suggestions
- ❌ NOT modify CSS or HTML structure
- ❌ NOT suggest CSS/styling changes

### When Applying Changes

The LLM will:

- ✅ Update content within body tags
- ✅ Preserve all HTML structure and tags
- ✅ Maintain CSS classes and styling
- ✅ Return complete, valid HTML files
- ✅ Ensure A4 PDF readiness
- ❌ NOT remove or modify CSS
- ❌ NOT change HTML document structure

## Expected Output Format

### Privacy Policy HTML Structure

```html
<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8" />
    <title>Company Name Privacy Policy</title>
    <style>
      /* A4 PDF CSS from template */
    </style>
  </head>
  <body>
    <h1>Company Name Privacy Policy</h1>
    <p class="muted">Effective date: January 1, 2025</p>

    <!-- Content sections with proper HTML tags -->
    <h2>1. Introduction</h2>
    <p>...</p>

    <!-- Using CSS classes where appropriate -->
    <div class="box">
      <p>
        <strong>Email:</strong> <span class="mono">privacy@example.com</span>
      </p>
    </div>
  </body>
</html>
```

### Terms & Conditions HTML Structure

Same structure as privacy policy, with terms-specific content.

## Template Variables

The templates use placeholder variables that should be substituted:

- `{{ORG_NAME}}` - Company/organization name
- `{{EFFECTIVE_DATE}}` - Policy effective date
- `{{WEBSITE_URL}}` - Company website URL
- `{{PRIVACY_EMAIL}}` - Privacy contact email
- `{{LEGAL_EMAIL}}` - Legal contact email
- `{{POSTAL_ADDRESS}}` - Company postal address
- `{{RETENTION_*}}` - Various retention period variables

## CSS Classes Available

The following CSS classes are available for use:

- `.muted` - Gray, smaller text (9.5pt)
- `.box` - Bordered box with light background
- `.small` - Small text (9pt)
- `.mono` - Monospace font (9.5pt)
- `.note` - Yellow note box with border

## Benefits

### For PDF Generation

1. **Proper A4 Sizing** - `@page` rules ensure correct PDF dimensions
2. **Print Margins** - 20mm margins on all sides
3. **Professional Typography** - Arial font at 11pt with 1.45 line height
4. **Consistent Formatting** - All documents use same styling
5. **Print-Ready** - Can be directly printed or saved as PDF

### For LLM Integration

1. **Clear Instructions** - LLM knows not to modify structure
2. **Content Focus** - LLM only updates legal content
3. **Structure Preservation** - HTML/CSS stays intact
4. **Complete Output** - LLM returns full, valid HTML files
5. **A4 Compatibility** - Output is immediately PDF-ready

## Testing the Update

### To Verify LLM Output:

1. Complete the wizard and generate documents
2. Use the AI Review feature
3. Accept some suggestions
4. Download as HTML
5. Verify:
   - ✅ HTML has complete DOCTYPE and structure
   - ✅ CSS is embedded in `<style>` tag
   - ✅ Content is properly formatted
   - ✅ CSS classes are used correctly
   - ✅ Opens properly in browser
   - ✅ Prints/saves as PDF correctly

### Example Test:

```bash
# Generate documents
npm run dev

# Complete wizard
# Enter AI Review
# Accept 2-3 suggestions
# Download HTML
# Open in browser
# Print to PDF (Cmd/Ctrl+P)
# Verify A4 layout
```

## Troubleshooting

### If LLM Removes CSS:

The prompt clearly instructs not to modify CSS. If this happens:

1. Check API response
2. Verify system prompt is sent correctly
3. Try with different suggestions
4. Report as an issue

### If HTML Structure Breaks:

The LLM should preserve all HTML tags. If broken:

1. Check if original document was valid HTML
2. Verify LLM received complete HTML
3. Check for special characters in content
4. Escape HTML entities if needed

### If PDF Layout is Wrong:

1. Verify `@page` CSS is present
2. Check margins are 20mm
3. Ensure font sizes are in points (pt)
4. Verify browser PDF settings

## Implementation Details

### Code Changes Summary

**LLMReview.tsx:**

- Added HTML-aware instructions to review prompt
- Added detailed HTML preservation instructions to apply prompt
- Changed JSON response to expect complete HTML

**documentGenerator.ts:**

- Added HTML detection logic
- Updated CSS to match A4 PDF templates
- Added support for passing through complete HTML

### Backward Compatibility

- ✅ Markdown documents still work (converted to HTML)
- ✅ Existing generation still works
- ✅ PDF export still works
- ✅ All export formats still work

### No Breaking Changes

- All existing functionality preserved
- LLM output now more professional
- PDF rendering improved
- No API changes required

## Future Enhancements

Potential improvements:

1. **Template Customization** - Let users choose CSS themes
2. **Variable Validation** - Check all variables are substituted
3. **HTML Validation** - Verify HTML before saving
4. **CSS Minification** - Reduce file size
5. **Multi-Page PDFs** - Better page break handling

## Summary

✅ LLM now outputs professional A4 PDF-ready HTML  
✅ CSS styling matches your templates exactly  
✅ HTML structure is preserved through AI review  
✅ All content changes are applied cleanly  
✅ Documents are immediately print/PDF-ready  
✅ Backward compatible with existing generation

The LLM agent now produces production-quality HTML documents with proper A4 PDF styling that can be directly printed or saved as PDF without any additional processing!










