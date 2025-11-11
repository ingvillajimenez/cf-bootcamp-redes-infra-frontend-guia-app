export default async function sendEmail(fileContent, email, name, apiKey) {
  const payload = {
    // Configure a verified sender: Settings -> org settings -> senders, domain, ips
    sender: {
      name: "Juan Villa",
      email: "ing.villa.jimenez@gmail.com",
    },
    to: [
      {
        email: email,
        name: name,
      },
    ],
    subject: "Tu guia de despliegue llego",
    htmlContent:
      "<html><head></head><body><p>Adjunto encontraras tu guia de despliegue</p></body></html>",
    attachment: [
      {
        content: fileContent,
        name: "guia-despliegue.pdf",
      },
    ],
  };

  const response = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      accept: "application/json",
      "content-type": "application/json",
      "api-key": apiKey,
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(
      `HTTP error! status: ${response.status}, body: ${errorText}`
    );
  }

  const data = await response.json();
  return data;
}
