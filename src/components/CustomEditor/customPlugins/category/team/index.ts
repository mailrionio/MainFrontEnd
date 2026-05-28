import { teamContent1, teamContent2, teamContent3 } from "./content";
import { teamMedia1, teamMedia2, teamMedia3 } from "./media";
import { Editor } from "grapesjs";

const category = "Team";

export const teamBlockManager = (editor: Editor) => {
  editor.BlockManager.add("team-1", {
    label: "Team 1",
    category,
    media: teamMedia1,
    content: teamContent1,
  });

  editor.BlockManager.add("team-2", {
    label: "Team 2",
    category,
    media: teamMedia2,
    content: teamContent2,
  });

  editor.BlockManager.add("team-3", {
    label: "Team 3",
    category,
    media: teamMedia3,
    content: teamContent3,
  });
};
