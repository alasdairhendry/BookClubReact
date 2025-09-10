'use client';

import { register } from 'lib/auth'
import { useActionState } from 'react'

export function RegisterForm() {
    const [state, action, pending] = useActionState(register, undefined)

    return (
        <form action={action}>
            <div>
                <label htmlFor="username">Username</label>
                <input id="username" name="username" placeholder="Username" />
            </div>
            {state?.errors?.username && <p className="text-error">{state.errors.username}</p>}

            <div>
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" placeholder="Email" />
            </div>
            {state?.errors?.email && <p className="text-error">{state.errors.email}</p>}

            <div>
                <label htmlFor="password">Password</label>
                <input id="password" name="password" type="password" />
            </div>
            {state?.errors?.password && <p className="text-error">{state.errors.password}</p>}

            <div>
                <label htmlFor="confirm-password">Confirm Password</label>
                <input id="confirm-password" name="confirmPassword" type="password" />
            </div>
            {state?.errors?.confirmPassword && <p className="text-error">{state.errors.confirmPassword}</p>}

            {state?.message && <p className="text-error">{state.message}</p>}

            <button disabled={pending} type="submit">Sign Up</button>
        </form>
    )
}