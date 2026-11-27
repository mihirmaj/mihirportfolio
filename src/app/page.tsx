'use client'
import Navbar from "@/app/components/Navbar";
import Header from "@/app/components/Header";
import HeaderButtons from "@/app/components/HeaderButtons";
import Education from "@/app/components/Education";
import Journal from "@/app/components/Journal";
import ContentTabs from "@/app/components/ContentTabs";


import {motion} from 'motion/react';

export default function Home() {
  return (
    <div className='min-h-screen'>
        <div className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-px bg-[#d9d9d9]" />
        <div className="pointer-events-none fixed inset-x-0 bottom-0 -z-10 h-px bg-[#d9d9d9]" />

        <div className="flex justify-center pt-6">
            <Navbar></Navbar>
        </div>
        <motion.div
            initial = {{y: 5, opacity: 0}}
            animate={{y: 0, opacity: 1}}
            transition={{delay: 0.1, duration: 0.3}}
            className= 'flex items-center justify-center mx-5'
        >

            <div className="max-w-2xl">
                <motion.div
                    // className="flex pt-30 px-6 sm:px-10 md:px-20 lg:px-60 xl:px-140"
                    className= 'flex items-center justify-center pt-30 '
                >
                    <Header></Header>
                </motion.div>

                <motion.div
                    // className="flex px-6 sm:px-50 md:px-10 lg:px-60 xl:px-140"
                    className= 'flex'
                >
                    <HeaderButtons></HeaderButtons>
                </motion.div>

                {/*<motion.div className='flex px-100 pt-20'>*/}
                {/*    <Journal></Journal>*/}
                {/*</motion.div>*/}

                {/*<motion.div*/}
                {/*    className="flex px-100 pt-20"*/}
                {/*    // initial = {{y: 10, opacity: 0.2}}*/}
                {/*    // animate={{y: 0, opacity: 1}}*/}
                {/*    // transition={{duration: 0.4}}*/}
                {/*>*/}
                {/*    <Education></Education>*/}
                {/*</motion.div>*/}

                <motion.div
                    // className="flex px-6 sm:px-10 md:px-20 lg:px-60 xl:px-140 pt-20"
                    className= 'flex  pt-20 '
                    initial = {{ opacity: 0, y: 5}}
                    animate= {{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.3 }}
                >
                    <ContentTabs></ContentTabs>
                </motion.div>
            </div>


        </motion.div>



        <div className="flex justify-center pt-50 pb-10 text-sm text-neutral-400">

            {/*<p><em className='text-blue-600 not-italic'>@mihirmajgaonkar {' '} </em>{' '} made this portfolio with {' '}*/}
            {/*    <a href={'https://nextjs.org/'} className='not-italic font-medium hover:text-blue-600 transition-colors'>React.</a>*/}
            {/*</p>*/}

            <p>I made this portfolio with {' '}
                <a href={'https://nextjs.org/'} className='not-italic font-medium hover:text-blue-600 transition-colors'>React.</a>
            </p>

        </div>

    </div>
  );
}
