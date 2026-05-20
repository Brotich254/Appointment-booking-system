import { z } from "zod";

export const appointmentSchema = z.object({
  customerName: z.string().min(2),
  customerEmail: z.string().email(),
  customerPhone: z.string().min(7),
  serviceId: z.string().min(1),
  staffId: z.string().min(1),
  date: z.string().min(1),
  time: z.string().min(1),
  notes: z.string().optional()
});
