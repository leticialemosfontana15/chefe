const dropArea = document.getElementById("drop-area");
const inputFile = document.getElementById("arquivo");
let arquivoSelecionado = null;

/* DRAG & DROP */

dropArea.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropArea.classList.add("highlight");
});

dropArea.addEventListener("dragleave", () => {
    dropArea.classList.remove("highlight");
});

dropArea.addEventListener("drop", (e) => {
    e.preventDefault();
    dropArea.classList.remove("highlight");

    const arquivos = e.dataTransfer.files;
    if (arquivos.length > 0) {
        arquivoSelecionado = arquivos[0];
    }
});

inputFile.addEventListener("change", () => {
    arquivoSelecionado = inputFile.files[0];
});

/* ANALISAR */

function analisar() {

    const resultadoDiv = document.getElementById("resultado");

    if (!arquivoSelecionado) {
        resultadoDiv.innerHTML = "Selecione ou arraste um arquivo primeiro.";
        return;
    }

    const checkboxes = document.querySelectorAll(".filtros input:checked");

    if (checkboxes.length === 0) {
        resultadoDiv.innerHTML = "Selecione pelo menos um filtro.";
        return;
    }

    const leitor = new FileReader();

    leitor.onload = function(e) {
        let texto = e.target.result;

        checkboxes.forEach(cb => {

            if (cb.value === "cnpj") {
                const regexCNPJ = /\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}/g;
                texto = texto.replace(regexCNPJ, match => 
                    `<span class="cnpj">${match}</span>`
                );
            }

            if (cb.value === "produto") {
                const produtos = ["latitude", "notebook", "servidor"];
                produtos.forEach(p => {
                    const regex = new RegExp(p, "gi");
                    texto = texto.replace(regex, match => 
                        `<span class="produto">${match}</span>`
                    );
                });
            }

            if (cb.value === "servico") {
                const servicos = ["instalação", "manutenção", "suporte", "configuração"];
                servicos.forEach(s => {
                    const regex = new RegExp(s, "gi");
                    texto = texto.replace(regex, match => 
                        `<span class="servico">${match}</span>`
                    );
                });
            }

            if (cb.value === "garantia") {
                const garantias = ["garantia", "12 meses", "24 meses", "36 meses"];
                garantias.forEach(g => {
                    const regex = new RegExp(g, "gi");
                    texto = texto.replace(regex, match => 
                        `<span class="garantia">${match}</span>`
                    );
                });
            }

        });

        resultadoDiv.innerHTML = texto;
    };

    leitor.readAsText(arquivoSelecionado);
}