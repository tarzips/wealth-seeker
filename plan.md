# Update Auth Form Background Colors

Modify the authentication forms to have distinct background colors for login and registration.

## 1. File Modification
- **Target**: `src/components/auth/auth-forms.tsx`
- **Changes**:
    - **Login Panel**: Change the background color of the `Card` component for the login tab to a blue theme.
    - **Register Panel**: Change the background color of the `Card` component for the register tab to a red theme.
    - **Consistency**: Ensure the border colors and focus rings are adjusted slightly to complement the new backgrounds while maintaining readability and the existing Poppins font.

## 2. Implementation Details
- Login Card: Replace `bg-slate-900/40 border-slate-800` with `bg-blue-950/40 border-blue-900/50`.
- Register Card: Replace `bg-slate-900/40 border-slate-800` with `bg-red-950/40 border-red-900/50`.
- Maintain the `backdrop-blur-sm` and other existing styles.

## 3. Verification
- Run `validate_build` to ensure the project compiles correctly.
