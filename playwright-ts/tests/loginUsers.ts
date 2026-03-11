import { existsSync, readFileSync } from 'fs';
import path from 'path';

export type LoginCreds = {
  company: string;
  username: string;
  password: string;
};

export function getLoginUsers(): LoginCreds[] {
  const env = process.env.LOGIN_USERS;
  if (env) {
    try {
      const parsed = JSON.parse(env) as LoginCreds[];
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    } catch {
      // ignore invalid JSON and fall back to file/default
    }
  }

  const filePath = process.env.LOGIN_USERS_FILE
    ? path.resolve(process.cwd(), process.env.LOGIN_USERS_FILE)
    : path.resolve(__dirname, 'credentials.json');

  if (existsSync(filePath)) {
    try {
      const json = readFileSync(filePath, 'utf-8');
      const parsed = JSON.parse(json) as LoginCreds[];
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    } catch {
      // ignore invalid file content
    }
  }

  // Fallback default
  return [
    { company: 'nikhil', username: 'nikhilmedhe', password: 'New@nikhil123' },
  ];
}

export function getDefaultLoginUser(): LoginCreds {
  return getLoginUsers()[0];
}
