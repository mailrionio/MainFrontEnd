import { content1, content2, content3, content4, content5 } from "./content";
import { Editor } from "grapesjs";
import {
  contentMedia1,
  contentMedia2,
  contentMedia3,
  contentMedia4,
  contentMedia5,
} from "./media";

const category = "Content";

export const contentBlockManager = (editor: Editor) => {
  editor.BlockManager.add("content-1", {
    label: "Content 1",
    category,
    media: contentMedia1,
    content: content1,
  });

  editor.BlockManager.add("content-2", {
    label: "Content 2",
    category,
    media: contentMedia2,
    content: content2,
  });

  editor.BlockManager.add("content-3", {
    label: "Content 3",
    category,
    media: contentMedia3,
    content: content3,
  });

  editor.BlockManager.add("content-4", {
    label: "Content 4",
    category,
    media: contentMedia4,
    content: content4,
  });

  editor.BlockManager.add("content-5", {
    label: "Content 5",
    category,
    media: contentMedia5,
    content: content5,
  });

  editor.BlockManager.add("content-6", {
    label: "Content 6",
    category,
    media: contentMedia3,
    content: content3,
  });

  editor.BlockManager.add("content-7", {
    label: "Content 7",
    category,
    media: contentMedia4,
    content: content4,
  });

  editor.BlockManager.add("content-8", {
    label: "Content 8",
    category,
    media: contentMedia5,
    content: content5,
  });
};
