let toastContainer = null;

function createContainer() {
    if (!toastContainer) {
        toastContainer = document.createElement("div");
        toastContainer.style.position = "fixed";
        toastContainer.style.top = "20px";
        toastContainer.style.right = "20px";
        toastContainer.style.zIndex = "9999";
        document.body.appendChild(toastContainer);
    }
}

export function toast(message, type = "success") {
    createContainer();

    const el = document.createElement("div");

    el.innerText = message;

    el.style.padding = "10px 15px";
    el.style.marginBottom = "10px";
    el.style.borderRadius = "5px";
    el.style.color = "#fff";
    el.style.background =
        type === "success" ? "#28a745" :
        type === "error" ? "#dc3545" :
        "#333";

    toastContainer.appendChild(el);

    setTimeout(() => {
        el.remove();
    }, 3000);
}