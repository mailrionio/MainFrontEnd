import { stepContent1, stepContent2, stepContent3 } from "./content";
import { stepMedia1, stepMedia2, stepMedia3 } from "./media";
import { Editor } from "grapesjs";

const category = "Step";

export const stepBlockManager = (editor: Editor) => {
  editor.BlockManager.add("step-1", {
    label: "Step 1",
    category,
    media: stepMedia1,
    content: stepContent1,
  });

  editor.BlockManager.add("step-2", {
    label: "Step 2",
    category,
    media: stepMedia2,
    content: stepContent2,
  });

  editor.BlockManager.add("step-3", {
    label: "Step 3",
    category,
    media: stepMedia3,
    content: stepContent3,
  });
};
