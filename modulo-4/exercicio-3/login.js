function login() {
  const email = document.getElementById("email").value.trim();
  const senha = document.getElementById("senha").value.trim();

  if (email === "" || senha === "") {
    document.getElementById("return").textContent = "Preencha todos os campos!";
    return; // interrompe a função aqui
  }

  function randomUser() {
    const users = ["JuninDoGrau", "FlavinDoPneu", "Dudu", "GbzinCria", "Joaorlk", "PHdoGrau", "FpBarbeiro"];
    const resposta = Math.floor(Math.random() * users.length)

    document.getElementById("return").textContent = `Esta senha já pertence au usuário ` + users[resposta];
  }
  randomUser();
}