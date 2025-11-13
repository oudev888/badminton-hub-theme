import { useEffect, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { registerSchema, type RegisterFormData } from "@/schemas/authSchema";
import { z } from "zod";
import { LogoMain, ArrowLeftIcon } from "@/components/icons";
import Input from "@/components/input";
import { getButtonText } from "@/utils";
import { Button } from "@/components/button";
import { MultiOAuthButton } from "@/components/auth/MultiOAuthButton";
import Checkbox from "@/components/checkbox/CheckBox";
import DatePicker from "react-datepicker";
import { getYear, getMonth } from "date-fns";
import "react-datepicker/dist/react-datepicker.css";

export const Route = createFileRoute("/_auth/signup")({
  component: RouteComponent,
});

type RegistrationStep = 1 | 2 | 3 | 4 | "loading" | "success";
type Gender = "male" | "female" | null;

interface RegistrationData {
  email: string;
  password: string;
  acceptedTerms: boolean;
  gender: Gender;
  fullname: string;
  birthday: Date | null;
  phoneNumber: string;
}

function RouteComponent() {
  const [currentStep, setCurrentStep] = useState<RegistrationStep>(1);
  const [registrationData, setRegistrationData] = useState<RegistrationData>({
    email: "",
    password: "",
    acceptedTerms: false,
    gender: null,
    fullname: "",
    birthday: null,
    phoneNumber: "",
  });

  const updateRegistrationData = (data: Partial<RegistrationData>) => {
    setRegistrationData((prev) => ({ ...prev, ...data }));
  };

  const nextStep = () => {
    if (currentStep === 4) {
      setCurrentStep("loading");
      // Simulate API call
      setTimeout(() => {
        setCurrentStep("success");
      }, 2000);
    } else if (typeof currentStep === "number") {
      setCurrentStep((currentStep + 1) as RegistrationStep);
    }
  };

  const prevStep = () => {
    if (typeof currentStep === "number" && currentStep > 1) {
      setCurrentStep((currentStep - 1) as RegistrationStep);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <Step1EmailPassword
            data={registrationData}
            updateData={updateRegistrationData}
            onNext={nextStep}
          />
        );
      case 2:
        return (
          <Step2Terms
            data={registrationData}
            updateData={updateRegistrationData}
            onNext={nextStep}
          />
        );
      case 3:
        return (
          <Step3Gender
            data={registrationData}
            updateData={updateRegistrationData}
            onNext={nextStep}
          />
        );
      case 4:
        return (
          <Step4PersonalInfo
            data={registrationData}
            updateData={updateRegistrationData}
            onNext={nextStep}
          />
        );
      case "loading":
        return <LoadingStep />;
      case "success":
        return <SuccessStep />;
      default:
        return (
          <Step1EmailPassword
            data={registrationData}
            updateData={updateRegistrationData}
            onNext={nextStep}
          />
        );
    }
  };

  return (
    <div className="w-full max-w-md relative">
      {/* Back Arrow - Show only when step > 1 */}
      {typeof currentStep === "number" && currentStep > 1 && (
        <button
          onClick={prevStep}
          className="absolute -top-12 left-0 p-2 text-gray-600 hover:text-gray-800 transition-colors"
        >
          <ArrowLeftIcon className="w-6 h-6" strokeWidth={3} />
        </button>
      )}
      {renderStep()}
    </div>
  );
}

// Step 1: Email and Password
interface StepProps {
  data: RegistrationData;
  updateData: (data: Partial<RegistrationData>) => void;
  onNext: () => void;
}

function Step1EmailPassword({ data, updateData, onNext }: StepProps) {
  const [errors, setErrors] = useState<Partial<RegisterFormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateField = (field: keyof RegisterFormData, value: string) => {
    try {
      registerSchema.shape[field].parse(value);
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    } catch (error) {
      if (error instanceof z.ZodError) {
        const errorMessage = error.issues[0]?.message || "Invalid input";
        setErrors((prev) => ({ ...prev, [field]: errorMessage }));
      } else {
        setErrors((prev) => ({ ...prev, [field]: "Validation failed" }));
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = { email: data.email, password: data.password };
    const result = registerSchema.safeParse(formData);

    console.log(result);
    if (!result.success) {
      const fieldErrors: Partial<RegisterFormData> = {};
      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof RegisterFormData;
        fieldErrors[field] = issue.message;
      });
      setErrors(fieldErrors);
      setIsSubmitting(false);
      console.log("tes");
      return;
    }

    setErrors({});
    setIsSubmitting(false);
    onNext();
  };

  return (
    <>
      <div className="flex justify-center items-center pb-4">
        <LogoMain fill="#584CF4" />
      </div>
      <h2 className="text-2xl font-bold text-gray-800 text-center my-6">
        สมัครสมาชิก
      </h2>

      <form onSubmit={handleSubmit}>
        <div className="flex flex-col gap-4 mb-6">
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="อีเมล"
            value={data.email}
            onChange={(e) => updateData({ email: e.target.value })}
            onBlur={() => validateField("email", data.email)}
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
            value={data.password}
            onChange={(e) => updateData({ password: e.target.value })}
            onBlur={() => validateField("password", data.password)}
            variant="rounded"
            size="md"
            required
            autoComplete="new-password"
            error={errors.password}
            showPasswordToggle={true}
          />
        </div>

        <Button type="submit" disabled={isSubmitting} variant="primary">
          {isSubmitting ? "กำลังดำเนินการ..." : getButtonText("signup")}
        </Button>
      </form>

      <MultiOAuthButton mode="login" />
    </>
  );
}

