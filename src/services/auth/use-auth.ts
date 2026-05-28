import { useAppContext } from "@/context/AppProvider";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import {
  LoginResponse,
  RegisterFailureResponse,
  RegisterSuccessResponse,
  SubAccount,
  UpdateUserAccountPayload,
  UserResp,
} from "./auth-interface";
import {
  deleteUserAccountAPI,
  loginAPI,
  registerAPI,
  resetPasswordAPI,
  startPasswordResetAPI,
  updateUserAccountAPI,
  updateUserAlternateEmailAPI,
  verifyPasswordResetCodeAPI,
} from "./auth-api";

const userData = (response: LoginResponse): UserResp => {
  const userRes: UserResp = {
    id: response.user.id,
    name: response.user.attributes.name,
    email: response.user.attributes.email,
    alternate_email: response.user.attributes.alternate_email,
    to_be_deleted: response.user.attributes.marked_for_delete ? true : false,
    deletion_date: response.user.attributes.marked_for_delete,
  };
  return userRes;
};

const persistUserAuth = (response: LoginResponse) => {
  const subAccountRes: SubAccount = {
    id: response.user.id,
    name: response.user.attributes.name,
    email: response.user.attributes.email,
    organization: {
      id: response.organization?.[0]?.id,
      ...response.organization?.[0]?.attributes,
    },
  };

  sessionStorage.setItem("user", JSON.stringify(userData(response)));
  sessionStorage.setItem("userToken", response.accessToken);
  sessionStorage.setItem("subAccount", JSON.stringify(subAccountRes));
};

const normalizeAndToastError = (error: any, fallback = "An error occurred") => {
  if (error?.code === "ERR_NETWORK") {
    toast.error("Network Error");
    return;
  }
  const msg = error?.message ||
    error?.response?.data?.message ||
    error?.response?.data?.email?.[0] ||
    error?.response?.data?.password?.[0] ||
    fallback;
  toast.error(msg);
};

export const useLoginUser = () => {
  const { setUserToken, setUser } = useAppContext();
  return useMutation({
    mutationFn: loginAPI,
    onSuccess: (response: LoginResponse) => {
      persistUserAuth(response);
      setUserToken(response.accessToken);
      setUser(userData(response));
      toast.success("Login successfully, welcome aboard");
    },
    onError: (error: any) => normalizeAndToastError(error),
  });
};

export const useSignupUser = () => {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: registerAPI,
    onSuccess: (
      response: RegisterSuccessResponse | RegisterFailureResponse,
    ) => {
      if ("success" in response && response.success) {
        toast.success("Accounted created successfully");
        return response;
      }
      if ("success" in response && !response.success) {
        if (response.data.email) {
          toast.error(response.data.email[0]);
        }

        if (response.data.alternate_email) {
          toast.error(response.data.alternate_email[0]);
        }
      } else {
        toast.error("Signup failed");
      }
      navigate("/login");
    },
    onError: (error: any) => {
      const err = error?.response?.data?.message;
      const fieldErr =
        err?.email?.[0] ||
        err?.password?.[0] ||
        err?.name?.[0] ||
        err?.alternate_email?.[0];
      toast.error(fieldErr || err || "Signup failed");
    },
  });
};

export const useStartPasswordReset = () => {
  return useMutation({
    mutationFn: startPasswordResetAPI,
    onSuccess: () => {
      toast.success("OTP sent again! Please also check spam folder");
    },
    onError: (error: any) =>
      normalizeAndToastError(error, "Failed to start password reset"),
  });
};

export const useVerifyPasswordResetCodeOTP = () => {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: verifyPasswordResetCodeAPI,
    onSuccess: (_, variables) => {
      const { email: altEmail } = variables;
      navigate(`reset-password?next=create-new-password&altEmail=${altEmail}`);
      toast.success("OTP verified successfully");
    },
    onError: (_error: any) => {
      toast.error("Code did not match, try again or resend code.");
    },
  });
};

export const useResetPassword = () => {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: resetPasswordAPI,
    onSuccess: (resp) => {
      toast.success(resp.message || "Password reset successful");
      navigate("/login");
    },
    onError: (error: any) =>
      normalizeAndToastError(error, "Failed to reset password"),
  });
};

export const useDeleteUserAccount = () => {
  return useMutation({
    mutationFn: deleteUserAccountAPI,
    onError: (error: any) =>
      normalizeAndToastError(error, error?.response?.data?.message),
  });
};

export const useUpdateUserAccount = () => {
  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: UpdateUserAccountPayload;
    }) => updateUserAccountAPI(id, payload),
    onError: (error: any) =>
      normalizeAndToastError(error, error?.response?.data?.message),
  });
};

export const useUpdateAlternateEmail = () => {
  return useMutation({
    mutationFn: updateUserAlternateEmailAPI,
    onError: (error: any) =>
      normalizeAndToastError(error, error?.response?.data?.message),
  });
};

export const logoutUser = () => {
  // Preserve theme before clearing localStorage
  const theme = localStorage.getItem("theme");
  localStorage.clear();
  // Restore theme if it existed
  if (theme) {
    localStorage.setItem("theme", theme);
  }
  sessionStorage.clear();
  window.location.href = "/login";
};
