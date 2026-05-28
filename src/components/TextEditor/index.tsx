import { useEffect, useRef, useState, useMemo } from "react";
import "react-quill/dist/quill.snow.css";
import ReactQuill from "react-quill";
import "quill/dist/quill.core.css";
import "quill/dist/quill.snow.css";

// Add custom styles for dropdown positioning with dark mode support
const editorStyles = `
  .ql-toolbar {
    position: relative;
    z-index: 2;
  }
  
  .ql-container {
    position: relative;
    z-index: 1;
    min-height: 30vh;
    overflow: hidden;
  }

  .ql-container:hover {
    border: 1px solid var(--primary-color);
    .ql-container:focus-within {
      outline: 1px solid var(--primary-color);
    }
    .ql-container:hover {
      border: 1px solid var(--primary-color);
    }
  }

  .ql-editor {
    min-height: 30vh;
  }

  .ql-picker {
    position: relative;
    z-index: 3;
  }

  .ql-picker-options {
    position: absolute;
    z-index: 4;
    background-color: white;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  }

  .dark .ql-picker-options {
    background-color: #1e2939;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
    color: #f3f4f6;
  }

  .ql-picker-label {
    position: relative;
    z-index: 3;
  }

  /* Dark mode support for picker items */
  .dark .ql-picker-item {
    color: #f3f4f6;
  }

  .dark .ql-picker-item:hover {
    background-color: #374151;
    color: #f3f4f6;
  }

  .dark .ql-picker-item.ql-selected {
    background-color: #4b5563;
    color: #f3f4f6;
  }

  /* Dark mode support for toolbar */
  .dark .ql-toolbar {
    background-color: #1e2939;
  }

  .dark .quill textarea {
    border-color: #4a5565;
  }

  .dark .ql-toolbar .ql-stroke {
    stroke: #f3f4f6;
  }

  .dark .ql-toolbar .ql-fill {
    fill: #f3f4f6;
  }

  .dark .ql-toolbar button:hover,
  .dark .ql-toolbar button:focus,
  .dark .ql-toolbar button.ql-active {
    background-color: #374151;
  }

  /* Dark mode support for container */
  .dark .ql-container {
    background-color: #1e2939;
    color: #f3f4f6;
  }

  .dark .ql-editor {
    color: #f3f4f6;
  }

  .dark .ql-editor.ql-blank::before {
    color: #9ca3af;
  }
`;

interface Props {
  onChange: (content: any) => void;
  value: any; // incoming / initial value from parent
  loadBody?: any; // optional alternative initial content
  readOnly?: boolean;
  style?: React.CSSProperties;
  className?: string;
  placeholder?: string;
  minHeight?: string;
  showToolbar?: boolean;
  containerStyle?: React.CSSProperties;
  toolbarStyle?: React.CSSProperties;
  editorStyle?: React.CSSProperties;
}

