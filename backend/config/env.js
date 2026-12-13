
function getEnv(name) {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }

  return value;
}

function validateEnvironment() {
  getEnv("SUPABASE_URL");
  getEnv("SUPABASE_SERVICE_ROLE_KEY");

  const jwtSecret = getEnv("JWT_SECRET");

  if (jwtSecret.length < 32) {
    throw new Error("JWT_SECRET must contain at least 32 characters.");
  }
}

module.exports = {
  getEnv,
  validateEnvironment
};
