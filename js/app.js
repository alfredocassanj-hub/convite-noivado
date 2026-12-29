// ===== CONFIGURAÇÃO DO CONVITE =====
var HORA = "18:00";
// Quando tiveres as coordenadas exactas do local, coloca-as aqui: "-8.90000,13.20000".
var COORDENADAS = "";
// Formato: "CODIGO": ["Nome do convidado", número de lugares]
var CONVIDADOS = {
  "K7M2Q": ["Nádia kassogo", 1],
  "P4X9D": ["Sónia Tavares", 1],
  "R8T3H": ["Silva Dembo", 1],
  "W2N6C": ["Nádia Dembo", 1],
  "F9B4J": ["Madalena Franco", 1],
  "H5V7K": ["Victor Bizerra", 1],
  "D3Q8M": ["Daniel Kitsuaka", 1],
  "T6Y2P": ["Eliane Kalombo", 1],
  "J4C9R": ["Alexandre Kalombo", 1],
  "M7X5A": ["Roque Munhogo", 1],
  "B2H8W": ["Raul Viagem", 1],
  "N9D3F": ["Emanuel", 1],
  "V5K6T": ["Manuel Patrocínio", 1],
  "C8M4Y": ["Arnaldo Nsiona", 1],
  "Q3F7B": ["Josimar Kibuco", 1],
  "X6P2N": ["Ana Branda", 1],
  "Z4R9D": ["Fineza Sozinho", 1]
};

function byId(id){ return document.getElementById(id); }

function calendarLink(hour){
  var start = "20270109T" + hour + "0000";
  var end = "20270109T" + hour + "3000";
  var params = new URLSearchParams({
    action:"TEMPLATE",
    text:"Noivado de Alfredo e Eunice",
    dates:start + "/" + end,
    details:"Celebração do noivado de Alfredo Cassanje e Eunice Paquete.",
    location:"Patriota, Bairro Benvindo 2, Luanda",
    ctz:"Africa/Luanda"
  });
  return "https://calendar.google.com/calendar/render?" + params.toString();
}

function mostrarConvite(){
  var codigo = window.location.hash.slice(1).toUpperCase();
  var convidado = CONVIDADOS[codigo];
  byId("nome").textContent = convidado ? convidado[0] : "Convite não reconhecido";
  byId("lugares").textContent = convidado
    ? (convidado[1] === 1 ? "1 lugar reservado" : convidado[1] + " lugares reservados")
    : "";
  byId("entrada").hidden = !convidado;
  byId("erro").hidden = !!convidado;
  byId("qr").textContent = "";
  byId("qr").hidden = !convidado;
  if (convidado){
    byId("codigo").textContent = codigo;
    if (window.QRCode){
      new QRCode(byId("qr"), {text:codigo, width:140, height:140});
    } else {
      byId("qr").textContent = "Não foi possível carregar o QR Code. Verifique a ligação à internet.";
    }
  }
}

byId("hora").textContent = HORA.slice(0,2) + "h" + HORA.slice(3,5);
byId("mapa").href = "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(COORDENADAS || "Patriota, Bairro Benvindo 2, Luanda");
byId("lembrete").href = calendarLink("07");
byId("l10").href = calendarLink("10");
byId("l12").href = calendarLink("12");
window.addEventListener("hashchange", mostrarConvite);
mostrarConvite();
