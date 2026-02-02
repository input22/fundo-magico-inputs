document.addEventListener("DOMContentLoaded", function(){    
});

    const form = document.querySelector(".form-group");
    const descricaoInput = document.getElementById("description");
    const codigoHtml = document.getElementById("html-code");
    const codigoCss = document.getElementById("css-code");
    const secaoPreview = document.getElementById("preview-section");

        form.addEventListener("submit", async function (event) {
            event.preventDefault();

                const descricao = descricaoInput.value.trim();
                
                if(!descricao){
                    return;
                }

                mostrarCarregamento(true);

                //colocar o link no fetch
                try{
                    const resposta = await fetch("https://inputs.app.n8n.cloud/webhook/fundo-irado",{
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({ descricao })
                    });

                    const dados = await resposta.json();
                    codigoHtml.textContent = dados.html || "";
                    codigoCss.textContent = dados.css || "";

                    secaoPreview.style.display = "block";
                    secaoPreview.innerHTML = dados.html || "";

                    let tagEstilo = document.getElementById("estilo-dinamico");
                    if(tagEstilo){
                        tagEstilo.remove();
                    }

                    if(dados.css){
                        tagEstilo = document.createElement("style");
                        tagEstilo.id = "estilo-dinamico";
                        tagEstilo.textContent = dados.css;
                        document.head.appendChild(tagEstilo);
                    }

                }catch(error){
                    console.error("Deu merda o bglh aí cara", error);
                }finally{
                    mostrarCarregamento(false);
                }
    });

    function mostrarCarregamento(carregando) {
        const botaoEnviar = document.getElementById('generate-btn');
            if(carregando){
                botaoEnviar.textContent = "Carregando aí meu mano";
            }else{
                botaoEnviar.textContent = "Gerar Background";
            }
    }
