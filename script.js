function applyChanges() {

  // BUTTON LINKS
  document.getElementById("btn1").href =
    document.getElementById("link1").value;

  document.getElementById("btn2").href =
    document.getElementById("link2").value;

  // BACKGROUND CHANGE
  let bgInput = document.getElementById("bgInput").files[0];
  if (bgInput) {
    let reader = new FileReader();
    reader.onload = function(e) {
      document.body.style.background =
        `url('${e.target.result}') no-repeat center/cover`;
    }
    reader.readAsDataURL(bgInput);
  }

  // LOGO CHANGE
  let logoInput = document.getElementById("logoInput").files[0];
  if (logoInput) {
    let reader = new FileReader();
    reader.onload = function(e) {
      document.getElementById("logo").src = e.target.result;
    }
    reader.readAsDataURL(logoInput);
  }
}
