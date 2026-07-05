import Comprar from "./Comprar"
import Encomendar from "./Encomendar"
import Feito from "./Feito"
import Marcenaria from "./Marcenaria"
import Oficina from "./Oficina"
import Pecas from "./Pecas"

function Principal(){
    return(
        <main >
            <Feito></Feito>
            <Marcenaria></Marcenaria>
            <Oficina></Oficina>
            <Pecas></Pecas>
            <Comprar></Comprar>
            <Encomendar></Encomendar>
        </main>
    )
}
export default Principal