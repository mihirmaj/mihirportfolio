import React from 'react';
import { motion } from 'motion/react';
import Image from "next/image";
import snapologylogo from '../assets/snapologylogo.png';


interface ExperienceItem {
    // date: string;
    company: string;
    date: string;
    icon: string;
    role: string;
    description: string;
}

const experience: ExperienceItem[] = [
    {
        company: 'Snapology',
        role: 'App Developer and Ops. Assistant at ',
        date: 'Jun 2025 - Present',
        icon: '/icons/snapologylogo.png',
        description: 'Noticed a consistent problem with missing inventory and developed an app to solve it. Acquired $1500+ to fund development. Currently supporting 60+ employees across desktop, tablet, and mobile.',
    },

    {
        company: 'Swedish',
        role: 'Clinical Intern at ',
        date: 'Jun 2024 - Sep 2025',
        icon: '/icons/swedishlogo2.png',
        description: 'Supported physicians and nurses within Acute Rehabilitation, Orthopedic Institute, and General Surgery wards. Monitored patient vitals, ambulated patients, and ensured patient safety. Mentored and trained new interns on all 3 floors. Accumulated over 165 hours over the 9-month program.',
    },

    {
        company: 'Science Mentorship Institute',
        role: 'Student Researcher at ',
        date: 'Jun 2024 - Sep 2025',
        icon: '/icons/scimilogo.jpg',
        description: 'Authored a paper on the effects of Zolpidem on memory consolidation with a mentor from the University of Washington. Collected data from over 18 references, created visual aides, and presented my work to a cohort of over 150 student researchers.',
    },

    {
        company: 'South Asian Heart Foundation',
        role: 'Founder and CEO at',
        date: 'Jun 2024 - Present',
        icon: '/icons/sahflogo.jpg',
        description: 'Founded a student-led organization promoting heart health in South Asian people. Spread awareness to over 12,000 people through social media campaigns, ran events with local Hindu temples, and appeared on a podcast about entrepreneurial student organizations.',
    },

    {
        company: 'Snapology',
        role: 'Lead Teacher and Tech Lead at',
        date: 'Feb 2025 - Present',
        icon: '/icons/snapologylogocopy.png',
        description: 'Led STEM classes and camps at various locations across King County. Led technology and projects, repaired devices that were used during class, organized proposals, and acquired funding for projects (SnapTrack App).',
    }

]

const Experience = () => {
    return (
        <motion.div
            initial = {{ opacity: 0, y: 5}}
            animate= {{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.3 }}
        >
            <p className= 'text-neutral-600 pb-5 max-w-2xl'>A tour of the experiences that have shaped my career and resume, spanning many years and disciplines.</p>
            {experience.map((item) => (

                    <React.Fragment key={item.icon + item.company}>
                        <h3 className=" flex items-center gap-2 flex-wrap mb-1 pt-5 text-neutral-600 font-medium">
                            <span className=''>{item.role}</span>
                            <Image
                                src={item.icon}
                                alt={`${item.company} logo`}
                                width={25}
                                height={100}
                                className="rounded-md inline-block"
                            />
                            <span className='font-medium'>{item.company}</span>
                        </h3>
                        <p className='uppercase text-xs text-neutral-400'>
                            {item.date}
                        </p>
                        <p className="text-neutral-500 leading-relaxed max-w-xl pt-2 pb-6" >
                            {item.description}
                        </p>
                    </React.Fragment>

            ))}
        </motion.div>
    )
}

export default Experience;