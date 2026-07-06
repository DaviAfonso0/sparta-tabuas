import { Menu } from "@mui/icons-material";
import logo from "../../assets/logo.png";
import { useState } from "react";
import "../../App.css"

function Header() {
  const [menuAberto, setMenuAberto] = useState(false);

  return (
    <header className="flex flex-col lg:flex-row justify-between items-center text-white bg-fundo border-b border-linha" id="header">

      {/* Logo + botão hamburguer */}
      <section className="flex justify-between items-center p-6 w-full lg:w-auto">
          <a href="#topo" className="flex items-center gap-x-2 px-5">
            <img src={logo} alt="logo-sparta" className="h-[60px] lg:h-[90px]" />
            <div>
              <h1 className="text-2xl font-display">Sparta</h1>
              <p className="text-[15px] text-texto-fraco">
                Tábuas Artesanais
              </p>
            </div>
          </a>

        <button
          className="cursor-pointer lg:hidden"
          onClick={() => setMenuAberto(!menuAberto)}
        >
          <Menu sx={{ fontSize: "33px" }} />
        </button>
      </section>

      {/* Menu mobile */}
      <nav
        className={`
          overflow-hidden transition-all duration-300 lg:hidden w-full
          ${menuAberto ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}
        `}
      >
        <ul className="flex flex-col gap-y-6 bg-fundo-alt py-6 px-5 border border-linha uppercase">
          <li className="border-b pb-2">
            <a href="#marcenaria">A Marcenaria</a>
          </li>

          <li className="border-b pb-2">
            <a href="#oficina">Fotos</a>
          </li>

          <li className="border-b pb-2">
            <a href="#pecas">Peças</a>
          </li>

          <li className="border-b pb-2">
            <a href="#encomendar">Como Encomendar</a>
          </li>
        </ul>
      </nav>

      {/* Menu desktop */}
      <nav className="hidden lg:block px-14">
        <ul className="flex gap-x-10">
          <li>
            <a href="#marcenaria" className="text-lg hover:text-texto-fraco transition-colors duration-200 ">
              A Marcenaria
            </a>
          </li>

          <li>
            <a href="#oficina" className="text-lg hover:text-texto-fraco transition-colors duration-200">
              Fotos
            </a>
          </li>

          <li>
            <a href="#pecas" className="text-lg hover:text-texto-fraco transition-colors duration-200">
              Peças
            </a>
          </li>

          <li>
            <a href="#encomendar" className="text-lg hover:text-texto-fraco transition-colors duration-200">
              Como Encomendar
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;