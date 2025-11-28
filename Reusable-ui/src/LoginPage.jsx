import React from "react";
import Input from "./Input";
import Button from "./Button";
import Card from "./Card";

export default function LoginPage() {
  return (
    <Card title="Login" bg="#fff3e0">
      <Input placeholder="Enter Username" width="250px" />

      <br /><br />

      <Input 
        placeholder="Enter Password" 
        width="250px" 
        type="password"   
      />

      <br /><br />

      <Button text="Login" color="green" />
    </Card>
  );
}
