const fetch = require('node-fetch'); // PDF.co API isteği için

const API_KEY = 'PDFCO_API_KEYİNİ_BURAYA_YAZ';

exports.handler = async function(event, context) {
    try {
        const body = JSON.parse(event.body); // Tarayıcıdan gelen veri
        const { url, format } = body;

        // PDF.co'ya istek gönder
        const response = await fetch(`https://api.pdf.co/v1/pdf/convert/to/${format}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-api-key': API_KEY
            },
            body: JSON.stringify({ url, async: false })
        });

        const data = await response.json();

        // CORS header ekle
        return {
            statusCode: 200,
            headers: { "Access-Control-Allow-Origin": "*" },
            body: JSON.stringify(data)
        };

    } catch (err) {
        return {
            statusCode: 500,
            headers: { "Access-Control-Allow-Origin": "*" },
            body: JSON.stringify({ error: err.message })
        };
    }
};
