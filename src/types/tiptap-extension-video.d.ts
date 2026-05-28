import "@tiptap/core";

declare module "@tiptap/core" {
  interface Commands<ReturnType> {
    video: {
      /**
       * Set a video node
       */
      setVideo: (options: { src: string }) => ReturnType;
    };
  }
}

declare module "tiptap-extension-video" {
  import { Node } from "@tiptap/core";

  interface VideoOptions {
    inline?: boolean;
    HTMLAttributes?: Record<string, any>;
  }

  const Video: Node<VideoOptions, any>;
  export default Video;
}
