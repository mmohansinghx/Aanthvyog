export type ProjectRequestInput = {
  name: string;
  applicationType: string;
  objective: string;
  audience: string;
  features: string;
  userRoles: string;
  authentication: string;
  authorization: string;
  database: string;
  integrations: string;
  preferredTechnology: string;
  frontend: string;
  backend: string;
  databasePreference: string;
  hosting: string;
  constraints: string;
  additionalRequirements: string;
};

export type ProjectRequestErrors = Partial<
  Record<keyof ProjectRequestInput, string>
>;

export function validateProjectRequest(
  input: ProjectRequestInput,
): ProjectRequestErrors {
  const errors: ProjectRequestErrors = {};
  const name = input.name.trim();
  const applicationType = input.applicationType.trim();
  const objective = input.objective.trim();
  const audience = input.audience.trim();
  const features = input.features
    .split("\n")
    .map((feature) => feature.trim())
    .filter(Boolean);
  const authentication = input.authentication.trim();
  const database = input.database.trim();
  const userRoles = input.userRoles.split("\n").map((role) => role.trim()).filter(Boolean);
  const integrations = input.integrations.split("\n").map((integration) => integration.trim()).filter(Boolean);

  if (name.length < 3 || name.length > 80) {
    errors.name = "Use a project name between 3 and 80 characters.";
  }
  if (!applicationType) {
    errors.applicationType = "Choose an application type.";
  }
  if (objective.length < 20 || objective.length > 800) {
    errors.objective = "Describe the outcome in 20 to 800 characters.";
  }
  if (audience.length < 10 || audience.length > 240) {
    errors.audience = "Describe the intended users in 10 to 240 characters.";
  }
  if (
    features.length === 0 ||
    features.length > 12 ||
    features.some((item) => item.length > 120)
  ) {
    errors.features =
      "Add 1 to 12 requirements, one per line, up to 120 characters each.";
  }
  if (!authentication) {
    errors.authentication = "Choose an authentication requirement.";
  }
  if (!database) {
    errors.database = "Choose a data and database requirement.";
  }
  if (userRoles.length > 8 || userRoles.some((role) => role.length > 80)) {
    errors.userRoles = "Add up to 8 user roles, each up to 80 characters.";
  }
  if (!input.authorization.trim() || input.authorization.trim().length > 1000) {
    errors.authorization = "Describe who can access or change project data in 1,000 characters or fewer.";
  }
  if (integrations.length > 8 || integrations.some((integration) => integration.length > 120)) {
    errors.integrations = "Add up to 8 integrations, each up to 120 characters.";
  }
  for (const field of ["frontend", "backend", "databasePreference", "hosting"] as const) {
    if (input[field].trim().length > 100) errors[field] = "Keep this preference to 100 characters or fewer.";
  }
  if (input.preferredTechnology.trim().length > 80) {
    errors.preferredTechnology = "Keep the technology preference to 80 characters or fewer.";
  }
  if (input.constraints.trim().length > 500) {
    errors.constraints = "Keep constraints to 500 characters or fewer.";
  }
  if (input.additionalRequirements.trim().length > 1000) {
    errors.additionalRequirements =
      "Keep additional requirements to 1,000 characters or fewer.";
  }

  return errors;
}
