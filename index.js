let scanCount = 0;
const maxScans = 5; // Change this to your limit

export default function handler(req, res) {
  if (scanCount < maxScans) {
    scanCount++;
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(`
      <html>
        <body style="text-align:center;">
          <h2>Scan #${scanCount}</h2>
          <img src="photo.jpg" style="max-width:100%;height:auto;" />
        </body>
      </html>
    `);
  } else {
    res.writeHead(403, { 'Content-Type': 'text/html' });
    res.end('<h2>Scan limit reached!</h2>');
  }
}
