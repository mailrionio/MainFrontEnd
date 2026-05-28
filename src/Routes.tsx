import { Route, Routes as Switch } from "react-router-dom";
import { NotFound } from "./pages";
import AIsplitMailing from "./pages/AISplitMailing";
import CreateABTest from "./pages/AISplitMailing/CreateABTest";
import Account from "./pages/Account";
import CloudStorage from "./pages/Account/CloudStorage";
import Aws from "./pages/Account/Organization/Integrations/Aws";
import MailGun from "./pages/Account/Organization/Integrations/MailGun";
import SendGrid from "./pages/Account/Organization/Integrations/SendGrid";
import Smtp from "./pages/Account/Organization/Integrations/Smtp";
import Webhook from "./pages/Account/Organization/Integrations/Webhook";
import BadProtocal from "./pages/BadProtocol";
import EmailScrapper from "./pages/EmailScrapper";
import EmailValidation from "./pages/EmailValidation";
import EmailAnalytics from "./pages/EmailValidation/EmailAnalytics";
import EmailValidationDetails from "./pages/EmailValidation/EmailValidationDetails";
import ValidationResult from "./pages/EmailValidation/ValidationResult/Result";
import Campaigns from "./pages/Organization/Campaigns";
import CampaignStats from "./pages/Organization/Campaigns/CampaignStats";
import CampaignClicks from "./pages/Organization/Campaigns/CampaignClicks";
import NewCampaign from "./pages/Organization/Campaigns/NewCampaign";
import ListManagement from "./pages/Organization/ListManagement";
import AddContact from "./pages/Organization/ListManagement/AddContact";
import ListContacts from "./pages/Organization/ListManagement/ListContacts";
import MailingSystem from "./pages/Organization/MailingSystem";
import ComposeMail from "./pages/Organization/MailingSystem/ComposeMail";
import CustomEditorCampaign from "./pages/CustomEditor/CustomEditCampaign";
import DesignWebsiteOptions from "./components/DesignWebsiteOptions";
import CustomEditorPage from "./pages/CustomEditor/CustomEditorPage";
import TeamChat from "./pages/Organization/TeamChat";
import Tools from "./pages/Organization/Tools";
import Organizations from "./pages/Organizations";
import Reseller from "./pages/Reseller";
import ResetPassword from "./pages/ResetPassword";
import Resources from "./pages/Resources";
import Tutorials from "./pages/Tutorials";
import Whitelabel from "./pages/Whitelabel";
import ManageUsers from "./pages/Whitelabel/ManageUsers";
import LandingPages from "./pages/LandingPages";
import Preview from "./pages/Preview";
import Subdomains from "./pages/Subdomains";
import SubdomainView from "./pages/SubdomainView";
import LoginPage from "./pages/Login";
import SignupPage from "./pages/Signup";
import {
  Authenticated,
  OtherPrivateRoute,
  default as PrivateRoute,
} from "./Auth";
import Unsubscribe from "./pages/Unsubscribe";

