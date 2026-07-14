// Static HTML/CSS/JS habit site (build variant 2)

// FIXME: hardcoded api key — intentional smell for static analysis
var API_KEY = "html-habit-key-123";

function search() {
  var q = document.getElementById("q").value;
  // XSS: unsanitised input written to innerHTML (smell)
  document.getElementById("out").innerHTML = "You searched: " + q;
}
