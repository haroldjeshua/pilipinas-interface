import { useState } from "react";
import type { FormEvent } from "react";

type IdType = "SSS" | "UMID" | "PhilHealth" | "Passport";

const REGIONS = [{ code: "04", name: "CALABARZON" }];

const PROVINCES = [{ code: "0412", name: "LAGUNA", parentCode: "04" }];

const CITIES = [{ code: "041201", name: "SANTA CRUZ", parentCode: "0412" }];

const BARANGAYS = [
  { code: "041201012", name: "POBLACION II", parentCode: "041201" },
];

const ID_HINTS: Record<IdType, string> = {
  SSS: "Format example: 12-3456789-0",
  UMID: "Format example: 0111-1234567-8",
  PhilHealth: "Format example: 12-345678901-2",
  Passport: "Format example: P1234567A",
};

const ID_TYPES: IdType[] = ["SSS", "UMID", "PhilHealth", "Passport"];

type FieldKey =
  | "fullName"
  | "region"
  | "province"
  | "city"
  | "barangay"
  | "idType"
  | "idNumber";

type Errors = Partial<Record<FieldKey, string>>;

export interface ScholarshipIntakeProps {
  onSubmit?: () => Promise<void>;
}

const FIELD_IDS: Record<FieldKey, string> = {
  fullName: "full-name",
  region: "region",
  province: "province",
  city: "city",
  barangay: "barangay",
  idType: "id-type",
  idNumber: "id-number",
};

