function toggleMode() {
  const html = document.documentElement
  html.classList.toggle("light")

  const img = document.querySelector("#profile img")

  if (html.classList.contains("light")) {
    img.setAttribute("src", "./assets/avatar-light.png")
    img.setAttribute(
      "alt",
      "Foto de uma cadela da raça Lhasa Apso chamada Chloe com a boca aberta usando óculo escuro",
    )
  } else {
    img.setAttribute("src", "./assets/avatar.png")
    img.setAttribute(
      "alt",
      "Foto de uma cadela da raça Lhasa Apso chamada Chloe com a boca aberta",
    )
  }
}
