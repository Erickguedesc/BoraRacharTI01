// Função para inicializar a biblioteca Google Charts
google.charts.load('current', { 'packages': ['corechart'] });
google.charts.setOnLoadCallback(initializePage);

function initializePage() {
  updateChartData();
  updateChart();
  renderTable(purchases);
}
var purchases = [
  {
    "id": 1,
    "nomeCliente": "João",
    "itensPedidos": "Pizza, Refrigerante",
    "total": "R$ 35.00",
    "dataCompra": "25-10-2023"
  },
  {
    "id": 2,
    "nomeCliente": "Maria",
    "itensPedidos": "Lasanha, Suco de Laranja",
    "total": "R$ 28.50",
    "dataCompra": "26-10-2023"
  },
  {
    "id": 3,
    "nomeCliente": "Pedro",
    "itensPedidos": "Hambúrguer, Batata Frita",
    "total": "R$ 20.00",
    "dataCompra": "27-10-2023"
  },
  {
    "id": 4,
    "nomeCliente": "Ana",
    "itensPedidos": "Salada, Água",
    "total": "R$ 15.00",
    "dataCompra": "28-10-2023"
  },
  {
    "id": 5,
    "nomeCliente": "Carlos",
    "itensPedidos": "Sushi, Chá Gelado",
    "total": "R$ 42.00",
    "dataCompra": "29-10-2023"
  }
];

var participantsData = {};

function addPurchase() {
  var id = document.getElementById('id').value;
  var nomeCliente = document.getElementById('nomeCliente').value;
  var itensPedidos = document.getElementById('itensPedidos').value;
  var total = document.getElementById('total').value;
  var dataCompra = document.getElementById('dataCompra').value;

  if (id && nomeCliente && itensPedidos && total && dataCompra) {
    var purchase = {
      "id": id,
      "nomeCliente": nomeCliente,
      "itensPedidos": itensPedidos,
      "total": total,
      "dataCompra": dataCompra
    };

    purchases.push(purchase);
    updateChartData();
    renderTable(purchases);
    clearForm();
  } else {
    alert("Por favor, preencha todos os campos!");
  }
}

function clearForm() {
  document.getElementById('id').value = '';
  document.getElementById('nomeCliente').value = '';
  document.getElementById('itensPedidos').value = '';
  document.getElementById('total').value = '';
  document.getElementById('dataCompra').value = '';
}

function renderTable(data) {
  var tableBody = document.getElementById('history-data');
  var tableContent = '';

  data.forEach(function (purchase) {
    tableContent += '<tr>';
    tableContent += '<td>' + purchase.id + '</td>';
    tableContent += '<td>' + purchase.nomeCliente + '</td>';
    tableContent += '<td>' + purchase.itensPedidos + '</td>';
    tableContent += '<td>' + purchase.total + '</td>';
    tableContent += '<td>' + purchase.dataCompra + '</td>';
    tableContent += '<td class="button-cell"><button onclick="editPurchase(' + purchase.id + ')">Editar</button> <button onclick="deletePurchase(' + purchase.id + ')">Excluir</button></td>';
    tableContent += '</tr>';
  });

  tableBody.innerHTML = tableContent;
}

function editPurchase(id) {
  var purchase = purchases.find(function (item) {
    return item.id == id;
  });

  if (purchase) {
    document.getElementById('id').value = purchase.id;
    document.getElementById('nomeCliente').value = purchase.nomeCliente;
    document.getElementById('itensPedidos').value = purchase.itensPedidos;
    document.getElementById('total').value = purchase.total;
    document.getElementById('dataCompra').value = purchase.dataCompra;
  }
}

function deletePurchase(id) {
  purchases = purchases.filter(function (item) {
    return item.id != id;
  });

  updateChartData();
  renderTable(purchases);
}

function updateChartData() {
  participantsData = {};

  purchases.forEach(function (purchase) {
    var participantes = purchase.nomeCliente.split(', ');
    var totalGasto = parseFloat(purchase.total.replace('R$ ', ''));

    participantes.forEach(function (participante) {
      if (!participantsData[participante]) {
        participantsData[participante] = 0;
      }
      participantsData[participante] += totalGasto;
    });
  });

  google.charts.setOnLoadCallback(updateChart);
}

function updateChart() {
  var chartData = [['Participante', 'Gastos']];

  for (var participante in participantsData) {
    chartData.push([participante, participantsData[participante]]);
  }

  var data = google.visualization.arrayToDataTable(chartData);

  var options = {
    title: 'Gastos por Participante'
  };

  var chart = new google.visualization.PieChart(document.getElementById('piechart'));

  chart.draw(data, options);
}

renderTable(purchases);
