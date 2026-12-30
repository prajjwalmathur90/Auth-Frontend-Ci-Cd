import Parse from 'parse';

const { VITE_PARSE_APPLICATION_ID, VITE_PARSE_JAVASCRIPT_KEY, VITE_PARSE_SERVER_URL } =
  import.meta.env;

export const isParseConfigured = Boolean(
  VITE_PARSE_APPLICATION_ID && VITE_PARSE_JAVASCRIPT_KEY && VITE_PARSE_SERVER_URL,
);

if (isParseConfigured) {
  Parse.initialize(VITE_PARSE_APPLICATION_ID, VITE_PARSE_JAVASCRIPT_KEY);
  Parse.serverURL = VITE_PARSE_SERVER_URL;
}

export function requireParseConfiguration() {
  if (!isParseConfigured) {
    throw new Error('Authentication is not configured. Set the Parse environment variables.');
  }
}

export default Parse;
