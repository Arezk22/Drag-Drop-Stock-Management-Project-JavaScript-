let draggedItem = null;
let sourceBox = null;

document.addEventListener("dragstart", e => {
  if (e.target.tagName === "IMG") {
    draggedItem = e.target;
    sourceBox = draggedItem.closest(".box");
  }
});

document.querySelectorAll(".box").forEach(box => {
  box.addEventListener("dragover", e => e.preventDefault());

  box.addEventListener("drop", () => {
    if (!draggedItem) return;

    if (sourceBox.id === "right" && box.id === "left") {
      const item = draggedItem.parentElement;
      let stock = +item.dataset.stock;

      if (stock > 0) {
        const clone = document.createElement("div");
        clone.classList.add("item");

        const imgClone = draggedItem.cloneNode(true);
        imgClone.draggable = true;

        clone.appendChild(imgClone);
        box.appendChild(clone);

        stock--;
        item.dataset.stock = stock;
        item.querySelector(".count").textContent = stock;

        if (stock === 0) {
          item.style.display = "none";
          draggedItem.draggable = false;
        }
      }
    }

    else if (sourceBox.id === "left" && box.id === "right") {
      const srcItem = [...right.children].find(
        el => el.querySelector("img").src === draggedItem.src
      );

      if (srcItem) {
        let stock = +srcItem.dataset.stock + 1;
        srcItem.dataset.stock = stock;
        srcItem.querySelector(".count").textContent = stock;
        srcItem.style.display = "block";
        srcItem.querySelector("img").draggable = true;
      }

      draggedItem.parentElement.remove();
    }

    draggedItem = null;
    sourceBox = null;
  });
});
