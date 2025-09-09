const fs = require('fs');

function getRandomCompany() {
  const companies = [
    'Acme Corp', 'Global Tech', 'Metro Services', 'Prime Solutions', 'Elite Systems',
    'Vista Group', 'Apex Industries', 'Nova Enterprises', 'Summit Corp', 'Phoenix Ltd',
    'Stellar Inc', 'Dynamic Solutions', 'Nexus Group', 'Quantum Systems', 'Vector Corp',
    'Atlas Services', 'Zenith Inc', 'Omega Solutions', 'Alpha Tech', 'Beta Industries'
  ];
  return companies[Math.floor(Math.random() * companies.length)];
}

function getRandomDate(start, end) {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
}

function formatDate(date) {
  return date.toISOString().split('T')[0];
}

function getRandomPrice() {
  return (Math.random() * 1000 + 10).toFixed(2);
}

function numberToWords(num) {
  const units = ['', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf'];
  const teens = ['dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize', 'dix-sept', 'dix-huit', 'dix-neuf'];
  const tens = ['', '', 'vingt', 'trente', 'quarante', 'cinquante', 'soixante', 'soixante-dix', 'quatre-vingt', 'quatre-vingt-dix'];
  const hundreds = 'cent';
  
  if (num === 0) return 'zéro';
  
  let result = '';
  let numStr = Math.floor(num).toString();
  
  if (numStr.length === 3) {
    let h = parseInt(numStr[0]);
    if (h === 1) result += hundreds;
    else result += units[h] + ' ' + hundreds;
    if (numStr.substring(1) !== '00') result += ' ';
    numStr = numStr.substring(1);
  }
  
  if (numStr.length === 2) {
    let t = parseInt(numStr[0]);
    let u = parseInt(numStr[1]);
    
    if (t === 1) {
      result += teens[u];
    } else if (t > 1) {
      result += tens[t];
      if (u > 0) result += '-' + units[u];
    } else if (u > 0) {
      result += units[u];
    }
  } else if (numStr.length === 1) {
    let u = parseInt(numStr[0]);
    if (u > 0) result += units[u];
  }
  
  let decimal = (num % 1).toFixed(2).substring(2);
  if (decimal !== '00') {
    result += ' virgule ';
    for (let i = 0; i < decimal.length; i++) {
      result += units[parseInt(decimal[i])] + ' ';
    }
  }
  
  return result.trim() + ' euros';
}

function generateTickets() {
  let csv = 'company_name,date,prix,expiry_date,prix_en_lettre,ticket_number,page_number\n';
  
  for (let i = 1; i <= 10000; i++) {
    const company = getRandomCompany();
    const date = getRandomDate(new Date(2023, 0, 1), new Date(2024, 11, 31));
    const prix = getRandomPrice();
    const expiryDate = new Date(date);
    expiryDate.setFullYear(expiryDate.getFullYear() + 1);
    const prixEnLettre = numberToWords(parseFloat(prix));
    const ticketNumber = String(i).padStart(6, '0');
    const pageNumber = Math.ceil(i / 50);
    
    csv += `"${company}","${formatDate(date)}","${prix}","${formatDate(expiryDate)}","${prixEnLettre}","${ticketNumber}","${pageNumber}"\n`;
  }
  
  fs.writeFileSync('tickets2.csv', csv);
  console.log('tickets2.csv generated with 10,000 tickets');
}

generateTickets();