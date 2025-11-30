import DbSidebar from "@/components/db-sidebar";
import SidebarLayout from "./layouts/sidebar-layout";
import DbNavMenu from "./components/db-nav-menu";

function App() {
  return (
    <>
      <DbNavMenu />
      <SidebarLayout>
        <DbSidebar />
      </SidebarLayout>
    </>
  );
}

export default App;
