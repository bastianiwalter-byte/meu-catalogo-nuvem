const supabaseUrl = "https://itgftdhmrtaerlnqtpew.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml0Z2Z0ZGhtcnRhZXJsbnF0cGV3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQyNzIzMjMsImV4cCI6MjA4OTg0ODMyM30.ecInC0v0TyKSZU6i4rDRVXFp6ojUJj2nISAu-y4omgc";
const banco = window.supabase.createClient(supabaseUrl, supabaseKey);

// ===== BLOQUEIO REVERSO: VERIFICA SE JÁ ESTÁ LOGADO AO CARREGAR A PÁGINA =====
async function verificarSessao() {
  const {
    data: { user },
  } = await banco.auth.getUser();

  if (user) {
    console.log("Usuário já logado:", user.email);
    window.location.href = "admin.html";
  }
}

// Executa a verificação assim que o script é carregado
verificarSessao();

// Alterna entre texto escondido e visível
function mostrarSenha() {
  let inputSenha = document.getElementById("password");
  let btnOlho = document.getElementById("btn-olho");

  if (inputSenha.type === "password") {
    inputSenha.type = "text";
    btnOlho.innerText = "🙈"; // Troca o emoji
  } else {
    inputSenha.type = "password";
    btnOlho.innerText = "👁️";
  }
}

// CORREÇÃO DO EVENT LISTENER:
// Adiciona o evento de tecla 'Enter' nos campos de e-mail e senha
const campos = [
  document.getElementById("email"),
  document.getElementById("password"),
];

campos.forEach((campo) => {
  if (campo) {
    campo.addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        fazerLogin();
      }
    });
  }
});

async function fazerLogin() {
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const email = emailInput.value;
  const password = passwordInput.value;
  const msg = document.getElementById("mensagem");
  const btn = document.getElementById("btn-entrar");

  // Validação básica antes de tentar logar
  if (!email || !password) {
    msg.innerText = "Por favor, preencha todos os campos.";
    msg.style.color = "red";
    return;
  }

  // Efeito de carregamento (Feedback visual)
  btn.innerText = "Verificando...";
  btn.disabled = true;

  // Comando que tenta logar no Supabase
  const { data, error } = await banco.auth.signInWithPassword({
    email: email,
    password: password,
  });

  if (error) {
    msg.innerText = "Acesso Negado: " + error.message;
    msg.style.color = "red";
    btn.innerText = "Entrar no Painel";
    btn.disabled = false; // Libera o botão novamente
  } else {
    msg.innerText = "Acesso concedido! Carregando painel...";
    msg.style.color = "green";
    setTimeout(() => {
      window.location.href = "admin.html";
    }, 1000);
  }
}
