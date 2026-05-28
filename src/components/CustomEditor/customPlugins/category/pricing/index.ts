import { pricingContent1, pricingContent2 } from "./content";
import { pricingMedia1, pricingMedia2 } from "./media";
import { Editor } from "grapesjs";

const category = "Pricing";

export const pricingBlockManager = (editor: Editor) => {
  editor.BlockManager.add("pricing-1", {
    label: "Pricing 1",
    category,
    media: pricingMedia1,
    content: pricingContent1,
  });

  editor.BlockManager.add("pricing-2", {
    label: "Pricing 2",
    category,
    media: pricingMedia2,
    content: pricingContent2,
  });
};
