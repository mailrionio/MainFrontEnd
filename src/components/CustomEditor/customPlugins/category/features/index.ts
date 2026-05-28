import {
  featuresContent1,
  featuresContent2,
  featuresContent3,
  featuresContent6,
  featuresContent7,
  featuresContent8,
} from "./content";
import {
  featuresMedia1,
  featuresMedia2,
  featuresMedia3,
  featuresMedia4,
  featuresMedia5,
  featuresMedia6,
  featuresMedia7,
  featuresMedia8,
} from "./media";
import { Editor } from "grapesjs";

const category = "Features";

export const featuresBlockManager = (editor: Editor) => {
  editor.BlockManager.add("features-1", {
    label: "Feature 1",
    category,
    media: featuresMedia1,
    content: featuresContent1,
  });

  editor.BlockManager.add("features-2", {
    label: "Feature 2",
    category,
    media: featuresMedia2,
    content: featuresContent2,
  });

  editor.BlockManager.add("features-3", {
    label: "Feature 3",
    category,
    media: featuresMedia3,
    content: featuresContent3,
  });

  editor.BlockManager.add("features-4", {
    label: "Feature 4",
    category,
    media: featuresMedia4,
    content: featuresContent1,
  });

  editor.BlockManager.add("features-5", {
    label: "Feature 5",
    category,
    media: featuresMedia5,
    content: featuresContent2,
  });

  editor.BlockManager.add("features-6", {
    label: "Feature 6",
    category,
    media: featuresMedia6,
    content: featuresContent6,
  });

  editor.BlockManager.add("features-7", {
    label: "Feature 7",
    category,
    media: featuresMedia7,
    content: featuresContent7,
  });

  editor.BlockManager.add("features-8", {
    label: "Feature 8",
    category,
    media: featuresMedia8,
    content: featuresContent8,
  });
};
