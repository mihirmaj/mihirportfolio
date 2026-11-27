'use client'
import React from 'react';
import Navbar from "@/app/components/Navbar";
import { motion } from 'motion/react';
import { FaArrowLeftLong } from "react-icons/fa6";
import Link from "next/link";
import { Entry } from './entries';

type PageProps = {
    entry?: Entry;
};

function renderInline(text: string) {
    return text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**')) {
            return <strong key={i} className="font-medium text-neutral-900">{part.slice(2, -2)}</strong>;
        }
        if (part.startsWith('*') && part.endsWith('*')) {
            return <em key={i}>{part.slice(1, -1)}</em>;
        }
        return part;
    });
}

const page = ({ entry }: PageProps) => {

    if (!entry) {
        return (
            <div>
                <p>throw error</p>
            </div>
        );
    }

    // const prevEntry = entries[(currentIndex - 1 + entries.length) % entries.length];
    // const nextEntry = entries[(currentIndex + 1) % entries.length];

    return (
        <div className='px-10 sm:px-10 md:px-20 lg:px-40 xl:px-120 '>
            <div className='flex justify-center pt-6'>
                <Navbar></Navbar>
            </div>

            <motion.div
                initial = {{ opacity: 0, y: 5}}
                animate= {{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.3 }}
            >

                <div className='inline-flex gap-2 text-sm pt-20 text-neutral-400 hover:text-neutral-900 transition-colors'>
                    <FaArrowLeftLong className='text-sm'></FaArrowLeftLong>
                    <Link
                        className=' leading-none text-sm uppercase font-medium'
                        href='/'
                    >
                        Journal
                    </Link>
                </div>

                <p className='justify-center pt-15 text-neutral-400 uppercase text-sm'>

                    {entry.date}
                </p >
            </motion.div>

            <div className=''>
                <motion.h1
                    className='inline-flex justify-center pt-3 text-2xl leading-loose transform scale-y-110 origin-bottom custom_font_line text-neutral-900'

                    initial = {{ opacity: 0, y: 5}}
                    animate= {{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1, duration: 0.3 }}

                >
                    {entry.title}
                </motion.h1>
                <div className=' pt-10 space-y-6 pb-50'>
                    {entry.body.split('\n\n').map((para, i) => (
                        <motion.p
                            key={i}
                            className="justify-center text-neutral-600 mx-auto"
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2, duration: 0.3 }}
                        >
                            {renderInline(para.trim())}
                        </motion.p>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default page;
