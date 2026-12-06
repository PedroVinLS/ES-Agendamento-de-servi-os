"use strict";


// ==========================================
// 1. CONFIGURAÇÕES DA AGENDA
// ==========================================

const days = [
    "SEGUNDA-FEIRA",
    "TERÇA-FEIRA",
    "QUARTA-FEIRA",
    "QUINTA-FEIRA",
    "SEXTA-FEIRA",
    "SÁBADO"
];

const API_BASE_URL =
    "https://es-agendamento-de-servi-os.onrender.com";

const AGENDA_CONTEXT_KEY = "app:agendaContext";

const hours = Array.from(
    { length: 12 },
    (_, index) => ({
        start: index + 6,
        end: index + 7
    })
);


// ==========================================
// 2. ELEMENTOS HTML
// ==========================================

const board = document.getElementById("schedule-board");

const pageTitle = document.getElementById("page-title");

const confirmButton = document.getElementById("confirm-button");
const cancelButton = document.getElementById("cancel-button");
const bookingLocation = document.getElementById("booking-location");
const agendaStatus = document.getElementById("agenda-status");


/* Tutorial inicial */

const tutorialDialog = document.getElementById("tutorial-dialog");

const tutorialButton = document.getElementById("tutorial-button");


/* Pop-up de cancelamento */

const cancelDialog = document.getElementById("cancel-dialog");

const cancelDialogMessage =
    document.getElementById("cancel-dialog-message");

const cancelDialogBack =
    document.getElementById("cancel-dialog-back");

const cancelDialogConfirm =
    document.getElementById("cancel-dialog-confirm");


/* Pop-up de sucesso */

const resultDialog = document.getElementById("result-dialog");

const resultDialogMessage =
    document.getElementById("result-dialog-message");

const resultDialogClose =
    document.getElementById("result-dialog-close");


// ==========================================
// 3. NAVEGAÇÃO DO CABEÇALHO
// ==========================================

// O botão com a marca ServiceOne retorna ao menu principal por seu href.


// O título também não possui uma página de destino.

pageTitle.addEventListener("click", event => {

    event.preventDefault();

});


// ==========================================
// 4. ESTADOS DOS AGENDAMENTOS
// ==========================================

// Horários que o usuário selecionou,
// mas ainda não confirmou.

const selectedSlots = new Set();


// Horários que já foram confirmados.

const bookedSlots = new Set();

const bookingIds = new Map();

let agendaRecords = [];
let bookingContext = null;
let authToken = null;
let isSaving = false;


// Guarda os elementos HTML de cada horário.

const slotButtons = new Map();


// ==========================================
// 5. FUNÇÕES AUXILIARES
// ==========================================

function formatHour(hour) {

    return `${hour}h`;

}


function slotKey(dayIndex, hourIndex) {

    return `${dayIndex}-${hourIndex}`;

}


function dateForDay(dayIndex) {
    const date = new Date();
    const targetDay = dayIndex + 1;
    const offset = (targetDay - date.getDay() + 7) % 7;

    date.setDate(date.getDate() + offset);
    date.setHours(0, 0, 0, 0);

    return date;
}


function formatDate(date) {
    return date.toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "2-digit"
    });
}


function isPastSlot(button) {
    const date = dateForDay(Number(button.dataset.dayIndex));
    date.setHours(Number(button.dataset.start), 0, 0, 0);

    return date.getTime() <= Date.now();
}


async function apiRequest(endpoint, { method = "GET", body } = {}) {
    const headers = {
        Accept: "application/json"
    };

    if (authToken) {
        headers.Authorization = `Bearer ${authToken}`;
    }

    if (body !== undefined) {
        headers["Content-Type"] = "application/json";
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method,
        headers,
        body: body === undefined ? undefined : JSON.stringify(body)
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        throw new Error(
            data.error || data.erro || "Não foi possível concluir a operação."
        );
    }

    return data;
}


function getAgendaContext() {
    try {
        const context = JSON.parse(
            sessionStorage.getItem(AGENDA_CONTEXT_KEY) || "null"
        );

        if (
            !context ||
            context.role !== "cliente" ||
            !context.serviceId
        ) {
            return null;
        }

        return context;
    } catch {
        return null;
    }
}


