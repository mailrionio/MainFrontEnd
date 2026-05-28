import HeadingEffect from "@/components/TransitionEffects/Heading";
import usePageMetadata from "@/components/UsePageMetadata";
import { useLoginUser } from "@/services/auth/use-auth";
import ButtonSpinner from "@/components/ButtonSpiner";
import { Link, useNavigate } from "react-router-dom";
import InputField from "@/components/InputField";
import { ChangeEvent, useState } from "react";
import coverPhoto from "@/assets/cover.jpg";
import Button from "@/components/Button";
import { toast } from "sonner";
import "./login.scss";

interface loginType {
  email: string;
  password: string;
}

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [checkbox, setCheckbox] = useState<boolean>(false);
  const loginMutation = useLoginUser();
  const navigate = useNavigate();

  const handleCheckboxChange = () => {
    setCheckbox((prev) => !prev);
    localStorage.setItem("rememberMe", JSON.stringify(!checkbox));
  };

  usePageMetadata({
    title: "Welcome back, Login to your account",
    description: "let’s level up your organization, together",
  });

  const [inputFields, setInputFields] = useState<loginType>({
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
      await loginMutation.mutateAsync({
        email: inputFields.email,
        password: inputFields.password,
      });

      setInputFields({ email: "", password: "" });
      navigate("/organizations");
    }
  };

  return (
    <div className="min-h-dvh w-full bg-white dark:bg-gray-800 flex justify-between">
      {/* Visual panel */}
      <div className="relative hidden md:block rounded-2xl overflow-hidden backdrop-blur-sm shadow-sm">
        <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_30%_20%,#D7F0FF_0%,transparent_60%),radial-gradient(50%_50%_at_80%_80%,#EDE9FE_0%,transparent_60%)] opacity-70" />
        <div className="relative h-full flex items-center justify-center p-8">
          <div className="w-full max-w-[520px]">
            <img
              src={coverPhoto}
              alt="cover"
              className="w-full h-full object-contain drop-shadow-sm"
            />
          </div>
        </div>
      </div>

      {/* Auth card */}
      <div className="flex items-center justify-center flex-1">
        <div className="w-full md:max-w-lg mx-auto rounded-2xl bg-white/80 dark:bg-gray-700 border dark:border-gray-700 backdrop-blur-sm shadow-xl p-6 sm:p-8">
          {/* Logo */}
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <img
              src="/Mailrion/Logo-main.png"
              alt="logo"
              className="w-[120px] h-auto"
            />
          </Link>

          {/* Heading */}
          <div className="space-y-1 mb-6">
            <p className="italic text-base sm:text-lg text-gray-600 dark:text-gray-300">
              Welcome back 👋
            </p>
            <HeadingEffect>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#101828] dark:text-white tracking-[-0.5px]">
                Let’s level up your organization, together
              </h2>
            </HeadingEffect>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <InputField
              handleChange={handleChange}
              name="email"
              type="email"
              value={inputFields.email}
              placeholder="you@company.com"
              disabled={loginMutation.isPending}
              label="Work Email"
              required
            />
            <InputField
              handleChange={handleChange}
              name="password"
              type={showPassword ? "text" : "password"}
              value={inputFields.password}
              disabled={loginMutation.isPending}
              placeholder="Enter your password"
              label="Password"
              required
              togglePassword={() => setShowPassword(!showPassword)}
            />

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 py-1">
              <label className="inline-flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                <input
                  type="checkbox"
                  checked={checkbox}
                  onChange={handleCheckboxChange}
                  className="h-4 w-4 rounded border-gray-300 text-(--primary-color) focus:ring-(--primary-color)"
                />
                <span>Remember me</span>
              </label>
              <div className="text-sm text-gray-600 dark:text-gray-300">
                Forgot Password?{" "}
                <Link
                  to="/reset-password"
                  className="text-(--primary-color) hover:underline"
                >
                  Reset
                </Link>
              </div>
            </div>

            <div>
              {loginMutation.isPending ? (
                <ButtonSpinner />
              ) : (
                <Button text="Sign in" className="w-full" type="submit" />
              )}
            </div>
          </form>

          <div className="mt-5 text-center text-gray-600 dark:text-gray-300 text-sm">
            Don’t have an account?
            <Link
              to="/signup"
              className="ml-1 font-semibold text-(--primary-color) hover:underline"
            >
              Create account
            </Link>
          </div>

          <p className="mt-6 text-xs leading-5 text-gray-500 dark:text-gray-400">
            By continuing, you agree to our{" "}
            <a className="underline cursor-pointer">Terms & Conditions</a> and
            acknowledge our{" "}
            <a className="underline cursor-pointer">Privacy Policy</a>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
