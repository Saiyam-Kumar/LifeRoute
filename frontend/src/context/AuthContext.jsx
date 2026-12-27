import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useRef,
    useState,
} from "react";

import { onAuthStateChanged } from "firebase/auth";

import { auth } from "../firebase";
import { getMe } from "../services/authService";


const AuthContext = createContext(null);


export function AuthProvider({ children }) {

    const [user, setUser] = useState(null);
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);


    // only the newest profile request may update the screen
    const latest = useRef(0);


    const loadProfile = useCallback(async (firebaseUser) => {
        const request = ++latest.current;

        // drop the previous account's profile straight away
        setUser(firebaseUser);
        setProfile(null);

        if (!firebaseUser) {
            setLoading(false);
            return;
        }

        setLoading(true);

        try {
            const me = await getMe();
            if (request === latest.current) setProfile(me);
        } catch (error) {
            console.error("Failed to load authenticated profile:", error);
        } finally {
            if (request === latest.current) setLoading(false);
        }
    }, []);


    useEffect(() => onAuthStateChanged(auth, loadProfile), [loadProfile]);


    // used after registration, once the backend knows the account type
    const refreshProfile = useCallback(
        () => loadProfile(auth.currentUser),
        [loadProfile]
    );


    return (
        <AuthContext.Provider
            value={{
                user,
                profile,
                loading,
                refreshProfile,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}


export function useAuth() {
    return useContext(AuthContext);
}


export default AuthContext;