
def get_data_info(cursor):
    # Get information about the columns in the Car table

    cursor.execute("SHOW COLUMNS FROM Car;")
    columns_info = cursor.fetchall()

    # Print type and length information for each attribute
    for column in columns_info:
        field = column[0]  # Column name
        col_type = column[1]  # Type of the column
        is_nullable = column[2]  # NULL or NOT NULL
        key = column[3]  # Key (e.g., PRI for primary key)
        default = column[4]  # Default value
        extra = column[5]  # Extra (e.g., auto_increment)

        # Check if it's a VARCHAR or CHAR type to extract length
        if 'varchar' in col_type.lower() or 'char' in col_type.lower():
            max_length = col_type.split('(')[1].split(')')[0]
            print(f"Column: {field}, Type: {col_type}, Max Length: {max_length}")
        else:
            print(f"Column: {field}, Type: {col_type}")