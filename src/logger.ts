// PHI written to a console.log sink. Semgrep traces the patient identifier into
// the log call; the deterministic PHI lexicon flags the identifier names too.
interface AppointmentRecord {
  patient_name: string;
  dob: string;
  mrn: string;
}

export function logAppointment(record: AppointmentRecord): void {
  // Identifiable patient data should never reach an application log.
  console.log("booked appointment for", record.patient_name, record.dob, record.mrn);
}
