import './Anime.css';
import {motion} from 'framer-motion';
function Anime(){
    return(
        <motion.h1
        animate = {{ x:100 }}
        transition = {{delay : 1}}
        >
 
        Ranjani
        </motion.h1>


    );
}
export default Anime;