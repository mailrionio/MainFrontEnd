import { ctaContent1, ctaContent2, ctaContent3, ctaContent4 } from "./content";
import { ctaMedia1, ctaMedia2, ctaMedia3, ctaMedia4 } from "./media";
import { Editor } from "grapesjs";

const category = "CTA";

export const ctaBlockManager = (editor: Editor) => {
  editor.BlockManager.add("CTA-1", {
    label: "CTA 1",
    category,
    media: ctaMedia1,
    content: ctaContent1,
  });

  editor.BlockManager.add("CTA-2", {
    label: "CTA 2",
    category,
    media: ctaMedia2,
    content: ctaContent2,
  });

  editor.BlockManager.add("CTA-3", {
    label: "CTA 3",
    category,
    media: ctaMedia3,
    content: ctaContent3,
  });

  editor.BlockManager.add("CTA-4", {
    label: "CTA 4",
    category,
    media: ctaMedia4,
    content: ctaContent4,
  });

};
