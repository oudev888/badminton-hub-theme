export type Mode = "login" | "signup" | "main";

/**
 * Get button text based on authentication mode
 * @param mode - The authentication mode
 * @returns Localized button text
 */
export const getButtonText = (mode: Mode): string => {
  switch (mode) {
    case "login":
      return "เข้าสู่ระบบ";
    case "signup":
      return "สมัครสมาชิก";
    case "main":
      return "เข้าสู่ระบบด้วยอีเมล์";
    default:
      return "เข้าสู่ระบบด้วยอีเมล์";
  }
};

/**
 * Get loading text based on authentication mode
 * @param mode - The authentication mode
 * @returns Localized loading text
 */
export const getAuthLoadingText = (mode: Mode): string => {
  switch (mode) {
    case "login":
      return "กำลังเข้าสู่ระบบ...";
    case "signup":
      return "กำลังสมัครสมาชิก...";
    case "main":
      return "กำลังไปหน้าเข้าสู่ระบบ...";
    default:
      return "กำลังดำเนินการ...";
  }
};

/**
 * Get signup link text based on authentication mode
 * @param mode - The authentication mode
 * @returns Localized signup link text
 */
export const getSignupLinkText = (mode: Mode): string => {
  switch (mode) {
    case "login":
      return "ยังไม่มีบัญชี? สมัครสมาชิก";
    case "main":
      return "ยังไม่มีบัญชี? สมัครสมาชิก";
    default:
      return "ยังไม่มีบัญชี? สมัครสมาชิก";
  }
};
