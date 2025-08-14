document.addEventListener('DOMContentLoaded', () => {
  console.log("Website Loaded");

  const btn = document.querySelector('.btn');
  if (btn) {
    btn.addEventListener('click', () => {
      alert('Thanks for joining PowerGym!');
    });
  }
});
