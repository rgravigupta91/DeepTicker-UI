<!DOCTYPE html>
<html lang="en">
<head>
  <title>Stock Prediction</title>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="stylesheet" href="https://maxcdn.bootstrapcdn.com/bootstrap/4.4.1/css/bootstrap.min.css">
  <script src="https://ajax.googleapis.com/ajax/libs/jquery/3.5.1/jquery.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/popper.js/1.16.0/umd/popper.min.js"></script>
  <script src="https://maxcdn.bootstrapcdn.com/bootstrap/4.4.1/js/bootstrap.min.js"></script>
  <script src="./js/action.js"> </script>

  <style>
    .card-custom {
      background-color: #343a40;
      color: white;
      border: 1px solid #555;
      transition: 0.3s;
    }

    .card-custom:hover {
      box-shadow: 0 8px 20px rgba(0,0,0,0.5);
    }

    .prediction-up {
      color: #28a745;
      font-weight: bold;
      font-size: 20px;
    }

    .prediction-down {
      color: #dc3545;
      font-weight: bold;
      font-size: 20px;
    }
  </style>
</head>

<body class="bg-dark text-white">

<!-- Navbar -->
<nav class="navbar navbar-expand-sm navbar-dark bg-dark border-bottom">
  <a class="navbar-brand" href="index.html">My Assistant</a>
</nav>

<div class="container mt-5">

  <div class="row justify-content-center">
    <div class="col-md-6">

      <div class="card card-custom">
        <div class="card-header text-center">
          📊 Stock Prediction
        </div>

        <div class="card-body">

          <!-- Dropdown -->
          <div class="form-group">
            <label>Select Stock</label>
            <!-- Dropdown -->
    <select id="stockDropdown">
        <option value="">Loading...</option>
    </select>
          </div>

          <button id="btnPrediction" class="btn btn-success btn-block">
            Get Prediction
          </button>
          <button id="btnUpdate" class="btn btn-success btn-block">
            Update Stock Data
          </button>

        </div>

        <div class="card-footer text-center">
          <div id="result" style="margin-top:15px; font-weight:bold;"></div>
        </div>

      </div>

    </div>
  </div>

</div>
<!-- Prediction Logic 
<script>
function predictStock() {

  var stock = document.getElementById("stockSelect").value;
  var resultDiv = document.getElementById("predictionResult");

  if (stock === "") {
    resultDiv.innerHTML = "Please select a stock.";
    return;
  }

  // Dummy prediction logic
  var random = Math.random();

  if (random > 0.5) {
    resultDiv.innerHTML = stock + " is likely to go <span class='prediction-up'>UP 📈</span> tomorrow.";
  } else {
    resultDiv.innerHTML = stock + " may go <span class='prediction-down'>DOWN 📉</span> tomorrow.";
  }
}
</script> -->

</body>
</html>