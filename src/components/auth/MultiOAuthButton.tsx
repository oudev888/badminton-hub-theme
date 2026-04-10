import { useState } from "react";
import { toast } from "react-toastify";
import sleep from "@/shared/utils/sleep";
import { getButtonText, type Mode } from "@/utils/buttonText";
import { useNavigate, useRouter, useSearch } from "@tanstack/react-router";
import { FirebaseAuthService } from "@/infrastructure/repositories/FirebaseAuthService";
import { useAuth } from "@/hook/useAuth";
import Button from "../button/Button";

interface MultiOAuthButtonProps {
  mode: Mode;
}

export const MultiOAuthButton = ({ mode }: MultiOAuthButtonProps) => {
  const router = useRouter();
  const navigate = useNavigate();
  const { login } = useAuth();
  const authService = new FirebaseAuthService();
  
  // Try to get redirect parameter, fallback to dashboard if not available
  let redirectTo = '/dashboard';
  try {
    const search = useSearch({ from: '/_auth/login' });
    redirectTo = search.redirect || '/dashboard';
  } catch {
    // If not on login route, use default dashboard
    redirectTo = '/dashboard';
  }

  // state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailLoading, setEmailLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [facebookLoading, setFacebookLoading] = useState(false);

  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    try {
      setEmailLoading(true);
      const userCredential = await authService.signIn(email, password);
      // Update auth context
      await login(userCredential.user.email || userCredential.user.uid);
      toast("Login successful!");
      // Redirect to intended page after successful login
      navigate({ to: redirectTo });
    } catch (error) {
      console.error("Login error:", error);
      toast("Login failed. Please check your credentials.");
    } finally {
      setEmailLoading(false);
    }
  };

  const handleRegister = async () => {
    try {
      setEmailLoading(true);
      const userCredential = await authService.signUp(email, password);
      // Update auth context
      await login(userCredential.user.email || userCredential.user.uid);
      toast("Registration successful!");
    } catch (error) {
      console.error("Registration error:", error);
      toast("Registration failed. Please try again.");
    } finally {
      setEmailLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      setGoogleLoading(true);
      const userCredential = await authService.signInWithGoogle();
      // Update auth context
      await login(userCredential.user.email || userCredential.user.uid);
      toast.success("Logged in with Google!");
      // Redirect to intended page after successful Google login
      navigate({ to: redirectTo });
    } catch (error) {
      console.error("Google login error:", error);
      toast("Google login failed. Please try again.");
    } finally {
      setGoogleLoading(false);
    }
  };

  const handleFacebookLogin = async () => {
    try {
      setFacebookLoading(true);
      const userCredential = await authService.signInWithFacebook();
      // Update auth context
      await login(userCredential.user.email || userCredential.user.uid);
      toast("Logged in with Facebook!");
      // Redirect to intended page after successful Facebook login
      navigate({ to: redirectTo });
    } catch (error) {
      console.error("Facebook login error:", error);
      toast("Facebook login failed. Please try again.");
    } finally {
      setFacebookLoading(false);
    }
  };

  const handleLinkToPage = async (page: string | Mode) => {
    if (!page) return;
    switch (page) {
      case "login":
        await sleep(300).finally(() => {
          navigate({ to: "/login" });
        });
        break;
      case "signup":
        await sleep(300).finally(() => {
          navigate({ to: "/signup" });
        });
        break;
      default:
        await sleep(300).finally(() => {
          navigate({ to: page });
        });
        break;
    }
  };

  return (
    <div className="w-full max-w-md">
      <form className="space-y-6 " onSubmit={(e) => e.preventDefault()}>
        <div
          className="flex"
          style={{
            flexDirection: mode !== "main" ? "column-reverse" : "column",
          }}
        >
          <div
            className={`grid grid-cols-1 gap-3 ${mode !== "main" ? "" : "mt-4"}`}
          >
            {/* Google */}
            <button
              type="button"
              className="btn bg-white text-black border-[#e5e5e5]"
              onClick={handleGoogleLogin}
              disabled={googleLoading}
            >
              {googleLoading ? (
                <>
                  <span className="loading loading-spinner" />
                  <span className="ml-2">กำลังเข้าสู่ระบบ...</span>
                </>
              ) : (
                <>
                  <svg
                    aria-label="Google logo"
                    width="16"
                    height="16"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 512 512"
                  >
                    <title>google</title>
                    <g>
                      <path d="m0 0H512V512H0" fill="#fff" />
                      <path
                        fill="#34a853"
                        d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
                      />
                      <path
                        fill="#4285f4"
                        d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
                      />
                      <path
                        fill="#fbbc02"
                        d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
                      />
                      <path
                        fill="#ea4335"
                        d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
                      />
                    </g>
                  </svg>
                  <span className="ml-2">Login with Google</span>
                </>
              )}
            </button>

            {/* Facebook */}
            <button
              type="button"
              className="btn bg-[#1A77F2] text-white border-[#005fd8]"
              onClick={handleFacebookLogin}
              disabled={facebookLoading}
            >
              {facebookLoading ? (
                <>
                  <span className="loading loading-spinner" />
                  <span className="ml-2">กำลังเข้าสู่ระบบ...</span>
                </>
              ) : (
                <>
                  <svg
                    aria-label="Facebook logo"
                    width="16"
                    height="16"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 32 32"
                  >
                    <title>Facebook</title>
                    <path
                      fill="white"
                      d="M8 12h5V8c0-6 4-7 11-6v5c-4 0-5 0-5 3v2h5l-1 6h-4v12h-6V18H8z"
                    />
                  </svg>
                  <span className="ml-2">Login with Facebook</span>
                </>
              )}
            </button>
          </div>

          <div className="my-4">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span
                  className={`px-2 ${
                    mode !== "main"
                      ? "bg-white text-[#232223]"
                      : "bg-[#584CF4] text-[#EFEEFD]"
                  }`}
                >
                  หรือ
                </span>
              </div>
            </div>
          </div>

          {mode === "main" && (
            <Button
              variant="secondary"
              type="button"
              onClick={() => handleLinkToPage("/login")}
              disabled={emailLoading}
            >
              {emailLoading ? (
                <>
                  <span className="loading loading-spinner" />
                  <span className="ml-2">กำลังไปหน้าเข้าสู่ระบบ...</span>
                </>
              ) : (
                <>
                  <span className="ml-2">{getButtonText(mode)}</span>
                </>
              )}
            </Button>
          )}
        </div>

        <div className="text-center ">
          <button
            type="button"
            onClick={() => handleLinkToPage(mode)}
            className="text-sm text-white cursor-pointer"
            style={{
              color: mode !== "main" ? "#232223" : "#EFEEFD",
            }}
            disabled={isLoading}
          >
            ยังไม่มีบัญชี ?{" "}
            <span
              className="font-bold"
              style={{
                color: mode !== "main" ? "#584CF4" : "#EFEEFD",
              }}
            >
              {getButtonText(mode)}
            </span>
          </button>
        </div>
      </form>
    </div>
  );
};
