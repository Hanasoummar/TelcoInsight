
import { useState } from "react";
import Icon from "../components/Icon";
import Field from "../components/Field";
import ResultModal from "../components/ResultModal";
import { sections, allFields, emptyForm } from "../config/features";
import { predictChurn, describeError } from "../services/api";

function validate(values) {
  const errors = {};

  for (const field of allFields) {
    const value = values[field.name];

    if (value === "" || value === undefined || value === null) {
      errors[field.name] =
        field.type === "select"
          ? "Choose an option."
          : "Enter a value.";
    } else if (field.type === "number") {
      const number = Number(value);

      if (!Number.isFinite(number)) {
        errors[field.name] = "Enter a valid number.";
      } else if (number < 0) {
        errors[field.name] = "Value cannot be negative.";
      } else if (field.integer && !Number.isInteger(number)) {
        errors[field.name] = "Enter a whole number of months.";
      }
    }
  }

  return errors;
}

// Convert numeric inputs to numbers before sending them to FastAPI.
function buildPayload(values) {
  return Object.fromEntries(
    allFields.map((field) => [
      field.name,
      field.type === "number" || field.asNumber
        ? Number(values[field.name])
        : values[field.name],
    ])
  );
}

export default function Prediction({ setActivePage }) {
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");
  const [result, setResult] = useState(null);

  const onChange = (name, value) => {
    setValues((previous) => ({
      ...previous,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((previous) => ({
        ...previous,
        [name]: undefined,
      }));
    }

    if (apiError) {
      setApiError("");
    }
  };

  const reset = () => {
    setValues({ ...emptyForm });
    setErrors({});
    setApiError("");
  };

  const submit = async (event) => {
    event.preventDefault();

    if (loading) return;

    setApiError("");

    const validationErrors = validate(values);
    setErrors(validationErrors);

    const invalidFields = Object.keys(validationErrors);

    if (invalidFields.length > 0) {
      document
        .getElementById(`f-${invalidFields[0]}`)
        ?.focus();

      return;
    }

    setLoading(true);

    try {
      const prediction = await predictChurn(buildPayload(values));
      setResult(prediction);
    } catch (error) {
      setApiError(describeError(error));
    } finally {
      setLoading(false);
    }
  };

  const errorCount = Object.values(errors).filter(Boolean).length;

  const filled = allFields.filter(
    (field) => values[field.name] !== ""
  ).length;

  const progress = Math.round(
    (filled / allFields.length) * 100
  );

  return (
    <form
      onSubmit={submit}
      noValidate
      aria-busy={loading}
    >
      {/* Form introduction */}
      <section className="card intro-card">
        <div className="intro-text">
          <h3>Customer assessment</h3>

          <p>
            Enter the customer's subscription details and service
            information to estimate their likelihood of leaving.
            All {allFields.length} fields are required.
          </p>
        </div>

        <div className="progress" aria-live="polite">
          <span className="progress-text">
            {filled} / {allFields.length} fields completed
            {progress === 100 && " · Ready to predict"}
          </span>

          <div
            className="progress-track"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={allFields.length}
            aria-valuenow={filled}
            aria-label="Form completion"
          >
            <span
              className="progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </section>

      {/* Customer information sections */}
      {sections.map((section) => (
        <section
          key={section.id}
          className="card form-section"
          aria-labelledby={`sec-${section.id}`}
        >
          <div className="section-head">
            <span className="section-icon">
              <Icon name={section.icon} size={20} />
            </span>

            <div>
              <h3
                id={`sec-${section.id}`}
                className="section-title"
              >
                {section.letter}. {section.title}
              </h3>

              <p className="section-desc">
                {section.description}
              </p>
            </div>

            <span className="section-count">
              {section.fields.length} fields
            </span>
          </div>

          <div className="field-grid">
            {section.fields.map((field) => (
              <Field
                key={field.name}
                field={field}
                value={values[field.name]}
                error={errors[field.name]}
                onChange={onChange}
              />
            ))}
          </div>
        </section>
      ))}

      {/* Validation feedback */}
      {errorCount > 0 && (
        <p className="alert error" role="alert">
          <Icon name="warning" size={18} />

          {errorCount}{" "}
          {errorCount === 1 ? "field needs" : "fields need"}{" "}
          attention before you can run the prediction.
        </p>
      )}

      {/* API error feedback */}
      {apiError && (
        <p className="alert error" role="alert">
          <Icon name="error" size={18} />
          {apiError}
        </p>
      )}

      {/* Form actions */}
      <div className="form-actions">
        <button
          type="button"
          className="btn ghost"
          onClick={reset}
          disabled={loading}
        >
          <Icon name="reset" size={16} />
          Reset form
        </button>

        <button
          type="submit"
          className="btn primary"
          disabled={loading}
        >
          {loading ? (
            <>
              <span
                className="spinner"
                aria-hidden="true"
              />
              Predicting…
            </>
          ) : (
            <>
              Predict churn
              <Icon name="arrow" size={16} />
            </>
          )}
        </button>
      </div>

      {/* Prediction result */}
      {result && (
        <ResultModal
          result={result}
          onClose={() => setResult(null)}
          onAnother={() => {
            setResult(null);
            reset();
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            });
          }}
          onOverview={() => {
            setResult(null);
            setActivePage("overview");
          }}
        />
      )}
    </form>
  );
}
