import InstagramIcon from '@mui/icons-material/Instagram';
import tabua1 from "../../assets/tabua-1.jpeg"
import tabua2 from "../../assets/tabua-2.jpeg"
import tabua3 from "../../assets/tabua-3.jpeg"
import tabua4 from "../../assets/tabua-4.jpeg"
import tabua5 from "../../assets/tabua-6.jpeg"
import tabua6 from "../../assets/tabua-8.jpeg"

function  Oficina(){
    return(
        <div className='text-white border-b border-linha py-14 px-8 bg-fundo-alt' id='oficina'>
            <p className='text-texto-fraco uppercase text-[15px] mb-3'>Direto da oficina</p>
            <div className='flex justify-between flex-wrap gap-y-4'>
                <h2 className="text-4xl font-display">Algumas tábuas prontas</h2>
                <a href="https://www.instagram.com/spartatabuas/" target="_blank" rel="noopener noreferrer" className='flex items-center gap-x-2 border-b border-[#CABFA9] pb-1 lg:hover:text-texto-fraco lg:hover:border-texto-fraco lg:transition-all lg:duration-300 lg:ease-in-out'>
                    <InstagramIcon sx={{fontSize: "21px"}}></InstagramIcon>
                    Seguir no Instagram
                </a>
            </div>
            <ul className='flex flex-wrap gap-y-9 gap-x-8 mt-10 justify-center'>
                <li><img src={tabua1} alt="fotos de tábuas de cortar carne" className='w-[400px]  h-[350px] object-cover rounded-lg  '/></li>
                <li><img src={tabua2} alt="fotos de tábuas de cortar carne" className='w-[400px]  h-[350px] object-cover rounded-lg '/></li>
                <li><img src={tabua3} alt="fotos de tábuas de cortar carne" className='w-[400px]  h-[350px] object-cover rounded-lg '/></li>
                <li><img src={tabua4} alt="fotos de tábuas de cortar carne" className='w-[400px]  h-[350px] object-cover rounded-lg '/></li>
                <li><img src={tabua5} alt="fotos de tábuas de cortar carne" className='w-[400px]  h-[350px] object-cover rounded-lg '/></li>
                <li><img src={tabua6} alt="fotos de tábuas de cortar carne" className='w-[400px]  h-[350px] object-cover rounded-lg '/></li>
            </ul>
            
        </div>
    )
}
export default Oficina