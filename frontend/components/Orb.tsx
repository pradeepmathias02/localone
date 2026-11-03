"use client"; import {motion} from "framer-motion";
export function Orb({active}:{active:boolean}){return <motion.div className="orb" animate={{scale:active?[1,1.12,1]:1,boxShadow:active?["0 0 30px #00e5ff","0 0 100px #00e5ff","0 0 30px #00e5ff"]:"0 0 30px #00e5ff"}} transition={{duration:1.3,repeat:active?Infinity:0}}><span>AEGIS</span></motion.div>}
