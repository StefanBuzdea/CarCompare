import os
import pandas as pd
import mysql.connector
from get_data_info import get_data_info

pathToCSV = 'data_full.csv'


# connect to MySQL database (password is read from the DB_PASSWORD environment variable)
conn = mysql.connector.connect(
    host='localhost',
    port=3306,
    user=os.environ.get('DB_USERNAME', 'root'),
    password=os.environ['DB_PASSWORD'],
    database='carcompare_db'
)

# load CSV data into a DataFrame
data = pd.read_csv(pathToCSV)


# replaced NaN values with None, as MySQL interprets None as NULL
data = data.where(pd.notnull(data), None)

# insert each row into Car table
cursor = conn.cursor()

# info about data
# get_data_info(cursor)


for _, row in data.iterrows():
    sql = """
        INSERT INTO Car (
            brand, model, production_years, from_year, to_year, body_style, segment, title, description,
            engine_specs_title, cylinders, displacement, power, torque, fuel_system, fuel, fuel_capacity,
            top_speed, drive_type, gearbox, front, rear, tire_size, length, width, height, front_rear_track,
            wheelbase, cargo_volume, unladen_weight, highway, combined, acceleration, aerodynamics, city,
            ground_clearance, gross_weight_limit, brand_url, brand_logo_url, model_url, image_urls,
            image_file_names, dir_path, total_images
        ) VALUES (
            %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s,
            %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s
        )
    """
    values = tuple(row)  #converted row to a tuple to get each value separated
    cursor.execute(sql, values)

# commit and close the connection
conn.commit()
cursor.close()
conn.close()