async function loadBookings() {
    authToken = sessionStorage.getItem("es_token");
    bookingContext = getAgendaContext();

    if (!authToken || !bookingContext) {
        agendaStatus.textContent =
            "Entre como cliente e escolha um serviço antes de agendar.";
        updateInterface();
        return;
    }

    agendaStatus.textContent = "Carregando seus agendamentos...";

    try {
        const [agendas, servicos] = await Promise.all([
            apiRequest("/agenda"),
            apiRequest("/servico")
        ]);

        agendaRecords = Array.isArray(agendas) ? agendas : [];

        const agendaPorId = new Map(
            agendaRecords.map(agenda => [String(agenda.id), agenda])
        );

        for (const servico of Array.isArray(servicos) ? servicos : []) {
            const agenda = agendaPorId.get(String(servico.id_agenda));
            const date = agenda?.horario ? new Date(agenda.horario) : null;

            if (!date || Number.isNaN(date.getTime())) {
                continue;
            }

            const dayIndex = date.getDay() - 1;
            const hourIndex = date.getHours() - 6;

            if (
                dayIndex >= 0 && dayIndex < days.length &&
                hourIndex >= 0 && hourIndex < hours.length
            ) {
                const key = slotKey(dayIndex, hourIndex);
                bookedSlots.add(key);
                bookingIds.set(key, servico.id);
            }
        }

        agendaStatus.textContent = "";
    } catch (error) {
        agendaStatus.textContent =
            `Não foi possível carregar os agendamentos: ${error.message}`;
    }

    updateInterface();
}


function createCell(className, text, row, col) {

    const element = document.createElement("div");

    element.className = className;

    if (text) {

        element.textContent = text;

    }

    element.style.gridRow = String(row);

    element.style.gridColumn = String(col);

    return element;

}


// ==========================================
// 6. CRIAÇÃO DA GRADE
// ==========================================

function createSchedule() {

    board.replaceChildren();

    slotButtons.clear();


    // CÉLULA VAZIA DO CANTO SUPERIOR ESQUERDO

    board.appendChild(
        createCell("corner-cell", "", 1, 1)
    );


    // CABEÇALHOS DOS DIAS

    days.forEach((day, dayIndex) => {

        const heading = createCell(
            "day-heading",
            "",
            1,
            dayIndex + 2
        );

        const dayLabel = document.createElement("span");
        dayLabel.textContent = day;

        const dateLabel = document.createElement("span");
        dateLabel.className = "day-date";
        dateLabel.textContent = formatDate(dateForDay(dayIndex));

        heading.append(dayLabel, dateLabel);

        heading.setAttribute(
            "role",
            "columnheader"
        );

        board.appendChild(heading);

    });


    // LINHAS DE HORÁRIOS

    hours.forEach((hour, hourIndex) => {

        const row = hourIndex + 2;


        // ETIQUETA DO HORÁRIO

        const label = document.createElement("div");

        label.className = "time-heading";

        label.style.gridRow = String(row);

        label.style.gridColumn = "1";

        label.setAttribute("role", "rowheader");


        const start = document.createElement("span");

        start.textContent = formatHour(hour.start);


        const end = document.createElement("span");

        end.textContent = `até ${formatHour(hour.end)}`;


        label.append(start, end);

        board.appendChild(label);


        // CÉLULAS DOS DIAS

        days.forEach((day, dayIndex) => {

            const key = slotKey(dayIndex, hourIndex);

            const button = document.createElement("button");

            button.type = "button";

            button.className = "slot";


            button.style.gridRow = String(row);

            button.style.gridColumn = String(dayIndex + 2);


            // Informações associadas à célula.

            button.dataset.slotKey = key;

            button.dataset.day = day;
            button.dataset.dayIndex = String(dayIndex);
            button.dataset.hourIndex = String(hourIndex);

            button.dataset.start = String(hour.start);

            button.dataset.end = String(hour.end);


            button.setAttribute("role", "gridcell");

            button.setAttribute("aria-pressed", "false");

            button.setAttribute(
                "aria-label",
                `${day}, ${formatHour(hour.start)} até ${formatHour(hour.end)}, disponível`
            );


            button.title =
                `${day} — ${formatHour(hour.start)} até ${formatHour(hour.end)}`;


            // CLIQUE: seleciona ou desmarca o horário.

            button.addEventListener("click", () => {

                toggleSlot(key);

            });


            // Evita o menu de contexto do botão direito.

            button.addEventListener("contextmenu", event => {

                event.preventDefault();

            });


            slotButtons.set(key, button);

            board.appendChild(button);

        });

    });


    updateInterface();

}


// ==========================================
// 7. SELEÇÃO DOS HORÁRIOS
// ==========================================

