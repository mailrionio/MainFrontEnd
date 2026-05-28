import { galleryContent1, galleryContent2, galleryContent3 } from "./content";
import { galleryMedia1, galleryMedia2, galleryMedia3 } from "./media";
import { Editor } from "grapesjs";

const category = "Gallery";

export const galleryBlockManager = (editor: Editor) => {
  editor.BlockManager.add("gallery-1", {
    label: "Gallery 1",
    category,
    media: galleryMedia1,
    content: galleryContent1,
  });

  editor.BlockManager.add("gallery-2", {
    label: "Gallery 2",
    category,
    media: galleryMedia2,
    content: galleryContent2,
  });

  editor.BlockManager.add("gallery-3", {
    label: "Gallery 3",
    category,
    media: galleryMedia3,
    content: galleryContent3,
  });
};
