import tabua from"../../assets/tabua-7.jpeg"
import cabo from"../../assets/cabo.jpeg"
import abridor from"../../assets/abridores.jpeg"
import petisqueira from"../../assets/petisqueira.jpeg"
import * as servico from "../../servico/mensagens-servico"

function Pecas(){
    return (
      <div className="border-b border-linha py-15 px-8 bg-fundo text-white" id="pecas">
        <div className="flex flex-col gap-y-4 px-3">
          <p className="text-texto-fraco uppercase text-[15px]">
            O que nós fazemos
          </p>
          <h2 className="text-4xl font-display">Peças em madeira maciça</h2>
          <p className="text-[#CABFA9] text-[18px] mb-7">
            Cada peça é produzida artesanalmente, respeitando as características
            e a beleza natural da madeira. Para informações e orçamentos, entre
            em contato pelo WhatsApp.
          </p>
        </div>
        <ul className="flex flex-wrap gap-x-1 gap-y-10 mt-4 justify-around">
          <li className="w-[280px] border border-linha rounded-lg overflow-hidden pb-2 lg:hover:border-texto-fraco lg:hover:-translate-y-2 lg:duration-300 lg:ease-out">
            <img
              src={tabua}
              alt="tábua de cortar carne"
              className="w-full h-[290px] object-cover"
            />
            <div className="p-4 flex flex-col gap-y-4">
              <h3 className="font-display text-xl">Tábuas</h3>
              <p className="text-[#CABFA9] text-[14px]">
                De carne, de churrasco ou pra servir na mesa — tamanhos
                variados.
              </p>
              <div className="flex justify-between items-center">
                <p className="text-texto-fraco">Sob consulta</p>
                <p>
                  <a href={servico.mensagemProduto("Tábua")} target="_blank" rel="noopener noreferrer" className="border-b border-border-linha pb-1 lg:hover:text-texto-fraco lg:transition-all lg:duration-300 lg:ease-in-out">
                    Pedir →
                  </a>
                </p>
              </div>
            </div>
          </li>

          <li className="w-[280px] border border-linha rounded-lg overflow-hidden pb-2 lg:hover:border-texto-fraco lg:hover:-translate-y-2 lg:duration-300 lg:ease-out">
            <img
              src={petisqueira}
              alt="petisqueira"
              className="w-full h-[290px] object-cover"
            />
            <div className="p-4 flex flex-col gap-y-4">
              <h3 className="font-display text-xl">Petisqueiras</h3>
              <p className="text-[#CABFA9] text-[14px]">Pra servir petisco, frios e queijo com estilo.</p>
              <div className="flex justify-between items-center">
                <p className="text-texto-fraco">Sob consulta</p>
                <p>
                  <a href={servico.mensagemProduto("Petisqueira")} target="_blank" rel="noopener noreferrer" className="border-b border-border-linha pb-1 lg:hover:text-texto-fraco lg:transition-all lg:duration-300 lg:ease-in-out">
                    Pedir →
                  </a>
                </p>
              </div>
            </div>
          </li>

          <li className="w-[280px] border border-linha rounded-lg overflow-hidden pb-2 lg:hover:border-texto-fraco lg:hover:-translate-y-2 lg:duration-300 lg:ease-out">
            <img
              src={cabo}
              alt="cabo de faca"
              className="w-full h-[290px] object-cover"
            />
            <div className="p-4 flex flex-col gap-y-4">
              <h3 className="font-display text-xl">Cabos de Faca</h3>
              <p className="text-[#CABFA9] text-[14px]">Acabamento em madeira maciça, feito pra durar no dia a dia.</p>
              <div className="flex justify-between items-center">
                <p className="text-texto-fraco">Sob consulta</p>
                <p>
                  <a href={servico.mensagemProduto("Cabo de Faca")} target="_blank" rel="noopener noreferrer" className="border-b border-border-linha pb-1 lg:hover:text-texto-fraco lg:transition-all lg:duration-300 lg:ease-in-out">
                    Pedir →
                  </a>
                </p>
              </div>
            </div>
          </li>

          <li className="w-[280px] border border-linha rounded-lg overflow-hidden pb-2 lg:hover:border-texto-fraco lg:hover:-translate-y-2 lg:duration-300 lg:ease-out">
            <img
              src={abridor}
              alt="abridores"
              className="w-full h-[290px] object-cover"
            />
            <div className="p-4 flex flex-col gap-y-4">
              <h3 className="font-display text-xl">Abridores</h3>
              <p className="text-[#CABFA9] text-[14px]">Abridor de garrafa em madeira, peça pequena e útil.</p>
              <div className="flex justify-between items-center">
                <p className="text-texto-fraco">Sob consulta</p>
                <p>
                  <a href={servico.mensagemProduto("Abridor")} target="_blank" rel="noopener noreferrer" className="border-b border-border-linha pb-1 lg:hover:text-texto-fraco lg:transition-all lg:duration-300 lg:ease-in-out">
                    Pedir →
                  </a>
                </p>
              </div>
            </div>
          </li>
        </ul>
      </div>
    );
}

export default Pecas