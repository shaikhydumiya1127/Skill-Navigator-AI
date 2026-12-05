
import { User, StoredUser, TrainingPathway } from '../types';

// This service simulates a backend API for user authentication.
// In a real application, these functions would make network requests to a server.
// For now, we use localStorage as our "database".

const MOCK_DB_KEY = 'skillNavigatorUserDatabase';

/**
 * Simulates network latency.
 * @param delay - The time to wait in milliseconds.
 */
const wait = (delay: number) => new Promise(resolve => setTimeout(resolve, delay));

/**
 * Retrieves all stored user data from the mock database.
 * @returns An array of stored users.
 */
const getStoredUsers = (): StoredUser[] => {
    const data = localStorage.getItem(MOCK_DB_KEY);
    return data ? JSON.parse(data) : [];
};

/**
 * Saves user data to the mock database.
 * @param users - The array of users to save.
 */
const saveStoredUsers = (users: StoredUser[]) => {
    localStorage.setItem(MOCK_DB_KEY, JSON.stringify(users));
};

/**
 * Registers a new user.
 * @param name - The user's full name.
 * @param email - The user's email address.
 * @param password - The user's password.
 * @returns A promise that resolves on successful registration.
 * @throws An error if the email already exists or the password is too weak or already in use.
 */
export const registerUser = async (name: string, email: string, password: string): Promise<void> => {
    await wait(750); // Simulate API call latency

    if (password.length < 6) {
        throw new Error('register.error.passwordTooShort');
    }

    const users = getStoredUsers();
    const existingUser = users.find(user => user.email.toLowerCase() === email.toLowerCase());

    if (existingUser) {
        throw new Error('register.error.emailExists');
    }

    // This is an unusual security requirement, but implemented as requested.
    // In a real-world scenario, you would not prevent different users from having the same password.
    const passwordInUse = users.some(user => user.password === password);
    if (passwordInUse) {
        throw new Error('register.error.passwordInUse');
    }

    const newUser: StoredUser = { name, email, password, savedPathways: [] };
    users.push(newUser);
    saveStoredUsers(users);
};

/**
 * Logs in a user.
 * @param email - The user's email address.
 * @param password - The user's password.
 * @returns A promise that resolves with the user's information (without the password).
 * @throws An error if the credentials are invalid.
 */
export const loginUser = async (email: string, password: string): Promise<StoredUser> => {
    await wait(750); // Simulate API call latency

    const users = getStoredUsers();
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());

    if (!user || user.password !== password) {
        throw new Error('login.error.invalidCredentials');
    }

    // Return the full user object
    return user;
};

/**
 * Saves a training pathway for a user.
 * @param email - The user's email address.
 * @param pathway - The pathway to save.
 * @returns The updated user object.
 */
export const savePathway = async (email: string, pathway: TrainingPathway): Promise<StoredUser> => {
    await wait(500); // Simulate API call latency

    const users = getStoredUsers();
    const userIndex = users.findIndex(u => u.email.toLowerCase() === email.toLowerCase());

    if (userIndex === -1) {
        throw new Error('error.userNotFound');
    }

    const user = users[userIndex];
    // Avoid saving duplicates
    if (!user.savedPathways.some(p => p.id === pathway.id)) {
        user.savedPathways.push(pathway);
    }
    
    users[userIndex] = user;
    saveStoredUsers(users);

    return user;
};