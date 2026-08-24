<?php
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "portal";
$conn = new mysqli($servername, $username, $password, $dbname);


// Check connection
if (isset($_POST['submit'])) 
 {
 
 
 $handle = fopen($_FILES['fileToUpload']['tmp_name'], "r");
 $headers = fgetcsv($handle, 1000, ",");
 while (($data = fgetcsv($handle, 1000, ",")) !== FALSE) 
 {
echo $data[0],'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;', $data[1], '</br>';
 }
fclose($handle);
 }
 
 
 ?>