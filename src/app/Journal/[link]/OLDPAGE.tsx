// 'use client'
// import React from 'react';
// import Navbar from "@/app/components/Navbar";
// import { motion } from 'motion/react';
// import { FaArrowRightToBracket } from "react-icons/fa6";
// import { IoMdArrowRoundBack } from "react-icons/io";
// import { FaArrowLeftLong } from "react-icons/fa6";
// import Link from "next/link";
//
// type PageProps = {
//     params: Promise<{link: string}>;
// };
//
// function renderInline(text: string) {
//     return text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).map((part, i) => {
//         if (part.startsWith('**') && part.endsWith('**')) {
//             return <strong key={i} className="font-medium text-neutral-900">{part.slice(2, -2)}</strong>;
//         }
//         if (part.startsWith('*') && part.endsWith('*')) {
//             return <em key={i}>{part.slice(1, -1)}</em>;
//         }
//         return part;
//     });
// }
//
// const entries = [
//     {
//         id: 1,
//         date: 'Sep 17, 2026',
//         title: 'An Insightful Meeting With Dr. Puneet Bhargava.',
//         body: 'Last week, I had a meeting with Dr. Puneet Bhargava to discuss the intricacies of his speciality, radiology. Early on in our discussion, he showed me the freedom that radiology provides, and the rare combination of high compensation and work-life balance he’s achieved. \n' +
//             '\n' +
//             'But, quickly our conversation shifted from medicine to one of his guiding principles: **the importance of writing.** \n' +
//             '\n' +
//             'His advice to me was to write about all of my experiences and projects, anything interesting I’m doing, and if one of them turns into something, to keep developing it and turn it into something real. \n' +
//             '\n' +
//             'Next, he told me the story behind one of his papers, *“The Charismatic Radiologist”.* \n' +
//             '\n' +
//             'Dr. Bhargava noticed that his fellow hospital members weren’t showing their character while talking on the phone, to patients, or to each other. He believes that everyone needs charisma, especially radiologists, who need to establish trust with their patients in an incredibly short window. After reading *“The Charisma Myth”*, he adapted its ideas to his field and wrote *“The Charismatic Radiologist”*. He took a broad idea and applied it to his expertise, creating something novel, and that’s an idea he imprinted on me. \n' +
//             '\n' +
//             'One of the most impactful ideas in his life has been **the courage to be different**. The courage to pursue unconventional ideas despite skepticism in his peers. When he adapted Adam Grant’s *“Give and Take”* model to radiology, aiming to teach his peers about collaborative behaviors, his seniors didn’t take him seriously. But, after reading over his piece, they quickly had a change of heart and distributed it as required reading to their radiology residents. The lesson I’ve taken from this is when I see something broken, I shouldn’t just complain about it. **I should find a solution to fix it.** \n' +
//             '\n' +
//             'After teaching me about the importance of writing, we shifted back toward radiology. Dr. Bhargava doesn’t see radiology being automated away by AI, but he does foresee a massive disruption. Radiologists spend a significant part of their day reading simple imaging, such as basic chest x-rays. Every emergency room patient receives one, and the majority of the time, they’re entirely unproblematic. Dr. Bhargava sees AI automating away these simple scans, allowing him and his team to focus on the difficult cases that need their expertise. He believes AI can help alleviate the shortage of radiologists, bringing better patient care while retaining jobs. \n' +
//             '\n' +
//             'Near the beginning of our conversation, he told me that a mere conversation can set the pace for someone’s entire life, and just an idea can influence their actions for years. After talking with him, I was inspired to start this journal, and I’ve begun documenting everything I do through writing. \n' +
//             '\n' +
//             'After dozens of meetings with physicians, I thought I knew what to expect. But, this meeting with Dr. Bhargava completely changed my perspective and gave me insight I’d never heard before. Quickly, he’s inspired me, and become a strong role model I hope to maintain a connection with far into the future. \n',
//         link: 'puneet_bhargava'
//     },
//
//     {
//         id: 2,
//         date: 'Sep 16, 2026',
//         title: 'A Chat with Medical Student Ali Mirzazadeh.',
//         body: 'A few days ago, I had a call with Medical Student Ali Mirzazadeh, who turned out to be one of the kindest and most helpful people I’ve ever spoken to. \n' +
//             '\n' +
//             'I received his Contact from the pre-health advisor at UW Bothell, Kristen (who herself is equally as kind and has been an invaluable resource), who emphasized Ali’s success and the guidance he could provide me with. Since he attended the same university where I’m about to begin my freshman year, and is currently in a position that I’d love to be in 4 years from now, I knew he could be an incredible mentor to me. \n' +
//             '\n' +
//             'So, shortly after, I reached out to him on LinkedIn. Quickly, he responded and we set up a call. Immediately, I noticed his eagerness to help. \n' +
//             '\n' +
//             'When we began our call, he told me about his pathway. From studying at Cascadia through running start, graduating early from UW Bothell, and doing his master’s at Johns Hopkins, he’s had a far different path than most. The activities he’s found the most meaningful have been his dementia research at Harborview Medicine, publishing in the UW Bothell Journal, and direct patient care through both COPE Health Scholars and working as a medical assistant. \n' +
//             '\n' +
//             'After, Ali gave me advice that helped change my mindset and developed my next steps. \n' +
//             '\n' +
//             '**Keep my grades high.** Doing well in my classes is extremely important, and keeping my GPA above a 3.8 is a necessity. \n' +
//             '\n' +
//             '**Get a high MCAT Score.** Grades and MCAT scores are the two most important factors for medical school acceptances. Getting a high MCAT helps me narrow my schools and increase my chances. \n' +
//             '\n' +
//             '**Get involved with research.** Use the research database and apply broadly to opportunities I’m interested in. Talk to my Bothell professors early, they’re more accessible than ones at Seattle. \n' +
//             '\n' +
//             '**Utilize pre-med advisors.** Specifically, Ali cited Kristen at UW Bothell as being an invaluable resource, and he recommends that I build a relationship with her immediately. \n',
//         link: 'ali_mirzazadeh'
//     },
//
//     {
//         id: 3,
//         date: 'Sep 22, 2026',
//         title: 'My Reading List.',
//         body: '**White Nights.** Fyodor Dostoevsky.\n' +
//             '\n' +
//             '**Great Expectations.** Charles Dickens. \n' +
//             '\n' +
//             '**The Picture of Dorian Gray.** Oscar Wilde. \n' +
//             '\n' +
//             '**The Count of Monte Cristo.** Alexandre Dumas. \n' +
//             '\n' +
//             '**The Catcher in the Rye.** J. D. Salinger. \n' +
//             '\n' +
//             '**Pride and Prejudice.** Jane Austen. \n' +
//             '\n' +
//             '**The Great Gatsby.** F. Scott Fitzgerald. \n' +
//             '\n' +
//             '**The Stranger.** Albert Camus. \n' +
//             '\n' +
//             '**Fahrenheit 451.** Ray Bradbury. \n' +
//             '\n' +
//             '**The Hard Thing About Hard Things.** Ben Horowitz.\n' +
//             '\n' +
//             '**Meditations.** Marcus Aurelius. \n' +
//             '\n' +
//             '**Never Split the Difference.** Christopher Voss. \n' +
//             '\n' +
//             '**Crime and Punishment.** Fyodor Dostoevsky. \n' +
//             '\n' +
//             '**Catch-22.** Joseph Heller. \n' +
//             '\n' +
//             '**Ulysses.** James Joyce.\n' +
//             '\n' +
//             '**Sense and Sensibility.** Jane Austen. \n',
//         link: 'reading_list'
//     },
//
//     {
//         id: 4,
//         date: 'Sep 23, 2026',
//         title: 'EMT and Fire Ride Along.',
//         body: '**Call One: Mental Health Crisis**\n' +
//             '\n' +
//             'Shortly after I arrived at the station, we received a call from a concerned mother, stating her son had very suddenly grabbed all his pills and ran from home. She, naturally, feared a potential suicide. \n' +
//             '\n' +
//             'Riding in an aid car, we eventually found the patient sitting on the side of the road, clearly disturbed. He was constantly twitching and spoke of serious suicidal ideation. His vital signs were stable, but he reported autism, BPD, and depression diagnoses. He did not report any medication abuse. I listened as the EMT riding in the back of the aid car with me helped calm the patient down, providing mental health support. Later, after we transferred the patient to the emergency room, he remarked that these were his least favorite calls, since he doesn’t feel he can truly make a difference in the patient’s mentality. \n' +
//             '\n' +
//             '**Call Two: Arrest Call, Hand Lacerations**\n' +
//             '\n' +
//             'After lunch, we received a call from local police officers that a suspect they had detained was involved in a car crash and presented large lacerations on both of his hands. Quickly, we arrived upon the scene and ensured proper vitals, disinfected and bandaged wounds, and checked for possible head trauma. Shortly after, the suspect was taken into custody.\n' +
//             '\n' +
//             'This case showed me how healthcare providers must remain detached from a patient’s morality to provide proper care. \n' +
//             '\n' +
//             '**Call Three: Geriatric Collapse Call**\n' +
//             '\n' +
//             'Later in the day, close to the end of my ride along, we received a call in which an 87-year-old patient had collapsed inside a local hair salon. After we arrived on the scene, it was clear that the patient had wounds on his head, presenting potential head trauma. \n' +
//             '\n' +
//             'Quickly, after hooking him up to vitals machines, we noticed an extremely elevated heart rate (hovering around 130) which remained consistent. The patient had a pacemaker, which made this extremely unusual. We also learned that the patient was on blood thinners, which turned this into a serious emergency. While on blood thinners, a small laceration on the head could conceal a potential internal brain bleed which can’t clot. Quickly, we rushed the patient to the emergency room. \n' +
//             '\n',
//         link: 'emt_ride'
//     },
//
//     {
//         id: 5,
//         date: 'Sep 25, 2026',
//         title: 'A Call With Medical Student Jiwan Kaur Tib.',
//         body: 'Today, I had a phone call with incoming medical student Jiwan Kaur Tib. She’s been a successful student at UW Bothell with multiple medical school acceptances, which is what drew me to her. She’s helped provide me with useful insight on how to succeed at my institution, and it all boils down to one thing: **pursue what I’m passionate about.**\n' +
//             '\n' +
//             'Jiwan spoke to the advantages I have going to Bothell: less students in my classes, a better chance to know my professors, an easier time getting personalized recommendation letters. But, her advice transcended just succeeding in academics at UW Bothell. \n' +
//             '\n' +
//             'To her, the most meaningful activities were her **volunteering with The House of Wisdom** and **working as a medical scribe.** To her, the non-clinical focus in her volunteering spoke to her personality and helped her garner amazing stories and talking points, both of which she encouraged me to prioritize. Along with this, as a medical scribe, she gained insight into both medical and interpersonal aspects of patient care. \n' +
//             '\n' +
//             'Next, she encouraged me to focus on **disadvantaged patient populations**. Experience working with underserved communities is weighed extremely heavily in medical school applications, and shows a higher degree of humanity. As result of this conversation, I’m planning to volunteer with **Portraits of Humanity**, a narrative medicine organization, both as an interviewer and an artist. \n' +
//             '\n' +
//             'FInally, to close our conversation, we quickly went over a few topics: \n' +
//             '\n' +
//             '**Clinical jobs outweigh shadowing.** Nothing beats raw, hands-on experience. This is where I’ll really see how medicine works. \n' +
//             '\n' +
//             '**Keep building my story**. This is something I’ve heard many times, and it’s something I plan to focus on. Make sure to have topics I can discuss in interviews and essays. \n' +
//             '\n' +
//             '**Take things slow.** Don’t try to do everything at once, and avoid burnout. Make time for my personal hobbies. \n' +
//             '\n' +
//             '**Focus on primary care.** Every medical school in Washington, along with hundreds of others, focus heavily on primary care. Don’t neglect this area of practice. \n',
//         link: 'jiwan_call'
//     },
//
//     {
//         id: 6,
//         date: 'Oct 5, 2026',
//         title: 'A Meeting With Interventional Radiologist Dr. Majid Chalian.',
//         link: 'majid-meeting',
//         body: 'Today, I met with the Section Chief of Musculoskeletal Radiology at the University of Washington: **Dr. Majid Chalian.** In under an hour, he’s inspired me to prioritize and pursue research. \n' +
//             '\n' +
//             'Dr. Chalian’s path was anything but easy. He achieved a rank of 122/600,000 students in Iran to be placed into medical school, and completed medical school in Iran. From there, he interned at Griffin Hospital, completed residency at Case Western, completed his fellowship at the University of Virginia, and is now an attending interventional radiologist at UW. \n' +
//             '\n' +
//             'Quickly, as we began talking about medical school admissions, he helped me hone in on two topics: **service and research.** \n' +
//             '\n' +
//             'Dr. Chalian strongly believes that **volunteering and fundraising for good causes** is central to a medical school applicant’s activities. It showcases that they care, and serving disadvantaged populations shows a level of compassion that not every applicant can recreate. \n' +
//             '\n' +
//             'He’s also a strong advocate for pursuing research. He’s a strong figure in the research world, running his own lab at the University of Washington (MUSIQ) focusing on quantitative imaging (cartilage quantification, tumor quantification and more). He started his research journey back in Iran, and had 10-15 publications by the time he graduated. He believes that research, especially research that adds true value to society, is one of the best qualities an applicant can have. \n' +
//             '\n' +
//             'Afterward, we talked about the future of radiology and the current problems that the field faces. Dr. Chalian, along with Dr. Bhargava, believes there’s a **large shortage of radiologists**, and an extremely high volume of imaging work that they can’t keep up with. He’s optimistic that AI will help the future of radiology, insisting that the future is quantitative, rather than qualitative. He sees AI’s immediate use case as a means to improve image quality. He also believes that radiologists need a better work-life balance. They’re constantly pushed to read more images, nearly to the point of **burnout.**\n' +
//             '\n' +
//             'Finally, he says that trainees aren’t as interested in academic hospitals as they are in private practice radiology, which is a **huge problem.** He loves to teach and believes that mentoring new batches of radiologists is one of their primary responsibilities. He believes that new graduates are misguided about academia, thinking that they “don’t want to do research”. However, he says that research is incredibly rewarding, and it’s extremely important for society. \n' +
//             '\n' +
//             'At the end of our talk, he encouraged me to keep doing what I was doing: meeting with physicians, shadowing various specialties, and pursuing research opportunities. He recommended that I reach out to both Dr. Bhargava and himself for small projects, and he says he has a strong belief that I can succeed in medicine. His words inspired me deeply, and gave me the confidence I needed to keep pushing on. \n'
//     }
// ];
//
// const page = async ({ params }: PageProps) => {
//
//     const { link } = await params;
//
//     const entry = entries.find((e) => e.link === link);
//
//     if (!entry) {
//         return (
//             <div>
//                 <p>throw error</p>
//             </div>
//         );
//     }
//
//     // const prevEntry = entries[(currentIndex - 1 + entries.length) % entries.length];
//     // const nextEntry = entries[(currentIndex + 1) % entries.length];
//
//     return (
//         <div className='px-10 sm:px-10 md:px-20 lg:px-40 xl:px-120 '>
//             <div className='flex justify-center pt-6'>
//                 <Navbar></Navbar>
//             </div>
//
//             <motion.div
//                 initial = {{ opacity: 0, y: 5}}
//                 animate= {{ opacity: 1, y: 0 }}
//                 transition={{ delay: 0.1, duration: 0.3 }}
//             >
//
//                 <div className='inline-flex gap-2 text-sm pt-20 text-neutral-400 hover:text-neutral-900 transition-colors'>
//                     <FaArrowLeftLong className='text-sm'></FaArrowLeftLong>
//                     <Link
//                         className=' leading-none text-sm uppercase font-medium'
//                         href='/'
//                     >
//                         Journal
//                     </Link>
//                 </div>
//
//                 <p className='justify-center pt-15 text-neutral-400 uppercase text-sm'>
//
//                     {entry.date}
//                 </p >
//             </motion.div>
//
//             <div className=''>
//                 <motion.h1
//                     className='inline-flex justify-center pt-3 text-2xl leading-loose transform scale-y-110 origin-bottom custom_font_line text-neutral-900'
//
//                     initial = {{ opacity: 0, y: 5}}
//                     animate= {{ opacity: 1, y: 0 }}
//                     transition={{ delay: 0.1, duration: 0.3 }}
//
//                 >
//                     {entry.title}
//                 </motion.h1>
//                 <div className=' pt-10 space-y-6 pb-50'>
//                     {entry.body.split('\n\n').map((para, i) => (
//                         <motion.p
//                             key={i}
//                             className="justify-center text-neutral-600 mx-auto"
//                             initial={{ opacity: 0, y: 5 }}
//                             animate={{ opacity: 1, y: 0 }}
//                             transition={{ delay: 0.2, duration: 0.3 }}
//                         >
//                             {renderInline(para.trim())}
//                         </motion.p>
//                     ))}
//                 </div>
//             </div>
//         </div>
//     )
// }
//
// export default page;