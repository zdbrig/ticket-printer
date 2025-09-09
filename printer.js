
const { jsPDF } = require("jspdf");
const fs = require('fs');
const csv = require('csv-parser');

const doc = new jsPDF({ format: 'a4' });
const pageWidth = doc.internal.pageSize.getWidth();
const pageHeight = doc.internal.pageSize.getHeight();

const rows = 4;
const cols = 2;
const cellWidth = pageWidth / cols;
const cellHeight = pageHeight / rows;

const tickets = [];

fs.createReadStream('tickets.csv')
  .pipe(csv())
  .on('data', (data) => tickets.push(data))
  .on('end', () => {
    let ticketIndex = 0;

    while (ticketIndex < tickets.length) {
      if (ticketIndex > 0) {
        doc.addPage();
      }

      for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
          if (ticketIndex < tickets.length) {
            const ticket = tickets[ticketIndex];
            const x = j * cellWidth + 5; // 5mm margin
            const y = i * cellHeight + 10; // 10mm margin

            doc.text(`Company: ${ticket.company_name}`, x, y);
            doc.text(`Date: ${ticket.date}`, x, y + 10);
            doc.text(`Price: ${ticket.price}`, x, y + 20);
            doc.text(`Expires: ${ticket.expiry_date}`, x, y + 30);
            // doc.text(`Price (words): ${ticket.price_in_letters}`, x, y + 40);
            doc.text(`Ticket #: ${ticket.ticket_number}`, x, y + 50);
            doc.text(`Page: ${ticket.page_number}`, x, y + 60);

            ticketIndex++;
          }
        }
      }
    }

    doc.save("tickets.pdf");
    console.log("Generated tickets.pdf");
  });
