import fs from "node:fs";
import { parse } from "csv-parse";

const csvPath = new URL("../../tasks.csv", import.meta.url);

const processFile = async () => {
  const parser = fs.createReadStream(csvPath).pipe(parse());

  let isFirstLine = true;

  for await (const record of parser) {
    if (isFirstLine) {
      isFirstLine = false;
      continue;
    }

    const [title, description] = record;

    await fetch("http://localhost:3001/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: title.trim(),
        description: description.trim(),
      }),
    });
  }
};

processFile().catch(console.error);
