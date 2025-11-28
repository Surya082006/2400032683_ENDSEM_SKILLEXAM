import React from "react";
import Button from "./Button";
import Card from "./Card";

export default function HomePage() {
  return (
    <>
      <Card title="Welcome" bg="#e0f7fa">
        <p>This is the Home Page.</p>

        <Button
          text="Click Me"
          color="blue"
          onClick={() => alert("Home Page Button Clicked")}
        />
      </Card>
    </>
  );
}
