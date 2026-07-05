import MapsUgcIcon from '@mui/icons-material/MapsUgc';
import logo from "../../assets/logo.png"
import InstagramIcon from '@mui/icons-material/Instagram';

function Footer(){
    return(
        <footer className="bg-fundo py-9 px-8">
            <section className="flex gap-y-10 gap-x-10 flex-wrap justify-between px-5 max-sm:justify-center">
                <div className="flex items-center gap-x-2">
                    <img src={logo} alt="logo sparta" className="w-[45px]" />
                    <h2 className="font-display text-white text-lg">SPARTA TÁBUAS</h2>
                </div>
                <div className="text-[#CABFA9] flex flex-col gap-y-4">
                    <div className='flex items-center gap-x-2'>
                        <MapsUgcIcon></MapsUgcIcon>
                        <p>55 37 9116-4089</p>
                    </div>
                    <div className='flex items-center gap-x-2'>
                        <InstagramIcon></InstagramIcon>
                        <p>@spartatabuas</p>
                    </div>
                    <p>Bom Despacho,Minas Gerais</p>
                </div>
            </section>
            <hr className='text-[#352E29] mt-10'/>
            <p className="text-[#BDAF95] text-[14px] text-center pt-12">SPARTA TÁBUAS — FEITO À MÃO, PEÇA POR PEÇA.</p>
        </footer>
    )
}
export default Footer