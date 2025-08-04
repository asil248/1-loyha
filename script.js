const mahsulotlar = [
  { nom: "Shaurma", narx: "55 000 so'm", rasm: "https://imgpng.ru/d/shawarma_PNG42.png" },
  { nom: "Lavash", narx: "30 000 so'm", rasm: "https://img.favpng.com/14/15/3/wrap-burrito-shawarma-vegetarian-cuisine-lavash-png-favpng-DbtHd5GdL1hcbq7NYvZg8SZjX.jpg" },
  { nom: "Burger", narx: "28 000 so'm", rasm: "https://static.vecteezy.com/system/resources/previews/022/911/694/non_2x/cute-cartoon-burger-icon-free-png.png" },
  { nom: "Hot-dog", narx: "20 000 so'm", rasm: "https://images.rawpixel.com/image_png_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDI0LTA5L3Jhd3BpeGVsb2ZmaWNlMTFfdGhlX2Jlc3Rfc2hvdF9vZl9fY2xhc3NpY19ob3RfZG9nX3R2X2Fkc19zdHlsZV85MjUyMDMzNi1iNGI0LTQyMzMtYjQ0MC0yYTVkM2NlYjlhODkucG5n.png" },
  { nom: "Donar", narx: "35 000 so'm", rasm: "https://images.rawpixel.com/image_png_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDI0LTA3L2hpcHBvdW5pY29ybl9waG90b19vZl9hX3NpbXBsZV9mb29kX2Rpc2hfZG9uZXJfa2ViYWJfc2FuZHdpdGNoX180YjU4NGFiOC02MzZmLTQ5NzEtODMwYi1kZGExMzZmOWNjYmMucG5n.png" },
  { nom: "Pizza", narx: "45 000 so'm", rasm: "https://png.pngtree.com/png-vector/20241211/ourmid/pngtree-authentic-italian-pizza-with-cheese-and-fresh-vegetable-toppings-png-image_14714611.png" },
  { nom: "Chizburger", narx: "32 000 so'm", rasm: "https://w7.pngwing.com/pngs/807/720/png-transparent-hamburger-cheeseburger-fast-food-veggie-burger-ham-burger-food-recipe-cheeseburger.png" },
  { nom: "Kartoshka fri", narx: "15 000 so'm", rasm: "https://img.freepik.com/free-vector/3d-realistic-french-fries-red-paper-box-mayochup-condiment-bowl_1441-2192.jpg?semt=ais_hybrid&w=740" },
  { nom: "Pepsi 1.5L", narx: "12 000 so'm", rasm: "https://e7.pngegg.com/pngimages/571/647/png-clipart-pepsi-one-fizzy-drinks-cola-pepsi-wild-cherry-pepsi-pet-plastic-bottle-thumbnail.png" },
  { nom: "Sok", narx: "10 000 so'm", rasm: "https://w7.pngwing.com/pngs/28/781/png-transparent-glass-of-range-juice-orange-juice-apple-juice-orange-drink-fresh-juice-orange-health-shake-non-alcoholic-beverage-thumbnail.png" },
  { nom: "Shashlik", narx: "30 000 so'm", rasm: "https://imgpng.ru/d/shashlik_PNG7.png" },
  { nom: "Coca-Cola 1.5L", narx: "12 000 so'm", rasm: "https://i.pinimg.com/736x/75/91/b0/7591b0999a57bf8f958c33d4bfe1b0a0.jpg" },
  { nom: "Sushi", narx: "50 000 so'm", rasm: "https://pngimg.com/d/sushi_PNG98863.png" },
  { nom: "Lays", narx: "15 000 so'm", rasm: "https://i.pinimg.com/736x/d9/df/52/d9df52fc0b122fd6424113f631348c17.jpg" },
  { nom: "Palov", narx: "35 000 so'm", rasm: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Polu.jpg/1200px-Polu.jpg" },
  { nom: "Sho'rva", narx: "25 000 so'm", rasm: "https://i.ytimg.com/vi/DiDaX8N893k/hq720.jpg?sqp=-oaymwE7CK4FEIIDSFryq4qpAy0IARUAAAAAGAElAADIQj0AgKJD8AEB-AH-CYAC0AWKAgwIABABGGUgTChKMA8=&rs=AOn4CLAK_Ir6FqwEfhDZ2PXbLZfNVzRIPw" },
  { nom: "Fanta", narx: "12 000 so'm", rasm: "https://images.uzum.uz/ceimf7ol08kcldtp4ndg/original.jpg" },
  { nom: "Manti", narx: "10 000 so'm", rasm: "https://upload.wikimedia.org/wikipedia/commons/d/de/%D0%9A%D0%B0%D0%B7%D0%B0%D1%85%D1%81%D0%BA%D0%B8%D0%B5_%D0%BC%D0%B0%D0%BD%D1%82%D1%8B.jpg" },
  { nom: "Xonm", narx: "30 000 so'm", rasm: "https://i.ytimg.com/vi/aVdK5fnzpKg/hqdefault.jpg" },
  { nom: "Chuchvara", narx: "50 000 so'm", rasm: "https://images.gastronom.ru/RLEm6RZuU56XayHXB7v0WXlnd3aH15oHr-D8nAnL4zA/pr:recipe-cover-image/g:ce/rs:auto:0:0:0/L2Ntcy9hbGwtaW1hZ2VzL2FkYmQzNGIxLTk3ODgtNDEyNS05OGYyLWI0NWI4NDk2YjhlYy5qcGc.webp" },
  { nom: "Cheers", narx: "15 000 so'm", rasm: "https://dostavo4ka.uz/upload-file/2021/05/05/3447/8c460608-596d-47cb-af9d-50d02f1ae825.jpg" },
  { nom: "Qulupnay", narx: "45 000 so'm", rasm: "https://storage.kun.uz/source/1/USABPRpajy_d89HwNvIIaEPi9OdY5mc1.jpg" },
  { nom: "Somsa", narx: "7 000 so'm", rasm: "https://meros.uz/upload/2017/02/2e37d88566aba416e58b6d0979f3c8aa-large.jpg" },
  { nom: "Mango", narx: "20 000 so'm", rasm: "https://orchardfruit.com/cdn/shop/files/FullSizeRender_de12656e-1ad1-4a1c-b051-a112af726d4a.heic?v=1751051721" },
]

const productList = document.getElementById("productList")
const searchInput = document.getElementById("search")

function mahsulotlarniChiqar() {
  productList.innerHTML = ""
  const qidiruv = searchInput.value.toLowerCase()

  const natija = mahsulotlar.filter(m => m.nom.toLowerCase().includes(qidiruv))

  natija.forEach((m, index) => {
    const card = document.createElement("div")
    card.className = "card"
    card.innerHTML = `
      <img src="${m.rasm}" alt="${m.nom}">
      <h3>${index + 1}. ${m.nom}</h3>
      <p>${m.narx}</p>
      <button onclick="buyurtmaBer('${m.nom}')">Buyurtma berish</button>
    `
    productList.appendChild(card)
  })
}

function buyurtmaBer(nomi) {
  alert(`Siz ${nomi} buyurtma qildingiz!`)
  console.log(`Buyurtma: ${nomi}`)
}

searchInput.addEventListener("input", mahsulotlarniChiqar)
window.addEventListener("DOMContentLoaded", mahsulotlarniChiqar)
