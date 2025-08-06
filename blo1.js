document.getElementById("feedbackForm").addEventListener("submit", function (e) {
      e.preventDefault();
      if (selectedRating === 0) {
          Swal.fire({
              icon: 'warning',
              title: 'Oops...',
              text: 'Please select a star rating before submitting!',
          });
          return;
      }
      Swal.fire({
          icon: 'success',
          title: 'Thank You! 🎉',
          text: 'Your feedback has been submitted successfully.',
          confirmButtonColor: '#19707F'
      });this.reset();
    });