import AuthenticatedLayout from "@/layout/AuthenticatedLayout";
import Home from "@/pages/Home";

function App() {
  return (
    <AuthenticatedLayout title="Welcome!">
      <section>
        <Home />
      </section>
    </AuthenticatedLayout>
  );
}

export default App;