import { EditorContent, useEditor, useEditorState } from "@tiptap/react";
import { TextStyleKit } from "@tiptap/extension-text-style";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import Image from "@tiptap/extension-image";
import type { Editor } from "@tiptap/react";
import React, { useEffect, useState } from "react";
import "./editor.scss";
import { Extension } from "@tiptap/core";

const FontSize = Extension.create({
  name: "fontSize",
  addGlobalAttributes() {
    return [
      {
        types: ["textStyle"],
        attributes: {
          fontSize: {
            default: "14px",
            parseHTML: (element) => element.style.fontSize || "14px",
            renderHTML: (attributes) => {
              if (!attributes.fontSize) return {};
              return { style: `font-size: ${attributes.fontSize}` };
            },
          },
        },
      },
    ];
  },
});

interface Props {
  onChange: (content: string) => void;
  value: string;
  loadBody?: string;
}

const extensions = [
  TextStyleKit,
  StarterKit,
  FontSize,
  Link.configure({
    openOnClick: false,
    HTMLAttributes: {
      class: 'editor-link',
      rel: 'noopener noreferrer',
      target: '_blank',
    },
  }),
  Image.configure({
    inline: true,
    allowBase64: true,
    HTMLAttributes: {
      class: 'editor-image',
    },
  }),
];

const fonts = [
  { font: "Inter", value: "Inter,  sans-serif" },
  { font: "Poppins", value: "Poppins, sans-serif" },
  { font: "Roboto", value: "Roboto, sans-serif" },
  { font: "Merriweather", value: "Merriweather, serif" },
  { font: "Courier New", value: "Courier New, monospace" },
  { font: "Raleway", value: "Raleway, sans-serif" },
  { font: "Montserrat", value: "Montserrat, sans-serif" },
  { font: "Lato", value: "Lato, sans-serif" },
  { font: "Rubik", value: "Rubik, sans-serif" },
];

