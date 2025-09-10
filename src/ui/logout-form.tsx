import { logout } from "lib/auth";
import { useActionState } from 'react'

export function LogoutForm() {
    const [state, action, pending] = useActionState(logout, undefined)

    return (
        <form action={action}>
            <button disabled={pending} type="submit">Log out</button>
        </form>
    )
}