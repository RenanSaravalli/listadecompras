const formNewList = document.querySelector('form');
const quickList = document.querySelector("#quickList");
const itemInput = document.querySelector("#item");
const itemLiExcluded = document.querySelector(".excluded");
const closeItemLiExcluded = document.querySelector("#close");

formNewList.addEventListener('submit', (event) => {
    event.preventDefault();
    const itemLi = document.createElement("li");
    itemLi.classList.add("card");

    const itemLiCheck = document.createElement("input");
    itemLiCheck.type = "checkbox";
    itemLiCheck.name = "buy-check";
    itemLiCheck.id = "buy-check";

    const itemLiText = document.createElement("p");
    const valueItemInput = itemInput.value;

    if (valueItemInput.trim() === "") {
        return alert('Preencha a compra')
    }

    itemLiText.textContent = valueItemInput;

    const itemLiTrash = document.createElement("img");
    itemLiTrash.classList.add("image-trash")
    itemLiTrash.src = "assets/images/icons/lixeira.svg";
    itemLiTrash.alt = "Icone de Lixeira";

    itemLi.append(itemLiCheck);
    itemLi.append(itemLiText);
    itemLi.append(itemLiTrash);

    quickList.append(itemLi)

    itemInput.value = ""

})

// Aplicando evento de remover compra 
quickList.addEventListener("click", function(event) {
    // Vamos verificar se é a imagem de remover que clicou
    if(event.target.classList.contains("image-trash")) {
        const item = event.target.closest(".card")
        item.remove()

        itemLiExcluded.classList.remove("isNotVisible")
        itemLiExcluded.classList.add("isVisible")

        setTimeout(function() {
            itemLiExcluded.classList.remove("isVisible")
            itemLiExcluded.classList.add("isNotVisible")
        },1700)
    }
})

closeItemLiExcluded.addEventListener("click", function() {
    itemLiExcluded.classList.remove("isVisible")
    itemLiExcluded.classList.add("isNotVisible")
})