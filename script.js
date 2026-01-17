
onload = () => {
    const c = setTimeout(() => {
      document.body.classList.remove("not-loaded");
      clearTimeout(c);
    }, 1000);

    // Add click event to arrow
    document.querySelector('.click-arrow').addEventListener('click', () => {
      window.location.href = 'gift.html';
    });
  };