const numero = "5537991164089";

export function mensagemProduto(produto) {
    const mensagem = `Olá! Tudo bem?

Tenho interesse no produto "${produto}" que encontrei no site da Sparta Tábuas e gostaria de saber mais detalhes, prazo de produção e valor.

Aguardo seu retorno. Obrigado!`;

    return `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;
}

export function mensagemNormal(){
    const mensagem = `Olá! Tudo bem?

                    Conheci a Sparta Tábuas através do site e gostaria de receber mais informações sobre os produtos disponíveis e solicitar um orçamento.

                    Aguardo seu retorno. Obrigado!`;

    return `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`
}