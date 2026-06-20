import OpenAI from "openai";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

interface Patient {
  patient_name: string;
  dob: string;
  ssn: string;
  diagnosis: string;
}

// The money-shot: a PHI value flows directly into an LLM API call (Semgrep
// taint-mode traces patient -> chat.completions.create). Synthetic data only.
export async function summarisePatient(patient: Patient) {
  const phi = `Patient ${patient.patient_name}, DOB ${patient.dob}, SSN ${patient.ssn}, diagnosis ${patient.diagnosis}`;
  const completion = await client.chat.completions.create({
    model: "gpt-4",
    messages: [{ role: "user", content: phi }],
  });
  return completion.choices[0].message.content;
}
