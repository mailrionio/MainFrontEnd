import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useUtil } from '@/context/UtilProvider';
import { useCallback, useMemo } from 'react';
import {
  dbCampaignOpts,
  ICampaignDB,
  IndexedDBCrud,
} from '@/helpers/indexedbd.helper';

interface UseEmailTemplatesProps {
  campaignName: string;
  updateCampaign: (showToast?: boolean) => Promise<void>;
}

export const useEmailTemplates = ({ campaignName, updateCampaign }: UseEmailTemplatesProps) => {
  const campaignDB = useMemo(() => new IndexedDBCrud<ICampaignDB>(dbCampaignOpts), []);
  const { setIsCampaign, setTemplate } = useUtil()
  const { id: orgsId, campaignId } = useParams();
  const param = useSearchParams()[0];
  const orgsNum = param.get("orgsNum");
  const navigate = useNavigate();  

  // Memoize campaign ID to prevent unnecessary recalculations
  const cmpId = useMemo(() => `mlrCampaign-${campaignId}`, [campaignId]);

  const navigateToPreview = useCallback((label: string) => {
    localStorage.setItem("isCampaign", JSON.stringify(true));
    localStorage.setItem("campaignName", campaignName);
    setIsCampaign(true);
    navigate(
      `/editor/Email/${label}?campaignId=${campaignId}&orgsId=${orgsId}&orgsNum=${orgsNum}`
    );
  }, [campaignName, navigate, campaignId, orgsId, orgsNum]);

  const navigateToEditor = useCallback(async (
    resetCanvas = true,
    isInit = true,
    label?: string
  ) => {
    try {
    //   await updateCampaign(false);
      localStorage.setItem("initialized", JSON.stringify(isInit));
      localStorage.setItem("campaignName", campaignName);

      if (label) {
        localStorage.setItem("category", JSON.stringify("Email"));
        localStorage.setItem("label", JSON.stringify(label));
        setTemplate({ category: "Email", label });
      }

      const campaign = await campaignDB.get(cmpId);
      if (resetCanvas && campaign) {
        await campaignDB.delete(cmpId);
      }

      navigate(`/editor/campaign/${campaignId}?orgsId=${orgsId}&orgsNum=${orgsNum}`);
    } catch (error) {
      console.error('Error navigating to editor:', error);
    }
  }, [campaignName, campaignDB, cmpId, navigate, campaignId, orgsId, orgsNum]);

  const handleOnContinue = useCallback(async () => {
    localStorage.setItem("initialized", "false");
    await navigateToEditor(false, false);
  }, [navigateToEditor]);

  const handleOnClickBlank = useCallback(async () => {
    localStorage.setItem("initialized", "true");
    await navigateToEditor();
  }, [navigateToEditor]);

  const handleTemplateView = useCallback((label: string) => {
    navigateToPreview(label);
  }, [navigateToPreview]);

  const handleTemplateEdit = useCallback((label: string) => {
    navigateToEditor(true, true, label);
  }, [navigateToEditor]);

  return {
    handleOnContinue,
    handleOnClickBlank,
    handleTemplateView,
    handleTemplateEdit,
  };
}; 