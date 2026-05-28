import Button from "@/components/Button";
import InputField from "@/components/InputField";
import usePageMetadata from "@/components/UsePageMetadata";
import { useLoginUser } from "@/services/auth/use-auth";
import { Link, useNavigate } from "react-router-dom";
import { useState, ChangeEvent } from "react";
import { toast } from "sonner";
import HeadingEffect from "@/components/TransitionEffects/Heading";

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [checkbox, setCheckbox] = useState<boolean>(false);
  const { mutateAsync, isPending: isLoading } = useLoginUser();
  const navigate = useNavigate();

  const handleCheckboxChange = () => {
    setCheckbox((prev) => !prev);
    localStorage.setItem("rememberMe", JSON.stringify(!checkbox));
  };

  usePageMetadata({
    title: "Welcome back, Login to your account",
    description: "let’s level up your organization, together",
  });

  const [inputFields, setInputFields] = useState<Record<string, string>>({
    email: "",
    password: "",
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setInputFields((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: ChangeEvent<HTMLFormElement>) => {
    e.preventDefault();

    let valid = false;
    if (!inputFields.email.trim()) {
      toast.success("Please enter your email");
      valid = false;
      return;
    } else if (!inputFields.password.trim()) {
      toast.success("Please enter your password");
      valid = false;
      return;
    } else {
      valid = true;
    }
    if (valid) {
      await mutateAsync({
        email: inputFields.email,
        password: inputFields.password,
      });

      setInputFields({ email: "", password: "" });
      navigate("/organizations");
    }
  };

  return (
    <div className="h-dvh bg-gray-50 dark:bg-gray-800 overflow-hidden">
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

        {/* Right side - Login Form */}
        <div className="w-full lg:w-1/2 lg:ml-auto flex flex-col justify-center items-center p-2 sm:p-4 ">
          <div className="w-full max-w-md rounded-3xl shadow-xl bg-white dark:bg-gray-700">
            <div className="px-6 py-4 sm:py-12 sm:px-12">
              {/* Mobile logo */}
              <div className="lg:hidden mb-4 flex justify-center">
                <img
                  src="/Mailrion/Logo-main.png"
                  alt="Mailrion Logo"
                  className="h-5"
                />
              </div>

              {/* Login form */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <HeadingEffect>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                      Welcome back
                    </h1>
                  </HeadingEffect>

                  <p className="text-gray-600 dark:text-gray-300">
                    Please sign in to your account
                  </p>
                </div>

                <form className="space-y-4" onSubmit={handleSubmit}>
                  <InputField
                    handleChange={handleChange}
                    name="email"
                    type="email"
                    value={inputFields.email}
                    placeholder="you@company.com"
                    disabled={isLoading}
                    label="Work Email"
                    required
                  />
                  <InputField
                    handleChange={handleChange}
                    name="password"
                    type={showPassword ? "text" : "password"}
                    value={inputFields.password}
                    disabled={isLoading}
                    placeholder="Enter your password"
                    label="Password"
                    required
                    togglePassword={() => setShowPassword(!showPassword)}
                  />

                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        id="remember-me"
                        name="remember-me"
                        checked={checkbox}
                        onChange={handleCheckboxChange}
                        className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary/90"
                      />
                      <label
                        htmlFor="remember-me"
                        className="ml-2 block text-sm text-gray-700 dark:text-gray-400"
                      >
                        Remember me
                      </label>
                    </div>
                    <Link
                      to="/reset-password"
                      className="text-sm font-medium text-primary hover:text-primary/80"
                    >
                      Forgot password?
                    </Link>
                  </div>

                  <Button
                    text={isLoading ? "Signing..." : "Sign in"}
                    fullWidth
                    type="submit"
                    loading={isLoading}
                  />
                </form>

                <div className="mt-5 text-center text-gray-600 dark:text-gray-300 text-sm">
                  Don’t have an account?
                  <Link
                    to="/signup"
                    className="ml-1 font-semibold text-[color:var(--primary-color)] hover:underline"
                  >
                    Create account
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

export default LoginPage;
