// src/utils/jwtUtils.js
export function getUserFromToken(token) {
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return {
      username: payload.username || '',
      email: payload.email || '',
      exp: payload.exp,
    };
  } catch {
    return null;
  }
}

