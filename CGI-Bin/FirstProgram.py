#!C:/Python/Python312/python
#import sys;
#import cgi;
#import pymysql;
#import cgitb;cgitb.enable()
#print("Content-Type: text/plain\n");
print("Content-type: text/plain", end="\r\n\r\n", flush=True);
print("My First Python Program");

a = """
conn = pymysql.connect(user="root", password="",database="Market");
mycursor = conn.cursor();
mycursor.execute("SELECT * FROM country")

myresult = mycursor.fetchall()

for x in myresult:
  print(x)
#cur = conn.cursor();
#cur.execute('SHOW DATABASES');
#print(cur.fetchall());
conn.close();
print("My First Python Program");"""