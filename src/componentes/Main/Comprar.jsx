function Comprar(){
    return(
        <div className="text-white border-b border-linha  py-15 px-8 bg-fundo-alt" id="encomendar">
            <div className="flex flex-col justify-center items-center">
                <p className='text-texto-fraco uppercase text-[15px] mb-2'>Passo a passo</p>
                <h2 className="text-4xl font-display">Como comprar</h2>
            </div>
            <ul className="flex flex-wrap justify-center gap-y-12 gap-x-20 mt-10">
                <li className="flex flex-col gap-y-3">
                    <h3 className="font-display text-5xl text-texto-fraco">1</h3>
                    <h4 className="font-display text-lg">Chama no Zap</h4>
                    <p className="max-w-[300px] text-[#CABFA9] ">Conta o que você procura ou pergunta o que ele tem pronto no momento.</p>
                </li>
                <li className="flex flex-col gap-y-3">
                    <h3 className="font-display text-5xl text-texto-fraco">2</h3>
                    <h4 className="font-display text-lg">Ele te mostra as opções</h4>
                    <p className="max-w-[300px] text-[#CABFA9] ">Fotos do que já tá pronto, ou combina uma peça nova junto com você.</p>
                </li>
                <li className="flex flex-col gap-y-3">
                    <h3 className="font-display text-5xl text-texto-fraco">3</h3>
                    <h4 className="font-display text-lg">Retira ou recebe</h4>
                    <p className="max-w-[300px] text-[#CABFA9] ">Combina entrega ou busca a peça direto na marcenaria.</p>
                </li>
            </ul>
        </div>
    )
}

export default Comprar