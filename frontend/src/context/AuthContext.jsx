import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

import {
  loginUser,
  registerUser,
  getCurrentUser,
} from "../services/authService";

const AuthContext = createContext(null);

function clearStorage() {
  localStorage.removeItem("carebeauty_user");
  localStorage.removeItem("carebeauty_token");
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const restoreLogin = async () => {
      const token = localStorage.getItem("carebeauty_token");

      if (!token) {
        clearStorage();

        if (active) setLoading(false);
        return;
      }

      try {
        const currentUser = await getCurrentUser();

        if (active) {
          setUser(currentUser);

          localStorage.setItem(
            "carebeauty_user",
            JSON.stringify(currentUser)
          );
        }
      } catch {
        if (active) {
          clearStorage();
          setUser(null);
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    restoreLogin();

    return () => {
      active = false;
    };
  }, []);

  const register = async (data) => {
    return await registerUser(data);
  };

  const login = async (email, password) => {
    const data = await loginUser({
      email,
      password,
    });

    localStorage.setItem(
      "carebeauty_user",
      JSON.stringify(data.user)
    );

    localStorage.setItem(
      "carebeauty_token",
      data.token
    );

    setUser(data.user);

    return data;
  };

  const logout = () => {
    clearStorage();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        register,
        login,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}