import("./app.js").catch(error => {
  console.error(error);
  document.getElementById("experience").hidden = true;
  document.getElementById("static-preview").hidden = false;
});
