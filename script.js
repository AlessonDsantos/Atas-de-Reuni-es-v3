/**
 * Sistema de Atas da Ala
 * Integração com Firebase Firestore
 */

// Configuração do Firebase
const firebaseConfig = {
    apiKey: "AIzaSyDASIdYNkWBOmK3wAQIIrRfTXD_27P8enA",
    authDomain: "atas-de-reunioes-2a9a8.firebaseapp.com",
    projectId: "atas-de-reunioes-2a9a8",
    storageBucket: "atas-de-reunioes-2a9a8.firebasestorage.app",
    messagingSenderId: "663027366358",
    appId: "1:663027366358:web:7ab54d951bb1f9190f8c77"
};

// Inicializar Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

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
                <div class="form-group"><label>Participantes</label><textarea name="participantes" placeholder="Lista de participantes..."></textarea></div>
                <div class="form-group"><label>Assuntos</label><textarea name="assuntos"></textarea></div>
                <div class="form-group"><label>Decisões</label><textarea name="decisoes"></textarea></div>
                <div class="form-group"><label>Designações</label><textarea name="designacoes"></textarea></div>
            `;
        }

        formTitle.textContent = `Nova Ata: ${title}`;
        formFields.innerHTML = fieldsHTML;
    }

    // Envio do formulário
    formAta.addEventListener("submit", async (e) => {
        e.preventDefault();

        const tipo = inputTipoAta.value;
        const formData = new FormData(formAta);
        const ata = {
            tipo,
            createdAt: new Date().toISOString(),
        };

        for (const [key, value] of formData) {
            if (value) {
                ata[key] = value;
            }
        }

        try {
            // Salvar no Firestore
            await db.collection("atas").add(ata);
            alert("Ata salva com sucesso!");
            formAta.reset();
            showSection("section-tipo-ata");
        } catch (error) {
            console.error("Erro ao salvar ata:", error);
            alert("Erro ao salvar ata. Verifique a conexão com o Firebase.");
        }
    });

    // --- Busca e Listagem ---

    async function renderListaAtas(dataFiltro = "") {
        try {
            let query = db.collection("atas");

            if (dataFiltro) {
                // Filtrar por data (formato YYYY-MM-DD)
                const dataInicio = new Date(dataFiltro);
                const dataFim = new Date(dataFiltro);
                dataFim.setDate(dataFim.getDate() + 1);

                query = query
                    .where("data", ">=", dataInicio.toISOString().split("T")[0])
                    .where("data", "<", dataFim.toISOString().split("T")[0]);
            }

            const snapshot = await query.orderBy("createdAt", "desc").get();
            const atas = [];

            snapshot.forEach((doc) => {
                atas.push({
                    id: doc.id,
                    ...doc.data(),
                });
            });

            listaAtas.innerHTML = "";

            if (atas.length === 0) {
                listaAtas.innerHTML = "<p>Nenhuma ata encontrada.</p>";
                return;
            }

            atas.forEach((ata) => {
                const tipoFormatado = {
                    sacramental: "Reunião Sacramental",
                    conselho: "Conselho da Ala",
                    bispado: "Reunião do Bispado",
                }[ata.tipo];

                const dataFormatada = ata.data
                    ? ata.data.split("-").reverse().join("/")
                    : "Data não definida";

                const ataItem = document.createElement("div");
                ataItem.className = "ata-item";
                ataItem.innerHTML = `
                    <div class="ata-info">
                        <h3>${tipoFormatado}</h3>
                        <p>Data: ${dataFormatada} | Ala: ${ata.ala || "N/A"}</p>
                    </div>
                    <div class="ata-actions">
                        <button class="btn-view" data-id="${ata.id}">Visualizar</button>
                        <button class="btn-pdf" data-id="${ata.id}">PDF</button>
                        <button class="btn-delete" data-id="${ata.id}" style="background-color: #e74c3c; color: white;">Excluir</button>
                    </div>
                `;

                listaAtas.appendChild(ataItem);
            });

            // Adicionar event listeners aos botões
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

            document.querySelectorAll(".btn-delete").forEach((btn) => {
                btn.addEventListener("click", () => {
                    const id = btn.getAttribute("data-id");
                    deletarAta(id);
                });
            });
        } catch (error) {
            console.error("Erro ao carregar atas:", error);
            listaAtas.innerHTML = "<p>Erro ao carregar atas. Verifique a conexão com o Firebase.</p>";
        }
    }

    async function deletarAta(id) {
        if (confirm("Deseja realmente excluir esta ata?")) {
            try {
                await db.collection("atas").doc(id).delete();
                renderListaAtas(searchDate.value);
            } catch (error) {
                console.error("Erro ao excluir ata:", error);
                alert("Erro ao excluir ata.");
            }
        }
    }

    searchDate.addEventListener("change", () => {
        renderListaAtas(searchDate.value);
    });

    btnLimparBusca.addEventListener("click", () => {
        searchDate.value = "";
        renderListaAtas();
    });

    // --- Visualização e PDF ---

    async function visualizarAta(id) {
        try {
            const doc = await db.collection("atas").doc(id).get();
            if (!doc.exists) return;

            const ata = {
                id: doc.id,
                ...doc.data(),
            };

            currentAta = ata;
            showSection("section-view-ata");

            const dataFormatada = ata.data
                ? ata.data.split("-").reverse().join("/")
                : "Data não definida";

            if (ata.tipo === "sacramental") {
                renderVisualizacaoSacramental(ata, dataFormatada);
            } else if (ata.tipo === "conselho") {
                renderVisualizacaoConselho(ata, dataFormatada);
            } else if (ata.tipo === "bispado") {
                renderVisualizacaoBispado(ata, dataFormatada);
            }
        } catch (error) {
            console.error("Erro ao visualizar ata:", error);
            alert("Erro ao carregar ata.");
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

    async function gerarPDF(id) {
        try {
            const doc = await db.collection("atas").doc(id).get();
            if (!doc.exists) return;

            const ata = {
                id: doc.id,
                ...doc.data(),
            };

            const { jsPDF } = window.jspdf;
            const pdf = new jsPDF();
            const pageWidth = pdf.internal.pageSize.getWidth();
            const pageHeight = pdf.internal.pageSize.getHeight();
            let yPosition = 10;

            // Função auxiliar para adicionar texto
            const addText = (text, x, y, options = {}) => {
                pdf.setFontSize(options.fontSize || 12);
                pdf.setFont(undefined, options.bold ? "bold" : "normal");
                pdf.text(text, x, y);
            };

            // Função para adicionar linha
            const addLine = (x1, y1, x2, y2) => {
                pdf.setDrawColor(0);
                pdf.line(x1, y1, x2, y2);
            };

            // Função para adicionar seção com título cinza
            const addSection = (title, yPos) => {
                pdf.setFillColor(230, 230, 230);
                pdf.rect(10, yPos, pageWidth - 20, 7, "F");
                pdf.setFontSize(10);
                pdf.setFont(undefined, "bold");
                pdf.text(title, 12, yPos + 5);
                return yPos + 10;
            };

            // Função para adicionar tabela simples
            const addTableRow = (label, value, yPos, fullWidth = false) => {
                const labelWidth = fullWidth ? pageWidth - 40 : (pageWidth - 30) / 2;
                pdf.setFontSize(9);
                pdf.setFont(undefined, "bold");
                pdf.text(label, 12, yPos);
                pdf.setFont(undefined, "normal");
                const lines = pdf.splitTextToSize(value, labelWidth - 5);
                pdf.text(lines, 12 + (fullWidth ? 0 : labelWidth), yPos);
                return yPos + Math.max(5, lines.length * 4) + 2;
            };

            if (ata.tipo === "sacramental") {
                // Cabeçalho
                pdf.setFontSize(9);
                pdf.setFont(undefined, "bold");
                pdf.text("A IGREJA DE", 12, yPosition);
                pdf.text("JESUS CRISTO", 12, yPosition + 4);
                pdf.text("DOS SANTOS", 12, yPosition + 8);
                pdf.text("DOS ÚLTIMOS DIAS", 12, yPosition + 12);

                pdf.setFontSize(14);
                pdf.setFont(undefined, "bold");
                pdf.text("Ata de Reunião Sacramental", pageWidth / 2, yPosition + 8, { align: "center" });

                pdf.setFontSize(9);
                pdf.setFont(undefined, "normal");
                pdf.text("Modelo de Ata para Reuniões Sacramentais das Alas.", pageWidth / 2, yPosition + 14, { align: "center" });

                addLine(10, yPosition + 18, pageWidth - 10, yPosition + 18);
                yPosition += 25;

                // Seção 1 - ABERTURA
                yPosition = addSection("1 - ABERTURA", yPosition);
                yPosition = addTableRow("Ala", ata.ala || "", yPosition);
                yPosition = addTableRow("Data", ata.data || "", yPosition);
                yPosition = addTableRow("Frequência", ata.frequencia || "", yPosition);
                yPosition = addTableRow("Presidindo", ata.presidindo || "", yPosition);
                yPosition = addTableRow("Dirigindo", ata.dirigindo || "", yPosition);
                yPosition = addTableRow("Reconhecimento de Autoridades", ata.reconhecimento_autoridades || "", yPosition, true);
                yPosition = addTableRow("Reconhecimento de Visitantes", ata.reconhecimento_visitantes || "", yPosition, true);
                yPosition = addTableRow("Anúncios", ata.anuncios || "", yPosition, true);
                yPosition = addTableRow("Regente", ata.regente || "", yPosition);
                yPosition = addTableRow("Organista", ata.organista || "", yPosition);
                yPosition = addTableRow("1º Hino Nº", ata.hino1_no || "", yPosition);
                yPosition = addTableRow("1ª Oração", ata.oracao1 || "", yPosition);

                // Seção 2 - CHAMADOS
                yPosition = addSection("2 - CHAMADOS, APOIOS, DESOBRIGAÇÕES, VOTOS DE PLENA ACEITAÇÃO", yPosition);
                yPosition = addTableRow("NOMES E INDICAÇÕES NO VERSO", ata.chamados_apoios || "", yPosition, true);

                // Seção 3 - SACRAMENTO
                yPosition = addSection("3 - SACRAMENTO", yPosition);
                yPosition = addTableRow("Hino Nº", ata.hino_sacramento || "", yPosition);

                // Seção 4 - DISCURSOS
                yPosition = addSection("4 - DISCURSOS - 1ª Parte", yPosition);
                yPosition = addTableRow("1º Orador", ata.orador1 || "", yPosition, true);
                yPosition = addTableRow("2º Orador", ata.orador2 || "", yPosition, true);
                yPosition = addTableRow("Hino Especial Nº", ata.hino_especial || "", yPosition);

                // Seção 5 - ÚLTIMO ORADOR
                yPosition = addSection("5 - ÚLTIMO ORADOR E ENCERRAMENTO", yPosition);
                yPosition = addTableRow("ÚLTIMO ORADOR", ata.orador_ultimo || "", yPosition, true);
                yPosition = addTableRow("ÚLTIMO HINO Nº", ata.hino_ultimo_no || "", yPosition);
                yPosition = addTableRow("ÚLTIMA ORAÇÃO", ata.oracao_ultima || "", yPosition);

                // Rodapé
                pdf.setFontSize(8);
                pdf.setFont(undefined, "italic");
                pdf.text("LDS - Registro de Reunião Sacramental", pageWidth / 2, pageHeight - 10, { align: "center" });
            } else if (ata.tipo === "conselho") {
                // Cabeçalho
                pdf.setFontSize(14);
                pdf.setFont(undefined, "bold");
                pdf.text("CONSELHO DA ALA", pageWidth / 2, yPosition, { align: "center" });
                yPosition += 8;

                pdf.setFontSize(10);
                pdf.setFont(undefined, "normal");
                pdf.text(`Data: ${ata.data || ""}`, pageWidth / 2, yPosition, { align: "center" });

                addLine(10, yPosition + 3, pageWidth - 10, yPosition + 3);
                yPosition += 10;

                // Seções
                yPosition = addSection("1 - INFORMAÇÕES GERAIS", yPosition);
                yPosition = addTableRow("Presidindo", ata.presidindo || "", yPosition, true);

                yPosition = addSection("2 - PARTICIPANTES", yPosition);
                yPosition = addTableRow("Participantes", ata.participantes || "", yPosition, true);

                yPosition = addSection("3 - ASSUNTOS DISCUTIDOS", yPosition);
                yPosition = addTableRow("Assuntos Discutidos", ata.assuntos || "", yPosition, true);

                yPosition = addSection("4 - DECISÕES", yPosition);
                yPosition = addTableRow("Decisões", ata.decisoes || "", yPosition, true);

                yPosition = addSection("5 - TAREFAS DESIGNADAS", yPosition);
                yPosition = addTableRow("Tarefas Designadas", ata.tarefas || "", yPosition, true);

                // Rodapé
                pdf.setFontSize(8);
                pdf.setFont(undefined, "italic");
                pdf.text("LDS - Registro de Reunião do Conselho da Ala", pageWidth / 2, pageHeight - 10, { align: "center" });
            } else if (ata.tipo === "bispado") {
                // Cabeçalho
                pdf.setFontSize(14);
                pdf.setFont(undefined, "bold");
                pdf.text("REUNIÃO DO BISPADO", pageWidth / 2, yPosition, { align: "center" });
                yPosition += 8;

                pdf.setFontSize(10);
                pdf.setFont(undefined, "normal");
                pdf.text(`Data: ${ata.data || ""}`, pageWidth / 2, yPosition, { align: "center" });

                addLine(10, yPosition + 3, pageWidth - 10, yPosition + 3);
                yPosition += 10;

                // Seções
                yPosition = addSection("1 - INFORMAÇÕES GERAIS", yPosition);
                yPosition = addTableRow("Presidindo", ata.presidindo || "", yPosition, true);

                yPosition = addSection("2 - PARTICIPANTES", yPosition);
                yPosition = addTableRow("Participantes", ata.participantes || "", yPosition, true);

                yPosition = addSection("3 - ASSUNTOS", yPosition);
                yPosition = addTableRow("Assuntos", ata.assuntos || "", yPosition, true);

                yPosition = addSection("4 - DECISÕES", yPosition);
                yPosition = addTableRow("Decisões", ata.decisoes || "", yPosition, true);

                yPosition = addSection("5 - DESIGNAÇÕES", yPosition);
                yPosition = addTableRow("Designações", ata.designacoes || "", yPosition, true);

                // Rodapé
                pdf.setFontSize(8);
                pdf.setFont(undefined, "italic");
                pdf.text("LDS - Registro de Reunião do Bispado", pageWidth / 2, pageHeight - 10, { align: "center" });
            }

            // Salvar PDF
            const nomeArquivo = `Ata_${ata.tipo}_${ata.data || "sem-data"}.pdf`;
            pdf.save(nomeArquivo);
        } catch (error) {
            console.error("Erro ao gerar PDF:", error);
            alert("Erro ao gerar PDF.");
        }
    }
});
