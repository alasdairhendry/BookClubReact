'use client'

import { login } from 'lib/auth'
import { useActionState } from 'react'

export function LoginForm() {
    const [state, action, pending] = useActionState(login, undefined)

    return (
        <form action={action}>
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

            {state?.message && <p className="text-error">{state.message}</p>}

            <button disabled={pending} type="submit">Log in</button>
        </form>
    )
}