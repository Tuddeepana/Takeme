import csv
import json
from pathlib import Path

root = Path(__file__).resolve().parent
source = root / 'pricing.json'

with source.open('r', encoding='utf-8') as f:
    data = json.load(f)

rows = []
for item in data:
    rows.append({
        'Destination': item['destination'],
        'Pickup': 'Thissamaharama',
        'Nano Alto': item['nano_alto'],
        'Wagon R': item['wagon_r'],
        'Prius Shuttle': item['prius_shuttle'],
        'KDH Flat Roof': item['kdh_flatroof'],
        'KDH High Roof': item['kdh_highroof'],
    })

csv_path = root / 'thissamaharama_to_other_locations_price_list.csv'
with csv_path.open('w', newline='', encoding='utf-8') as f:
    writer = csv.DictWriter(
        f,
        fieldnames=['Destination', 'Pickup', 'Nano Alto', 'Wagon R', 'Prius Shuttle', 'KDH Flat Roof', 'KDH High Roof']
    )
    writer.writeheader()
    writer.writerows(rows)

try:
    from openpyxl import Workbook
    wb = Workbook()
    ws = wb.active
    ws.title = 'Price List'
    ws.append(['Destination', 'Pickup', 'Nano Alto', 'Wagon R', 'Prius Shuttle', 'KDH Flat Roof', 'KDH High Roof'])
    for row in rows:
        ws.append([row['Destination'], row['Pickup'], row['Nano Alto'], row['Wagon R'], row['Prius Shuttle'], row['KDH Flat Roof'], row['KDH High Roof']])
    xlsx_path = root / 'thissamaharama_to_other_locations_price_list.xlsx'
    wb.save(xlsx_path)
    print(f'Created {csv_path.name} and {xlsx_path.name}')
except Exception as e:
    print(f'Created {csv_path.name}')
    print(f'Excel creation skipped: {e}')
