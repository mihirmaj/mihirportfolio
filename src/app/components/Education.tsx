import React from "react";
import Image from "next/image";
import { motion } from 'motion/react';


interface EducationItem {
    date: string;
    school: string;
    icon: string;
    description: string;
    activities: string;
}

const education: EducationItem[] = [
    {
        date: '2026-2028 (Expected)',
        school: 'University of Washington',
        icon: '/icons/uwicon.webp',
        description: 'Currently In Progress (2026 onward)',
        activities: 'In Progress.'
    },

    {
        date: '2024-2026 (Running Start Program)',
        school: 'Bellevue College',
        icon: '/icons/bellevuecollegeicon.webp',
        description: '3.97/4.00 GPA. Part of the Running Start Program (Dual Enrollment). Completed ~90 credits, focusing on STEM/Health Science coursework.',
        activities: 'Psi Theta Kappa National Honor Society (Awarded by BC for my 4.0 GPA), Psi Beta Psychology National Honor Society.'
    },

    {
        date: '2022-2026 (High School Diploma)',
        school: 'Redmond High School',
        icon: '/icons/rhslogo3.webp',
        description: '3.75/4.00 GPA. Focused on STEM/AP Coursework, taking 6 AP classes.',
        activities: 'National Recognition Program - Top School Recognition Award (Awarded by CollegeBoard). 1500/1600 SAT. 6 AP Classes, received AP Scholar with Distinction.'

    }
]

const Education = () => {
    return (
        // border-gray-300 border-t border-b
        <motion.div

            initial = {{ opacity: 0, y: 5}}
            animate= {{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.3 }}

            className= 'mih-h-screen max-w-2xl rounded-xl p-5 bg-[#e5e1e1] border-neutral-300/50 border-1 shadow-sm'>
            {/*<p className='  pb-5 text-black'>Education</p>*/}

            {/*<p className='pb-10 text-neutral-600'>A quick review of my educational experiences, past and present.</p>*/}

            <div className="grid grid-cols-[180px_1fr] sm:gap-x-2 lg:gap-x-8 xl:gap-x-8 gap-y-12 max-w-4xl ">
                {education.map((item) => (
                    <React.Fragment key={item.icon + item.school}>
                        <div className="font-mono text-xs uppercase text-neutral-500 leading-relaxed pt-1 ">
                            {item.date}
                        </div>
                        {/*ring-gray-300 ring-1*/}
                        <div className='text-neutral-900 hover:bg-neutral-200 transition-colors rounded-xl'>
                            <h3 className="text-neutral-900 flex items-center gap-2 flex-wrap mb-2">
                                <Image
                                    src={item.icon}
                                    alt={`${item.school} logo`}
                                    width={21}
                                    height={100}
                                    className="text-neutral-900 rounded-md inline-block"
                                />
                                <span>{item.school}</span>
                            </h3>
                            <p className="text-neutral-500 text-sm leading-relaxed max-w-4xl">
                                {item.description}
                            </p>
                            <p className="text-neutral-500 text-sm pt-2 leading-relaxed max-w-4xl">
                                <em className='not-italic font-medium'>Activities: {' '}</em> {item.activities}
                            </p>
                        </div>
                    </React.Fragment>
                ))}
            </div>
        </motion.div>
    )
}

export default Education;