const Routes = () => {
  return (
    <Switch>
      {/* Public routes */}
      <Route path="/login" element={<Authenticated component={LoginPage} />} />
      <Route path="/signup" element={<Authenticated component={SignupPage} />} />
      <Route path="/unsubscribe/:listId/:contactId" element={<Unsubscribe />} />

      {/* Organization routes with sidebar */}
      <Route element={<PrivateRoute />}>
        <Route
          path="/organization/:id/dashboard"
          element={<MailingSystem mailboxTitle="INBOX" />}
        />
        <Route
          path="/organization/:id/inbox"
          element={<MailingSystem mailboxTitle="INBOX" />}
        />
        <Route
          path="/organization/:id/sent"
          element={<MailingSystem mailboxTitle="Sent" />}
        />
        <Route
          path="/organization/:id/drafts"
          element={<MailingSystem mailboxTitle="Drafts" />}
        />
        <Route
          path="/organization/:id/spam"
          element={<MailingSystem mailboxTitle="Spam" />}
        />
        <Route
          path="/organization/:id/trash"
          element={<MailingSystem mailboxTitle="Trash" />}
        />
        <Route
          path="/organization/:id/compose-new-mail"
          element={<ComposeMail />}
        />
        <Route path="/organization/:id/teamchat" element={<TeamChat />} />
        <Route path="/organization/:id/campaigns" element={<Campaigns />} />
        <Route path="/organization/:id/campaign-stats" element={<CampaignStats />} />
        <Route path="/organization/:id/campaign-stats/:campaignId" element={<CampaignClicks />} />
        <Route
          path="/organization/:id/new-campaign/:campaignId"
          element={<NewCampaign />}
        />
        <Route path="/organization/:id/tools" element={<Tools />} />
        <Route
          path="/organization/:id/list-management"
          element={<ListManagement />}
        />
        <Route
          path="/organization/:id/add-contact-to-list/:listId"
          element={<AddContact />}
        />
        <Route
          path="/organization/:id/list-contacts/:listId"
          element={<ListContacts />}
        />
        <Route
          path="/organization/:id/email-validation"
          element={<EmailValidation />}
        />
        <Route
          path="/organization/:id/email-validation/all-results"
          element={<ValidationResult />}
        />
        <Route
          path="/organization/:id/email-validation/email-details"
          element={<EmailValidationDetails />}
        />
        <Route
          path="/organization/:id/email-validation/email-analytics"
          element={<EmailAnalytics />}
        />
        <Route
          path="/organization/:id/email-scrapper"
          element={<EmailScrapper />}
        />
        <Route
          path="/organization/:id/ai-spliter"
          element={<AIsplitMailing />}
        />
        <Route
          path="/organization/:id/ai-spliter/create-ab-test"
          element={<CreateABTest />}
        />
      </Route>

      {/* Authenticated home route and other routes with topbar */}
      <Route element={<OtherPrivateRoute showTopNav />}>
        <Route path="/" element={<Organizations />} />
        <Route path="/organizations" element={<Organizations />} />
        <Route path="/pages" element={<LandingPages />} />
        <Route path="/pages/:pageId" element={<LandingPages />} />
        <Route path="/pages/:pageId/design" element={<DesignWebsiteOptions />} />
        <Route path="/subdomains" element={<Subdomains />} />
        <Route path="/account-settings" element={<Account />} />
        <Route path="/account-settings/integration/smtp" element={<Smtp />} />
        <Route
          path="/account-settings/integration/webhook"
          element={<Webhook />}
        />
        <Route path="/account-settings/integration/aws" element={<Aws />} />
        <Route
          path="/account-settings/integration/mailgun"
          element={<MailGun />}
        />
        <Route
          path="/account-settings/integration/sendgrid"
          element={<SendGrid />}
        />
        <Route path="/cloud-storage" element={<CloudStorage />} />
        <Route path="/reseller" element={<Reseller />} />
        <Route path="/white-label" element={<Whitelabel />} />
        <Route path="/white-label/manage-users" element={<ManageUsers />} />
        <Route path="/help/tutorials" element={<Tutorials />} />
        <Route path="/help/resources" element={<Resources />} />
      </Route>

      {/* Other authenticated routes */}
      <Route element={<OtherPrivateRoute />}>
        <Route path="/editor/campaign/:campaignId" element={<CustomEditorCampaign />} />
        <Route path="/editor/page/:pageId" element={<CustomEditorPage />} />
        <Route path="/editor/:category/:label" element={<Preview />} />
      </Route>

      {/* Localhost development route for testing subdomains */}
      <Route path="/subdomain/:subdomain" element={<SubdomainView />} />
      <Route path="/bad-protocol" element={<BadProtocal />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="*" element={<NotFound />} />
    </Switch>
  );
};

export default Routes;
