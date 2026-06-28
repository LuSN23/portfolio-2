document.addEventListener("DOMContentLoaded", function() {       /* Para evitar que o script rode antes de o formulário existir,
                                                                 o EventListener "ouve" quando o conteúdo do DOM foi carregado */

    /* Escuta por um evento de Submit/Envio para disparar uma função callback(função que espera algo acontecer para ser disparada) essa função recebe como parâmetro um objeto chamado event */
    document.getElementById("contato-form").addEventListener("submit", function(event) {    
    event.preventDefault();     // preventDefault() evita o envio real, interrompe o comportamento padrão do navegador de recarregar a página ou enviar os dados para o servidor

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();        /* Captura o campo com o id email para uso em uma constante, uma variável que não precisará ser reatribuída */
    const mensagem = document.getElementById("mensagem").value.trim();  /* trim() Corta eliminando os pedaços em branco do começo e do fim da mensagem */

    
    // Validações dos campos:
    if (nome === "" || email === "" || mensagem === "") {  //Se um dos campos estiver vazio um aviso aparecerá na tela
      alert("Todos os campos são obrigatórios!");
      return;
    }

    // Validação de e-mail
    if (!email.includes("@") || !email.includes(".")) {   //Se o e-mail não tiver/incluir um @ ou e-mail não tiver um ponto
      alert("Digite um e-mail válido!");
    return;                                              //Esse return impede que o código continue a ser lido, ele interrompe aqui nesse momento
    }


    // Simulação de envio
    alert("Mensagem enviada com sucesso!");               //Se ocorrer tudo corretamente uma mensagem num pop-up aparecerá na tela mostrando sucesso em enviar a mensagem
    document.getElementById("contato-form").reset();      //reset() limpa os campos
  });
});

