"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { DemoBadge } from "@/components/ui";
import { validateProjectRequest, type ProjectRequestErrors, type ProjectRequestInput } from "@/lib/request-validation";
import { saveLocalProject } from "@/lib/local-projects";

const emptyRequest: ProjectRequestInput = {
  name: "", applicationType: "", objective: "", audience: "", features: "", userRoles: "",
  authentication: "", authorization: "", database: "", integrations: "", preferredTechnology: "",
  frontend: "", backend: "", databasePreference: "", hosting: "", constraints: "", additionalRequirements: "",
};

const steps = ["Project basics", "Requirements", "Technology", "Review"] as const;
const fieldsByStep: Array<Array<keyof ProjectRequestInput>> = [
  ["name", "applicationType", "objective", "audience"],
  ["features", "userRoles", "authentication", "authorization", "database", "integrations"],
  ["preferredTechnology", "frontend", "backend", "databasePreference", "hosting", "constraints", "additionalRequirements"],
];

function Field({ id, label, hint, error, required, children }: { id: string; label: string; hint?: string; error?: string; required?: boolean; children: ReactNode }) {
  return <div className="field-group"><label htmlFor={id}>{label}{required ? <span className="required-mark" aria-hidden="true"> *</span> : null}</label>{children}{error ? <span className="field-error" id={`${id}-error`} role="alert">{error}</span> : hint ? <span className="field-hint" id={`${id}-hint`}>{hint}</span> : null}</div>;
}

function TextInput({ field, label, value, onChange, hint, error, required, placeholder }: { field: keyof ProjectRequestInput; label: string; value: string; onChange: (field: keyof ProjectRequestInput, value: string) => void; hint?: string; error?: string; required?: boolean; placeholder?: string }) {
  const id = `request-${field}`;
  return <Field id={id} label={label} hint={hint} error={error} required={required}><input id={id} name={field} value={value} onChange={(event) => onChange(field, event.target.value)} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined} placeholder={placeholder} /></Field>;
}

function TextArea({ field, label, value, onChange, hint, error, required, placeholder, rows = 3 }: { field: keyof ProjectRequestInput; label: string; value: string; onChange: (field: keyof ProjectRequestInput, value: string) => void; hint?: string; error?: string; required?: boolean; placeholder?: string; rows?: number }) {
  const id = `request-${field}`;
  return <Field id={id} label={label} hint={hint} error={error} required={required}><textarea id={id} name={field} rows={rows} value={value} onChange={(event) => onChange(field, event.target.value)} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined} placeholder={placeholder} /></Field>;
}

function SelectInput({ field, label, value, options, onChange, hint, error, required }: { field: keyof ProjectRequestInput; label: string; value: string; options: string[]; onChange: (field: keyof ProjectRequestInput, value: string) => void; hint?: string; error?: string; required?: boolean }) {
  const id = `request-${field}`;
  return <Field id={id} label={label} hint={hint} error={error} required={required}><select id={id} name={field} value={value} onChange={(event) => onChange(field, event.target.value)} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}><option value="">Choose an option</option>{options.map((option) => <option key={option}>{option}</option>)}</select></Field>;
}

