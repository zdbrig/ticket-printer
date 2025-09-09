
import csv
import random
from datetime import date, timedelta

# Please install the num2words library by running: pip install num2words
try:
    from num2words import num2words
except ImportError:
    print("Error: The 'num2words' library is not installed.")
    print("Please install it by running: pip install num2words")
    exit()

COMPANIES = ["Alpha Inc.", "Beta Corp.", "Gamma LLC", "Delta Co."]
TICKETS_PER_PAGE = 10

with open('tickets.csv', 'w', newline='') as csvfile:
    writer = csv.writer(csvfile)
    writer.writerow(['company_name', 'date', 'price', 'expiry_date', 'price_in_letters', 'ticket_number', 'page_number'])

    for i in range(10000):
        company_name = random.choice(COMPANIES)
        today = date.today()
        ticket_date = today - timedelta(days=random.randint(0, 365))
        price = round(random.uniform(10, 500), 2)
        expiry_date = today + timedelta(days=random.randint(30, 365))
        price_integer_part = int(price)
        price_in_letters = num2words(price_integer_part, lang='fr')
        ticket_number = ''.join([str(random.randint(0, 9)) for _ in range(26)])
        page_number = (i // TICKETS_PER_PAGE) + 1

        writer.writerow([company_name, ticket_date, price, expiry_date, price_in_letters, ticket_number, page_number])

print("Generated 10000 tickets in tickets.csv")
