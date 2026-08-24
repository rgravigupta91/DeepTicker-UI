#!c:/Users/Ravi/AppData/Local/Programs/Python/Python36-32/python.exe

import os
import cgi, cgitb
from bs4 import BeautifulSoup
import requests
import pymysql;
import csv;
print("Content-Type: text/html")
conn = pymysql.connect(user="root", password="", database="market");
mycursor = conn.cursor();
cgitb.enable()

# print()
#print('start!')

form = cgi.FieldStorage()
filedata = form['fileToUpload']


# print(filedata.file)
if filedata.file: # field really is an upload
	data = (str(filedata.file.read()))
	with open(data,newline='') as csvfile:
	line_count = 0;
	delimiter = '/n';
	spamreader = csv.reader(data, delimiter=',')
	for row in spamreader:
		line_count += 1;
#		print(line_count);
		print(row,'<br/>');

	# print(data);

#	soup = BeautifulSoup(data, 'html.parser')
#	EmployeeId = soup.find(id='l0007002').string[24:34:]
#	print(" <br/> Employee Id : ",EmployeeId)
#	str1 = "select count(*) from employee where EID = '"+EmployeeId+"'";
#	mycursor.execute(str1);
#	results = mycursor.fetchone();
#	if results[0] == 0:
#		print("<br/>Employee Doesn't Exist")
#	print("<br/> Leave Balance : ",soup.find(id='l0018059').string)
#	print("<br/> Leave Added   : ",soup.find(id='l0019059').string)
#	print("<br/> Total Leave   : ",soup.find(id='l0025059').string)
	
	
	
	
	
