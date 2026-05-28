import { ecommerceContent1, ecommerceContent2, ecommerceContent3 } from "./content";
import { ecommerceMedia1, ecommerceMedia2, ecommerceMedia3 } from "./media";
import { Editor } from "grapesjs";

const category = "Ecommerce";

export const ecommerceBlockManager = (editor: Editor) => {
  editor.BlockManager.add("ecommerce-1", {
    label: "Ecommerce 1",
    category,
    media: ecommerceMedia1,
    content: ecommerceContent1,
  });

  editor.BlockManager.add("ecommerce-2", {
    label: "Ecommerce 2",
    category,
    media: ecommerceMedia2,
    content: ecommerceContent2,
  });

  editor.BlockManager.add("ecommerce-3", {
    label: "Ecommerce 3",
    category,
    media: ecommerceMedia3,
    content: ecommerceContent3,
  });
};