function toggleSlot(key) {

    if (!bookingContext || !authToken) {

        return;

    }

    // Impede selecionar horários já confirmados.

    if (bookedSlots.has(key)) {

        return;

    }


    // Caso a célula já esteja selecionada,
    // remove a seleção.

    if (selectedSlots.has(key)) {

        selectedSlots.delete(key);

    }

    // Caso contrário, adiciona a seleção.

    else {

        selectedSlots.add(key);

    }


    updateInterface();

}


// ==========================================
// 8. ATUALIZAÇÃO VISUAL DA AGENDA
// ==========================================

function updateInterface() {

    for (const [key, button] of slotButtons.entries()) {

        const isSelected = selectedSlots.has(key);

        const isBooked = bookedSlots.has(key);
        const isExpired = isPastSlot(button);


        // Atualiza o estado visual da célula.

        button.classList.toggle(
            "is-selected",
            isSelected && !isBooked
        );

        button.classList.toggle(
            "is-booked",
            isBooked
        );


        button.setAttribute(
            "aria-pressed",
            String(isSelected)
        );


        // ==================================
        // HORÁRIO JÁ AGENDADO
        // ==================================

        if (isBooked) {

            button.disabled = true;

            button.innerHTML =
                '<span class="booked-label">Agendado!</span>';


            button.setAttribute(
                "aria-label",
                `${button.dataset.day}, ${formatHour(Number(button.dataset.start))} até ${formatHour(Number(button.dataset.end))}, agendado`
            );


            button.title = "Este horário já foi agendado";

        }


        // ==================================
        // HORÁRIO DISPONÍVEL
        // ==================================

        else {

            button.disabled = isExpired || !bookingContext || !authToken;

            button.textContent = "";


            const status = isSelected
                ? "selecionado"
                : isExpired
                    ? "horário passado"
                    : "disponível";


            button.setAttribute(
                "aria-label",
                `${button.dataset.day}, ${formatHour(Number(button.dataset.start))} até ${formatHour(Number(button.dataset.end))}, ${status}`
            );


            button.title =
                `${button.dataset.day} — ${formatHour(Number(button.dataset.start))} até ${formatHour(Number(button.dataset.end))}`;

        }

    }


    // ======================================
    // ATUALIZAÇÃO DOS BOTÕES
    // ======================================

    const hasSelection = selectedSlots.size > 0;

    const hasBookings = bookedSlots.size > 0;


    // CONFIRMAR:
    // Só fica ativo quando existe seleção.

    confirmButton.disabled = !hasSelection || !bookingContext || !authToken || isSaving;


    // CANCELAR:
    // Fica ativo quando há seleções temporárias
    // ou horários já confirmados.

    cancelButton.disabled =
        (!hasSelection && !hasBookings) || isSaving;


    confirmButton.setAttribute(
        "aria-disabled",
        String(confirmButton.disabled)
    );


    cancelButton.setAttribute(
        "aria-disabled",
        String(cancelButton.disabled)
    );

}


// ==========================================
// 9. ABRIR POP-UPS
// ==========================================

function openDialog(dialog) {

    if (typeof dialog.showModal === "function") {

        if (!dialog.open) {

            dialog.showModal();

        }

    }

    else {

        console.error(
            "Este navegador não oferece suporte a janelas modais HTML."
        );

    }

}


// ==========================================
// 10. TUTORIAL INICIAL
// ==========================================

// O tutorial aparece sempre que a página é carregada.

openDialog(tutorialDialog);


// Impede fechar o tutorial pressionando ESC.
// O usuário deverá clicar em ENTENDIDO.

tutorialDialog.addEventListener("cancel", event => {

    event.preventDefault();

});


// Botão ENTENDIDO.

tutorialButton.addEventListener("click", () => {

    tutorialDialog.close();

});


// ==========================================
// 11. POP-UP DE SUCESSO
// ==========================================

function showSuccess(message) {

    resultDialogMessage.textContent = message;

    openDialog(resultDialog);

}


// Botão ENTENDIDO do pop-up de sucesso.

resultDialogClose.addEventListener("click", () => {

    resultDialog.close();

});


// ==========================================
// 12. CONFIRMAR AGENDAMENTO
// ==========================================

