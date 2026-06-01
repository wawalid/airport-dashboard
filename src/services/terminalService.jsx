import { parseTerminals } from "../utils/parser";

export async function loadTerminals() {
  const response = await fetch("/data/LEBL.txt");
  const text = await response.text();
  return parseTerminals(text);
}
