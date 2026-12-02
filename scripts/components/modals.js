export function initContactModal() {
    const modal = document.getElementById("contactModal");
    const openButton = document.getElementById("contactBtn");
    const closeButton = document.getElementById("contactCloseBtn");

    if (!modal || !openButton || modal.dataset.bound === "true") return;

    modal.dataset.bound = "true";

    openButton.addEventListener("click", () => {
        modal.showModal();
    });

    closeButton?.addEventListener("click", () => {
        modal.close();
    });

    modal.addEventListener("click", (event) => {
        if (event.target === modal) {
            modal.close();
        }
    });
}
