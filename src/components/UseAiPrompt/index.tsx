import { useAIGenerators } from "@/services/organization/use-organization";
import { BsFillSendFill } from "react-icons/bs";
import GeneralModal from "../GeneralModal";
import ButtonSpinner from "../ButtonSpiner";
import { IoMdSend } from "react-icons/io";
import { handleCopy } from "@/helpers";
import { useState } from "react";
import Button from "../Button";

type Props = {
  title: string;
  samples: string[];
  promptType: string;
  onClose: () => void;
  handleUse: (value: string) => void;
};

const UseAiPrompt = ({
  onClose,
  samples,
  title,
  promptType,
  handleUse,
}: Props) => {
  const [prompt, setPrompt] = useState<string>("");
  const [generateLoading, setGenerateLoading] = useState<boolean>(false);
  const [generated, setGenerated] = useState<string[]>([]);
  const { mutateAsync } = useAIGenerators();

  const handleGeneratePrompts = async (value: string) => {
    if (!value.trim()) return;
    setGenerateLoading(true);
    try {
      const res = (await mutateAsync(`${value} for ${promptType}`)) as any;
      if (res.status === 200) {
        const aiText = res.data.ai.replace(/^"|"$/g, "").trim();
        setGenerated((prev) => [...prev, aiText]);
      }
    } catch (err) {
      console.error("AI generation failed:", err);
    } finally {
      setGenerateLoading(false);
    }
  };

  return (
    <GeneralModal
      title="Use our powerful AI generator"
      subTitle={title}
      width="650px"
      height="560px"
      handleClose={onClose}
    >
      <div className="flex flex-col h-full">
        {/* Body */}
        <div className="flex-1 overflow-y-auto px-1 py-2 space-y-4">
          {/* Samples */}
          {generated.length === 0 && samples.length > 0 && (
            <>
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Try:
              </p>
              <div className="flex flex-wrap gap-2">
                {samples.map((s) => (
                  <button
                    key={s}
                    onClick={() => handleGeneratePrompts(s)}
                    className="px-3 py-1.5 text-sm font-medium text-white bg-primary hover:bg-primary-dark rounded-md transition-colors"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </>
          )}

          {/* Generated Prompts */}
          {generated.length > 0 && (
            <ul className="space-y-3">
              {generated.map((g, i) => (
                <li
                  key={i}
                  className="flex items-center justify-between p-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                >
                  <span className="flex-1 pr-3 text-sm">{g}</span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleCopy(g)}
                      className="text-xs text-gray-600 dark:text-gray-400 hover:text-primary transition-colors"
                      title="Copy"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                        />
                      </svg>
                    </button>
                    <Button
                      text="Use"
                      onClick={() => handleUse(g)}
                      className="text-xs px-3 py-1"
                    />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Input */}
        <div className="flex items-center gap-2 p-2 border-t border-gray-300 dark:border-gray-700 mt-auto">
          <input
            type="text"
            name="prompt"
            value={prompt}
            placeholder="Describe your prompt"
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleGeneratePrompts(prompt)}
            className={`
              flex-1 px-3 py-2 text-sm text-gray-900 dark:text-white bg-white dark:bg-gray-800
              border border-gray-300 dark:border-gray-600 rounded-md
              focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary
              placeholder:text-gray-500 dark:placeholder:text-gray-400
            `}
          />
          <button
            onClick={() => handleGeneratePrompts(prompt)}
            disabled={generateLoading || !prompt.trim()}
            className="flex items-center justify-center w-10 h-10 text-primary disabled:text-gray-400 dark:disabled:text-gray-600 transition-colors"
            aria-label="Generate"
          >
            {generateLoading ? (
              <ButtonSpinner />
            ) : !prompt.trim() ? (
              <IoMdSend className="w-5 h-5 opacity-60 cursor-not-allowed" />
            ) : (
              <BsFillSendFill className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>
    </GeneralModal>
  );
};

export default UseAiPrompt;