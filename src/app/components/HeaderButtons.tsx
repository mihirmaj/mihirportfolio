import React from 'react'
import Link from 'next/link'

const HeaderButtons = () => {
    return (
        <div className= 'inline-flex gap-3 justify-baseline'>

            {/*<a href={'https://www.linkedin.com/in/mihiram/'} className='inline-flex items-center gap-3 bg-neutral-50 hover:bg-neutral-100 rounded-full font-medium text-sm text-neutral-600 transition-colors px-4 py-1.5 shadow-sm ring-1 ring-gray-400'>*/}
            {/*    LinkedIn*/}
            {/*</a>*/}

            <a
                href={'mailto:mihir.majgaonkar@gmail.com'}
                target='_blank'
                className='hidden lg:block xl:block items-center gap-3 bg-[#e6dfdf] hover:bg-neutral-100 rounded-full font-medium text-sm text-neutral-600 transition-colors px-4 py-1.5 shadow-sm ring-1 ring-neutral-400/25'>

                Email
            </a>

            {/*<a href={resume} target="_blank" rel="noreferrer" className='inline-flex items-center gap-3 bg-neutral-50 hover:bg-neutral-100 rounded-full font-medium text-sm text-neutral-600 transition-colors px-4 py-1.5 shadow-sm ring-1 ring-gray-400'>*/}
            {/*    Resume*/}
            {/*</a>*/}

            <Link
                className='hidden lg:block xl:block items-center gap-3 bg-[#e6dfdf] hover:bg-neutral-100 rounded-full font-medium text-sm text-neutral-600 transition-colors px-4 py-1.5 shadow-sm ring-1 ring-neutral-400/25'
                href={'/icons/Majgaonkar-resume.pdf'}
                target='_blank'
            >
                Resume
            </Link>

        </div>
    )
}

export default HeaderButtons;