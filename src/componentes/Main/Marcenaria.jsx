import "./main.css"

function Marcenaria(){
    return(
        <div className="border-b border-linha py-16 px-8 bg-fundo text-white" id="marcenaria">
            <section className="flex flex-wrap gap-y-10 xl:justify-between px-5">
                <div className="flex flex-col gap-y-5">
                    <p className="text-texto-fraco uppercase text-[15px]">A Marcenaria</p>
                    <h2 className="text-4xl font-display">Trabalho de mão, não de fábrica</h2>
                    <p className="text-[#CABFA9] lg:w-[600px]">Cada peça sai da bancada, não de linha de produção — e não segue medida de manual. A madeira é escolhida, cortada, lixada e tratada com o capricho de quem faz aquilo há anos.</p>
                    <p className="text-[#CABFA9] lg:w-[600px]">Tábua, cabo de faca, abridor ou petisqueira: sai tudo com a mesma coisa em comum — feito à mão, sem pressa e sem depender de máquina de fábrica.</p>
                    <div className="border-l-4 border-texto-fraco  pl-6">
                        <p className=" text-texto-fraco text-lg mb-2 xl:w-lg"><q >Mais do que fabricar tábuas, entregamos qualidade e dedicação em cada detalhe.</q></p>
                        <p className="text-[#CABFA9]"> - dono da Sparta Tábuas</p>
                    </div>
                </div>
                <ul>
                    <li className="traco-detalhes border-b border-linha pb-2 pt-2 text-[#CABFA9]" >Madeira maciça, sem MDF nem compensado</li>
                    <li className="traco-detalhes border-b border-linha pb-2 pt-2 text-[#CABFA9]">Acabamento seguro pra uso com alimento</li>
                    <li className="traco-detalhes border-b border-linha pb-2 pt-2 text-[#CABFA9]">Feito à mão, do corte ao acabamento</li>
                    <li className="traco-detalhes border-b border-linha pb-2 pt-2 text-[#CABFA9]">Produção artesanal, sem pressa de fábrica</li>
                    <li className="traco-detalhes border-b border-linha pb-2 pt-2 text-[#CABFA9]">Recuperamos peças com cuidado e atenção aos detalhes</li>
                </ul>
            </section>
        </div>
    )
}

export default Marcenaria