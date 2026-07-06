import logo from "../../assets/logo.png"
import * as servico from "../../servico/mensagens-servico"

function Encomendar(){
    return(
        <div className="flex flex-col justify-center items-center gap-y-4 border-b border-linha py-11 px-8 bg-fundo text-white ">
            <img src={logo} alt="logo sparta" className="w-[80px]"/>
            <h2 className="text-3xl font-display">Bora encomendar a sua?</h2>
            <p className="text-[#CABFA9] text-[15px] text-center mb-4">Fale conosco pelo WhatsApp e encomende uma peça artesanal feita especialmente para você.</p>
            <a href={servico.mensagemNormal()} target="_blank" rel="noopener noreferrer" className="bg-vermelho p-4 rounded-lg border border-vermelho-claro lg:hover:bg-vermelho-claro lg:transition-all lg:duration-300 lg:ease-in-out">Chamar no WhatsApp</a>
        </div>
    )
}

export default Encomendar