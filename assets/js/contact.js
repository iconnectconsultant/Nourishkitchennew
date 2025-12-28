/* Contact form (demo): creates a mailto link + friendly toast.
   Replace with Formspree / Google Forms / backend API later.
*/
(function(){
  const form = document.querySelector("[data-contact-form]");
  if(!form) return;

  form.addEventListener("submit", (e)=>{
    e.preventDefault();
    const name = form.querySelector("[name='name']").value.trim();
    const phone = form.querySelector("[name='phone']").value.trim();
    const msg = form.querySelector("[name='message']").value.trim();

    const subject = encodeURIComponent(`Enquiry — Nourish Kitchen (${name || "Customer"})`);
    const body = encodeURIComponent(
      `Hello Nourish Kitchen Team,\n\n`+
      `Name: ${name}\nPhone/WhatsApp: ${phone}\n\nMessage:\n${msg}\n\n— Sent from website`
    );

    // Replace email if client provides it
    const to = "nourishkitchen@example.com";
    const mailto = `mailto:${to}?subject=${subject}&body=${body}`;

    window.open(mailto, "_blank");
    if(window.NK?.toast) window.NK.toast("Opening email draft…");
    form.reset();
  });
})();
