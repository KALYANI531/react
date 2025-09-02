import React from "react";
import AddItemForm from "./AddItemForm";
import "./Dashboard.css";

export default function Dashboard() {
  return (
    <div className="dashboard">
      <h1>Welcome Admin</h1>
      <AddItemForm />
    </div>
  );
}
