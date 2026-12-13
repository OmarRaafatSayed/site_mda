import { z } from "zod"

// Registration validation
export const registerSchema = z.object({
  email: z.string().email({ message: "البريد الإلكتروني غير صحيح" }),
  password: z
    .string()
    .min(8, { message: "كلمة المرور يجب أن تكون 8 أحرف على الأقل" })
    .regex(/[A-Z]/, { message: "كلمة المرور يجب أن تحتوي على حرف كبير واحد على الأقل" })
    .regex(/[0-9]/, { message: "كلمة المرور يجب أن تحتوي على رقم واحد على الأقل" }),
  confirmPassword: z.string(),
  fullName: z.string().min(2, { message: "الاسم يجب أن يكون حرفين على الأقل" }),
  phone: z.string().optional(),
  accountType: z.enum(["PLAYER", "PARENT"], {
    message: "نوع الحساب غير صحيح",
  }),
  position: z.string().optional(),
  age: z.number().int().min(5).max(100).optional(),
  acceptTerms: z.boolean().refine((val) => val === true, {
    message: "يجب الموافقة على الشروط والأحكام",
  }),
}).refine((data) => data.password === data.confirmPassword, {
  message: "كلمة المرور غير متطابقة",
  path: ["confirmPassword"],
})

// Login validation
export const loginSchema = z.object({
  email: z.string().email({ message: "البريد الإلكتروني غير صحيح" }),
  password: z.string().min(1, { message: "كلمة المرور مطلوبة" }),
})

// Profile update validation
export const updateProfileSchema = z.object({
  fullName: z.string().min(2, { message: "الاسم يجب أن يكون حرفين على الأقل" }),
  phone: z.string().optional(),
  position: z.string().optional(),
  age: z.number().int().min(5).max(100).optional(),
})

// Change password validation
export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, { message: "كلمة المرور الحالية مطلوبة" }),
  newPassword: z
    .string()
    .min(8, { message: "كلمة المرور الجديدة يجب أن تكون 8 أحرف على الأقل" })
    .regex(/[A-Z]/, { message: "كلمة المرور يجب أن تحتوي على حرف كبير واحد على الأقل" })
    .regex(/[0-9]/, { message: "كلمة المرور يجب أن تحتوي على رقم واحد على الأقل" }),
  confirmNewPassword: z.string(),
}).refine((data) => data.newPassword === data.confirmNewPassword, {
  message: "كلمة المرور الجديدة غير متطابقة",
  path: ["confirmNewPassword"],
})

// Position options
export const positionOptions = [
  { value: "حارس مرمى", label: "حارس مرمى" },
  { value: "مدافع", label: "مدافع" },
  { value: "وسط", label: "وسط" },
  { value: "مهاجم", label: "مهاجم" },
]

// Physical level options
export const physicalLevelOptions = [
  { value: "مبتدئ", label: "مبتدئ" },
  { value: "متوسط", label: "متوسط" },
  { value: "متقدم", label: "متقدم" },
]
