
import { z } from 'zod'

export const checkoutSchema = z.object({
  fullName: z.string().trim().min(3, 'Enter your full name'),
  email: z.email({ error: 'Enter a valid email address' }),
  phone: z.string().regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number'),
  address: z.string().trim().min(5, 'Enter your full address'),
  city: z.string().trim().min(2, 'Enter your city'),
  state: z.string().min(1, 'Select your state'),
  pincode: z.string().regex(/^[1-9]\d{5}$/, 'Enter a valid 6-digit PIN code'),
  paymentMethod: z.enum(['cod', 'card']),
})

export type CheckoutFormData = z.infer<typeof checkoutSchema>
