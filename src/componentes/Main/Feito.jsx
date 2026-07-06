import tabua from "../../assets/tabua-5.jpeg"
import * as servico from "../../servico/mensagens-servico"


function Feito(){
    return (
      <div className="flex flex-col gap-y-7 border-b border-linha py-8 px-9 bg-fundo text-white xl:flex-row items-center justify-between">
        <section className="flex flex-col gap-y-4">
          <p className="text-texto-fraco uppercase text-[15px]">
            Feito à mão em Bom Despacho, MG
          </p>
          <h2 className="text-4xl font-display leading-tight">
            Tábua boa é tábua que
            <span className="text-carvalho-claro"> aguenta guerra</span> na
            cozinha
          </h2>
          <p className="text-[#CABFA9]">
            Tábuas, cabos de faca, abridores e petisqueiras feitos na
            marcenaria, com capricho e madeira maciça de verdade.
          </p>
          <div className="flex items-center gap-y-6 flex-col gap-x-[30px] sm:flex-row justify-start ">
            <a
              href="#pecas"
              className="bg-vermelho p-4 rounded-lg border border-vermelho-claro text-center w-[280px] sm:w-[250px] lg:hover:bg-vermelho-claro lg:hover:-translate-y-1 lg:transition-all lg:duration-300 lg:ease-in-out"
            >
              Ver as Peças
            </a>
            <a
              href={servico.mensagemNormal()}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-lg border border-[#CABFA9] text-[#CABFA9] text-center w-[280px] sm:w-[250px] lg:hover:border-texto-fraco lg:hover:text-texto-fraco lg:transition-all lg:duration-300 lg:ease-in-out"
            >
              Pedir no WhatsApp
            </a>
          </div>
        </section>
        <section>
          <div className="inline-block bg-[#2C2019] p-3 rounded-xl">
            <img
              src={tabua}
              alt="tábua de carne"
              className="w-[500px] rounded-lg"
            />
          </div>
        </section>
      </div>
    );
}
export default Feito