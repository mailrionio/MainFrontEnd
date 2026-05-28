import { statisticMedia1, statisticMedia2, statisticMedia3 } from "./media";
import { Editor } from "grapesjs";
import {
  statisticContent1,
  statisticContent2,
  statisticContent3,
} from "./content";

const category = "Statistic";

export const statisticBlockManager = (editor: Editor) => {
  editor.BlockManager.add("statistic-1", {
    label: "Statistic 1",
    category,
    media: statisticMedia1,
    content: statisticContent1,
  });

  editor.BlockManager.add("statistic-2", {
    label: "Statistic 2",
    category,
    media: statisticMedia2,
    content: statisticContent2,
  });

  editor.BlockManager.add("statistic-3", {
    label: "Statistic 3",
    category,
    media: statisticMedia3,
    content: statisticContent3,
  });
};
