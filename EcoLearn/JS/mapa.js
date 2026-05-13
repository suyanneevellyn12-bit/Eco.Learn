// Inicializa o mapa (centro do Brasil)
var map = L.map('map').setView([-14.235, -51.9253], 4);

// Camada do mapa
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap'
}).addTo(map);

// Ícone de reciclagem (mais adequado 🌱♻️)
var reciclagemIcon = L.icon({
    iconUrl: 'https://th.bing.com/th/id/OIP.QqwOGAcTGThBgaOxwe98RwHaHQ?w=179&h=180&c=7&r=0&o=7&pid=1.7&rm=3',
    iconSize: [35, 35]
});

// Lista de pontos de reciclagem (simulados)
var pontos = [
    {nome: "São Paulo", coords: [-23.5505, -46.6333], tipo: "Reciclagem geral"},
    {nome: "Rio de Janeiro", coords: [-22.9068, -43.1729], tipo: "Coleta seletiva"},
    {nome: "Brasília", coords: [-15.7942, -47.8822], tipo: "Eletrônicos"},
    {nome: "Belo Horizonte", coords: [-19.9167, -43.9345], tipo: "Reciclagem geral"},
    {nome: "Curitiba", coords: [-25.4284, -49.2733], tipo: "Coleta seletiva"},
    {nome: "Porto Alegre", coords: [-30.0346, -51.2177], tipo: "Reciclagem geral"},
    {nome: "Salvador", coords: [-12.9777, -38.5016], tipo: "Eletrônicos"},
    {nome: "Fortaleza", coords: [-3.7319, -38.5267], tipo: "Coleta seletiva"},
    {nome: "Manaus", coords: [-3.1190, -60.0217], tipo: "Reciclagem geral"},
    {nome: "Recife", coords: [-8.0476, -34.8770], tipo: "Eletrônicos"}
];

// Adiciona todos os pontos no mapa
pontos.forEach(function(ponto) {
    L.marker(ponto.coords, {icon: reciclagemIcon})
      .addTo(map)
      .bindPopup(`<b>${ponto.nome}</b><br>${ponto.tipo}`);
});