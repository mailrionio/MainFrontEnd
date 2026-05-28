import Button from "@/components/Button";
import InputField from "@/components/InputField";
import usePageMetadata from "@/components/UsePageMetadata";
import { useSignupUser } from "@/services/auth/use-auth";
import { Link, useNavigate } from "react-router-dom";
import { useState, ChangeEvent } from "react";
import { toast } from "sonner";
import { categorizeEmail } from "@/helpers/emailregex.helper";
import { IRegister } from "@/config";
import HeadingEffect from "@/components/TransitionEffects/Heading";

const SignupPage = () => {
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

  const handleEmailChange = (e: ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;

    // Remove @mailrion.com if user tries to type it
    value = value.replace(/@mailrion\.com/gi, "");

    // Remove @ symbol if user tries to type it
    value = value.replace("@", "");

    setInputFields({
      ...inputFields,
      email: value,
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
    } else if (
      categorizeEmail(`${inputFields.email}@mailrion.com`) === "Personal Email"
    ) {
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
        email: `${inputFields.email}@mailrion.com`,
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
    <div className="min-h-dvh bg-gray-50 dark:bg-gray-800">
      <div className="relative flex h-full p-8 gap-8">
        {/* Left side - Image Card */}
        <div className="fixed ml-auto top-1/2 -translate-y-1/2 hidden lg:block w-1/2 p-6 h-[90vh] opacity-0 animate-slide-left">
          <div className="h-full rounded-3xl shadow-xl overflow-hidden relative bg-white">
            {/* Background image with overlay */}
            <div
              className="absolute inset-0 bg-cover bg-center bg-[url('/images/cover.jpg')]"
              // style={{ backgroundImage: "url()" }}
            >
              <div className="h-full bg-gray-800/50 bg-opacity-90">
                {/* Logo moved to bottom left */}
                <div className="absolute bottom-8 left-8">
                  <img
                    src="/Mailrion/Logo-main.png"
                    alt="Mailrion Logo"
                    className="h-12 filter brightness-0 invert relative z-10"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right side - Signup Form */}
        <div className="w-full lg:w-1/2 lg:ml-auto flex flex-col justify-center items-center p-2 sm:p-4">
          <div className="w-full max-w-md rounded-3xl shadow-xl bg-white dark:bg-gray-700">
            <div className="px-6 py-4 sm:py-8 sm:px-12">
              {/* Mobile logo */}
              <div className="lg:hidden mb-4 flex justify-center">
                <img
                  src="/Mailrion/Logo-main.png"
                  alt="Mailrion Logo"
                  className="h-5"
                />
              </div>

              {/* Signup form */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <HeadingEffect>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                      Create a New Account
                    </h1>
                  </HeadingEffect>
                  <p className="text-gray-600 dark:text-gray-300">
                    Roll the Carpet
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-3">
                  <InputField
                    handleChange={handleChange}
                    name="name"
                    type="text"
                    value={inputFields.name}
                    placeholder="Full name"
                    label="Name"
                    disabled={isLoading}
                    required
                  />
                  <div className="w-full mt-4">
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-gray-700 dark:text-gray-300"
                    >
                      Primary Email
                      <span className="text-red-600 ml-1">*</span>
                    </label>
                    <div className="mt-1.5 relative">
                      <input
                        id="email"
                        type="text"
                        name="email"
                        value={inputFields.email}
                        onChange={handleEmailChange}
                        placeholder="username"
                        disabled={isLoading}
                        required
                        className="block w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 pr-32 text-base font-medium text-gray-900 placeholder:text-gray-500 hover:border-primary/60 transition-all duration-200 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 disabled:bg-gray-50 disabled:text-gray-500 disabled:cursor-not-allowed dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:placeholder:text-gray-400 dark:hover:border-primary/60"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400 pointer-events-none">
                        @mailrion.com
                      </span>
                    </div>
                  </div>
                  <InputField
                    handleChange={handleChange}
                    name="alternate_email"
                    type="email"
                    value={inputFields.alternate_email}
                    placeholder="alternate@domain.com"
                    label="Alternate Email"
                    disabled={isLoading}
                    required
                  />
                  <InputField
                    handleChange={handleChange}
                    name="password"
                    type={showPassword ? "text" : "password"}
                    value={inputFields.password}
                    placeholder="Create a strong password"
                    label="Password"
                    required
                    disabled={isLoading}
                    togglePassword={() => setShowPassword(!showPassword)}
                  />
                  <InputField
                    handleChange={handleChange}
                    name="confirmPassword"
                    type={showPassword ? "text" : "password"}
                    value={inputFields.confirmPassword || ""}
                    placeholder="Confirm your password"
                    label="Confirm Password"
                    required
                    disabled={isLoading}
                    togglePassword={() => setShowPassword(!showPassword)}
                  />

                  <div>
                    <Button
                      text="Create account"
                      fullWidth
                      type="submit"
                      loading={true}
                    />
                  </div>
                </form>

                <div className="mt-5 text-center text-gray-600 dark:text-gray-300 text-sm">
                  Already have an account?
                  <Link
                    to="/login"
                    className="ml-1 font-semibold text-primary hover:underline"
                  >
                    Login
                  </Link>
                </div>

                <p className="text-xs text-center leading-5 text-gray-500 dark:text-gray-400">
                  By continuing, you agree to our{" "}
                  <a className="underline cursor-pointer">Terms & Conditions</a>{" "}
                  and acknowledge our{" "}
                  <a className="underline cursor-pointer">Privacy Policy</a>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
