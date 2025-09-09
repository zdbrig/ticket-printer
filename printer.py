import csv
import time
from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas
from reportlab.lib.units import mm
from reportlab.graphics.barcode import code128

# Create canvas with A4 format
page_width, page_height = A4

rows = 4
cols = 2
cell_width = page_width / cols
cell_height = page_height / rows

tickets = []

# Read CSV file
with open('tickets.csv', 'r') as csvfile:
    reader = csv.DictReader(csvfile)
    for row in reader:
        tickets.append(row)

print("PDF Generation for 100 pages")
start_time = time.time()

c = canvas.Canvas("tickets.pdf", pagesize=A4)
ticket_index = 0
max_tickets = 10000  # 100 pages * 8 tickets per page

while ticket_index < len(tickets) and ticket_index < max_tickets:
    if ticket_index > 0 and ticket_index % 8 == 0:
        c.showPage()
    
    i = (ticket_index % 8) // cols
    j = (ticket_index % 8) % cols
    
    ticket = tickets[ticket_index]
    x = j * cell_width + 5 * mm  # 5mm margin
    y = page_height - (i * cell_height + 10 * mm)  # 10mm margin (inverted Y axis)
    
    c.drawString(x, y, f"Company: {ticket['company_name']}")
    c.drawString(x, y - 10 * mm, f"Date: {ticket['date']}")
    c.drawString(x, y - 20 * mm, f"Price: {ticket['price']}")
    c.drawString(x, y - 30 * mm, f"Expires: {ticket['expiry_date']}")
    c.drawString(x, y - 40 * mm, f"Ticket #: {ticket['ticket_number']}")
    c.drawString(x, y - 50 * mm, f"Page: {ticket['page_number']}")
    
    # Generate barcode
    try:
        barcode = code128.Code128(ticket['ticket_number'], humanReadable=True)
        barcode.drawOn(c, x, y - 70 * mm)
    except Exception as err:
        print(err)
    
    ticket_index += 1

c.save()
print("Generated tickets.pdf (100 pages)")
end_time = time.time()
print(f"PDF Generation for 100 pages: {end_time - start_time:.3f}s")