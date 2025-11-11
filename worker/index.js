import writeRow from "./data";
import sendEmail from "./email";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname.startsWith("/api/")) {
      return Response.json({
        name: "Cloudflare",
      });
    }

    if (url.pathname.startsWith("/product") && request.method === "POST") {
      console.log(env);
      // { BREVO_API_KEY: "xxxxxx", AIRTABLE_PERSONAL_TOKEN: "xxxxxx" PRODUCTS: R2Bucket {} }

      // Leo la info del formulario
      const formInfo = await request.json();
      console.log("formInfo", formInfo);
      // Registro los datos en una tabla de Airtable
      await writeRow(
        formInfo.name,
        formInfo.email,
        env.AIRTABLE_PERSONAL_TOKEN
      );

      // Note: No puede leer el bucket en local, al hacer el deploy a cloudflare ya es posible visualizar el binding y encontrar el bucket
      console.log("Bucket info:", env.PRODUCTS);
      const listResult = await env.PRODUCTS.list();
      console.log("R2 bucket contents:", listResult);

      // Envio un correo
      // Obtener objeto desde el bucket de R2 usando el binding PRODUCTS
      const file = await env.PRODUCTS.get("Bootcamp_Frontend_Avanzado.pdf");
      console.log(file);

      // Obtener contenido del objeto en el bucket (archivo)
      const fileArrayBuffer = await file.arrayBuffer();
      const fileContent = Buffer.from(fileArrayBuffer).toString("base64");

      // Enviar correo usando servicio de Brevo
      // Nota: En produccion cuando se hace el deploy el binding de env.BREVO_API_KEY encuentra su valor del dashboard del projecto en cloudflare
      await sendEmail(
        fileContent,
        formInfo.email,
        formInfo.name,
        env.BREVO_API_KEY
      );

      return Response.json({
        succces: true,
      });
    }

    return new Response(null, { status: 404 });
  },
};
