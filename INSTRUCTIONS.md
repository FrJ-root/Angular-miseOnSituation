# Angular 5 Exercises Pack

This project contains 5 progressive exercises to master Angular basics.

## Setup
1. Run `npm install`
2. Run `npm start`
3. Open `http://localhost:4200`

## Exercises

### Ex1: Data Binding (Profile)
**Goal:** Fix the profile editor.
- Make the "Actif" / "Inactif" badge work using `*ngIf`.
- Bind the input fields to the model using `[(ngModel)]`.
- Implement `toggleActive()` to switch the status.
- Implement `save()` to alert the current user state.

### Ex2: Reactive Forms (Register)
**Goal:** Implement a registration form with validation.
- Use `FormBuilder` to create the form group.
- Add validators:
  - Name: required, minLength(3)
  - Email: required, email
  - Password: required, minLength(8)
  - Confirm Password: required, must match Password
- Display error messages using `*ngIf`.
- Disable the submit button if invalid.

### Ex3: HTTP API (Products)
**Goal:** Fetch and display products from an API.
- In `ProductService`, implement `getProducts` to fetch from `https://fakestoreapi.com/products`.
- In `ProductsListComponent`, call the service and display the list.
- Handle loading state and errors.
- (Optional) Implement pagination or filtering.

### Ex4: Authentication (Login)
**Goal:** Simulate a login flow.
- In `AuthService`, implement simple `login(role)` and `logout()` methods using `localStorage`.
- In `LoginComponent`, call these methods.
- Update the UI to show the current user status.

### Ex5: Guards (Admin)
**Goal:** Protect the Admin route.
- Implement `AuthGuard` to prevent access to `/products` and `/admin` if not logged in.
- Implement `RoleGuard` to prevent access to `/admin` if role is not 'ADMIN'.
