import HeadingEffect from "@/components/TransitionEffects/Heading";
import usePageMetadata from "@/components/UsePageMetadata";
import { ChangeEvent, FormEvent, Fragment, useState } from "react";
import memojiIcon from "@/assets/memoji.svg";
import fileicon from "@/assets/file.svg";
import sendIcon from "@/assets/send.svg";
import "./team-chat.scss";

const TeamChat = () => {
  usePageMetadata({
    title: "Team Chat | Mailrion",
    description: "Chat with your team members here",
  });

  const [chatValue, setChatValue] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!chatValue.trim()) return;
    setChatValue("");
  };
  
  return (
    <div className="teamchat w-full bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden">
      {/* Title */}
      <div className="title px-4 py-2 border-b border-gray-200 dark:border-gray-700">
        <HeadingEffect>Team Chat</HeadingEffect>
      </div>

      {/* Filter */}
      <div className="filter-wrap px-4 py-2 border-b border-gray-200 dark:border-gray-700">
        <div className="flex space-x-4 text-sm">
          {["All", "New message", "Past 7 days"].map((label, i) => (
            <div
              key={i}
              className={`px-3 py-1 rounded-full cursor-pointer transition-colors ${
                i === 0
                  ? "bg-[var(--primary)] text-white"
                  : "hover:bg-gray-100 dark:hover:bg-gray-700"
              }`}
            >
              {label}
            </div>
          ))}
        </div>
      </div>

      {/* Members */}
      <div className="members px-4 py-3 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center font-semibold text-sm text-[var(--primary)] uppercase">
          Team Members
          <span className="ml-2 bg-[var(--primary)] text-white text-xs px-2 rounded-full">
            1
          </span>
        </div>
        <div className="flex mt-2">
          <div className="w-10 h-10 rounded-full border-2 border-white dark:border-gray-800 overflow-hidden mr-2">
            <img
              src="https://picsum.photos/200"
              alt="member"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Chat Container */}
      <div className="chat-container p-4 flex flex-col h-full">
        <div className="chats-wrapper flex-1 overflow-y-auto h-[45vh]">
          <div className="space-y-3">
            {/* Chat: Other */}
            <div className="chat-wrapper border-b border-gray-200 dark:border-gray-700 pb-2">
              <div className="flex items-start space-x-2">
                <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white dark:border-gray-800">
                  <img
                    src="https://picsum.photos/200"
                    alt="member"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <h4 className="text-sm font-medium text-gray-700 dark:text-gray-200">
                      John Doe
                    </h4>
                    <p className="text-xs text-gray-500">12:00 PM</p>
                  </div>
                  <div className="bg-gray-100 dark:bg-gray-800 shadow-sm rounded-tr-lg rounded-bl-lg rounded-br-lg px-3 py-2 text-sm">
                    Hey Olivia, can you please review the latest design when you
                    can?
                  </div>
                </div>
              </div>
            </div>

            {/* Chat: Me */}
            <div className="chat-wrapper me border-b border-gray-200 dark:border-gray-700 pb-2">
              <div className="flex items-start justify-end space-x-2">
                <div className="flex-1 text-right">
                  <div className="flex justify-between items-center mb-1">
                    <p className="text-xs text-gray-500">12:00 PM</p>
                    <h4 className="text-sm font-medium text-gray-700 dark:text-gray-200">
                      Me
                    </h4>
                  </div>
                  <div className="bg-[var(--primary)] text-white shadow-sm rounded-tl-lg rounded-br-lg rounded-bl-lg px-3 py-2 text-sm inline-block">
                    Hey Olivia, can you please review the latest design when you
                    can?
                  </div>
                </div>
                <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white dark:border-gray-800">
                  <img
                    src="https://picsum.photos/200"
                    alt="member"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Duplicate examples for scrolling */}
            {[1, 2].map((i) => (
              <Fragment key={i}>
                <div className="chat-wrapper border-b border-gray-200 dark:border-gray-700 pb-2">
                  <div className="flex items-start space-x-2">
                    <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white dark:border-gray-800">
                      <img
                        src="https://picsum.photos/200"
                        alt="member"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-1">
                        <h4 className="text-sm font-medium text-gray-700 dark:text-gray-200">
                          John Doe
                        </h4>
                        <p className="text-xs text-gray-500">12:00 PM</p>
                      </div>
                      <div className="bg-gray-100 dark:bg-gray-800 shadow-sm rounded-tr-lg rounded-bl-lg rounded-br-lg px-3 py-2 text-sm">
                        Hey Olivia, can you please review the latest design when you can?
                      </div>
                    </div>
                  </div>
                </div>

                <div className="chat-wrapper me border-b border-gray-200 dark:border-gray-700 pb-2">
                  <div className="flex items-start justify-end space-x-2">
                    <div className="flex-1 text-right">
                      <div className="flex justify-between items-center mb-1">
                        <p className="text-xs text-gray-500">12:00 PM</p>
                        <h4 className="text-sm font-medium text-gray-700 dark:text-gray-200">
                          Me
                        </h4>
                      </div>
                      <div className="bg-[var(--primary)] text-white shadow-sm rounded-tl-lg rounded-br-lg rounded-bl-lg px-3 py-2 text-sm inline-block">
                        Hey Olivia, can you please review the latest design when
                        you can?
                      </div>
                    </div>
                    <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white dark:border-gray-800">
                      <img
                        src="https://picsum.photos/200"
                        alt="member"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              </Fragment>
            ))}
          </div>
        </div>

        {/* Input */}
        <form
          className="chat-input mt-4 flex items-center justify-between border-t border-gray-200 dark:border-gray-700 pt-2"
          onSubmit={handleSubmit}
        >
          <div className="flex-1 mr-3">
            <input
              type="text"
              placeholder="Type a message"
              value={chatValue}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                setChatValue(e.target.value)
              }
              className="w-full text-sm bg-transparent focus:outline-none placeholder-gray-400 dark:placeholder-gray-500 text-gray-800 dark:text-gray-200"
            />
          </div>
          <div className="flex items-center space-x-3">
            {chatValue.length > 0 && (
              <button
                className="flex items-center justify-center bg-[var(--primary)] text-white text-sm px-4 py-2 rounded-full gap-1 hover:bg-[var(--primary-dark)] transition-colors"
                type="submit"
              >
                Send
                <img src={sendIcon} alt="send" className="w-4 h-4" />
              </button>
            )}
            <div className="w-6 h-6 cursor-pointer">
              <img src={fileicon} alt="file" className="w-full h-full object-cover" />
            </div>
            <div className="w-6 h-6 cursor-pointer">
              <img src={memojiIcon} alt="emoji" className="w-full h-full object-cover" />
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TeamChat;
