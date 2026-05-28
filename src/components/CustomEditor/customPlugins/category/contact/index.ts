import { contactContent1, contactContent2, contactContent3 } from "./content";
import { contactMedia1, contactMedia2, contactMedia3 } from "./media";
import { Editor } from "grapesjs";

const category = "Contact";

export const contactBlockManager = (editor: Editor) => {
  editor.BlockManager.add("contact-1", {
    label: "Contact 1",
    category,
    media: contactMedia1,
    content: contactContent1,
  });

  editor.BlockManager.add("contact-2", {
    label: "Contact 2",
    category,
    media: contactMedia2,
    content: contactContent2,
  });

  editor.BlockManager.add("contact-3", {
    label: "Contact 3",
    category,
    media: contactMedia3,
    content: contactContent3,
  });
};
