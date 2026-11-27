import React from "react";
import Link from "next/link";

const Navbar = () => {
    return (
        // <nav className="fixed inline-flex items-center gap-3 rounded-full bg-neutral-100 px-4 py-1.5 shadow-sm ring-1 ring-gray-200">
        <nav className="fixed z-50 inline-flex items-center gap-4 rounded-full bg-[#e6dfdf]/75 backdrop-blur-xs px-4 py-1.5 shadow-sm ring-1 ring-neutral-300/70">
            <Link
            href="/"
            className="inline-flex text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors">
                Home
            </Link>

            {/*<span className='h-4 w-px bg-neutral-300' aria-hidden='true'/>*/}

            <Link
                href="/Contact"
                className="inline-flex text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors">
                About
            </Link>
        </nav>
    )
}

export default Navbar;