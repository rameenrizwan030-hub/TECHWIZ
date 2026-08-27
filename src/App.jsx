import { useEffect } from 'react';
import { legacyMarkup } from './legacyMarkup';

export default function App() {
  useEffect(() => {
    // The original application logic is loaded after React renders the preserved UI.
    // This keeps all existing features and behavior unchanged while React owns the app root.
    const script = document.createElement('script');
    script.src = `${import.meta.env.BASE_URL}app.js`;
    script.async = false;
    script.id = 'furever-care-legacy-logic';
    document.body.appendChild(script);
    return () => script.remove();
  }, []);
  return <div id="app" dangerouslySetInnerHTML={{ __html: legacyMarkup }} />;
}
