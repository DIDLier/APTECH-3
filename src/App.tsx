import Header from "./Header";
import Student from "./Student";
import Footer from "./Footer";
import Button from "./Button";
import "./App.css"

function App() {
  const handleSave = () => alert("Saved!");
  const handleCancel = () => alert("Cancelled!");

  return (
    <>
      <Header />
      <Student name="Juan Dela Cruz" course="BSIT-3A" />
      <Student name="Maria Santos" course="BSCS-2B" />
      <Student name="Pedro Garcia" course="BSIT-2B" />
      <Button label="Save" onClick={handleSave} />
      <Button label="Cancel" onClick={handleCancel} />
      <Footer />
    </>
  );
}

export default App;