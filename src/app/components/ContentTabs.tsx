import React from 'react';
import { useState } from 'react';
import { motion } from 'motion/react';

import Education from "@/app/components/Education";
import Journal from "@/app/components/Journal";
import Experience from "@/app/components/Experience";

const tabs = ['Education', 'Experience', 'Journal'];

const ContentTabs = () => {

    const [activeTab, setActiveTab] = useState('Experience');

    return (
        // bg-neutral-100 rounded-xl p-5 border-neutral-200 border-1
        <div className="">
            <motion.div

                className='flex gap-6 mb-10'>
                {tabs.map((tab) => (
                    <motion.button

                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className= {
                            `transition-all ${
                                activeTab === tab
                                    ? 'text-neutral-900 underline'
                                    : 'text-neutral-400 hover:text-neutral-900'
                            }`
                        }
                    >
                        {tab}
                    </motion.button>
                ))}
            </motion.div>

            <div>
                {activeTab === 'Experience' && <Experience></Experience>}
                {activeTab === 'Education' && <Education></Education>}
                {activeTab === 'Journal' && <Journal></Journal>}

            </div>

        </div>
    )
}

export default ContentTabs;