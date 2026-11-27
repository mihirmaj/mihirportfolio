import React from 'react'
import Link from 'next/link'
import { motion } from 'motion/react';

const entries = [
    {
        id: 1,
        date: 'Sep 17, 2026',
        text: 'An Insightful meeting with Dr. Puneet Bhargava.',
        link: 'puneet_bhargava'
    },
    {
        id: 2,
        date: 'Sep 16, 2026',
        text: 'A Chat with Medical Student Ali Mirzazadeh.',
        link: 'ali_mirzazadeh'
    },
    {
        id: 3,
        date: 'Sep 22, 2026',
        text: 'My Reading List.',
        link: 'reading_list'
    },

    {
        id: 4,
        date: 'Sep 23, 2026',
        text: 'EMT and Fire Ride Along.',
        link: 'emt_ride'
    },

    {
        id: 5,
        date: 'Sep 25, 2026',
        text: 'A Call With Jiwan Kaur Tib.',
        link: 'jiwan_call'
    },

    {
        id: 6,
        date: 'Oct 5, 2026',
        text: 'Meeting with Dr. Majid Chalian.',
        link: 'majid-meeting'
    },

    {
        id: 7,
        date: 'Oct 18, 2026',
        text: 'How to Land Opportunities in Medicine.',
        link: 'med-opportunities'
    }
].sort((a, b) => b.id - a.id);

const Journal = () => {
    return (
        <motion.div
            initial = {{ opacity: 0, y: 5}}
            animate= {{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.3 }}

            className= 'max-w-2xl rounded-xl p-5 bg-[#e5e1e1] border-neutral-300/50 border-1  shadow-sm'>

            <p className=' pb-5 text-neutral-600'>A small, personal journal where I reflect on my experiences and hone my craft as a writer.</p>
            {/*<Link href="/journal"></Link>*/}
            {/*border-t border-b*/}
            <div className='border-neutral-200 max-h-50 overflow-y-auto '>
                <ul>
                    {entries.map((entry) => (

                                <li key={entry.id} className='py-4 px-1 hover:bg-neutral-200 transition-colors rounded-md'>
                                <Link href={`/Journal/${entry.link}`}>
                                    <p className = 'text-xs uppercase tracking-wide text-neutral-400 mb-1'>
                                        {entry.date}
                                    </p>
                                    <p className = 'text-sm text-neutral-600 leading-relaxed border-neutral-200'>
                                        {entry.text}
                                    </p>
                                </Link>
                            </li>

                    ))}
                </ul>
            </div>

        </motion.div>
    )
}

export default Journal;