$(function(){
    $('#register-form').on('submit', function(e){
      e.preventDefault();

      // Collect data
      const nom = $('#card-name').val().trim();
      const email = $('#card-email').val().trim();
      const telephone = $('#card-num').val().trim();
      const role = $('#card-role').val();
      const acceptTerms = $('#card-register-checkbox').is(':checked');

      // Basic validation
      if(!nom || !email || !telephone) {
        alert('Veuillez remplir tous les champs obligatoires.');
        return;
      }
      if(!acceptTerms){
        alert('Vous devez accepter les termes et la politique de confidentialité.');
        return;
      }

      // Send data via AJAX POST to backend
      $.ajax({
        url: 'https://backend-geneis2.onrender.com/api/auth/register',
        method: 'POST',
        contentType: 'application/json',
        data: JSON.stringify({ nom, email, telephone, role }),
        success: function(response){
          alert('Inscription réussie ! Vous pouvez maintenant vous connecter.');
          // Optionnel : rediriger vers la page login
          // window.location.href = '/login.html';
        },
        error: function(xhr){
          const message = xhr.responseJSON && xhr.responseJSON.message ? xhr.responseJSON.message : 'Erreur serveur';
          alert('Erreur lors de l\'inscription : ' + message);
        }
      });
    });
  });
