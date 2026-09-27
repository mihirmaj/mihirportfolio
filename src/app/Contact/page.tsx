'use client'

import React, {useEffect, useState} from 'react';
import Navbar from "@/app/components/Navbar";
import Image from 'next/image';
import { motion } from 'motion/react';
import { AnimatePresence } from "motion/react";

const images = [
    '/images/photo1.png',
    '/images/photo2.png',
    '/images/photo3.png',
    '/images/photo4.png',
    '/images/photo5.png',
    '/images/photo6.png',
    '/images/photo7.png'
];

const ImageFlasher = ({ interval = 1000}) => {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const id = setInterval(() => {
            setIndex((prev) => (prev + 1) % images.length);
        }, interval);

        return () => clearInterval(id);
    }, [interval]);

    return (
        <div className='relative w-54 h-70'>
            <Image src={images[index]}
               alt={'Not Rendering'}
               fill
               className= 'border-neutral-400 border-1 rounded-xl shadow-sm object-cover'
           />
        </div>
    )

}

const page = () => {
    return (
        <div className='mx-5'>
            <div className='flex justify-center pt-6'>
                <Navbar></Navbar>
            </div>

            <div className='flex items-center justify-center'>

                <div className='max-w-2xl'>

                    <motion.div
                        className='flex items-center justify-center pt-30 max-w-xl'
                        initial = {{ opacity: 0, y: 5}}
                        animate= {{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1, duration: 0.3 }}
                    >
                        <ImageFlasher></ImageFlasher>
                    </motion.div>
                    <motion.div
                        initial = {{ opacity: 0, y: 5}}
                        animate= {{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.3 }}

                    >
                        <div className=' pt-10 max-w-2xl text-neutral-600'>
                            <p>My name is <em className='not-italic text-neutral-600 hover:text-blue-600 transition-colors'>Mihir</em>, and I'm an 18 year old aspiring physician. </p>
                        </div>

                        <div className=' pt-8 max-w-xl text-neutral-600'>
                            <p>For the past few years, I've worked as a tennis coach, robotics teacher, app developer, clinical intern, and soon, I'll be shadowing a cardiologist. I love learning new skills across every field.</p>
                        </div>

                        <div className=' pt-8 max-w-xl text-neutral-600'>
                            <p>In my free time, I love playing badminton, spending time with my friends, drinking coffee, listening to music, going on hikes, painting, and taking long drives.</p>
                        </div>

                        <div className='text-neutral-600 pt-8'>
                            <p>Find me at <em className='not-italic text-blue-600'>@mihirmajgaonkar</em> on most platforms.</p>
                        </div>

                        <div className='pt-8 max-w-xl text-neutral-600'>

                            <p className='text-neutral-400 uppercase text-xs pb-2 px-1'>Quick Links</p>

                            <div className='rounded-2xl bg-neutral-50 border-gray-200 border-1 flex max-w-sm shadow-sm p-2'>
                                <a href='https://www.linkedin.com/in/mihiram/' target='_blank'><Image
                                    src='/icons/linkedinlogo.png'
                                    alt='linkedin not render'
                                    width={40}
                                    height={40}
                                    className= 'rounded-lg shadow-sm mx-1.5'
                                ></Image></a>

                                <a href='https://github.com/FishoGithub' target='_blank'><Image
                                    src='/icons/githublogo.png'
                                    alt='linkedin not render'
                                    width={40}
                                    height={40}
                                    className= 'rounded-lg shadow-sm mx-1.5'
                                ></Image></a>

                                <a href='mailto:mihir.majgaonkar@gmail.com/' target='_blank'><Image
                                    src='/icons/gmail_logo.jpg'
                                    alt='linkedin not render'
                                    width={40}
                                    height={40}
                                    className= 'rounded-lg shadow-sm mx-1.5'
                                ></Image></a>
                            </div>
                        </div>

                        {/*<div className=' pt-8 max-w-xl text-neutral-600'>*/}
                        {/*    <p>I'm looking for research and clinical roles, so please reach out if you're interested in working together.</p>*/}
                        {/*</div>*/}

                    </motion.div>

                </div>

            </div>

            <div className="flex justify-center pt-50 pb-10 text-sm text-neutral-400">

                {/*<p><em className='text-blue-600 not-italic'>@mihirmajgaonkar {' '} </em>{' '} made this portfolio with {' '}*/}
                {/*    <a href={'https://nextjs.org/'} className='not-italic font-medium hover:text-blue-600 transition-colors'>React.</a>*/}
                {/*</p>*/}

                <p>I made this portfolio with {' '}
                    <a href={'https://nextjs.org/'} className='not-italic font-medium hover:text-blue-600 transition-colors'>React.</a>
                </p>

            </div>
        </div>
    )
}

export default page;