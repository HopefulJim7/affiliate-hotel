// lib/validate.ts
import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
});

export const hotelSchema = z.object({
  name: z.string().min(2),
  location: z.string().min(2),
  imageUrl: z.string().url(),
  affiliateLink: z.string().url(),
  pricePerNight: z.number().min(0),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});