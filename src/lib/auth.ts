'use server';

import { RegisterFormSchema, LoginFormSchema, FormState, SessionPayload } from "lib/definitions";
import { createSession, deleteSession } from "lib/session";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const apiUrl = process.env.NEXT_PUBLIC_API_URL;
const identityCookieName = process.env.IDENTITY_COOKIE_NAME;

export async function register(state: FormState, formData: FormData) {

    const validatedFields = RegisterFormSchema.safeParse({
        username: formData.get('username'),
        email: formData.get('email'),
        password: formData.get('password'),
        confirmPassword: formData.get('confirmPassword'),
    });

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
        }
    }

    const registerRequest = await fetch(`${apiUrl}/Auth/Register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validatedFields.data),
        credentials: "include",
    });

    let cookie = await setIdentityCookie(registerRequest);
    let registerResponse = await registerRequest.json()

    const getUserInfoRequest = await fetch(`${apiUrl}/Account/GetUserDetails/${registerResponse.id}`, {
        method: "GET",
        headers: { "Content-Type": "application/json", "Origin": "http://localhost:3000", "Cookie": cookie },
        credentials: "include",
    });

    let getUserInfoResponse = await getUserInfoRequest.json();

    if (getUserInfoRequest.ok == false)
        return getUserInfoResponse;

    let session: SessionPayload = {
        userid: getUserInfoResponse.id,
        username: getUserInfoResponse.username
    }

    await createSession(session);
}

async function setIdentityCookie(res: Response) {
    // console.log(res.headers.getSetCookie());
    let setCookie = res.headers.getSetCookie().find(x => x.includes(`${identityCookieName}=`));
    let identity = setCookie?.replace(`${identityCookieName}=`, "");

    const cookieStore = await cookies();
    cookieStore.set(identityCookieName, identity);

    let storedCookie = cookieStore.get(identityCookieName)?.value.split(';')[0];
    return `${identityCookieName}=${storedCookie}`;
}

export async function login(state: FormState, formData: FormData) {

    const validatedFields = LoginFormSchema.safeParse({
        email: formData.get('email'),
        password: formData.get('password')
    });

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
        }
    }

    const loginRequest = await fetch(`${apiUrl}/Auth/Login`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Origin": "http://localhost:3000" },
        body: JSON.stringify(validatedFields.data),
        credentials: "include",
    });

    let loginResponse = await loginRequest.json()

    if (loginRequest.ok == false) {
        console.log(loginResponse);
        return loginResponse;
    }

    var cookie = await setIdentityCookie(loginRequest);

    const getUserInfoRequest = await fetch(`${apiUrl}/Account/GetUserDetails/${loginResponse.id}`, {
        method: "GET",
        headers: { "Content-Type": "application/json", "Origin": "http://localhost:3000", "Cookie": cookie },
        credentials: "include",
    });

    let getUserInfoResponse = await getUserInfoRequest.json();

    if (getUserInfoRequest.ok == false)
        return getUserInfoResponse;

    let session: SessionPayload = {
        userid: getUserInfoResponse.id,
        username: getUserInfoResponse.username
    }

    await createSession(session);

    redirect('/dashboard')
}

export async function logout() {
    await deleteSession()
    redirect('/auth/login')
}