import React from "react";
import Link from "next/link";

const Navbar = () => {
    return (
        // <nav className="fixed inline-flex items-center gap-3 rounded-full bg-neutral-100 px-4 py-1.5 shadow-sm ring-1 ring-gray-200">
        <nav className="fixed inline-flex items-center gap-3 rounded-full bg-transparent backdrop-blur-sm px-4 py-1.5 shadow-sm ring-1 ring-gray-200">
            <Link
            href="/"
            className="inline-flex text-sm font-medium text-neutral-500 hover:text-neutral-600 transition-colors">
                Home
            </Link>

            {/*<span className='h-4 w-px bg-neutral-300' aria-hidden='true'/>*/}

            <Link
                href="/Contact"
                className="inline-flex text-sm font-medium text-neutral-500 hover:text-neutral-600 transition-colors">
                About
            </Link>
        </nav>
    )
}

export default Navbar;