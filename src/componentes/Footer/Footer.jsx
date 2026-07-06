import MapsUgcIcon from '@mui/icons-material/MapsUgc';
import logo from "../../assets/logo.png"
import InstagramIcon from '@mui/icons-material/Instagram';
import * as servico from "../../servico/mensagens-servico"

function Footer(){
    return(
        <footer className="bg-fundo py-9 px-8">
            <section className="flex gap-y-10 gap-x-10 flex-wrap justify-between px-5 max-sm:justify-center">
            
                <a href="#header"  className="flex items-center gap-x-2">
                    <img src={logo} alt="logo sparta" className="w-[45px]" />
                    <h2 className="font-display text-white text-lg">SPARTA TÁBUAS</h2>
                </a>
            
                <div className="text-[#CABFA9] flex flex-col gap-y-4">
                    <a href={servico.mensagemNormal()} target="_blank" rel="noopener noreferrer" className='flex items-center gap-x-2 lg:hover:text-texto-fraco lg:transition-all lg:duration-300 lg:ease-in-out'>
                        <MapsUgcIcon></MapsUgcIcon>
                        55 37 9116-4089
                    </a>
            
                    <a href="https://www.instagram.com/spartatabuas/" target="_blank" rel="noopener noreferrer" className='flex items-center gap-x-2  lg:hover:text-texto-fraco lg:transition-all lg:duration-300 lg:ease-in-out'>
                        <InstagramIcon></InstagramIcon>
                        @spartatabuas
                    </a>

                    <p>Bom Despacho,Minas Gerais</p>
                </div>
            </section>
            <hr className='text-[#352E29] mt-10'/>
            <p className="text-[#BDAF95] text-[14px] text-center pt-12">SPARTA TÁBUAS — FEITO À MÃO, PEÇA POR PEÇA.</p>
        </footer>
    )
}
export default Footer