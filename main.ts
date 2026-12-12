import { writeFileSync } from "node:fs";

// Chosen from three candidates (cheek bite, microwave beep, nodding
// without comprehension): the cheek bite is the most specific and
// instantly recognisable, the paired #2/#1 numbers give it a receipt
// feel, and the deadpan verdict lands on the final word.
const line =
  "ERROR 409 CONFLICT: Cheek bite #2 landed exactly on wound #1, which has now filed a formal complaint.";

writeFileSync("/output/entry.txt", line + "\n");
