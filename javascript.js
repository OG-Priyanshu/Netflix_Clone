 const faqs = document.querySelectorAll(".faq-box");

  faqs.forEach(faq => {
    faq.querySelector(".question").addEventListener("click", () => {
      faq.classList.toggle("active");
    });
  });
