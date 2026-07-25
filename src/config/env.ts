const required = (key: string) => {
  const value = import.meta.env[key];
  if (!value) {
    throw new Error(`Missing environment variable: ${key}`);
  }
  return value;
};

export const env = {
  parseServerUrl: required("VITE_PARSE_SERVER_URL"),
  parseAppId: required("VITE_PARSE_APP_ID"),
  parseJavascriptKey: required("VITE_PARSE_JAVASCRIPT_KEY"),
};
