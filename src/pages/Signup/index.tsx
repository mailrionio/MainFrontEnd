import HeadingEffect from "@/components/TransitionEffects/Heading";
import usePageMetadata from "@/components/UsePageMetadata";
import { useSignupUser } from "@/services/auth/use-auth";
import ButtonSpinner from "@/components/ButtonSpiner";
import InputField from "@/components/InputField";
import coverPhoto from "@/assets/cover.jpg";
import { ChangeEvent, useState } from "react";
import Button from "@/components/Button";
import { Link } from "react-router-dom";
import { IRegister } from "@/config";
import { toast } from "sonner";
import "./signup.scss";

const personalEmailRegex =
  /@(gmail|outlook|hotmail|live|yahoo|icloud|aol)\.com$/i;
const businessEmailRegex = /@.*\.(com|net|org|co\.uk|de|fr|jp)$/i;

function categorizeEmail(email: string) {
  if (personalEmailRegex.test(email)) {
    return "Personal Email";
  } else if (businessEmailRegex.test(email)) {
    return "Business Email";
  } else {
    return "Unknown Email Type";
  }
}

const Signup = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [inputFields, setInputFields] = useState<IRegister>({
    name: "",
    email: "",
    alternate_email: "",
    password: "",
    confirmPassword: "",
  });

  const { mutateAsync, isPending: isLoading } = useSignupUser();

  usePageMetadata({
    title: "Signup | Mailrion",
    description: "Create a new account, to get started",
  });

  const [errors, setErrors] = useState<IRegister>({
    name: "",
    email: "",
    alternate_email: "",
    password: "",
    confirmPassword: "",
  });

  const validateForm = () => {
    const temp = { ...errors };
    temp.name = !inputFields.name.trim()
      ? "Please enter your full name"
      : inputFields.name.length < 5
      ? "Full name must be at least 5 characters long"
      : "";
    temp.email = !inputFields.email.trim()
      ? "Please enter your primary email"
      : categorizeEmail(inputFields.email) === "Personal Email"
      ? "You can only use a business email here"
      : "";
    temp.alternate_email = !inputFields.alternate_email.trim()
      ? "Please enter your alternate email"
      : "";
    temp.password = !inputFields.password.trim()
      ? "Please enter your password"
      : inputFields.password.length < 8
      ? "Password must be at least 8 characters long"
      : !/(?=.*[A-Z])/.test(inputFields.password)
      ? "Password must contain at least one uppercase letter"
      : "";
    temp.confirmPassword = !inputFields.confirmPassword
      ? "Please confirm your password"
      : inputFields.confirmPassword !== inputFields.password
      ? "Password does not match"
      : "";

    setErrors(temp);

    // Check if there are no error messages and all fields are valid
    const isValid =
      Object.values(temp).every((x) => x === "") &&
      inputFields.password !== "" &&
      inputFields.confirmPassword !== "" &&
      inputFields.confirmPassword === inputFields.password;

    return isValid;
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setInputFields({
      ...inputFields,
      [e.target.name]: e.target.value,
    });

    validateForm();
  };

  const handleSubmit = async (e: ChangeEvent<HTMLFormElement>) => {
    e.preventDefault();
    let valid = false;
    if (!inputFields.name.trim()) {
      toast.error("Please enter your full name");
      valid = false;
      return;
    } else if (inputFields.name.length < 5) {
      toast.error("Full name must be at least 5 characters long");
      valid = false;
      return;
    } else if (!inputFields.email.trim()) {
      toast.error("Please enter your primary email");
      valid = false;
      return;
    } else if (categorizeEmail(inputFields.email) === "Personal Email") {
      toast.error("You can only use your business here");
      valid = false;
      return;
    } else if (!inputFields.alternate_email.trim()) {
      toast.error("Please enter your alternate email");
      valid = false;
      return;
    } else if (!inputFields.password.trim()) {
      toast.error("Please enter your password");
      valid = false;
      return;
    } else if (inputFields.password.length < 8) {
      toast.error("Password must be at least 8 characters long");
      valid = false;
      return;
    } else if (!/(?=.*[A-Z])/.test(inputFields.password)) {
      toast.error("Password must contain at least one uppercase letter");
      valid = false;
      return;
    } else if (!inputFields.confirmPassword) {
      toast.error("Please confirm your password");
      valid = false;
      return;
    } else if (inputFields.confirmPassword !== inputFields.password) {
      toast.error("Password does not match");
      valid = false;
      return;
    } else {
      valid = true;
    }
    if (valid) {
      const fields = {
        name: inputFields.name,
        email: inputFields.email,
        alternate_email: inputFields.alternate_email,
        password: inputFields.password,
      };

      mutateAsync(fields, {
        onSuccess: () => {
          setInputFields({
            name: "",
            email: "",
            alternate_email: "",
            password: "",
            confirmPassword: "",
          });
        },
      });
    }
  };

  return (
    <div className="min-h-[100dvh] w-full bg-gradient-to-br from-[#F5FBFF] via-white to-[#EEF6FF] dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 md:py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {/* Visual panel */}
          <div className="relative hidden md:block rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 bg-white/60 dark:bg-white/5 backdrop-blur-sm shadow-sm">
            <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_30%_20%,#D7F0FF_0%,transparent_60%),radial-gradient(50%_50%_at_80%_80%,#EDE9FE_0%,transparent_60%)] opacity-70" />
            <div className="relative h-full flex items-center justify-center p-8">
              <div className="w-full max-w-[520px]">
                <img src={coverPhoto} alt="cover" className="w-full h-full object-contain drop-shadow-sm" />
              </div>
            </div>
          </div>

          {/* Auth card */}
          <div className="flex items-center">
            <div className="w-full md:max-w-lg mx-auto rounded-2xl border border-gray-100 dark:border-gray-800 bg-white/80 dark:bg-gray-900/60 backdrop-blur-sm shadow-xl p-6 sm:p-8">
              <Link to="/" className="inline-flex items-center gap-2 mb-6">
                <img src="/Mailrion/Logo-main.png" alt="logo" className="w-[120px] h-auto" />
              </Link>

              <div className="space-y-1 mb-6">
                <HeadingEffect>
                  <h2 className="text-[28px] sm:text-[32px] font-semibold leading-tight text-[#101828] dark:text-white tracking-[-0.5px]">Let’s level up your organization, together</h2>
                </HeadingEffect>
                <p className="italic text-base sm:text-lg text-gray-600 dark:text-gray-300">Roll the Carpet 👋</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <InputField handleChange={handleChange} name="name" type="text" value={inputFields.name} placeholder="Full name" label="Name" disabled={isLoading} required />
                <InputField handleChange={handleChange} name="email" type="email" value={inputFields.email} placeholder="you@company.com" label="Primary Email" disabled={isLoading} required />
                <InputField handleChange={handleChange} name="alternate_email" type="email" value={inputFields.alternate_email} placeholder="alternate@domain.com" label="Alternate Email" disabled={isLoading} required />
                <InputField handleChange={handleChange} name="password" type={showPassword ? "text" : "password"} value={inputFields.password} placeholder="Create a strong password" label="Password" required disabled={isLoading} togglePassword={() => setShowPassword(!showPassword)} />
                <InputField handleChange={handleChange} name="confirmPassword" type={showPassword ? "text" : "password"} value={inputFields.confirmPassword || ""} placeholder="Confirm your password" label="Confirm Password" required disabled={isLoading} togglePassword={() => setShowPassword(!showPassword)} />

                <div>
                  {isLoading ? <ButtonSpinner /> : <Button text="Create account" className="w-full" type="submit" />}
                </div>
              </form>

              <div className="mt-5 text-center text-gray-600 dark:text-gray-300 text-sm">
                Already have an account?
                <Link to="/login" className="ml-1 font-semibold text-primary hover:underline">Login</Link>
              </div>

              <p className="mt-6 text-xs leading-5 text-gray-500 dark:text-gray-400">
                By continuing, you agree to our <a className="underline cursor-pointer">Terms & Conditions</a> and acknowledge our <a className="underline cursor-pointer">Privacy Policy</a>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
