// Fill displayed email here from query string or fixed for test
    const urlParams = new URLSearchParams(window.location.search);
    const emailVerified = urlParams.get('email') || 'h****m@gmail.com';
    $('#emailToVerify').text(emailVerified);

    // Handle OTP auto-tab focus
    $('.otp-input').on('input', function() {
      const $this = $(this);
      if ($this.val().length === 1) {
        $this.next('.otp-input').focus();
      }
    });

    // Focus and move between OTP inputs
    $('.otp-input').on('input', function(e) {
      const $this = $(this);
      const val = $this.val();
      if (val.length === 1) {
        $this.next('.otp-input').focus();
      }
      // If user pastes a code, fill all inputs
      if (val.length > 1) {
        const chars = val.replace(/\D/g, '').split('');
        $('.otp-input').each(function(i, el) {
          $(el).val(chars[i] || '');
        });
        $('.otp-input').last().focus();
      }
    });

    // Allow pasting the code in any field
    $('.otp-input').on('paste', function(e) {
      const paste = (e.originalEvent || e).clipboardData.getData('text');
      if (/^\d{6}$/.test(paste)) {
        $('.otp-input').each(function(i, el) {
          $(el).val(paste[i]);
        });
        $('.otp-input').last().focus();
        e.preventDefault();
      }
    });

    // Move with arrow keys
    $('.otp-input').on('keydown', function(e) {
      if (e.key === 'ArrowLeft') {
        $(this).prev('.otp-input').focus();
      } else if (e.key === 'ArrowRight') {
        $(this).next('.otp-input').focus();
      } else if (e.key === 'Backspace' && !$(this).val()) {
        $(this).prev('.otp-input').focus();
      }
    });

    $('#verifyBtn').on('click', function(e) {
      e.preventDefault();
      let otpCode = '';
      let allFilled = true;
      $('.otp-input').each(function() {
        const val = $(this).val();
        if (!val || val.length !== 1 || !/\d/.test(val)) allFilled = false;
        otpCode += val;
      });
      if (!allFilled || otpCode.length !== 6) {
        alert('Please enter the complete 6-digit code');
        return;
      }
      // Send OTP to backend for verification
      $.ajax({
        url: 'https://backend-geneis2.onrender.com/api/auth/authentifier',
        method: 'POST',
        contentType: 'application/json',
        data: JSON.stringify({ email: emailVerified, otp: otpCode }),
        success: function(response) {
          alert('Verification successful!');
          console.log('Token:', response.token);
          // Store token and redirect as needed
          localStorage.setItem('authToken', response.token);
          window.location.href = '../dashboard.php';
        },
        error: function(xhr) {
          alert(xhr.responseJSON?.message || 'Verification failed');
        }
      });
    });

    $('#resendCode').on('click', function(e) {
      e.preventDefault();
      $.ajax({
        url: 'https://backend-geneis2.onrender.com/api/auth/demander-otp',
        method: 'POST',
        contentType: 'application/json',
        data: JSON.stringify({ email: emailVerified }),
        success: function() {
          alert('A new OTP code has been sent.');
        },
        error: function() {
          alert('Failed to resend OTP code.');
        }
      });
    });
// ... pas de fermeture supplémentaire ici ...