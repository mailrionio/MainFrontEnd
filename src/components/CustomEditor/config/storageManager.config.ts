import {
  getLandingPageTemplateAPI,
  updateLandingPageDetailsAPI,
} from "@/services/landingPage/landingPage-api";
import { StorageManagerConfig } from "grapesjs";
import { stripQuotes } from "@/helpers/strip";
import {
  showCampaignIndexAPI,
  updateCampaignAPI,
} from "@/services/campaign/campaign-api";
import { IGrapesCanvas } from ".";

export const storageManagerCampaign = (
  userId: string,
  campaignId: string,
  orgId: string,
  otherData: {},
  canvasData?: IGrapesCanvas,
  refetchCampaign?: any,
  refetchAllCampaigns?: any
): StorageManagerConfig => {
  const saveRemoteCampaign = async (data: any) => {
    try {
      const { screenshot, editor, headContent, ...restData } = data;
      const userId = restData.userId;
      const html = editor.getHtml();
      const css = editor.getCss();
      const cvData = restData.canvasData || { styles: [], scripts: [] };

      // Save Campaign
      const campaignId = restData.campaignId;

      const emailBuilder = {
        userId,
        campaignId,
        canvasData: cvData,
        content: {
          html,
          css,
          headContent,
        },
      };

      const resp = await updateCampaignAPI({
        screenshot,
        email_builder: emailBuilder,
        organizationID: orgId,
        campaignID: campaignId,
      });

      // Refetch Campaign Data
      refetchCampaign();
      refetchAllCampaigns();

      if (!resp) {
        return null;
      }

      const emailBuilderResp = resp.message.attributes.email_builder;

      if (!emailBuilderResp || !emailBuilderResp.attributes) {
        return null;
      }

      let { assets, canvasData, content, pages, dataSources, styles, symbols } =
        emailBuilderResp.attributes;

      let { email_builder, ...restCampaignData } = resp.message.attributes;

      content = stripQuotes(restCampaignData.content);

      const projData = {
        userId,
        campaignId,
        assets,
        canvasData,
        content: content,
        pages: stripQuotes(pages),
        dataSources,
        styles,
        symbols,
        campaign: restCampaignData,
      };

      return projData;
    } catch (error) {
      console.error("Error in saveRemoteCampaign => ", error);
      return null;
    }
  };

  const loadRemoteCampaign = async (campaignId: string, orgId: string) => {
    const data = await showCampaignIndexAPI({
      organization_id: orgId,
      campaign_id: campaignId,
    });

    if (!data) return null;
    const emailBuilderResp = data.message.attributes.email_builder;
    if (!emailBuilderResp || !emailBuilderResp.attributes) return null;

    const { assets, canvasData, content, pages, dataSources, styles, symbols } =
      emailBuilderResp.attributes;

    const { email_builder, ...restCampaignData } = data.message.attributes;

    const projData = {
      userId,
      campaignId,
      assets,
      canvasData,
      content,
      pages,
      dataSources,
      styles,
      symbols,
      campaign: restCampaignData,
    };

    return projData;
  };

  const opts: StorageManagerConfig = {
    id: "mlr-", // Prefix identifier that will be used on parameters
    type: "indexeddb", // Type of the storage
    autosave: false, // Store data automatically
    autoload: false, // Autoload stored data on init
    stepsBeforeSave: 1, // If autosave enabled, indicates how many changes are necessary before store method is triggered
    onStore: async (data, editor) => {
      const { screenshot, headContent, ...restData } = data;

      const combinedData = {
        userId,
        campaignId,
        ...otherData,
        canvasData,
        ...restData,
      };

      const respData = await saveRemoteCampaign({
        ...combinedData,
        screenshot,
        editor,
        headContent,
      });

      return respData;
    },
    onLoad: async () => {
      const remoteData = await loadRemoteCampaign(campaignId, orgId);
      return remoteData;
    },
  };

  return opts;
};

export const storageManagerPage = (
  userId: string,
  pageId: string,
  otherData: {},
  canvasData?: IGrapesCanvas,
  refetchPage?: any,
  refetchAllPages?: any
): StorageManagerConfig => {
  const saveRemotePage = async (data: any, isInitialSave: boolean) => {
    try {
      const { screenshot, editor, headContent, ...restData } = data;
      const pageId = restData.pageId;
      const userId = restData.userId;
      const html = editor.getHtml();
      const css = editor.getCss();
      const cvData = restData.canvasData || { styles: [], scripts: [] };

      // Update Page Data
      if (isInitialSave) {
        const resp = await updateLandingPageDetailsAPI({
          pageId,
          screenshot: screenshot as File,
          content: {
            html,
            css,
            headContent,
          },
        });

        refetchPage();
        refetchAllPages();

        if (!resp || !resp.Pages) return null;
        const respData = resp.Pages.attributes;

        const projData = {
          userId,
          pageId,
          assets: respData.assets,
          canvasData: respData.canvasData,
          content: respData.content,
          pages: respData.pages,
          dataSources: respData.dataSources,
          styles: respData.styles,
          symbols: respData.symbols,
        };

        return projData;
      }

      const payload = {
        canvasData: cvData,
        pageId,
        ...restData,
        content: {
          html,
          css,
          headContent,
        },
        screenshot,
      };

      const resp = await updateLandingPageDetailsAPI(payload);

      refetchPage();
      refetchAllPages();

      if (resp && !resp.Pages) return null;

      return restData;
    } catch (error) {
      console.error("Error in saveRemote => ", error);
      return null;
    }
  };

  const loadRemotePage = async (pageId: string) => {
    const data = await getLandingPageTemplateAPI(pageId);

    // Handle error cases early
    if (!data) return null;

    const respData = data.data.attributes;

    const projData = {
      userId,
      pageId: `${respData.pageId}`,
      assets: respData.assets,
      canvasData: respData.canvasData,
      content: respData.content,
      pages: respData.pages,
      dataSources: respData.dataSources,
      styles: respData.styles,
      symbols: respData.symbols,
    };

    return projData;
  };

  const opts: StorageManagerConfig = {
    id: "mlr-", // Prefix identifier that will be used on parameters
    type: "indexeddb", // Type of the storage
    autosave: false, // Store data automatically
    autoload: false, // Autoload stored data on init
    stepsBeforeSave: 1, // If autosave enabled, indicates how many changes are necessary before store method is triggered
    onStore: async (data, editor) => {
      const { screenshot, headContent, isInitialSave, ...restData } = data;

      const combinedData = {
        userId,
        pageId,
        ...otherData,
        canvasData,
        ...restData,
      };

      const respData = await saveRemotePage(
        { ...combinedData, screenshot, editor, headContent },
        isInitialSave
      );

      return respData;
    },
    onLoad: async () => {
      const remoteData = await loadRemotePage(pageId);
      return remoteData;
    },
  };

  return opts;
};