// Step 2: Terms and Conditions
function Step2Terms({ data, updateData, onNext }: StepProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (data.acceptedTerms) {
      onNext();
    }
  };

  return (
    <>
      <div className="flex justify-center items-center pb-4">
        <LogoMain fill="#584CF4" />
      </div>
      <h2 className="text-2xl font-bold text-gray-800 text-center my-6">
        ข้อกำหนดการใช้งาน
      </h2>

      <form onSubmit={handleSubmit}>
        <div className="mb-6 p-4 bg-gray-50 rounded-lg max-h-60 overflow-y-auto">
          <h3 className="font-semibold mb-3">เงื่อนไขการใช้บริการ</h3>
          <p className="text-sm text-gray-600 mb-3">
            ยินดีต้อนรับสู่แอปพลิเคชันของเรา
            กรุณาอ่านข้อกำหนดและเงื่อนไขการใช้งานอย่างละเอียด
          </p>
          <p className="text-sm text-gray-600 mb-3">
            1. การใช้งานแอปพลิเคชันนี้ถือว่าท่านยอมรับข้อกำหนดและเงื่อนไขทั้งหมด
          </p>
          <p className="text-sm text-gray-600 mb-3">
            2.
            เราจะเก็บรักษาข้อมูลส่วนบุคคลของท่านอย่างปลอดภัยตามนโยบายความเป็นส่วนตัว
          </p>
          <p className="text-sm text-gray-600 mb-3">
            3. ท่านสามารถยกเลิกการใช้บริการได้ตลอดเวลา
          </p>
        </div>

        <div className="mb-6">
          <Checkbox
            id="accept-terms"
            name="accept-terms"
            label="ฉันยอมรับข้อกำหนดและเงื่อนไขการใช้งาน"
            checked={data.acceptedTerms}
            onChange={(e) => updateData({ acceptedTerms: e.target.checked })}
            required
          />
        </div>

        <Button type="submit" disabled={!data.acceptedTerms} variant="primary">
          ถัดไป
        </Button>
      </form>
    </>
  );
}

// Step 3: Gender Selection
function Step3Gender({ data, updateData, onNext }: StepProps) {
  const handleGenderSelect = (gender: Gender) => {
    updateData({ gender });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (data.gender) {
      onNext();
    }
  };

  return (
    <>
      <div className="flex justify-center items-center pb-4">
        <LogoMain fill="#584CF4" />
      </div>
      <h2 className="text-2xl font-bold text-gray-800 text-center my-6">
        ช่วยเล่าให้เราฟังหน่อยคุณเป็นใคร
      </h2>
      <p className="text-center text-gray-600 mb-8">
        เลือกเพศของคุณเพื่อให้เราสามารถให้บริการที่ดีที่สุดแก่คุณ
      </p>

      <form onSubmit={handleSubmit}>
        <div className="flex justify-center gap-8 mb-8">
          {/* Male Option */}
          <div
            className={`cursor-pointer p-4 rounded-lg border-2 transition-all ${
              data.gender === "male"
                ? "border-[#584CF4] bg-[#584CF4]/10"
                : "border-gray-200 hover:border-gray-300"
            }`}
            onClick={() => handleGenderSelect("male")}
          >
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 mb-3 bg-blue-100 rounded-full flex items-center justify-center">
                <svg
                  className="w-10 h-10 text-blue-600"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <span className="font-medium">ชาย</span>
            </div>
          </div>

          {/* Female Option */}
          <div
            className={`cursor-pointer p-4 rounded-lg border-2 transition-all ${
              data.gender === "female"
                ? "border-[#584CF4] bg-[#584CF4]/10"
                : "border-gray-200 hover:border-gray-300"
            }`}
            onClick={() => handleGenderSelect("female")}
          >
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 mb-3 bg-pink-100 rounded-full flex items-center justify-center">
                <svg
                  className="w-10 h-10 text-pink-600"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <span className="font-medium">หญิง</span>
            </div>
          </div>
        </div>

        <Button type="submit" disabled={!data.gender} variant="primary">
          ถัดไป
        </Button>
      </form>
    </>
  );
}

