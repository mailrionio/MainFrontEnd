export const inlineHTMLContent = (html: string): string => {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, "text/html");

  // Apply box-sizing to body
  const body = doc.body;
  const currentBodyStyle = body.getAttribute("style") || "";
  body.setAttribute(
    "style",
    mergeStyles(currentBodyStyle, "box-sizing: border-box;")
  );

  // Process <style> tags
  const styleTags = doc.head.querySelectorAll("style");
  styleTags.forEach((styleTag) => {
    const cssText = styleTag.textContent || "";
    const rules = cssText.match(/[^{]+\{[^}]+\}/g) || [];

    for (const rule of rules) {
      const [rawSelector, rawDeclarations] = rule.split("{");
      const selector = rawSelector.trim();
      const declarations = rawDeclarations.replace("}", "").trim();

      // Skip universal box-sizing rule
      if (selector === "*" && declarations.includes("box-sizing")) {
        continue;
      }

      if (selector.startsWith(".") || selector.startsWith("#")) {
        const elements = doc.querySelectorAll<HTMLElement>(selector);
        elements.forEach((el) => {
          const currentStyle = el.getAttribute("style") || "";
          el.setAttribute("style", mergeStyles(currentStyle, declarations));
        });
      }
    }

    styleTag.remove();
  });

  return doc.documentElement.outerHTML;
};

const mergeStyles = (existing: string, incoming: string): string => {
  const styleMap = new Map<string, string>();

  const parse = (styles: string) => {
    styles.split(";").forEach((decl) => {
      const [prop, val] = decl.split(":").map((s) => s.trim());
      if (prop && val) styleMap.set(prop, val);
    });
  };

  parse(existing);
  parse(incoming);

  return Array.from(styleMap.entries())
    .map(([k, v]) => `${k}: ${v}`)
    .join("; ");
};
