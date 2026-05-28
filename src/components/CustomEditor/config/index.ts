import { BuilderUploadData } from "@/services/builderUpload/builderUpload-interfaces";
import { plugins, pluginsOpts } from "./plugins.config";
import { deviceManager } from "./deviceManager.config";
import { styleManager } from "./styleManager.config";
import { assetManager } from "./assetManager.config";
import "grapesjs/dist/css/grapes.min.css";
import { canvas } from "./canvas.config";
import { panels } from "./panels.config";
import { EditorConfig } from "grapesjs";
import {
  storageManagerCampaign,
  storageManagerPage,
} from "./storageManager.config";

export interface IGrapesCanvas {
  styles: string[];
  scripts: string[];
}

export const GrapesjsCampaignConfig = (
  userId: string,
  campaignId: string,
  orgId: string,
  otherData: {},
  assetArr: BuilderUploadData[],
  canvasData?: IGrapesCanvas,
  refetchCampaign?: any,
  refetchAllCampaigns?: any
) => {
  const isCampaign = true;
  const config: EditorConfig = {
    container: "#gjs",
    fromElement: true,
    height: "100%",
    width: "auto",
    showDevices: false,
    avoidInlineStyle: true,
    forceClass: false,
    blockManager: {
      appendTo: "#blocks",
    },
    deviceManager,
    layerManager: {
      appendTo: ".layers-container",
    },
    panels,
    domComponents: {},
    assetManager: assetManager(assetArr),
    plugins: plugins(campaignId, isCampaign),
    pluginsOpts,
    colorPicker: { appendTo: "parent", offset: { top: 26, left: -180 } },
    selectorManager: {
      appendTo: "#traits-container",
      componentFirst: true,
    },
    traitManager: {
      appendTo: "#traits-container",
    },
    styleManager,
    storageManager: storageManagerCampaign(
      userId,
      campaignId,
      orgId,
      otherData,      
      canvasData,
      refetchCampaign,
      refetchAllCampaigns
    ),
    canvas: canvas(isCampaign),
  };

  return config;
};

export const GrapesjsPageConfig = (
  userId: string,
  pageId: string,
  otherData: {},
  assetArr: BuilderUploadData[],
  canvasData?: IGrapesCanvas,
  refetchPage?: any,
  refetchAllPages?: any
) => {
  const isCampaign = false;
  const config: EditorConfig = {
    container: "#gjs",
    fromElement: true,
    height: "100%",
    width: "auto",
    showDevices: false,
    avoidInlineStyle: true,
    forceClass: false,
    blockManager: {
      appendTo: "#blocks",
    },
    deviceManager,
    layerManager: {
      appendTo: ".layers-container",
    },
    panels,
    domComponents: {},
    assetManager: assetManager(assetArr),
    plugins: plugins(pageId, isCampaign),
    pluginsOpts,
    colorPicker: { appendTo: "parent", offset: { top: 26, left: -180 } },
    selectorManager: {
      appendTo: "#traits-container",
      componentFirst: true,
    },
    traitManager: {
      appendTo: "#traits-container",
    },
    styleManager,
    storageManager: storageManagerPage(
      userId,
      pageId,
      otherData,
      canvasData,
      refetchPage,
      refetchAllPages
    ),
    canvas: canvas(isCampaign),
  };

  return config;
};
