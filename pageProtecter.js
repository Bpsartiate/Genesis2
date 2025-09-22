 $(function(){
    const token = localStorage.getItem('authToken');
    if(!token){
      alert('Veuillez vous connecter');
  window.location.href = '/genesis/public/pages/login_reg/login.php';
      return;
    }

    // Décoder token base64 payload (attention pas sécurisé, juste pour affichage)
    const payload = JSON.parse(atob(token.split('.')[1]));
    const userInfo = `ID utilisateur: ${payload.id}  |  Email: ${payload.email}`;
    $('#user-info').text(userInfo);

    $('#logout-btn').on('click', function(){
      localStorage.removeItem('authToken');
      window.location.href = '/genesis/public/pages/login_reg/login.php';
    });
  });