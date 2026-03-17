/**
 * Sistema de Atas da Ala
 * Lógica em JavaScript Puro
 */

document.addEventListener("DOMContentLoaded", () => {
    // Seletores de Elementos
    const btnNovaAta = document.getElementById("btn-nova-ata");
    const btnBuscarAtas = document.getElementById("btn-buscar-atas");
    const sectionTipoAta = document.getElementById("section-tipo-ata");
    const sectionFormulario = document.getElementById("section-formulario");
    const sectionBusca = document.getElementById("section-busca");
    const sectionViewAta = document.getElementById("section-view-ata");
    const formAta = document.getElementById("form-ata");
    const formFields = document.getElementById("form-fields");
    const inputTipoAta = document.getElementById("input-tipo-ata");
    const formTitle = document.getElementById("form-title");
    const listaAtas = document.getElementById("lista-atas");
    const searchDate = document.getElementById("search-date");
    const btnLimparBusca = document.getElementById("btn-limpar-busca");
    const btnCancelar = document.getElementById("btn-cancelar");
    const btnVoltarLista = document.getElementById("btn-voltar-lista");
    const btnDownloadPDFView = document.getElementById("btn-download-pdf-view");
    const ataContentView = document.getElementById("ata-content-view");

    // Estado da aplicação
    let currentAta = null;

    // --- Navegação ---

    function showSection(sectionId) {
        document.querySelectorAll(".view").forEach((s) => s.classList.add("hidden"));
        document.getElementById(sectionId).classList.remove("hidden");
    }

    btnNovaAta.addEventListener("click", () => {
        showSection("section-tipo-ata");
    });

    btnBuscarAtas.addEventListener("click", () => {
        showSection("section-busca");
        renderListaAtas();
    });

    btnCancelar.addEventListener("click", () => {
        showSection("section-tipo-ata");
    });

    btnVoltarLista.addEventListener("click", () => {
        showSection("section-busca");
    });

    // Seleção de Tipo de Ata
    document.querySelectorAll(".card-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            const tipo = btn.getAttribute("data-tipo");
            setupForm(tipo);
            showSection("section-formulario");
        });
    });

    // --- Lógica de Formulários ---

    function setupForm(tipo) {
        inputTipoAta.value = tipo;
        formFields.innerHTML = "";

        let title = "";
        let fieldsHTML = "";

        if (tipo === "sacramental") {
            title = "Reunião Sacramental";
            fieldsHTML = `
                <div class="form-grid">
                    <div class="form-group"><label>Ala</label><input type="text" name="ala" required></div>
                    <div class="form-group"><label>Data</label><input type="date" name="data" required></div>
                    <div class="form-group"><label>Frequência</label><input type="number" name="frequencia"></div>
                    <div class="form-group"><label>Presidindo</label><input type="text" name="presidindo" required></div>
                    <div class="form-group"><label>Dirigindo</label><input type="text" name="dirigindo" required></div>
                </div>
                <div class="form-group"><label>Reconhecimento de Autoridades</label><textarea name="reconhecimento_autoridades"></textarea></div>
                <div class="form-group"><label>Reconhecimento de Visitantes</label><textarea name="reconhecimento_visitantes"></textarea></div>
                <div class="form-group"><label>Anúncios</label><textarea name="anuncios"></textarea></div>
                <div class="form-grid">
                    <div class="form-group"><label>Regente</label><input type="text" name="regente"></div>
                    <div class="form-group"><label>Organista</label><input type="text" name="organista"></div>
                    <div class="form-group"><label>1º Hino Nº</label><input type="text" name="hino1_no"></div>
                    <div class="form-group"><label>1ª Oração</label><input type="text" name="oracao1"></div>
                </div>
                <div class="form-group"><label>Chamados, Apoios e Desobrigações</label><textarea name="chamados_apoios"></textarea></div>
                <div class="form-grid">
                    <div class="form-group"><label>Hino do Sacramento Nº</label><input type="text" name="hino_sacramento"></div>
                    <div class="form-group"><label>1º Orador</label><input type="text" name="orador1"></div>
                    <div class="form-group"><label>2º Orador</label><input type="text" name="orador2"></div>
                    <div class="form-group"><label>Hino Especial</label><input type="text" name="hino_especial"></div>
                    <div class="form-group"><label>Último Orador</label><input type="text" name="orador_ultimo"></div>
                    <div class="form-group"><label>Último Hino Nº</label><input type="text" name="hino_ultimo_no"></div>
                    <div class="form-group"><label>Última Oração</label><input type="text" name="oracao_ultima"></div>
                </div>
            `;
        } else if (tipo === "conselho") {
            title = "Conselho da Ala";
            fieldsHTML = `
                <div class="form-grid">
                    <div class="form-group"><label>Data</label><input type="date" name="data" required></div>
                    <div class="form-group"><label>Presidindo</label><input type="text" name="presidindo" required></div>
                </div>
                <div class="form-group"><label>Participantes</label><textarea name="participantes" placeholder="Lista de participantes..."></textarea></div>
                <div class="form-group"><label>Assuntos Discutidos</label><textarea name="assuntos"></textarea></div>
                <div class="form-group"><label>Decisões</label><textarea name="decisoes"></textarea></div>
                <div class="form-group"><label>Tarefas Designadas</label><textarea name="tarefas"></textarea></div>
            `;
        } else if (tipo === "bispado") {
            title = "Reunião do Bispado";
            fieldsHTML = `
                <div class="form-grid">
                    <div class="form-group"><label>Data</label><input type="date" name="data" required></div>
                    <div class="form-group"><label>Presidindo</label><input type="text" name="presidindo" required></div>
                </div>
                <div class="form-group"><label>Participantes</label><textarea name="participantes"></textarea></div>
                <div class="form-group"><label>Assuntos</label><textarea name="assuntos"></textarea></div>
                <div class="form-group"><label>Decisões</label><textarea name="decisoes"></textarea></div>
                <div class="form-group"><label>Designações</label><textarea name="designacoes"></textarea></div>
            `;
        }

        formTitle.innerText = "Nova Ata: " + title;
        formFields.innerHTML = fieldsHTML;
    }

    // Salvar Ata
    formAta.addEventListener("submit", (e) => {
        e.preventDefault();
        const formData = new FormData(formAta);
        const data = Object.fromEntries(formData.entries());

        const novaAta = {
            id: Date.now().toString(),
            tipo: inputTipoAta.value,
            createdAt: new Date().toISOString(),
            ...data,
        };

        const atas = JSON.parse(localStorage.getItem("atas-ala") || "[]");
        atas.push(novaAta);
        localStorage.setItem("atas-ala", JSON.stringify(atas));

        alert("Ata salva com sucesso!");
        formAta.reset();
        showSection("section-busca");
        renderListaAtas();
    });

    // --- Listagem e Busca ---

    function renderListaAtas(filtroData = "") {
        const atas = JSON.parse(localStorage.getItem("atas-ala") || "[]");
        listaAtas.innerHTML = "";

        const atasFiltradas = filtroData
            ? atas.filter((a) => a.data === filtroData)
            : atas;

        if (atasFiltradas.length === 0) {
            listaAtas.innerHTML = 
                "<p style=\"text-align:center; padding: 2rem; color: #666;\">Nenhuma ata encontrada.</p>";
            return;
        }

        // Ordenar por data (mais recente primeiro)
        atasFiltradas.sort((a, b) => new Date(b.data) - new Date(a.data));

        atasFiltradas.forEach((ata) => {
            const item = document.createElement("div");
            item.className = "ata-item";

            const tipoFormatado = {
                sacramental: "Reunião Sacramental",
                conselho: "Conselho da Ala",
                bispado: "Reunião do Bispado",
            }[ata.tipo];

            const dataFormatada = ata.data.split("-").reverse().join("/");

            item.innerHTML = `
                <div class="ata-info">
                    <h3>${tipoFormatado}</h3>
                    <p>Data: ${dataFormatada} | Ala: ${ata.ala || "N/A"}</p>
                </div>
                <div class="ata-actions">
                    <button class="btn-view" data-id="${ata.id}">Visualizar</button>
                    <button class="btn-pdf" data-id="${ata.id}">PDF</button>
                    <button class="btn-cancel" style="background-color:#e74c3c" data-id="${ata.id}" onclick="deletarAta(\'${ata.id}\')">Excluir</button>
                </div>
            `;
            listaAtas.appendChild(item);
        });

        // Eventos dos botões da lista
        document.querySelectorAll(".btn-view").forEach((btn) => {
            btn.addEventListener("click", () => {
                const id = btn.getAttribute("data-id");
                visualizarAta(id);
            });
        });

        document.querySelectorAll(".btn-pdf").forEach((btn) => {
            btn.addEventListener("click", () => {
                const id = btn.getAttribute("data-id");
                gerarPDF(id);
            });
        });
    }

    window.deletarAta = (id) => {
        if (confirm("Deseja realmente excluir esta ata?")) {
            const atas = JSON.parse(localStorage.getItem("atas-ala") || "[]");
            const novasAtas = atas.filter((a) => a.id !== id);
            localStorage.setItem("atas-ala", JSON.stringify(novasAtas));
            renderListaAtas(searchDate.value);
        }
    };

    searchDate.addEventListener("change", () => {
        renderListaAtas(searchDate.value);
    });

    btnLimparBusca.addEventListener("click", () => {
        searchDate.value = "";
        renderListaAtas();
    });

    // --- Visualização e PDF ---

    function visualizarAta(id) {
        const atas = JSON.parse(localStorage.getItem("atas-ala") || "[]");
        const ata = atas.find((a) => a.id === id);
        if (!ata) return;

        currentAta = ata;
        showSection("section-view-ata");

        const dataFormatada = ata.data.split("-").reverse().join("/");

        if (ata.tipo === "sacramental") {
            renderVisualizacaoSacramental(ata, dataFormatada);
        } else if (ata.tipo === "conselho") {
            renderVisualizacaoConselho(ata, dataFormatada);
        } else if (ata.tipo === "bispado") {
            renderVisualizacaoBispado(ata, dataFormatada);
        }
    }

    function renderVisualizacaoSacramental(ata, dataFormatada) {
        let html = `
            <div class="ata-header">
                <div class="ata-header-left">
                    A IGREJA DE<br>
                    <strong>JESUS CRISTO</strong><br>
                    DOS SANTOS<br>
                    DOS ÚLTIMOS DIAS
                </div>
                <div class="ata-header-center">
                    <h1>Ata de Reunião Sacramental</h1>
                    <p>Modelo de Ata para Reuniões Sacramentais das Alas.</p>
                </div>
            </div>

            <div class="ata-section">
                <div class="ata-section-title">1 - ABERTURA</div>
                <table class="ata-table">
                    <tr>
                        <td class="label">Ala</td>
                        <td class="value">${ata.ala || ""}</td>
                        <td class="label">Data</td>
                        <td class="value">${dataFormatada}</td>
                        <td class="label">Frequência</td>
                        <td class="value">${ata.frequencia || ""}</td>
                    </tr>
                </table>
                <table class="ata-table">
                    <tr>
                        <td class="label">Presidindo</td>
                        <td class="value">${ata.presidindo || ""}</td>
                        <td class="label">Dirigindo</td>
                        <td class="value">${ata.dirigindo || ""}</td>
                    </tr>
                </table>
                <table class="ata-table">
                    <tr>
                        <td class="label">Reconhecimento de Autoridades</td>
                        <td class="value">${ata.reconhecimento_autoridades || ""}</td>
                    </tr>
                    <tr>
                        <td class="label">Reconhecimento de Visitantes</td>
                        <td class="value">${ata.reconhecimento_visitantes || ""}</td>
                    </tr>
                </table>
                <table class="ata-table-full">
                    <tr>
                        <td class="label">Anúncios</td>
                        <td class="value">${ata.anuncios || ""}</td>
                    </tr>
                </table>
                <table class="ata-table">
                    <tr>
                        <td class="label">Regente</td>
                        <td class="value">${ata.regente || ""}</td>
                        <td class="label">Organista</td>
                        <td class="value">${ata.organista || ""}</td>
                    </tr>
                </table>
                <table class="ata-table">
                    <tr>
                        <td class="label">1º Hino Nº</td>
                        <td class="value">${ata.hino1_no || ""}</td>
                        <td class="label">1ª Oração</td>
                        <td class="value">${ata.oracao1 || ""}</td>
                    </tr>
                </table>
            </div>

            <div class="ata-section">
                <div class="ata-section-title">2 - CHAMADOS, APOIOS, DESOBRIGAÇÕES, VOTOS DE PLENA ACEITAÇÃO</div>
                <table class="ata-table-full">
                    <tr>
                        <td class="label">NOMES E INDICAÇÕES NO VERSO</td>
                        <td class="value">${ata.chamados_apoios || ""}</td>
                    </tr>
                </table>
            </div>

            <div class="ata-section">
                <div class="ata-section-title">3 - SACRAMENTO</div>
                <table class="ata-table">
                    <tr>
                        <td class="label">Hino Nº</td>
                        <td class="value">${ata.hino_sacramento || ""}</td>
                    </tr>
                </table>
            </div>

            <div class="ata-section">
                <div class="ata-section-title">4 - DISCURSOS - 1ª Parte</div>
                <table class="ata-table-full">
                    <tr>
                        <td class="label">1º Orador</td>
                        <td class="value">${ata.orador1 || ""}</td>
                    </tr>
                </table>
                <table class="ata-table-full">
                    <tr>
                        <td class="label">2º Orador</td>
                        <td class="value">${ata.orador2 || ""}</td>
                    </tr>
                </table>
                <table class="ata-table">
                    <tr>
                        <td class="label">Hino Especial Nº</td>
                        <td class="value">${ata.hino_especial || ""}</td>
                    </tr>
                </table>
            </div>

            <div class="ata-section">
                <div class="ata-section-title">5 - ÚLTIMO ORADOR E ENCERRAMENTO</div>
                <table class="ata-table-full">
                    <tr>
                        <td class="label">ÚLTIMO ORADOR</td>
                        <td class="value">${ata.orador_ultimo || ""}</td>
                    </tr>
                </table>
                <table class="ata-table">
                    <tr>
                        <td class="label">ÚLTIMO HINO Nº</td>
                        <td class="value">${ata.hino_ultimo_no || ""}</td>
                        <td class="label">ÚLTIMA ORAÇÃO</td>
                        <td class="value">${ata.oracao_ultima || ""}</td>
                    </tr>
                </table>
            </div>

            <div class="ata-footer">
                LDS - Registro de Reunião Sacramental
            </div>
        `;
        ataContentView.innerHTML = html;
    }

    function renderVisualizacaoConselho(ata, dataFormatada) {
        let html = `
            <div class="ata-header">
                <div class="ata-header-center" style="width: 100%;">
                    <h1>CONSELHO DA ALA</h1>
                    <p>Data: ${dataFormatada}</p>
                </div>
            </div>

            <div class="ata-section">
                <div class="ata-section-title">1 - INFORMAÇÕES GERAIS</div>
                <table class="ata-table-full">
                    <tr>
                        <td class="label">Presidindo</td>
                        <td class="value">${ata.presidindo || ""}</td>
                    </tr>
                </table>
            </div>

            <div class="ata-section">
                <div class="ata-section-title">2 - PARTICIPANTES</div>
                <table class="ata-table-full">
                    <tr>
                        <td class="label">Participantes</td>
                        <td class="value">${(ata.participantes || "").replace(/\n/g, "<br>")}</td>
                    </tr>
                </table>
            </div>

            <div class="ata-section">
                <div class="ata-section-title">3 - ASSUNTOS DISCUTIDOS</div>
                <table class="ata-table-full">
                    <tr>
                        <td class="label">Assuntos Discutidos</td>
                        <td class="value">${(ata.assuntos || "").replace(/\n/g, "<br>")}</td>
                    </tr>
                </table>
            </div>

            <div class="ata-section">
                <div class="ata-section-title">4 - DECISÕES</div>
                <table class="ata-table-full">
                    <tr>
                        <td class="label">Decisões</td>
                        <td class="value">${(ata.decisoes || "").replace(/\n/g, "<br>")}</td>
                    </tr>
                </table>
            </div>

            <div class="ata-section">
                <div class="ata-section-title">5 - TAREFAS DESIGNADAS</div>
                <table class="ata-table-full">
                    <tr>
                        <td class="label">Tarefas Designadas</td>
                        <td class="value">${(ata.tarefas || "").replace(/\n/g, "<br>")}</td>
                    </tr>
                </table>
            </div>

            <div class="ata-footer">
                LDS - Registro de Reunião do Conselho da Ala
            </div>
        `;
        ataContentView.innerHTML = html;
    }

    function renderVisualizacaoBispado(ata, dataFormatada) {
        let html = `
            <div class="ata-header">
                <div class="ata-header-center" style="width: 100%;">
                    <h1>REUNIÃO DO BISPADO</h1>
                    <p>Data: ${dataFormatada}</p>
                </div>
            </div>

            <div class="ata-section">
                <div class="ata-section-title">1 - INFORMAÇÕES GERAIS</div>
                <table class="ata-table-full">
                    <tr>
                        <td class="label">Presidindo</td>
                        <td class="value">${ata.presidindo || ""}</td>
                    </tr>
                </table>
            </div>

            <div class="ata-section">
                <div class="ata-section-title">2 - PARTICIPANTES</div>
                <table class="ata-table-full">
                    <tr>
                        <td class="label">Participantes</td>
                        <td class="value">${(ata.participantes || "").replace(/\n/g, "<br>")}</td>
                    </tr>
                </table>
            </div>

            <div class="ata-section">
                <div class="ata-section-title">3 - ASSUNTOS</div>
                <table class="ata-table-full">
                    <tr>
                        <td class="label">Assuntos</td>
                        <td class="value">${(ata.assuntos || "").replace(/\n/g, "<br>")}</td>
                    </tr>
                </table>
            </div>

            <div class="ata-section">
                <div class="ata-section-title">4 - DECISÕES</div>
                <table class="ata-table-full">
                    <tr>
                        <td class="label">Decisões</td>
                        <td class="value">${(ata.decisoes || "").replace(/\n/g, "<br>")}</td>
                    </tr>
                </table>
            </div>

            <div class="ata-section">
                <div class="ata-section-title">5 - DESIGNAÇÕES</div>
                <table class="ata-table-full">
                    <tr>
                        <td class="label">Designações</td>
                        <td class="value">${(ata.designacoes || "").replace(/\n/g, "<br>")}</td>
                    </tr>
                </table>
            </div>

            <div class="ata-footer">
                LDS - Registro de Reunião do Bispado
            </div>
        `;
        ataContentView.innerHTML = html;
    }

    btnDownloadPDFView.addEventListener("click", () => {
        if (currentAta) gerarPDF(currentAta.id);
    });

    function gerarPDF(id) {
        const atas = JSON.parse(localStorage.getItem("atas-ala") || "[]");
        const ata = atas.find((a) => a.id === id);
        if (!ata) return;

        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();

        const tipoFormatado = {
            sacramental: "REUNIÃO SACRAMENTAL",
            conselho: "CONSELHO DA ALA",
            bispado: "REUNIÃO DO BISPADO",
        }[ata.tipo];

        const dataFormatada = ata.data.split("-").reverse().join("/");

        let y = 10; // Posição Y inicial
        const marginX = 15; // Margem esquerda e direita
        const pageWidth = doc.internal.pageSize.getWidth();
        const lineHeight = 5; // Espaçamento entre linhas

        // Função auxiliar para adicionar texto e controlar quebra de página
        const addText = (text, x, yPos, options = {}) => {
            if (yPos > 280) { // Se estiver perto do final da página
                doc.addPage();
                yPos = 10; // Resetar Y para nova página
            }
            doc.text(text, x, yPos, options);
            return yPos; // Retorna a nova posição Y
        };

        // Função para adicionar um título de seção com barra cinza
        const addSectionBar = (title, sectionNumber) => {
            y += 10; // Espaço antes da barra
            doc.setFillColor(230, 230, 230); // Cor cinza clara
            doc.rect(marginX, y, pageWidth - 2 * marginX, 8, 'F'); // Desenha a barra
            doc.setFont("helvetica", "bold");
            doc.setFontSize(10);
            doc.setTextColor(0, 0, 0); // Cor do texto preta
            addText(`${sectionNumber}- ${title}`, marginX + 2, y + 5, { align: 'left' });
            y += 12; // Espaço após a barra
            doc.setFont("helvetica", "normal");
            doc.setFontSize(9);
        };

        // Função para adicionar um campo dentro de uma célula
        const addFieldToCell = (label, value, x, yPos, width, height) => {
            doc.setFont("helvetica", "bold");
            doc.text(label, x + 1, yPos + 3); // Label dentro da célula
            doc.setFont("helvetica", "normal");
            const splitValue = doc.splitTextToSize(value ? value.toString() : '', width - 2);
            doc.text(splitValue, x + 1, yPos + 3 + lineHeight); // Valor abaixo do label
        };

        if (ata.tipo === "sacramental") {
            // --- Cabeçalho Institucional (similar à imagem) ---
            doc.setFont("helvetica", "normal");
            doc.setFontSize(8);
            doc.text("A IGREJA DE", marginX, y);
            doc.setFontSize(12);
            doc.text("JESUS CRISTO", marginX, y + 4);
            doc.setFontSize(8);
            doc.text("DOS SANTOS", marginX, y + 8);
            doc.text("DOS ÚLTIMOS DIAS", marginX, y + 12);

            doc.setFont("helvetica", "bold");
            doc.setFontSize(12);
            doc.text("Ata de Reunião Sacramental", marginX + 60, y + 4);
            doc.setFont("helvetica", "normal");
            doc.setFontSize(8);
            doc.text("Modelo de Ata para Reuniões Sacramentais das Alas.", marginX + 60, y + 8);

            doc.line(marginX, y + 15, pageWidth - marginX, y + 15); // Linha divisória
            y += 20; // Espaço após o cabeçalho

            // --- SEÇÃO 1 — ABERTURA ---
            addSectionBar("ABERTURA", 1);

            // Grid para Ala, Data, Frequência
            let currentX = marginX;
            let currentY = y;
            let cellHeight = 10;

            // Linha 1: Ala, Data, Frequência
            doc.rect(currentX, currentY, 60, cellHeight); // Ala
            addFieldToCell("Ala", ata.ala, currentX, currentY, 60, cellHeight);
            currentX += 60;
            doc.rect(currentX, currentY, 60, cellHeight); // Data
            addFieldToCell("Data", dataFormatada, currentX, currentY, 60, cellHeight);
            currentX += 60;
            doc.rect(currentX, currentY, pageWidth - marginX - currentX, cellHeight); // Frequência
            addFieldToCell("Frequência", ata.frequencia, currentX, currentY, pageWidth - marginX - currentX, cellHeight);
            currentY += cellHeight;
            currentX = marginX;

            // Linha 2: Presidindo, Dirigindo
            doc.rect(currentX, currentY, (pageWidth - 2 * marginX) / 2, cellHeight); // Presidindo
            addFieldToCell("Presidindo", ata.presidindo, currentX, currentY, (pageWidth - 2 * marginX) / 2, cellHeight);
            currentX += (pageWidth - 2 * marginX) / 2;
            doc.rect(currentX, currentY, (pageWidth - 2 * marginX) / 2, cellHeight); // Dirigindo
            addFieldToCell("Dirigindo", ata.dirigindo, currentX, currentY, (pageWidth - 2 * marginX) / 2, cellHeight);
            currentY += cellHeight;
            currentX = marginX;

            // Linha 3: Reconhecimento de Autoridades, Reconhecimento de Visitantes
            cellHeight = 20; // Altura maior para textareas
            doc.rect(currentX, currentY, (pageWidth - 2 * marginX) / 2, cellHeight); // Autoridades
            addFieldToCell("Reconhecimento de Autoridades", ata.reconhecimento_autoridades, currentX, currentY, (pageWidth - 2 * marginX) / 2, cellHeight);
            currentX += (pageWidth - 2 * marginX) / 2;
            doc.rect(currentX, currentY, (pageWidth - 2 * marginX) / 2, cellHeight); // Visitantes
            addFieldToCell("Reconhecimento de Visitantes", ata.reconhecimento_visitantes, currentX, currentY, (pageWidth - 2 * marginX) / 2, cellHeight);
            currentY += cellHeight;
            currentX = marginX;

            // Linha 4: Anúncios
            cellHeight = 20; // Altura maior para textarea
            doc.rect(currentX, currentY, pageWidth - 2 * marginX, cellHeight); // Anúncios
            addFieldToCell("Anúncios", ata.anuncios, currentX, currentY, pageWidth - 2 * marginX, cellHeight);
            currentY += cellHeight;
            y = currentY + 5; // Atualiza y global

            // Regente e Organista
            currentX = marginX;
            currentY = y;
            cellHeight = 10;
            doc.rect(currentX, currentY, (pageWidth - 2 * marginX) / 2, cellHeight); // Regente
            addFieldToCell("Regente", ata.regente, currentX, currentY, (pageWidth - 2 * marginX) / 2, cellHeight);
            currentX += (pageWidth - 2 * marginX) / 2;
            doc.rect(currentX, currentY, (pageWidth - 2 * marginX) / 2, cellHeight); // Organista
            addFieldToCell("Organista", ata.organista, currentX, currentY, (pageWidth - 2 * marginX) / 2, cellHeight);
            currentY += cellHeight;
            y = currentY + 5; // Atualiza y global

            // 1º Hino Nº e 1ª Oração
            currentX = marginX;
            currentY = y;
            cellHeight = 10;
            doc.rect(currentX, currentY, 60, cellHeight); // 1º Hino Nº
            addFieldToCell("1º Hino Nº", ata.hino1_no, currentX, currentY, 60, cellHeight);
            currentX += 60;
            doc.rect(currentX, currentY, pageWidth - marginX - currentX, cellHeight); // 1ª Oração
            addFieldToCell("1ª Oração", ata.oracao1, currentX, currentY, pageWidth - marginX - currentX, cellHeight);
            currentY += cellHeight;
            y = currentY + 5; // Atualiza y global

            // --- SEÇÃO 2 — CHAMADOS, APOIOS, DESOBRIGAÇÕES, VOTOs DE PLENA ACEITAÇÃO ---
            addSectionBar("CHAMADOS, APOIOS, DESOBRIGAÇÕES, VOTOs DE PLENA ACEITAÇÃO", 2);
            currentX = marginX;
            currentY = y;
            cellHeight = 20;
            doc.rect(currentX, currentY, pageWidth - 2 * marginX, cellHeight); // Chamados
            addFieldToCell("NOMES E INDICAÇÕES NO VERSO", ata.chamados_apoios, currentX, currentY, pageWidth - 2 * marginX, cellHeight);
            currentY += cellHeight;
            y = currentY + 5; // Atualiza y global

            // --- SEÇÃO 3 — SACRAMENTO ---
            addSectionBar("SACRAMENTO", 3);
            currentX = marginX;
            currentY = y;
            cellHeight = 10;
            doc.rect(currentX, currentY, 60, cellHeight); // Hino do Sacramento Nº
            addFieldToCell("Hino Nº", ata.hino_sacramento, currentX, currentY, 60, cellHeight);
            currentY += cellHeight;
            y = currentY + 5; // Atualiza y global

            // --- SEÇÃO 4 — DISCURSOS - 1ª Parte ---
            addSectionBar("DISCURSOS - 1ª Parte", 4);
            currentX = marginX;
            currentY = y;
            cellHeight = 10;
            doc.rect(currentX, currentY, pageWidth - 2 * marginX, cellHeight); // 1º Orador
            addFieldToCell("1º Orador", ata.orador1, currentX, currentY, pageWidth - 2 * marginX, cellHeight);
            currentY += cellHeight;
            doc.rect(currentX, currentY, pageWidth - 2 * marginX, cellHeight); // 2º Orador
            addFieldToCell("2º Orador", ata.orador2, currentX, currentY, pageWidth - 2 * marginX, cellHeight);
            currentY += cellHeight;
            doc.rect(currentX, currentY, 60, cellHeight); // Hino Especial Nº
            addFieldToCell("Hino Especial Nº", ata.hino_especial, currentX, currentY, 60, cellHeight);
            currentY += cellHeight;
            y = currentY + 5; // Atualiza y global

            // --- SEÇÃO 5 — ÚLTIMO ORADOR E ENCERRAMENTO ---
            addSectionBar("ÚLTIMO ORADOR E ENCERRAMENTO", 5);
            currentX = marginX;
            currentY = y;
            cellHeight = 10;
            doc.rect(currentX, currentY, pageWidth - 2 * marginX, cellHeight); // Último Orador
            addFieldToCell("Último Orador", ata.orador_ultimo, currentX, currentY, pageWidth - 2 * marginX, cellHeight);
            currentY += cellHeight;
            doc.rect(currentX, currentY, 60, cellHeight); // Último Hino Nº
            addFieldToCell("Último Hino Nº", ata.hino_ultimo_no, currentX, currentY, 60, cellHeight);
            currentX += 60;
            doc.rect(currentX, currentY, pageWidth - marginX - currentX, cellHeight); // Última Oração
            addFieldToCell("Última Oração", ata.oracao_ultima, currentX, currentY, pageWidth - marginX - currentX, cellHeight);
            currentY += cellHeight;
            y = currentY + 5; // Atualiza y global

            // Rodapé opcional
            doc.setFont("helvetica", "italic");
            doc.setFontSize(8);
            doc.text("LDS - Registro de Reunião Sacramental", pageWidth / 2, doc.internal.pageSize.getHeight() - 10, { align: "center" });

        } else if (ata.tipo === "conselho") {
            // --- Cabeçalho para Conselho da Ala ---
            doc.setFont("helvetica", "bold");
            doc.setFontSize(16);
            y = addText(tipoFormatado, pageWidth / 2, y + 10, { align: "center" });
            doc.setFontSize(12);
            y = addText(`Data: ${dataFormatada}`, pageWidth / 2, y + 5, { align: "center" });
            doc.line(marginX, y + 5, pageWidth - marginX, y + 5); // Linha divisória
            y += 15; // Espaço após o cabeçalho

            // --- SEÇÃO 1 — INFORMAÇÕES GERAIS ---
            addSectionBar("INFORMAÇÕES GERAIS", 1);
            let currentX = marginX;
            let currentY = y;
            let cellHeight = 10;

            doc.rect(currentX, currentY, pageWidth - 2 * marginX, cellHeight); // Presidindo
            addFieldToCell("Presidindo", ata.presidindo, currentX, currentY, pageWidth - 2 * marginX, cellHeight);
            currentY += cellHeight;
            y = currentY + 5;

            // --- SEÇÃO 2 — PARTICIPANTES ---
            addSectionBar("PARTICIPANTES", 2);
            currentX = marginX;
            currentY = y;
            cellHeight = 30;
            doc.rect(currentX, currentY, pageWidth - 2 * marginX, cellHeight); // Participantes
            addFieldToCell("Participantes", ata.participantes, currentX, currentY, pageWidth - 2 * marginX, cellHeight);
            currentY += cellHeight;
            y = currentY + 5;

            // --- SEÇÃO 3 — ASSUNTOS DISCUTIDOS ---
            addSectionBar("ASSUNTOS DISCUTIDOS", 3);
            currentX = marginX;
            currentY = y;
            cellHeight = 40;
            doc.rect(currentX, currentY, pageWidth - 2 * marginX, cellHeight); // Assuntos
            addFieldToCell("Assuntos Discutidos", ata.assuntos, currentX, currentY, pageWidth - 2 * marginX, cellHeight);
            currentY += cellHeight;
            y = currentY + 5;

            // --- SEÇÃO 4 — DECISÕES ---
            addSectionBar("DECISÕES", 4);
            currentX = marginX;
            currentY = y;
            cellHeight = 30;
            doc.rect(currentX, currentY, pageWidth - 2 * marginX, cellHeight); // Decisões
            addFieldToCell("Decisões", ata.decisoes, currentX, currentY, pageWidth - 2 * marginX, cellHeight);
            currentY += cellHeight;
            y = currentY + 5;

            // --- SEÇÃO 5 — TAREFAS DESIGNADAS ---
            addSectionBar("TAREFAS DESIGNADAS", 5);
            currentX = marginX;
            currentY = y;
            cellHeight = 30;
            doc.rect(currentX, currentY, pageWidth - 2 * marginX, cellHeight); // Tarefas
            addFieldToCell("Tarefas Designadas", ata.tarefas, currentX, currentY, pageWidth - 2 * marginX, cellHeight);
            currentY += cellHeight;
            y = currentY + 5;

            // Rodapé opcional
            doc.setFont("helvetica", "italic");
            doc.setFontSize(8);
            doc.text("LDS - Registro de Reunião do Conselho da Ala", pageWidth / 2, doc.internal.pageSize.getHeight() - 10, { align: "center" });

        } else if (ata.tipo === "bispado") {
            // --- Cabeçalho para Reunião do Bispado ---
            doc.setFont("helvetica", "bold");
            doc.setFontSize(16);
            y = addText(tipoFormatado, pageWidth / 2, y + 10, { align: "center" });
            doc.setFontSize(12);
            y = addText(`Data: ${dataFormatada}`, pageWidth / 2, y + 5, { align: "center" });
            doc.line(marginX, y + 5, pageWidth - marginX, y + 5); // Linha divisória
            y += 15; // Espaço após o cabeçalho

            // --- SEÇÃO 1 — INFORMAÇÕES GERAIS ---
            addSectionBar("INFORMAÇÕES GERAIS", 1);
            let currentX = marginX;
            let currentY = y;
            let cellHeight = 10;

            doc.rect(currentX, currentY, pageWidth - 2 * marginX, cellHeight); // Presidindo
            addFieldToCell("Presidindo", ata.presidindo, currentX, currentY, pageWidth - 2 * marginX, cellHeight);
            currentY += cellHeight;
            y = currentY + 5;

            // --- SEÇÃO 2 — PARTICIPANTES ---
            addSectionBar("PARTICIPANTES", 2);
            currentX = marginX;
            currentY = y;
            cellHeight = 30;
            doc.rect(currentX, currentY, pageWidth - 2 * marginX, cellHeight); // Participantes
            addFieldToCell("Participantes", ata.participantes, currentX, currentY, pageWidth - 2 * marginX, cellHeight);
            currentY += cellHeight;
            y = currentY + 5;

            // --- SEÇÃO 3 — ASSUNTOS ---
            addSectionBar("ASSUNTOS", 3);
            currentX = marginX;
            currentY = y;
            cellHeight = 40;
            doc.rect(currentX, currentY, pageWidth - 2 * marginX, cellHeight); // Assuntos
            addFieldToCell("Assuntos", ata.assuntos, currentX, currentY, pageWidth - 2 * marginX, cellHeight);
            currentY += cellHeight;
            y = currentY + 5;

            // --- SEÇÃO 4 — DECISÕES ---
            addSectionBar("DECISÕES", 4);
            currentX = marginX;
            currentY = y;
            cellHeight = 30;
            doc.rect(currentX, currentY, pageWidth - 2 * marginX, cellHeight); // Decisões
            addFieldToCell("Decisões", ata.decisoes, currentX, currentY, pageWidth - 2 * marginX, cellHeight);
            currentY += cellHeight;
            y = currentY + 5;

            // --- SEÇÃO 5 — DESIGNAÇÕES ---
            addSectionBar("DESIGNAÇÕES", 5);
            currentX = marginX;
            currentY = y;
            cellHeight = 30;
            doc.rect(currentX, currentY, pageWidth - 2 * marginX, cellHeight); // Designações
            addFieldToCell("Designações", ata.designacoes, currentX, currentY, pageWidth - 2 * marginX, cellHeight);
            currentY += cellHeight;
            y = currentY + 5;

            // Rodapé opcional
            doc.setFont("helvetica", "italic");
            doc.setFontSize(8);
            doc.text("LDS - Registro de Reunião do Bispado", pageWidth / 2, doc.internal.pageSize.getHeight() - 10, { align: "center" });
        }

        doc.save(`Ata_${ata.tipo}_${ata.data}.pdf`);
    }
});
