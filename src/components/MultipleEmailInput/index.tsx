import React, { ChangeEvent, useEffect, useState } from "react";
import { extractEmail, validateEmail } from "@/helpers";
import { toast } from "sonner";

interface MultipleEmailInputProps {
  id?: string;
  onEmailsChange: (emails: string[]) => void;
}

const MultipleEmailInput = ({ id, onEmailsChange }: MultipleEmailInputProps) => {
  const drafts = JSON.parse(localStorage.getItem("drafts") as string) as any;
  const [emails, setEmails] = useState<string[]>(drafts?.to || []);
  const [currentEmail, setCurrentEmail] = useState("");

  const handleEmailChange = (e: ChangeEvent<HTMLInputElement>) => {
    setCurrentEmail(e.target.value);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (["Enter", ",", "Tab"].includes(e.key)) {
      e.preventDefault();
      addEmailIfValid();
    }
  };

  const handleBlur = () => {
    addEmailIfValid();
  };

  const addEmailIfValid = () => {
    const trimmed = currentEmail.trim();
    if (trimmed && validateEmail(trimmed)) {
      setEmails((prev) => [...prev, trimmed]);
      setCurrentEmail("");
    } else if (trimmed) {
      toast.error("Enter valid email address");
    }
  };

  const removeEmail = (index: number) => {
    setEmails((prev) => prev.filter((_, i) => i !== index));
  };

  useEffect(() => {
    onEmailsChange(emails);
  }, [emails, onEmailsChange]);

  return (
    <div className="flex flex-wrap gap-2 mb-1">
      {/* Email Pills */}
      <div className="flex flex-wrap gap-2">
        {emails.map((email, index) => (
          <div
            key={index}
            className="bg-primary text-white rounded px-2 py-1 flex items-center gap-1 text-sm font-medium cursor-pointer"
          >
            <span>{extractEmail(email) || email}</span>
            <button
              onClick={() => removeEmail(index)}
              className="w-5 h-5 bg-white text-gray-600 rounded-full flex items-center justify-center hover:animate-spin transition-transform"
              aria-label="Remove email"
            >
              <span className="text-xs font-bold leading-none">x</span>
            </button>
          </div>
        ))}
      </div>

      {/* Input */}
      <input
        id={id}
        type="text"
        placeholder="Separate multiple emails with comma"
        value={currentEmail}
        onChange={handleEmailChange}
        onKeyDown={handleKeyDown}
        onBlur={handleBlur}
        className={`
          px-2 py-2 w-72 max-w-full ml-2 rounded-md
          bg-transparent border-gray-200 dark:border-gray-600
          text-sm placeholder:text-gray-500 focus:outline-transparent focus:ring-0
          focus:outline-none focus:border-primary hover:border-primary transition-colors
        `}
      />
    </div>
  );
};

export default MultipleEmailInput;