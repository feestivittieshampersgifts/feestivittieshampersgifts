
const WHATSAPP = "2348109771274";

function openWhatsApp(message){
  const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

document.querySelectorAll("[data-whatsapp]").forEach(btn => {
  btn.addEventListener("click", () => {
    const item = btn.getAttribute("data-whatsapp");
    openWhatsApp(`Hello Feestivities Hampers & Gifts, I am interested in your ${item}. Please send me the available options and prices.`);
  });
});

const menu = document.querySelector(".menu");
const navlinks = document.querySelector(".navlinks");
if(menu){
  menu.addEventListener("click", () => {
    const open = navlinks.classList.toggle("open");
    menu.setAttribute("aria-expanded", String(open));
  });
}

document.querySelectorAll(".navlinks a").forEach(a => a.addEventListener("click", () => {
  navlinks?.classList.remove("open");
}));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    }
  });
},{threshold:.08});
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

const form = document.querySelector("#enquiry-form");
if(form){
  form.addEventListener("submit", e => {
    e.preventDefault();
    if(!form.reportValidity()) return;
    const data = new FormData(form);
    const msg =
`Hello Feestivities Hampers & Gifts,

I would like to make an enquiry.

Full Name: ${data.get("name")}
Phone Number: ${data.get("phone")}
Occasion: ${data.get("occasion")}
Preferred Hamper: ${data.get("hamper")}
Budget: ${data.get("budget") || "Not specified"}
Message: ${data.get("message") || "Please help me choose an option."}

Thank you.`;
    openWhatsApp(msg);
  });
}

document.querySelectorAll("[data-general-whatsapp]").forEach(btn => {
  btn.addEventListener("click", () => openWhatsApp(
    "Hello Feestivities Hampers & Gifts, I would like to place an order. Please help me choose a hamper."
  ));
});
