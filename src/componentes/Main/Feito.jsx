import tabua from "../../assets/tabua-5.jpeg"


function Feito(){
    return (
      <div className="border-b border-linha py-11 px-8 bg-fundo text-white xl:flex items-center justify-between">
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
          <div className="flex gap-x-[30px]">
            <a
              href="#pecas"
              className="bg-vermelho p-4 rounded-lg border border-vermelho-claro "
            >
              Ver as Peças
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-lg border border-[#CABFA9] text-[#CABFA9]"
            >
              Pedir no WhatsaApp
            </a>
          </div>
        </section>
        <section>
          <div className="inline-block bg-[#2C2019] p-3 rounded-xl">
            <img
              src={tabua}
              alt="tábua de carne"
              className="w-[600px] rounded-lg"
            />
          </div>
        </section>
      </div>
    );
}
export default Feito