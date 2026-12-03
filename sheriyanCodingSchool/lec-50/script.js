addEventListener("mousemove", (e) => {
  console.log("mouse is moving:", e.clientX, e.clientY);
  document.body.style.setProperty("--x", e.clientX + "px");
  document.body.style.setProperty("--y", e.clientY + "px");
});
