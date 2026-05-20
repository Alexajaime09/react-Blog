import { useState } from "react";
import SideBar from "./SideBar";
import Content from "./Content";
import Filters from "./Filters";
function App() {
  return (
    <div className="bg-background grid grid-cols-[240px_1fr] min-h-screen gap-8 p-4">
      <aside>
        <SideBar />
      </aside>
      <div className=" bg-mainContent grid md:grid-cols-[1fr_270px]">
        <main>
          <Content />
        </main>
        <section>
          <Filters />
        </section>
      </div>
    </div>
  );
}

export default App;