function MenuBar({ editor }: { editor: Editor }) {
  const [font, setFont] = useState("Inter, sans-serif");
  const [fontSize, setFontSize] = useState("14px");
  const [color, setColor] = useState("#000000");
  const [tempFontSize, setTempFontSize] = useState("14");
  const [showLinkModal, setShowLinkModal] = useState(false);
  const [linkUrl, setLinkUrl] = useState("");
  const [linkError, setLinkError] = useState("");
  const [showImageModal, setShowImageModal] = useState(false);
  const [imageUrl, setImageUrl] = useState("");
  const [imageAlt, setImageAlt] = useState("");

  const editorState = useEditorState({
    editor,
    selector: (ctx) => {
      const style = ctx.editor.getAttributes("textStyle");
      return {
        fontFamily: style.fontFamily || "Inter, sans-serif",
        fontSize: style.fontSize || "14px",
        color: style.color || "#000000",
        isBold: ctx.editor.isActive("bold") ?? false,
        canBold: ctx.editor.can().chain().toggleBold().run() ?? false,
        isItalic: ctx.editor.isActive("italic") ?? false,
        canItalic: ctx.editor.can().chain().toggleItalic().run() ?? false,
        isStrike: ctx.editor.isActive("strike") ?? false,
        canStrike: ctx.editor.can().chain().toggleStrike().run() ?? false,
        isCode: ctx.editor.isActive("code") ?? false,
        canCode: ctx.editor.can().chain().toggleCode().run() ?? false,
        canClearMarks: ctx.editor.can().chain().unsetAllMarks().run() ?? false,
        isParagraph: ctx.editor.isActive("paragraph") ?? false,
        isHeading1: ctx.editor.isActive("heading", { level: 1 }) ?? false,
        isHeading2: ctx.editor.isActive("heading", { level: 2 }) ?? false,
        isHeading3: ctx.editor.isActive("heading", { level: 3 }) ?? false,
        isHeading4: ctx.editor.isActive("heading", { level: 4 }) ?? false,
        isHeading5: ctx.editor.isActive("heading", { level: 5 }) ?? false,
        isHeading6: ctx.editor.isActive("heading", { level: 6 }) ?? false,
        isBulletList: ctx.editor.isActive("bulletList") ?? false,
        isOrderedList: ctx.editor.isActive("orderedList") ?? false,
        isCodeBlock: ctx.editor.isActive("codeBlock") ?? false,
        isBlockquote: ctx.editor.isActive("blockquote") ?? false,
        isLink: ctx.editor.isActive("link") ?? false,
        canUndo: ctx.editor.can().chain().undo().run() ?? false,
        canRedo: ctx.editor.can().chain().redo().run() ?? false,
      };
    },
  });

  // Update toolbar state based on active selection
  useEffect(() => {
    const { fontFamily, fontSize, color } = editor.getAttributes("textStyle");
    setFont(fontFamily || "Inter, sans-serif");
    setFontSize(fontSize || "14px");
    setColor(color || "#000000");
    setTempFontSize(parseInt(fontSize || "14").toString());
  }, [editor.state.selection]);

  const handleFontChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    setFont(value);
    editor.chain().focus().setFontFamily(value).run();
  };

  const handleFontSizeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTempFontSize(e.target.value);
  };

  const applyFontSize = () => {
    const newSize = `${tempFontSize}px`;
    setFontSize(newSize);
    editor.chain().focus().setMark("textStyle", { fontSize: newSize }).run();
  };

  const handleColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newColor = e.target.value;
    setColor(newColor);
    editor.chain().focus().setColor(newColor).run();
  };

  // Link handlers
  const validateDomain = (domain: string): boolean => {
    if (!domain.trim()) return false;

    // Remove protocol if present
    const withoutProtocol = domain.replace(/^https?:\/\//i, "").trim();

    // Extract just the host part before any path/query/hash
    const host = withoutProtocol.split("/")[0];
    if (!host) return false;

    // Domain regex: allows domains like example.com, www.example.com, subdomain.example.com
    // Requires at least one dot (domain + TLD) or localhost for development
    // Format: [subdomain.]domain.tld or localhost[:port]
    const domainRegex =
      /^([a-zA-Z0-9]([a-zA-Z0-9\-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,}$|^localhost(:\d+)?$/;

    return domainRegex.test(host);
  };

  const openLinkModal = () => {
    const previousUrl = editor.getAttributes("link").href || "";
    // Remove https:// prefix if present to show only the domain
    const cleanUrl = previousUrl.replace(/^https?:\/\//i, "");
    setLinkUrl(cleanUrl);
    setLinkError("");
    setShowLinkModal(true);
  };

  const setLink = () => {
    if (linkUrl === "") {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      setShowLinkModal(false);
      setLinkUrl("");
      setLinkError("");
      return;
    }

    // Validate domain format
    if (!validateDomain(linkUrl)) {
      setLinkError("Please enter a valid domain (e.g., example.com or www.example.com)");
      return;
    }

    // Remove any existing protocol and prepend https://
    const cleanUrl = linkUrl.replace(/^https?:\/\//i, "").trim();
    const fullUrl = `https://${cleanUrl}`;

    editor
      .chain()
      .focus()
      .extendMarkRange("link")
      .setLink({ href: fullUrl })
      .run();

    setShowLinkModal(false);
    setLinkUrl("");
    setLinkError("");
  };

  const removeLink = () => {
    editor.chain().focus().unsetLink().run();
  };

  // Image handlers
  const openImageModal = () => {
    setShowImageModal(true);
  };

  const addImage = () => {
    if (imageUrl) {
      editor.chain().focus().setImage({ src: imageUrl, alt: imageAlt }).run();
    }
    setShowImageModal(false);
    setImageUrl("");
    setImageAlt("");
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const base64 = event.target?.result as string;
        editor.chain().focus().setImage({ src: base64, alt: file.name }).run();
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="border-b border-gray-300 dark:border-gray-600">
      <div className="control-group">
        <div className="button-group">
          {/* Font Family */}
          <select
            value={font}
            onChange={handleFontChange}
            className="border border-gray-300 dark:border-gray-600 rounded px-2 py-1 text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
          >
            {fonts.map((f) => (
              <option key={f.font} value={f.value} style={{ fontFamily: f.value }}>
                {f.font}
              </option>
            ))}
          </select>

          {/* Font Size */}
          <input
            type="number"
            min={8}
            max={72}
            value={tempFontSize || fontSize}
            onChange={handleFontSizeChange}
            onBlur={applyFontSize}
            onKeyDown={(e) => e.key === "Enter" && applyFontSize()}
            className="w-16 border border-gray-300 dark:border-gray-600 rounded px-1 py-1 text-sm text-center focus:ring-0 focus:border-none focus:outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
          />

          {/* Text Color Picker */}
          <input
            type="color"
            value={color}
            onChange={handleColorChange}
            title="Text Color"
            className="w-12 h-8 p-0 border-none cursor-pointer outline-none"
          />

          <button
            type="button"
            onClick={() => editor.chain().focus().toggleBold().run()}
            disabled={!editorState.canBold}
            className={editorState.isBold ? "is-active" : ""}
          >
            Bold
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleItalic().run()}
            disabled={!editorState.canItalic}
            className={editorState.isItalic ? "is-active" : ""}
          >
            Italic
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleStrike().run()}
            disabled={!editorState.canStrike}
            className={editorState.isStrike ? "is-active" : ""}
          >
            Strike
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleCode().run()}
            disabled={!editorState.canCode}
            className={editorState.isCode ? "is-active" : ""}
          >
            Code
          </button>

          {/* Link buttons */}
          <button
            type="button"
            onClick={openLinkModal}
            className={editorState.isLink ? "is-active" : ""}
          >
            🔗 Link
          </button>
          {editorState.isLink && (
            <button type="button" onClick={removeLink}>
              Unlink
            </button>
          )}

          {/* Image button */}
          <button type="button" onClick={openImageModal}>
            🖼️ Image
          </button>

          {/* Image upload */}
          <button type="button">
            <label className="button cursor-pointer">
              📁 Upload
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>
          </button>

          <button
            type="button"
            onClick={() => editor.chain().focus().unsetAllMarks().run()}
          >
            Clear marks
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().clearNodes().run()}
          >
            Clear nodes
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().setParagraph().run()}
            className={editorState.isParagraph ? "is-active" : ""}
          >
            Paragraph
          </button>
          <button
            type="button"
            onClick={() =>
              editor.chain().focus().toggleHeading({ level: 1 }).run()
            }
            className={editorState.isHeading1 ? "is-active" : ""}
          >
            H1
          </button>
          <button
            type="button"
            onClick={() =>
              editor.chain().focus().toggleHeading({ level: 2 }).run()
            }
            className={editorState.isHeading2 ? "is-active" : ""}
          >
            H2
          </button>
          <button
            type="button"
            onClick={() =>
              editor.chain().focus().toggleHeading({ level: 3 }).run()
            }
            className={editorState.isHeading3 ? "is-active" : ""}
          >
            H3
          </button>
          <button
            type="button"
            onClick={() =>
              editor.chain().focus().toggleHeading({ level: 4 }).run()
            }
            className={editorState.isHeading4 ? "is-active" : ""}
          >
            H4
          </button>
          <button
            type="button"
            onClick={() =>
              editor.chain().focus().toggleHeading({ level: 5 }).run()
            }
            className={editorState.isHeading5 ? "is-active" : ""}
          >
            H5
          </button>
          <button
            type="button"
            onClick={() =>
              editor.chain().focus().toggleHeading({ level: 6 }).run()
            }
            className={editorState.isHeading6 ? "is-active" : ""}
          >
            H6
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleBulletList().run()}
            className={editorState.isBulletList ? "is-active" : ""}
          >
            Bullet list
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleOrderedList().run()}
            className={editorState.isOrderedList ? "is-active" : ""}
          >
            Ordered list
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleCodeBlock().run()}
            className={editorState.isCodeBlock ? "is-active" : ""}
          >
            Code block
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleBlockquote().run()}
            className={editorState.isBlockquote ? "is-active" : ""}
          >
            Blockquote
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().setHorizontalRule().run()}
          >
            Horizontal rule
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().setHardBreak().run()}
          >
            Hard break
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().undo().run()}
            disabled={!editorState.canUndo}
          >
            Undo
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().redo().run()}
            disabled={!editorState.canRedo}
          >
            Redo
          </button>
        </div>
      </div>

      {/* Link Modal */}
      {showLinkModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 w-96 shadow-xl">
            <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-gray-100">Insert Link</h3>
            <div className="mb-4">
              <div className="flex items-center gap-2">
                <h6 className="text-gray-500 dark:text-gray-400 rounded-md px-2 py-1 bg-gray-100 dark:bg-gray-700">https://</h6>
                <input
                  type="text"
                  placeholder="example.com"
                  value={linkUrl}
                  onChange={(e) => {
                    setLinkUrl(e.target.value);
                    if (linkError) setLinkError("");
                  }}
                  className={`w-full border rounded px-3 py-2 focus:outline-none focus:ring bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 ${linkError
                      ? "border-red-500 focus:ring-red-500"
                      : "border-gray-300 dark:border-gray-600 focus:ring-primary"
                    }`}
                  autoFocus
                  onKeyDown={(e) => e.key === "Enter" && setLink()}
                />
              </div>
              {linkError && (
                <p className="text-red-500 dark:text-red-400 text-sm mt-2">{linkError}</p>
              )}
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setShowLinkModal(false);
                  setLinkUrl("");
                }}
                className="px-4 py-2 text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-gray-100"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={setLink}
                disabled={!!linkError}
                className={`px-4 py-2 text-white rounded ${linkError
                    ? "bg-gray-400 dark:bg-gray-600 cursor-not-allowed"
                    : "bg-blue-500 hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-700"
                  }`}
              >
                Insert
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Image Modal */}
      {showImageModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 w-96 shadow-xl">
            <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-gray-100">Insert Image</h3>
            <input
              type="url"
              placeholder="Image URL"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="w-full border border-gray-300 dark:border-gray-600 rounded px-3 py-2 mb-3 focus:outline-none focus:ring focus:ring-primary bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
              autoFocus
            />
            <input
              type="text"
              placeholder="Alt text (optional)"
              value={imageAlt}
              onChange={(e) => setImageAlt(e.target.value)}
              className="w-full border border-gray-300 dark:border-gray-600 rounded px-3 py-2 mb-4 focus:outline-none focus:ring focus:ring-primary bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
              onKeyDown={(e) => e.key === "Enter" && addImage()}
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setShowImageModal(false);
                  setImageUrl("");
                  setImageAlt("");
                }}
                className="px-4 py-2 text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-gray-100"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={addImage}
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-700"
              >
                Insert
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const TextEditor = ({ value, onChange }: Props) => {
  const editor = useEditor({
    extensions,
    content: value,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
  });

  useEffect(() => {
    if (!editor) return;

    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      const link = target.closest('a');

      if (link && link.href) {
        event.preventDefault();

        if (event.ctrlKey || event.metaKey) {
          window.open(link.href, '_blank', 'noopener,noreferrer');
        }
      }
    };

    const editorElement = document.querySelector<HTMLElement>('.ProseMirror');
    if (editorElement) {
      editorElement.addEventListener('click', handleClick);
    }

    return () => {
      if (editorElement) {
        editorElement.removeEventListener('click', handleClick);
      }
    };
  }, [editor]);

  if (!editor) return null;

  return (
    <div className="textEditor prose">
      <MenuBar editor={editor} />
      <EditorContent editor={editor} className="max-h-[50vh] overflow-y-auto bg-white dark:bg-gray-800" />
    </div>
  );
};

export default TextEditor;