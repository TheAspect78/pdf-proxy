// Netlify (Node) function - exports.handler
const fetch = require("node-fetch");

exports.handler = async (event) => {
  const API_KEY = process.env.PDFCO_API_KEY; // Güvenli: Netlify env değişkeninden okuyoruz

  try {
    // event.body zaten JSON string olabilir; PDF.co'ya aynısını gönderiyoruz
    const response = await fetch("https://api.pdf.co/v1/pdf/convert/from/url", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": API_KEY
      },
      body: event.body
    });

    const text = await response.text();

    return {
      statusCode: response.status,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Content-Type": "application/json"
      },
      body: text
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: err.message })
    };
  }
};