const TextEditor = ({
  onChange,
  loadBody,
  value,
  readOnly = false,
  style,
  className = "textarea",
  placeholder = "Start typing...",
  minHeight = "30vh",
  showToolbar = true,
  containerStyle,
  toolbarStyle,
  editorStyle,
}: Props) => {
  // Register font whitelist just once
  const Quill = (ReactQuill as any).Quill;
  const Font = Quill.import("formats/font");
  Font.whitelist = ["Roboto", "Raleway", "Montserrat", "Lato", "Rubik"];
  Quill.register(Font, true);

  // local editor state (component-controlled). Initialize from props.
  const [body, setBody] = useState<string>(value ?? loadBody ?? "");
  const editorRef = useRef<ReactQuill | null>(null);

  // Generate a stable unique ID for this editor instance
  const editorIdRef = useRef<string>(`text-editor-${Math.random().toString(36).substr(2, 9)}`);
  const containerClassName = useMemo(() => editorIdRef.current, []);

  // Toolbar configuration
  const modules = {
    toolbar: showToolbar ? [
      [{ font: Font.whitelist }],
      [{ header: [1, 2, 3, 4, false] }],
      ["bold", "italic", "underline", "strike"],
      [{ color: [] }, { background: [] }],
      [{ script: "sub" }, { script: "super" }],
      ["blockquote", "code-block"],
      [{ list: "ordered" }, { list: "bullet" }],
      [{ indent: "-1" }, { indent: "+1" }],
      [{ align: [] }],
      ["link", "image", "video"],
      ["clean"],
    ] : false,
    // optional: allow pasting rich content properly
    clipboard: {
      matchVisual: false,
    },
  };

  // include align (and other) formats so Quill supports them
  const formats = [
    "header",
    "font",
    "bold",
    "italic",
    "underline",
    "strike",
    "blockquote",
    "background",
    "code-block",
    "code",
    "script",
    "list",
    "bullet",
    "indent",
    "link",
    "image",
    "video",
    "color",
    "align",
  ];

  // Only sync incoming props -> local state when the incoming props change.
  // NOTE: do not include `body` in deps to avoid loops when body changes.
  useEffect(() => {
    if (loadBody) {
      setBody(loadBody);
    } else if (typeof value !== "undefined") {
      setBody(value);
    }
    // intentionally only depend on loadBody & value
  }, [loadBody, value]);

  // When editor content changes, update local state and notify parent
  const handleEditorChange = (newValue: any) => {
    setBody(newValue);
    onChange(newValue);
  };

  // Optional helper: expose focus method when needed
  const focusEditor = () => {
    editorRef.current?.getEditor().focus();
  };

  // Helper function to convert React CSS properties to CSS string
  const cssObjectToString = (obj: React.CSSProperties): string => {
    return Object.entries(obj)
      .map(([key, value]) => {
        // Convert camelCase to kebab-case
        const cssKey = key.replace(/([A-Z])/g, '-$1').toLowerCase();
        return `      ${cssKey}: ${value};`;
      })
      .join('\n');
  };

  // Generate dynamic styles based on props
  const dynamicStyles = useMemo(() => {
    let styles = `
    .${containerClassName} .ql-container {
      min-height: ${minHeight} !important;
    }`;

    if (toolbarStyle) {
      styles += `
    .${containerClassName} .ql-toolbar {
${cssObjectToString(toolbarStyle)}
    }`;
    }

    if (editorStyle) {
      styles += `
    .${containerClassName} .ql-editor {
${cssObjectToString(editorStyle)}
      min-height: ${minHeight} !important;
    }`;
    }

    return styles;
  }, [containerClassName, minHeight, toolbarStyle, editorStyle]);

  // Merge default style with custom style prop
  const mergedStyle: React.CSSProperties = useMemo(() => ({
    pointerEvents: "auto",
    ...style,
  }), [style]);

  // Merge container styles
  const mergedContainerStyle: React.CSSProperties = useMemo(() => ({
    ...containerStyle,
  }), [containerStyle]);

  return (
    <div className={containerClassName} style={mergedContainerStyle}>
      <style>
        {editorStyles}
        {dynamicStyles}
        {`
          .ql-font-Roboto { font-family: "Roboto", sans-serif; }
          .ql-font-Raleway { font-family: "Raleway", sans-serif; }
          .ql-font-Montserrat { font-family: "Montserrat", sans-serif; }
          .ql-font-Lato { font-family: "Lato", sans-serif; }
          .ql-font-Rubik { font-family: "Rubik", sans-serif; }

          .ql-picker.ql-font .ql-picker-label[data-value="Roboto"]::before,
          .ql-picker.ql-font .ql-picker-item[data-value="Roboto"]::before {
            content: "Roboto"; font-family: "Roboto";
          }
          .ql-picker.ql-font .ql-picker-label[data-value="Raleway"]::before,
          .ql-picker.ql-font .ql-picker-item[data-value="Raleway"]::before {
            content: "Raleway"; font-family: "Raleway";
          }
          .ql-picker.ql-font .ql-picker-label[data-value="Montserrat"]::before,
          .ql-picker.ql-font .ql-picker-item[data-value="Montserrat"]::before {
            content: "Montserrat"; font-family: "Montserrat";
          }
          .ql-picker.ql-font .ql-picker-label[data-value="Lato"]::before,
          .ql-picker.ql-font .ql-picker-item[data-value="Lato"]::before {
            content: "Lato"; font-family: "Lato";
          }
          .ql-picker.ql-font .ql-picker-label[data-value="Rubik"]::before,
          .ql-picker.ql-font .ql-picker-item[data-value="Rubik"]::before {
            content: "Rubik"; font-family: "Rubik";
          }
        `}
      </style>

      <ReactQuill
        ref={(el) => {
          editorRef.current = el;
        }}
        value={body}
        onChange={handleEditorChange}
        modules={modules}
        formats={formats}
        className={className}
        placeholder={placeholder}
        readOnly={readOnly}
        theme="snow"
        style={mergedStyle}
      />
    </div>
  );
};

export default TextEditor;