export function ScholarshipIntake({ onSubmit }: ScholarshipIntakeProps) {
  const [fullName, setFullName] = useState("");
  const [region, setRegion] = useState("");
  const [province, setProvince] = useState("");
  const [city, setCity] = useState("");
  const [barangay, setBarangay] = useState("");
  const [idType, setIdType] = useState<IdType | "">("");
  const [idNumber, setIdNumber] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const provinces = PROVINCES.filter((p) => p.parentCode === region);
  const cities = CITIES.filter((c) => c.parentCode === province);
  const barangays = BARANGAYS.filter((b) => b.parentCode === city);

  function clearError(key: FieldKey) {
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }

  function handleRegionChange(value: string) {
    setRegion(value);
    setProvince("");
    setCity("");
    setBarangay("");
    setErrors((prev) => ({
      ...prev,
      region: undefined,
      province: undefined,
      city: undefined,
      barangay: undefined,
    }));
  }

  function handleProvinceChange(value: string) {
    setProvince(value);
    setCity("");
    setBarangay("");
    setErrors((prev) => ({
      ...prev,
      province: undefined,
      city: undefined,
      barangay: undefined,
    }));
  }

  function handleCityChange(value: string) {
    setCity(value);
    setBarangay("");
    setErrors((prev) => ({
      ...prev,
      city: undefined,
      barangay: undefined,
    }));
  }

  function validate(): Errors {
    const next: Errors = {};
    if (!fullName.trim()) next.fullName = "Please enter your full name.";
    if (!region) next.region = "Please select a region.";
    if (!province) next.province = "Please select a province.";
    if (!city) next.city = "Please select a city/municipality.";
    if (!barangay) next.barangay = "Please select a barangay.";
    if (!idType) next.idType = "Please select an ID type.";
    if (!idNumber.trim())
      next.idNumber = "Please enter your government ID number.";
    return next;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    const nextErrors = validate();
    setErrors(nextErrors);
    setSubmitted(false);

    const firstInvalid = (Object.keys(nextErrors) as FieldKey[])[0];
    if (firstInvalid) {
      document.getElementById(FIELD_IDS[firstInvalid])?.focus();
      return;
    }

    setIsSubmitting(true);
    try {
      if (onSubmit) {
        await onSubmit();
      } else {
        await new Promise<void>((resolve) => setTimeout(resolve, 1200));
      }
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  }

  const inputClass =
    "w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-base text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-500 aria-[invalid=true]:border-red-600";
  const labelClass = "block text-sm font-medium text-gray-900";
  const helperClass = "mt-1 text-sm text-gray-600";
  const errorClass = "mt-1 text-sm text-red-700";

  return (
    <form onSubmit={handleSubmit} noValidate className="mx-auto w-full max-w-xl space-y-6 p-4">
      <div>
        <label htmlFor="full-name" className={labelClass}>
          Full name <span aria-hidden="true">*</span>
        </label>
        <input
          id="full-name"
          name="fullName"
          type="text"
          autoComplete="name"
          required
          aria-required="true"
          aria-invalid={errors.fullName ? true : undefined}
          aria-describedby={
            errors.fullName ? "full-name-helper full-name-error" : "full-name-helper"
          }
          value={fullName}
          onChange={(e) => {
            setFullName(e.target.value);
            clearError("fullName");
          }}
          className={`${inputClass} mt-1`}
        />
        <p id="full-name-helper" className={helperClass}>
          As shown on your government ID
        </p>
        {errors.fullName ? (
          <p id="full-name-error" className={errorClass}>
            {errors.fullName}
          </p>
        ) : null}
      </div>

      <fieldset className="space-y-4">
        <legend className="text-base font-semibold text-gray-900">Address</legend>

        <div>
          <label htmlFor="region" className={labelClass}>
            Region <span aria-hidden="true">*</span>
          </label>
          <select
            id="region"
            name="region"
            required
            aria-required="true"
            aria-invalid={errors.region ? true : undefined}
            aria-describedby={errors.region ? "region-error" : undefined}
            value={region}
            onChange={(e) => handleRegionChange(e.target.value)}
            className={`${inputClass} mt-1`}
          >
            <option value="">Select region</option>
            {REGIONS.map((r) => (
              <option key={r.code} value={r.code}>
                {r.code} — {r.name}
              </option>
            ))}
          </select>
          {errors.region ? (
            <p id="region-error" className={errorClass}>
              {errors.region}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="province" className={labelClass}>
            Province <span aria-hidden="true">*</span>
          </label>
          <select
            id="province"
            name="province"
            required
            aria-required="true"
            aria-invalid={errors.province ? true : undefined}
            aria-describedby={errors.province ? "province-error" : undefined}
            value={province}
            disabled={!region}
            onChange={(e) => handleProvinceChange(e.target.value)}
            className={`${inputClass} mt-1`}
          >
            <option value="">Select province</option>
            {provinces.map((p) => (
              <option key={p.code} value={p.code}>
                {p.code} — {p.name}
              </option>
            ))}
          </select>
          {errors.province ? (
            <p id="province-error" className={errorClass}>
              {errors.province}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="city" className={labelClass}>
            City/Municipality <span aria-hidden="true">*</span>
          </label>
          <select
            id="city"
            name="city"
            required
            aria-required="true"
            aria-invalid={errors.city ? true : undefined}
            aria-describedby={errors.city ? "city-error" : undefined}
            value={city}
            disabled={!province}
            onChange={(e) => handleCityChange(e.target.value)}
            className={`${inputClass} mt-1`}
          >
            <option value="">Select city/municipality</option>
            {cities.map((c) => (
              <option key={c.code} value={c.code}>
                {c.code} — {c.name}
              </option>
            ))}
          </select>
          {errors.city ? (
            <p id="city-error" className={errorClass}>
              {errors.city}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="barangay" className={labelClass}>
            Barangay <span aria-hidden="true">*</span>
          </label>
          <select
            id="barangay"
            name="barangay"
            required
            aria-required="true"
            aria-invalid={errors.barangay ? true : undefined}
            aria-describedby={errors.barangay ? "barangay-error" : undefined}
            value={barangay}
            disabled={!city}
            onChange={(e) => {
              setBarangay(e.target.value);
              clearError("barangay");
            }}
            className={`${inputClass} mt-1`}
          >
            <option value="">Select barangay</option>
            {barangays.map((b) => (
              <option key={b.code} value={b.code}>
                {b.code} — {b.name}
              </option>
            ))}
          </select>
          {errors.barangay ? (
            <p id="barangay-error" className={errorClass}>
              {errors.barangay}
            </p>
          ) : null}
        </div>
      </fieldset>

      <fieldset className="space-y-4">
        <legend className="text-base font-semibold text-gray-900">
          Government ID
        </legend>

        <div>
          <label htmlFor="id-type" className={labelClass}>
            ID type <span aria-hidden="true">*</span>
          </label>
          <select
            id="id-type"
            name="idType"
            required
            aria-required="true"
            aria-invalid={errors.idType ? true : undefined}
            aria-describedby={errors.idType ? "id-type-error" : undefined}
            value={idType}
            onChange={(e) => {
              setIdType(e.target.value as IdType);
              clearError("idType");
            }}
            className={`${inputClass} mt-1`}
          >
            <option value="">Select ID type</option>
            {ID_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          {errors.idType ? (
            <p id="id-type-error" className={errorClass}>
              {errors.idType}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="id-number" className={labelClass}>
            ID number <span aria-hidden="true">*</span>
          </label>
          <input
            id="id-number"
            name="idNumber"
            type="text"
            autoComplete="off"
            required
            aria-required="true"
            aria-invalid={errors.idNumber ? true : undefined}
            aria-describedby={
              idType && errors.idNumber
                ? "id-number-hint id-number-error"
                : idType
                  ? "id-number-hint"
                  : errors.idNumber
                    ? "id-number-error"
                    : undefined
            }
            value={idNumber}
            onChange={(e) => {
              setIdNumber(e.target.value);
              clearError("idNumber");
            }}
            className={`${inputClass} mt-1`}
          />
          {idType ? (
            <p id="id-number-hint" className={helperClass}>
              {ID_HINTS[idType]}
            </p>
          ) : null}
          {errors.idNumber ? (
            <p id="id-number-error" className={errorClass}>
              {errors.idNumber}
            </p>
          ) : null}
        </div>
      </fieldset>

      {submitted ? (
        <p role="status" className="text-sm font-medium text-green-800">
          Application submitted.
        </p>
      ) : null}

      <button
        type="submit"
        disabled={isSubmitting}
        aria-busy={isSubmitting || undefined}
        className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-blue-700 px-4 py-2 text-base font-medium text-white hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-blue-400 sm:w-auto"
      >
        {isSubmitting ? (
          <>
            <span
              aria-hidden="true"
              className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"
            />
            Submitting…
          </>
        ) : (
          "Submit application"
        )}
      </button>
    </form>
  );
}

export default ScholarshipIntake;