export function ProjectRequestForm({ initialIdea = "" }: { initialIdea?: string }) {
  const [request, setRequest] = useState(() => ({ ...emptyRequest, objective: initialIdea }));
  const [errors, setErrors] = useState<ProjectRequestErrors>({});
  const [step, setStep] = useState(0);
  const [saveError, setSaveError] = useState<string | null>(null);
  const router = useRouter();

  function updateField(field: keyof ProjectRequestInput, value: string) {
    setRequest((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setSaveError(null);
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step < 3) {
      const allErrors = validateProjectRequest(request);
      const relevantErrors = Object.fromEntries(Object.entries(allErrors).filter(([key]) => fieldsByStep[step].includes(key as keyof ProjectRequestInput))) as ProjectRequestErrors;
      setErrors(relevantErrors);
      if (Object.keys(relevantErrors).length === 0) setStep((current) => current + 1);
      return;
    }
    const nextErrors = validateProjectRequest(request);
    setErrors(nextErrors);
    setSaveError(null);
    if (Object.keys(nextErrors).length === 0) {
      try {
        saveLocalProject(request);
        router.push("/dashboard");
      } catch (error) {
        setSaveError(error instanceof Error ? error.message : "Could not save this project in the browser.");
      }
    }
  }

  const featureCount = request.features.split("\n").map((item) => item.trim()).filter(Boolean).length;

  return <div className="request-layout">
    <form className="request-form panel" onSubmit={onSubmit} noValidate>
      <header className="request-form-header"><div><p className="eyebrow">PROJECT REQUEST · STEP {String(step + 1).padStart(2, "0")}</p><h2>{steps[step]}</h2><p>Shape a clear brief before any work starts.</p></div><DemoBadge>LOCAL SAVE</DemoBadge></header>
      <ol className="request-stepper" aria-label="Request steps">{steps.map((name, index) => <li className={index === step ? "is-current" : index < step ? "is-done" : ""} key={name}><span>{index < step ? "✓" : index + 1}</span><strong>{name}</strong></li>)}</ol>
      <div className="request-safety-note" role="note"><span className="note-icon" aria-hidden="true">i</span><p><strong>No cloud service is connected.</strong> This brief will be saved in this browser on this device only. Do not enter sensitive information.</p></div>

      {step === 0 ? <section className="form-section"><div className="field-grid">
        <TextInput field="name" label="Project name" value={request.name} onChange={updateField} error={errors.name} required hint="3–80 characters." placeholder="e.g. Studio operations portal" />
        <SelectInput field="applicationType" label="Application type" value={request.applicationType} options={["Web application", "Internal tool", "Marketplace", "E-commerce", "Mobile companion", "Other"]} onChange={updateField} error={errors.applicationType} required />
        <TextArea field="objective" label="Product description" value={request.objective} onChange={updateField} error={errors.objective} required hint="20–800 characters. Describe the outcome." placeholder="What should this product help people do?" rows={4} />
        <TextArea field="audience" label="Target users" value={request.audience} onChange={updateField} error={errors.audience} required hint="10–240 characters." placeholder="Who will use it, and in what context?" rows={4} />
      </div></section> : null}

      {step === 1 ? <section className="form-section"><div className="field-grid">
        <TextArea field="features" label="Required features" value={request.features} onChange={updateField} error={errors.features} required hint="1–12 requirements, one per line; up to 120 characters each." placeholder={"Weekly booking overview\nFollow-up list with due dates"} rows={5} />
        <TextArea field="userRoles" label="User roles" value={request.userRoles} onChange={updateField} error={errors.userRoles} hint="Optional · up to 8 roles, one per line." placeholder={"Owner\nCoordinator\nRead-only reviewer"} />
        <SelectInput field="authentication" label="Authentication requirement" value={request.authentication} options={["Sign-in required", "No sign-in required", "Invite-only access", "Not sure yet"]} onChange={updateField} error={errors.authentication} required />
        <TextArea field="authorization" label="Access and permissions" value={request.authorization} onChange={updateField} error={errors.authorization} required hint="Who can see, create, update, or delete records?" placeholder="Describe who can do what." />
        <SelectInput field="database" label="Data persistence need" value={request.database} options={["Persistent records are required", "No persistent records required", "Not sure yet"]} onChange={updateField} error={errors.database} required hint="No database is connected in this preview." />
        <TextArea field="integrations" label="Required integrations" value={request.integrations} onChange={updateField} error={errors.integrations} hint="Optional · up to 8, one per line." placeholder={"Calendar invitations (optional)\nNo payment integration"} />
      </div><span className="field-counter">{featureCount} / 12 requirements</span></section> : null}

      {step === 2 ? <section className="form-section"><div className="field-grid">
        <TextInput field="preferredTechnology" label="General preference" value={request.preferredTechnology} onChange={updateField} error={errors.preferredTechnology} hint="Optional · 80 characters max." placeholder="e.g. React, Python, or recommend a stack" />
        <TextInput field="frontend" label="Frontend preference" value={request.frontend} onChange={updateField} error={errors.frontend} hint="Optional · 100 characters max." placeholder="Framework or platform preference" />
        <TextInput field="backend" label="Backend preference" value={request.backend} onChange={updateField} error={errors.backend} hint="Optional · 100 characters max." placeholder="Language or hosting constraints" />
        <TextInput field="databasePreference" label="Data store preference" value={request.databasePreference} onChange={updateField} error={errors.databasePreference} hint="Optional · 100 characters max." placeholder="Relational, document, or recommend" />
        <TextInput field="hosting" label="Hosting preference" value={request.hosting} onChange={updateField} error={errors.hosting} hint="Optional · 100 characters max." placeholder="Region, provider, or cost limit" />
        <TextArea field="constraints" label="Constraints or things to avoid" value={request.constraints} onChange={updateField} error={errors.constraints} hint="Optional · 500 characters max." placeholder="Budget, privacy, integrations, timing…" />
        <TextArea field="additionalRequirements" label="Additional context" value={request.additionalRequirements} onChange={updateField} error={errors.additionalRequirements} hint="Optional · 1,000 characters max." placeholder="Anything else a reviewer should know?" />
      </div></section> : null}

      {step === 3 ? <section className="form-section"><div className="review-summary" aria-label="Request summary">
        <Summary label="Project" value={request.name} /><Summary label="Application type" value={request.applicationType} /><Summary label="Product description" value={request.objective} /><Summary label="Target users" value={request.audience} /><Summary label="Required features" value={request.features} /><Summary label="User roles" value={request.userRoles} /><Summary label="Authentication" value={request.authentication} /><Summary label="Permissions" value={request.authorization} /><Summary label="Data need" value={request.database} /><Summary label="Integrations" value={request.integrations} /><Summary label="Technology" value={[request.preferredTechnology, request.frontend, request.backend, request.databasePreference, request.hosting].filter(Boolean).join(" · ")} /><Summary label="Constraints" value={request.constraints} />
      </div><div className="request-review-note"><strong>Local storage only.</strong> Saving creates a draft on this device. It does not upload data, start AI agents, or publish a website.</div></section> : null}

      <div className="form-actions"><div className="form-actions-left">{step > 0 ? <button type="button" className="button button-outline" onClick={() => { setStep((current) => current - 1); setErrors({}); setSaveError(null); }}>Back</button> : null}</div>{step < 3 ? <button type="submit" className="button button-primary">Continue to {steps[step + 1]} <span aria-hidden="true">→</span></button> : <button type="submit" className="button button-primary">Save project on this device <span aria-hidden="true">→</span></button>}</div>
      {saveError ? <p className="field-error" role="alert">{saveError}</p> : null}
      <p className="form-disclaimer">Saved only in this browser · no cloud sync · no AI execution</p>
    </form>
    <aside className="request-aside"><div className="request-aside-card"><div className="request-aside-top"><span className="aside-icon" aria-hidden="true">✳</span><DemoBadge>GUIDED</DemoBadge></div><p className="eyebrow">A THOUGHTFUL START</p><h2>Clarity before execution.</h2><p>Capture outcomes, users, permissions, data needs, and constraints before implementation is considered.</p><ul><li>Four focused steps</li><li>Structured requirements</li><li>Reviewable summary</li><li>No connected AI or services</li></ul></div></aside>
  </div>;
}

function Summary({ label, value }: { label: string; value: string }) {
  return <div><dt>{label}</dt><dd>{value.trim() || "Not specified"}</dd></div>;
}