confirmButton.addEventListener("click", async () => {

    // Não executa nada caso nenhuma célula esteja selecionada.

    if (selectedSlots.size === 0) {

        return;

    }


    const selectedKeys = [...selectedSlots];
    let confirmedCount = 0;
    let failureMessage = "";

    isSaving = true;
    agendaStatus.textContent = "Enviando agendamento...";
    updateInterface();

    for (const key of selectedKeys) {
        const button = slotButtons.get(key);
        const date = dateForDay(Number(button.dataset.dayIndex));
        date.setHours(Number(button.dataset.start), 0, 0, 0);

        if (date.getTime() <= Date.now()) {
            failureMessage = "Um dos horários selecionados já passou.";
            break;
        }

        try {
            const local = bookingLocation.value.trim();

            if (!local) {
                throw new Error("Informe o local de atendimento.");
            }

            let agenda = agendaRecords.find(record =>
                new Date(record.horario).getTime() === date.getTime() &&
                record.local === local
            );

            if (!agenda) {
                try {
                    agenda = await apiRequest("/agenda", {
                        method: "POST",
                        body: {
                            horario: date.toISOString(),
                            local
                        }
                    });
                } catch (error) {
                    if (!/já|outra instância|existe/i.test(error.message)) {
                        throw error;
                    }

                    agendaRecords = await apiRequest("/agenda");
                    agenda = agendaRecords.find(record =>
                        new Date(record.horario).getTime() === date.getTime() &&
                        record.local === local
                    );

                    if (!agenda) {
                        throw error;
                    }
                }

                agendaRecords.push(agenda);
            }

            const servico = await apiRequest("/servico", {
                method: "POST",
                body: {
                    id_prestador: String(bookingContext.serviceId),
                    id_agenda: Number(agenda.id),
                    descricao: bookingContext.serviceName || ""
                }
            });

            bookedSlots.add(key);
            bookingIds.set(key, servico.id);
            selectedSlots.delete(key);
            confirmedCount += 1;
        } catch (error) {
            failureMessage = error.message;
            break;
        }
    }

    isSaving = false;
    agendaStatus.textContent = failureMessage
        ? `Não foi possível concluir todos os horários: ${failureMessage}`
        : "";
    updateInterface();

    if (confirmedCount > 0) {
        const message = confirmedCount === 1
            ? "Seu horário foi agendado com sucesso!"
            : `Seus ${confirmedCount} horários foram agendados com sucesso!`;

        showSuccess(message);
    }

});


// ==========================================
// 13. BOTÃO CANCELAR AGENDAMENTO
// ==========================================

cancelButton.addEventListener("click", () => {


    // CASO 1:
    // EXISTEM HORÁRIOS JÁ CONFIRMADOS.

    if (bookedSlots.size > 0) {

        const count = bookedSlots.size;


        // Monta a mensagem dinamicamente.

        const timeDescription = count === 1

            ? "1 horário agendado"

            : `${count} horários agendados`;


        cancelDialogMessage.textContent =

            `Você tem certeza que deseja cancelar todos os ${timeDescription}?`;


        // Abre a janela de confirmação.

        openDialog(cancelDialog);

        return;

    }


    // CASO 2:
    // EXISTEM SOMENTE SELEÇÕES TEMPORÁRIAS.

    if (selectedSlots.size > 0) {

        // Remove todas as seleções.

        selectedSlots.clear();


        // Atualiza os botões e a agenda.

        updateInterface();

    }

});


// ==========================================
// 14. BOTÃO VOLTAR DO POP-UP
// ==========================================

// Fecha o pop-up sem modificar os agendamentos.

cancelDialogBack.addEventListener("click", () => {

    cancelDialog.close();

});


// ==========================================
// 15. CONFIRMAR CANCELAMENTO
// ==========================================

async function cancelAllBookings() {

    selectedSlots.clear();

    const failures = [];

    for (const [key, serviceId] of bookingIds.entries()) {
        try {
            await apiRequest(`/servico/${encodeURIComponent(serviceId)}`, {
                method: "DELETE"
            });

            bookingIds.delete(key);
            bookedSlots.delete(key);
        } catch (error) {
            failures.push(error.message);
        }
    }


    // Atualiza a aparência da agenda.

    updateInterface();


    // Fecha a janela de confirmação.

    cancelDialog.close();

    agendaStatus.textContent = failures.length
        ? `Alguns agendamentos não foram cancelados: ${failures[0]}`
        : "Agendamentos cancelados.";

    updateInterface();

}


// ==========================================
// 16. BOTÃO CANCELAR DO POP-UP
// ==========================================

cancelDialogConfirm.addEventListener("click", async () => {

    cancelDialogConfirm.disabled = true;

    await cancelAllBookings();

    cancelDialogConfirm.disabled = false;

});


// Pressionar ESC ou fechar a janela pelo navegador
// não altera os agendamentos.
// O comportamento é equivalente ao botão VOLTAR.


// ==========================================
// 17. INICIALIZAÇÃO
// ==========================================

// Cria a agenda assim que o JavaScript é executado.

createSchedule();
loadBookings();
