import mysql.connector

conn = mysql.connector.connect(
    host="localhost",
    port=3307,
    user="root",
    password="Nasri",
    database="Ey"
)

cursor = conn.cursor(dictionary=True)