import { z } from 'zod'

export const RegisterFormSchema = z.object({
    username: z
        .string()
        .min(3, "Username must be at least 3 characters long")
        .max(32, "Username must not exceed 32 characters")
        .trim(),
    email: z
        .email("Please enter a valid email")
        .trim(),
    password: z
        .string()
        .min(6)
        .trim(),
    confirmPassword: z.string().trim()
}).refine(x => x.password == x.confirmPassword, {
    error: "Passwords must match",
    path: ['confirmPassword']
});

export const LoginFormSchema = z.object({
    email: z
        .email("Please enter a valid email")
        .trim(),
    password: z
        .string()
        .min(6)
        .trim(),
});

export interface SessionPayload {
    userid: string
    username: string
}

export type FormState =
    | {
        errors?:
        {
            username?: string[],
            email?: string[],
            password?: string[],
            confirmPassword?: string[]
        },
        message?: string
    }
    | undefined