// Step 4: Personal Information
function Step4PersonalInfo({ data, updateData, onNext }: StepProps) {
  const [selectedDate, setSelectedDate] = useState<Date | null>(
    data.birthday || new Date()
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  const years = Array.from(
    { length: getYear(new Date()) - 1990 + 1 },
    (_, i) => 1990 + i
  );
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (data.fullname && selectedDate && data.phoneNumber) {
      setIsSubmitting(true);
      updateData({ birthday: selectedDate });

      // Simulate form processing
      setTimeout(() => {
        setIsSubmitting(false);
        onNext();
      }, 500);
    }
  };

  const isFormValid = data.fullname && selectedDate && data.phoneNumber;

  return (
    <>
      <div className="flex justify-center items-center pb-4">
        <LogoMain fill="#584CF4" />
      </div>
      <h2 className="text-2xl font-bold text-gray-800 text-center my-6">
        ช่วยเล่าให้เราฟังหน่อยคุณเป็นใคร
      </h2>
      <p className="text-center text-gray-600 mb-8">
        กรอกข้อมูลส่วนตัวเพื่อให้เราสามารถให้บริการที่ดีที่สุดแก่คุณ
      </p>

      <form onSubmit={handleSubmit}>
        <div className="flex flex-col gap-4 mb-6">
          {/* Full Name */}
          <Input
            id="fullname"
            name="fullname"
            type="text"
            placeholder="ชื่อ-นามสกุล"
            value={data.fullname}
            onChange={(e) => updateData({ fullname: e.target.value })}
            variant="rounded"
            size="md"
            required
          />

          {/* Birthday */}
          <div className="relative">
            <DatePicker
              renderCustomHeader={({
                date,
                changeYear,
                changeMonth,
                decreaseMonth,
                increaseMonth,
                prevMonthButtonDisabled,
                nextMonthButtonDisabled,
              }) => (
                <div className="flex justify-center items-center gap-2 p-2">
                  <button
                    type="button"
                    onClick={decreaseMonth}
                    disabled={prevMonthButtonDisabled}
                    className="p-1 hover:bg-gray-100 rounded"
                  >
                    {"<"}
                  </button>
                  <select
                    value={getYear(date)}
                    onChange={({ target: { value } }) =>
                      changeYear(parseInt(value))
                    }
                    className="px-2 py-1 border rounded text-sm"
                  >
                    {years.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  <select
                    value={months[getMonth(date)]}
                    onChange={({ target: { value } }) =>
                      changeMonth(months.indexOf(value))
                    }
                    className="px-2 py-1 border rounded text-sm"
                  >
                    {months.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={increaseMonth}
                    disabled={nextMonthButtonDisabled}
                    className="p-1 hover:bg-gray-100 rounded"
                  >
                    {">"}
                  </button>
                </div>
              )}
              selected={selectedDate}
              onChange={(date) => {
                setSelectedDate(date);
                updateData({ birthday: date });
              }}
              placeholderText="วันเดือนปีเกิด"
              className="input w-full placeholder-gray-500 text-gray-900 disabled:bg-gray-100 disabled:text-gray-500 disabled:cursor-not-allowed focus:outline-none transition-colors duration-200 rounded-lg bg-[#FAFAFF] focus:ring-indigo-300 focus:border-indigo-300 px-3 py-2"
              dateFormat="dd/MM/yyyy"
              showYearDropdown
              showMonthDropdown
              dropdownMode="select"
            />
          </div>

          {/* Phone Number */}
          <Input
            id="phoneNumber"
            name="phoneNumber"
            type="tel"
            placeholder="เบอร์โทรศัพท์"
            value={data.phoneNumber}
            onChange={(e) => updateData({ phoneNumber: e.target.value })}
            variant="rounded"
            size="md"
            required
          />
        </div>

        <Button
          type="submit"
          disabled={!isFormValid || isSubmitting}
          variant="primary"
        >
          {isSubmitting ? "กำลังดำเนินการ..." : "สมัครสมาชิก"}
        </Button>
      </form>
    </>
  );
}

// Loading Step
function LoadingStep() {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <div className="w-24 h-24 mb-8">
        <div className="w-full h-full border-4 border-[#584CF4] border-t-transparent rounded-full animate-spin"></div>
      </div>
      <h2 className="text-2xl font-bold text-white text-center mb-4">
        Loading...
      </h2>
      <p className="text-white/80 text-center">กำลังสร้างบัญชีของคุณ</p>
    </div>
  );
}

// Success Step
function SuccessStep() {
  const navigate = useNavigate();

  useEffect(() => {
    const t = setTimeout(() => {
      navigate({ to: "/dashboard" });
    }, 1200);
    return () => clearTimeout(t);
  }, [navigate]);

  return (
    <div className="flex flex-col items-center justify-center py-16">
      <div className="w-24 h-24 mb-8 bg-green-500 rounded-full flex items-center justify-center">
        <svg
          className="w-12 h-12 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={3}
            d="M5 13l4 4L19 7"
          />
        </svg>
      </div>
      <h2 className="text-2xl font-bold text-white text-center mb-4">
        สำเร็จแล้ว!
      </h2>
      <p className="text-white/80 text-center text-lg">ยินดีต้อนรับ</p>
      <button
        type="button"
        className="btn btn-primary mt-6"
        onClick={() => navigate({ to: "/dashboard" })}
      >
        ไปที่แดชบอร์ดทันที
      </button>
    </div>
  );
}
