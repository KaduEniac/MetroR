// Formulário "Fale conosco".

// Contato: salva no navegador no mesmo formato da tabela Contato (ainda sem servidor).
$("send").onclick = () => {
  const c = {
      nome: $("cn").value.trim(),
      email: $("ce").value.trim(),
      assunto: $("ca").value,
      mensagem: $("cm").value.trim(),
      data_envio: new Date().toISOString(),
    },
    m = $("msg");
  if (!c.nome || !/^\S+@\S+\.\S+$/.test(c.email) || !c.assunto || !c.mensagem) {
    m.textContent = "Preencha todos os campos com um e-mail válido.";
    return;
  }
  try {
    const a = JSON.parse(localStorage.getItem("contatos") || "[]");
    a.push(c);
    localStorage.setItem("contatos", JSON.stringify(a));
  } catch (e) {}
  m.textContent =
    "Mensagem registrada. Obrigado! (Por enquanto ela fica salva só neste navegador.)";
  ["cn", "ce", "cm"].forEach((i) => ($(i).value = ""));
  $("ca").value = "";
};
