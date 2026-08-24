
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="https://maxcdn.bootstrapcdn.com/bootstrap/3.3.7/css/bootstrap.min.css">
  <script src="https://ajax.googleapis.com/ajax/libs/jquery/3.1.1/jquery.min.js"></script>
  <script src="https://maxcdn.bootstrapcdn.com/bootstrap/3.3.7/js/bootstrap.min.js"></script>
  <script>
	function Initialize()
	{
		//alert("Initialize called");
	}
  </script>
<Title>Market Analysis</title>
</head>
<body onLoad='Initialize()'>
<div class="container" style="background-color:#EEEEEE;margin-top:10px;height:800px">
<h2>Web Page Header</h2>
<div class="row" style="padding:0px">
<div class="col-md-9" style="background-color:#BBBBBB;margin-right:0px">a</div>
<div class="col-md-3" style="background-color:#888888;">b</div>
</div>
<div class="row" style="padding:0px">
<div class="col-md-9" style="background-color:#DDDDDD;margin-right:0px"></div>
<div class="col-md-3" style="background-color:#AAAAAA;">
	<a href="./CGI-Bin/FirstProgram.py"><font color=White>My First Program</font></a>
</div>
</div>

#C:/wamp64/www/market
<div class="row" style="padding:0px">
<div class="col-md-9" style="background-color:#DDDDDD;margin-right:0px"></div>
<div class="col-md-3" style="background-color:#AAAAAA;">
	<form action=".\CGI-Bin\FirstProgram.py" method="POST" enctype="multipart/form-data">
		Select Bhav Data (.csv) to upload:
		<input type="file" name="fileToUpload" id="fileToUpload">
		<input type="submit" value="Upload" name="submit">
	</form>
</div>
</div>



<div class="row" style="padding:0px">
<div class="col-md-9" style="background-color:#DDDDDD;margin-right:0px"></div>
<div class="col-md-3" style="background-color:#AAAAAA;">
	<form action="./CGI-Bin/UploadBhavData.php" method="POST" enctype="multipart/form-data">
		Select Bhav Data (.csv) to upload:
		<input type="file" name="fileToUpload" id="fileToUpload">
		<input type="submit" value="Upload" name="submit">
	</form>
</div>
</div>
</div>
</body>
</html>