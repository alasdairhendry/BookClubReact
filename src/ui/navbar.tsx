
import { Button, Navbar, NavbarBrand, NavbarCollapse, NavbarLink, NavbarToggle } from "flowbite-react";

export default function () {
    return (
        <Navbar fluid>
            <NavbarBrand href="/">
                {/* <img src="/favicon.svg" className="mr-3 h-6 sm:h-9" alt="Flowbite React Logo" /> */}
                <span className="font-brand self-center whitespace-nowrap text-4xl font-bold text-white">BookBuds</span>
            </NavbarBrand>
            <div className="flex md:order-2">
                <Button color="primary">Get started</Button>
                <NavbarToggle />
            </div>
            <NavbarCollapse>
                <NavbarLink href="#" active>
                    Home
                </NavbarLink>
                <NavbarLink href="/dashboard">Dashboard</NavbarLink>
                <NavbarLink href="/auth-portal/login">Login</NavbarLink>
                <NavbarLink href="/auth-portal/register">Sign up</NavbarLink>
                <NavbarLink href="/search">Search</NavbarLink>
            </NavbarCollapse>
        </Navbar>
    );
}
