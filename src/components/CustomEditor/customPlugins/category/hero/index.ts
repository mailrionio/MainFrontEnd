import { Editor } from "grapesjs";
import {
  heroContent1,
  heroContent2,
  heroContent3,
  heroContent6,
} from "./content";
import {
  heroMedia1,
  heroMedia2,
  heroMedia3,
  heroMedia4,
  heroMedia5,
  heroMedia6,
} from "./media";

const category = "Hero";

export const heroBlockManager = (editor: Editor) => {
  editor.BlockManager.add("hero-1", {
    label: "Hero 1",
    category,
    media: heroMedia1,
    content: heroContent1,
  });

  editor.BlockManager.add("hero-2", {
    label: "Hero 2",
    category,
    media: heroMedia2,
    content: heroContent2,
  });

  editor.BlockManager.add("hero-3", {
    label: "Hero 3",
    category,
    media: heroMedia3,
    content: heroContent3,
  });

  editor.BlockManager.add("hero-4", {
    label: "Hero 4",
    category,
    media: heroMedia4,
    content: heroContent1,
  });

  editor.BlockManager.add("hero-5", {
    label: "Hero 5",
    category,
    media: heroMedia5,
    content: heroContent2,
  });

  editor.BlockManager.add("hero-6", {
    label: "Hero 6",
    category,
    media: heroMedia6,
    content: heroContent6,
  });
};
