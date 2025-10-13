# Tech Tony – IT Role Explorer

This is a React + TypeScript app that helps users explore IT functional roles interactively.

## Setup Instructions

1. Create a React + TypeScript app:
   ```bash
   npx create-react-app TechTonyApp --template typescript
   cd TechTonyApp
   ```

2. Copy the contents of this zip into your project folder.

3. Use the component in `App.tsx`:
   ```tsx
   import RoleLookupWidget from './components/RoleLookupWidget';

   function App() {
     return (
       <div className="App">
         <RoleLookupWidget />
       </div>
     );
   }

   export default App;
   ```

4. Run the app:
   ```bash
   npm start
   ```

## Deployment
You can deploy this app using Vercel or Netlify by connecting your GitHub repo and clicking deploy.
