import React from "react";
import Image from "next/image";
import uwlogo from '../assets/uwlogo.png';
import swedishlogo from '../assets/swedishlogo2.png';
import snapologylogo from '../assets/snapologylogo.png';

import {motion} from 'motion/react';

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            duration: 0.7,
            staggerChildren: 0.1, // Delay between each child element (0.2 seconds)
        },
    },
};

const item = {
    hidden: { opacity: 0, y: 5 },
    show: { opacity: 1, y: 0 },
};


const Header = () => {
    return (
        <div className= 'text-center xl:text-left lg:text-left pb-10 max-w-2xl break-words sm:mx-0'>
            {/*<motion.ul variants={container} initial="hidden" animate="show">*/}
            {/*    <motion.li variants={item}>*/}
                    <h1
                        className= ' text-black pt-5 '
                        // initial = {{y: 10, opacity: 0}}
                        // animate={{y: 0, opacity: 1}}
                        // transition={{duration: 0.3}}

                    >Mihir Majgaonkar</h1>
                {/*</motion.li>*/}

                <br></br>

                {/*<motion.li variants={item}>*/}
                {/*    <p className="text-neutral-600 leading-relaxed max-w-2xl">*/}
                {/*        Currently based in <em className='underline not-italic'>Seattle, Washington.</em>*/}
                {/*    </p>*/}

                {/*    <br></br>*/}

                    <p className="text-neutral-600  max-w-2xl">
                        Pre-medicine (biochemistry) student at the{' '}
                        <span className="inline-flex items-baseline gap-1.5">
                <Image
                    src={uwlogo}
                    alt="UW logo"
                    className="inline-block h-[1.5em] w-[1.5em] self-center rounded-sm"
                />
            <a href={'https://www.uwb.edu/'} className={"font-medium text-neutral-600 hover:text-blue-600 transition-colors"}>
              University of Washington.
            </a>
          </span>{' '}
                        Currently gaining physician shadowing experience during my freshman year of college.
                    </p>

                    <br></br>

                    <p className="text-neutral-600 leading-relaxed max-w-2xl">
                        Before that, I interned at {' '}
                        <span className="inline-flex items-baseline gap-1.5">
                <Image
                    src={swedishlogo}
                    alt="SwedishLogo"
                    className="inline-block h-[1.5em] w-[1.5em] self-center rounded-sm"
                />
            <a href={'https://www.swedish.org/'} className="font-medium text-neutral-600 hover:text-blue-500 transition-colors">
              Swedish Hospital
            </a>
          </span>

                        {' '}in Seattle, developed apps & taught robotics at{' '}

                        <span className="inline-flex items-baseline gap-1.5">
                <Image
                    src={snapologylogo}
                    alt="SwedishLogo"
                    className="inline-block h-[1.5em] w-[1.5em] self-center rounded-sm"
                />
            <a href={'https://www.snapology.com/'} className="font-medium text-neutral-600 hover:text-blue-600 transition-colors">
              Snapology
            </a>
          </span>

                        , worked on neuroscience research, and coached tennis.</p>
            {/*    </motion.li>*/}
            {/*</motion.ul>*/}
        </div>

    )
}

export default Header;



{/*<h3 className= 'inline-flex text-neutral-600'>Pre-medicine (biochemistry) student at the</h3>*/}
{/*<h3 className= 'inline-flex text-neutral-600' id={'uw_h3'}>*/}
{/*    <Image src={uwlogo} alt={'uw logo'} className='inline-flex size-10 p-2 rounded-full'></Image>*/}
{/*    ‎ University of Washington.*/}
{/*</h3>*/}
{/*<h3 className= 'inline-flex text-neutral-600'>‎Currently gaining physician shadowing experience during my freshman year of college.</h3>*/}