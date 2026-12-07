# Web Service Contacts

COMP3074 - React Native Web Service Lab

This is a simple React Native app that gets contacts from JSONPlaceholder.
It uses Expo, Fetch API, FlatList and React Navigation.

## Features

- Loads contacts from `https://jsonplaceholder.typicode.com/users`
- Shows contact names and emails in a list
- Opens the selected contact's details
- Loads the details from `/users/{id}`
- Shows all address and company fields
- Tapping a phone number opens the Android dialer, if available
- Shows loading messages and handles network errors

## Run

1. Open the folder in VS Code.
2. Open a terminal in this folder.
3. Run `npm install`.
4. Start an Android emulator from Android Studio.
5. Run `npx expo start`.
6. Press `a` in the terminal to open the app on the emulator.

You can also use `npm run android` after installing dependencies.

## Testing

Open the list, select different contacts, go back, and try tapping a phone number.
For network error handling, turn off the emulator's internet and restart the app.
The dialer may not be present on some emulator images.

## Files

- `src/api/usersApi.js`: Fetch calls
- `src/components/ContactRow.js`: List item
- `src/components/DetailRow.js`: Detail field
- `src/screens/ContactListScreen.js`: Contact list
- `src/screens/ContactDetailsScreen.js`: Details and phone link
- `App.js`: Navigation setup
