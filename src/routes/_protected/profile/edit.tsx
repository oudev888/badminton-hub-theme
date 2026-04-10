import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Check } from "lucide-react";
import { Input, DatePicker } from "@/components/input";

export const Route = createFileRoute("/_protected/profile/edit")({
  component: ProfileEditPage,
});

const experienceLevels = [
  { id: "beginner", label: "Beginner", active: true },
  { id: "newbie", label: "Newbie", active: false },
  { id: "starter", label: "Starter", active: false },
  { id: "practicer", label: "Practicer", active: false },
  { id: "professional", label: "Professional", active: false },
];

const experienceYears = [
  { id: "0-1", label: "เริ่มต้นครั้ง", active: true },
  { id: "1-2", label: "มากกว่า", active: false },
  { id: "2-3", label: "2-3 ครั้งต่อสัปดาห์", active: false },
  { id: "4-5", label: "4-5 ครั้งต่อสัปดาห์", active: false },
  { id: "daily", label: "ทุกวัน", active: false },
];

function ProfileEditPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "น้องฮู้ หลังรวยฮัสสปอร์ต",
    birthDate: new Date(1997, 11, 20) as Date | null, // Convert to Date object
    phone: "098-435-1246",
    gender: "male",
    experienceLevel: "beginner",
    experienceYears: "0-1",
  });

  const [selectedExperienceLevel, setSelectedExperienceLevel] =
    useState("beginner");
  const [selectedExperienceYears, setSelectedExperienceYears] = useState("0-1");

  const initials = "Pu";

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white px-4 py-4 shadow-sm">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate({ to: "/profile" })}
            className="flex items-center justify-center w-8 h-8"
          >
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </button>
          <h1 className="text-lg font-semibold text-gray-900">
            แก้ไขข้อมูลผู้ใช้
          </h1>
        </div>
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* Profile Avatar */}
        <div className="flex flex-col items-center">
          <div className="relative">
            <div className="w-20 h-20 bg-[#7c3aed] rounded-full flex items-center justify-center text-white text-xl font-semibold">
              {initials}
            </div>
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
              <Check className="w-3 h-3 text-white" />
            </div>
          </div>
        </div>

        {/* Form Fields */}
        <div className="space-y-4">
          {/* Name Field */}
          <Input
            label="ชื่อ-นามสกุล"
            type="text"
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
            variant="rounded"
            size="lg"
          />

          {/* Birth Date Field */}
          <DatePicker
            label="วัน/เดือน/ปี เกิด"
            value={formData.birthDate}
            onChange={(date) =>
              setFormData({ ...formData, birthDate: date })
            }
            placeholder="เลือกวันเดือนปีเกิด"
            dateFormat="dd/MM/yyyy"
            variant="rounded"
            size="lg"
          />

          {/* Phone Field */}
          <Input
            label="เบอร์โทรศัพท์"
            type="tel"
            value={formData.phone}
            onChange={(e) =>
              setFormData({ ...formData, phone: e.target.value })
            }
            variant="rounded"
            size="lg"
          />

          {/* Gender Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              เพศ
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, gender: "male" })}
                className={`px-4 py-3 rounded-lg font-medium transition-colors ${
                  formData.gender === "male"
                    ? "bg-[#7c3aed] text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                ♂ ชาย
              </button>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, gender: "female" })}
                className={`px-4 py-3 rounded-lg font-medium transition-colors ${
                  formData.gender === "female"
                    ? "bg-[#7c3aed] text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                ♀ หญิง
              </button>
            </div>
          </div>

          {/* Experience Level */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              ระดับผู้เล่น
            </label>
            <p className="text-xs text-gray-500 mb-3">
              เลือกระดับที่ตรงกับตัวคุณ
            </p>
            <div className="grid grid-cols-2 gap-2">
              {experienceLevels.map((level) => (
                <button
                  key={level.id}
                  type="button"
                  onClick={() => setSelectedExperienceLevel(level.id)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    selectedExperienceLevel === level.id
                      ? "bg-[#7c3aed] text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {level.label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 mt-2 text-xs text-blue-600">
              <div className="w-4 h-4 rounded-full border border-blue-600 flex items-center justify-center">
                <div className="w-1 h-1 bg-blue-600 rounded-full"></div>
              </div>
              <span>ระบบจะจับคู่ตามระดับที่เลือก</span>
            </div>
          </div>

          {/* Experience Years */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              ความถี่ในการเล่นเทนนิส
            </label>
            <p className="text-xs text-gray-500 mb-3">
              เลือกความถี่ที่ตรงกับตัวคุณ
            </p>
            <div className="space-y-2">
              {experienceYears.map((year) => (
                <button
                  key={year.id}
                  type="button"
                  onClick={() => setSelectedExperienceYears(year.id)}
                  className={`w-full px-3 py-2 rounded-lg text-sm font-medium text-left transition-colors ${
                    selectedExperienceYears === year.id
                      ? "bg-[#7c3aed] text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {year.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Save Button */}
        <button
          type="button"
          className="w-full bg-[#7c3aed] text-white p-2 rounded-lg font-semibold text-lg hover:bg-[#6d28d9] transition-colors"
        >
          เก็บข้อมูล
        </button>
      </div>
    </div>
  );
}
