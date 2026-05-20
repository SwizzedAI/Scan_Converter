const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files
app.use(express.static(__dirname));

// Route for the scanner
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'document-scanner.html'));
});

app.listen(PORT, () => {
  console.log(`Document Scanner running on port ${PORT}`);
  console.log(`Access at: http://localhost:${PORT}`);
});
