// app.js
// Aguarda o carregamento do DOM
document.addEventListener('DOMContentLoaded', function() {
  // Formulário de cadastro
  const formCadastro = document.getElementById('form-cadastro');
  
  if (formCadastro) {
    formCadastro.addEventListener('submit', async (evento) => {
      evento.preventDefault();

      const nome = evento.target.nome.value;
      const email = evento.target.email.value;
      const senha = evento.target.password.value;

      try {
        // Cria a conta
        const userCredential = await firebase.auth().createUserWithEmailAndPassword(email, senha);
        const user = userCredential.user;

        // Atualiza o nome no perfil
        await user.updateProfile({
          displayName: nome
        });

        alert("Conta criada com sucesso!");
        window.location.href = "index.html";
        
      } catch (error) {
        alert("Erro ao cadastrar: " + error.message);
        console.error(error);
      }
    });
  }

  // Formulário de login
  const formLogin = document.getElementById('form-login');
  
  if (formLogin) {
    formLogin.addEventListener('submit', async (evento) => {
      evento.preventDefault();

      const email = evento.target.email.value;
      const senha = evento.target.password.value;

      try {
        // Faz login
        await firebase.auth().signInWithEmailAndPassword(email, senha);
        
        // Redireciona para o dashboard
        window.location.href = "dashboard.html";
        
      } catch (error) {
        alert("Erro ao fazer login: " + error.message);
        console.error(error);
      }
    });
  }
});