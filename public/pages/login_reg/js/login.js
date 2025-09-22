$(function() {
    $('#request-otp-form').on('submit', function(e) {
      e.preventDefault();
      const email = $('#email').val().trim();
      if (!email) {
        alert('Veuillez saisir votre email');
        return;
      }
      $.ajax({
        url: 'https://backend-geneis2.onrender.com/api/auth/demander-otp',
        method: 'POST',
        contentType: 'application/json',
        data: JSON.stringify({ email }),
        success: function(res) {
          alert('code envoyé. Veuillez vérifier votre téléphone.');
          // Rediriger vers page authentification OTP
          window.location.href = 'auth.php?email=' + encodeURIComponent(email);
        },
        error: function(xhr) {
          alert('Erreur : ' + (xhr.responseJSON?.message || 'Erreur serveur'));
        }
      });
    });
  });