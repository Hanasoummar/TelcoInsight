const yesNo = [
  { value: "No", label: "No" },
  { value: "Yes", label: "Yes" },
];
const internetAddon = [
  { value: "No", label: "No" },
  { value: "Yes", label: "Yes" },
  { value: "No internet service", label: "No internet service" },
];

export const sections = [
  {
    id: "customer",
    letter: "A",
    title: "Customer information",
    description: "Who the customer is.",
    icon: "user",
    fields: [
      { name: "gender", label: "Gender", hint: "Customer gender", type: "select",
        options: [{ value: "Female", label: "Female" }, { value: "Male", label: "Male" }] },
      { name: "SeniorCitizen", label: "Senior citizen", hint: "Aged 65 or over", type: "select", asNumber: true,
        options: [{ value: 0, label: "No" }, { value: 1, label: "Yes" }] },
      { name: "Partner", label: "Partner", hint: "Has a partner", type: "select", options: yesNo },
      { name: "Dependents", label: "Dependents", hint: "Has dependents", type: "select", options: yesNo },
      { name: "tenure", label: "Tenure (months)", hint: "Months as a customer", type: "number", integer: true, min: 0, step: 1 },
    ],
  },
  {
    id: "services",
    letter: "B",
    title: "Services information",
    description: "What the customer subscribes to.",
    icon: "wifi",
    fields: [
      { name: "PhoneService", label: "Phone service", hint: "Has phone service", type: "select", options: yesNo },
      { name: "MultipleLines", label: "Multiple lines", hint: "More than one phone line", type: "select",
        options: [{ value: "No phone service", label: "No phone service" }, { value: "No", label: "No" }, { value: "Yes", label: "Yes" }] },
      { name: "InternetService", label: "Internet service", hint: "Type of connection", type: "select",
        options: [{ value: "DSL", label: "DSL" }, { value: "Fiber optic", label: "Fiber optic" }, { value: "No", label: "No" }] },
      { name: "OnlineSecurity", label: "Online security", hint: "Security add-on", type: "select", options: internetAddon },
      { name: "OnlineBackup", label: "Online backup", hint: "Backup add-on", type: "select", options: internetAddon },
      { name: "DeviceProtection", label: "Device protection", hint: "Protection plan", type: "select", options: internetAddon },
      { name: "TechSupport", label: "Tech support", hint: "Support plan", type: "select", options: internetAddon },
      { name: "StreamingTV", label: "Streaming TV", hint: "TV add-on", type: "select", options: internetAddon },
      { name: "StreamingMovies", label: "Streaming movies", hint: "Movies add-on", type: "select", options: internetAddon },
    ],
  },
  {
    id: "billing",
    letter: "C",
    title: "Billing information",
    description: "How the customer is billed.",
    icon: "card",
    fields: [
      { name: "Contract", label: "Contract", hint: "Current contract term", type: "select",
        options: [{ value: "Month-to-month", label: "Month-to-month" }, { value: "One year", label: "One year" }, { value: "Two year", label: "Two year" }] },
      { name: "PaperlessBilling", label: "Paperless billing", hint: "Receives e-bills", type: "select", options: yesNo },
      { name: "PaymentMethod", label: "Payment method", hint: "How bills are paid", type: "select",
        options: [
          { value: "Electronic check", label: "Electronic check" },
          { value: "Mailed check", label: "Mailed check" },
          { value: "Bank transfer (automatic)", label: "Bank transfer (automatic)" },
          { value: "Credit card (automatic)", label: "Credit card (automatic)" },
        ] },
      { name: "MonthlyCharges", label: "Monthly charges", hint: "Current monthly bill", type: "number", min: 0, step: "0.01" },
      { name: "TotalCharges", label: "Total charges", hint: "Total billed to date", type: "number", min: 0, step: "0.01" },
    ],
  },
];

export const allFields = sections.flatMap((s) => s.fields);
export const emptyForm = Object.fromEntries(allFields.map((f) => [f.name, ""]));
