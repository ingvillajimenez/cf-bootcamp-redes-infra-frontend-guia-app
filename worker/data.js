import Airtable from "airtable";

// Escribir una nueva fila en la tabla de airtable
async function writeRow(name, email, personalToken) {
  try {
    Airtable.configure({
      apiKey: personalToken,
    });
  } catch (err) {
    console.error("Cant configure airtable");
    throw err;
  }

  const base = Airtable.base("appVeVmhByaropCrO");
  const table = base("tbl12w7HwAAGkFbkd");

  const fields = {
    name: name,
    email: email,
  };

  try {
    const createdRecords = await table.create([{ fields: fields }]);
    console.log("Successfully created record:", createdRecords[0].getId());
    return createdRecords;
  } catch (err) {
    console.error("Error creating record in Airtable:", err);
    throw err;
  }
}

export default writeRow;
