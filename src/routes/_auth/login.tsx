// import { MultiOAuthButton } from "@/components/auth/MultiOAuthButton";
import { MultiOAuthButton } from '@/components/auth/MultiOAuthButton';
import Button from '@/components/button/Button';
import Checkbox from '@/components/checkbox/CheckBox';
import { LogoMain } from '@/components/icons/LogoMain';
import { Input } from '@/components/input/Input';
import { useAuth } from '@/hook/useAuth';
import { selectName, setMember } from '@/infrastructure/store/memberSlice';
import { type LoginFormData, loginSchema } from '@/schemas/authSchema';
import { getButtonText } from '@/utils';
import { Link, createFileRoute, useNavigate, useSearch } from '@tanstack/react-router';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { z } from 'zod';

export const Route = createFileRoute('/_auth/login')({
  validateSearch: (search: Record<string, unknown>) => {
    return {
      redirect: (search.redirect as string) || '/dashboard',
    }
  },
  component: RouteComponent,
});

function RouteComponent() {
  const member = useSelector(selectName);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { login } = useAuth();
  const { redirect } = useSearch({ from: '/_auth/login' });
  //   state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Partial<LoginFormData>>({});

  // Validate individual field
  const validateField = (field: keyof LoginFormData, value: string) => {
    try {
      loginSchema.shape[field].parse(value);
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    } catch (error) {
      if (error instanceof z.ZodError) {
        const errorMessage = error.issues[0]?.message || 'Invalid input';
        setErrors((prev) => ({ ...prev, [field]: errorMessage }));
      } else {
        setErrors((prev) => ({ ...prev, [field]: 'Validation failed' }));
      }
    }
  };

  // Mock login bypass for development
  const handleMockLogin = async () => {
    setIsSubmitting(true);
    try {
      // Mock user login with test email
      await login('test@example.com');
      console.log('Mock login successful, redirecting to:', redirect);
      // Redirect to the intended page
      navigate({ to: redirect });
    } catch (error) {
      console.error('Mock login failed:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = { email, password };
    const result = loginSchema.safeParse(formData);

    if (!result.success) {
      const fieldErrors: Partial<LoginFormData> = {};
      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof LoginFormData;
        fieldErrors[field] = issue.message;
      });
      setErrors(fieldErrors);
      setIsSubmitting(false);
      return;
    }

    // Clear errors and proceed with login
    setErrors({});

    try {
      // Here you would call your login API
      console.log('Valid form data:', result.data);
      // await loginAPI(result.data);
      // Update auth context with user info
      await login(email);
      // On successful login, redirect to the intended page or dashboard
      navigate({ to: redirect });
    } catch (error) {
      console.error('Login failed:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div className="w-full max-w-md">
        {/* logo */}
        <div className="flex justify-center items-center pb-4">
          <LogoMain fill="#584CF4" />
        </div>
        {/* title */}
        <h2 className="text-2xl font-bold text-gray-800 text-center my-6">
          เข้าสู่ระบบ
        </h2>

        <form onSubmit={handleSubmit}>
          {/* input */}
          <div className="flex flex-col gap-4 mb-6">
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="อีเมล"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={() => validateField('email', email)}
              variant="rounded"
              size="md"
              required
              autoComplete="email"
              error={errors.email}
            />
            <Input
              id="password"
              name="password"
              type="password"
              placeholder="รหัสผ่าน"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onBlur={() => validateField('password', password)}
              variant="rounded"
              size="md"
              required
              autoComplete="current-password"
              error={errors.password}
              showPasswordToggle={true}
            />

            <div className="flex justify-between">
              {/* Checkbox */}
              <Checkbox
                id="remember-me"
                name="remember-me"
                label="จดจำผู้ใช้"
                className=" w-1/2"
                size="sm"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e)}
              />
              {/* forgot password */}
              <div className="text-[#584CF4] text-base">
                <p>ลืมรหัสผ่าน</p>
                {/* <Link to="/_auth/forgot-password">ลืมรหัสผ่าน</Link> */}
              </div>
            </div>
          </div>

          {/* Submit button */}
          <Button type="submit" disabled={isSubmitting} variant="primary">
            {isSubmitting ? 'กำลังเข้าสู่ระบบ...' : getButtonText('login')}
          </Button>
        </form>

        {/* Mock Login Bypass for Development */}
        <div className="mt-4">
          <Button 
            type="button" 
            onClick={handleMockLogin}
            disabled={isSubmitting}
            variant="secondary"
            className="w-full"
          >
            {isSubmitting ? 'กำลังเข้าสู่ระบบ...' : '🚀 Mock Login (Dev Only)'}
          </Button>
          <p className="text-xs text-gray-500 text-center mt-2">
            Click to bypass login for testing
          </p>
        </div>

        <MultiOAuthButton mode="signup" />
      </div>
    </>
  );
}
